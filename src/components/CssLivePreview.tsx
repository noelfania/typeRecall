import { For, Show, createEffect, createSignal, on, onCleanup } from "solid-js";
import type { JSX } from "solid-js";
import type { CssPreview } from "../data/cssPreviewTypes";
import { matchedSourceLines, tokenizeHtmlLines } from "../lib/htmlSource";
import { closeCompleted } from "../lib/liveCss";
import {
  bodyElements,
  diffSnapshots,
  drawLayoutGuides,
  drawMatches,
  flashChanged,
  snapshot,
} from "../lib/previewOverlay";

// 예제 HTML 바탕 스타일 — 앱 테마와 무관하게 "브라우저 결과"처럼 보이게 고정
const FRAME_RESET = `
  html { color-scheme: light; }
  body { margin: 12px; font: 14px/1.5 system-ui, sans-serif; color: #1f2937; background: #fff; }
`;

function buildSrcdoc(preview: CssPreview) {
  // base가 없으면 href="#modal"이 부모 앱 URL로 풀려 iframe이 앱 페이지로 이동한다 (:target 예제)
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><base href="about:srcdoc">
<style>${FRAME_RESET}</style>
<style id="base">${preview.baseCss}</style>
<style id="live"></style>
</head><body>${preview.html}</body></html>`;
}

type FrameProps = {
  preview: CssPreview;
  css: string;
  widthPercent: number;
  showGuides: boolean;
  testId: string;
  title: string;
  // 지금 내 CSS 쪽만: 치는 중인 셀렉터 표시·바뀐 요소 번쩍임
  selector?: string;
  trackChanges?: boolean;
  onMatchCount?: (count: number) => void;
  // 고른 요소가 대상 HTML 원문의 몇 번째 줄인지 (짝이 안 맞으면 null)
  onMatchLines?: (lines: Set<number> | null) => void;
  onChanged?: (count: number) => void;
};

function PreviewFrame(props: FrameProps) {
  let frame: HTMLIFrameElement | undefined;
  const [loaded, setLoaded] = createSignal(false);
  const [height, setHeight] = createSignal(120);
  let hasApplied = false;

  const doc = () => (loaded() ? frame?.contentDocument ?? null : null);

  const fitHeight = () => {
    const current = frame?.contentDocument;
    if (!current?.body) return;
    // documentElement.scrollHeight는 iframe 높이 아래로 줄지 않으므로 body 실제 크기로 잰다 (+ body 아래 여백 12px)
    const contentHeight = Math.ceil(current.body.getBoundingClientRect().bottom) + 12;
    setHeight(Math.min(360, Math.max(80, contentHeight)));
  };

  // 표시 위치는 레이아웃이 바뀔 때마다 다시 잰다
  const redraw = () => {
    const current = doc();
    if (!current) return;
    fitHeight();
    drawLayoutGuides(current, props.showGuides);
    if (props.selector !== undefined) {
      const found = drawMatches(current, props.selector);
      if (found !== null) {
        props.onMatchCount?.(found.length);
        props.onMatchLines?.(matchedSourceLines(props.preview.html, bodyElements(current), found));
      }
    }
  };

  // srcdoc은 한 번만 넣고, 입력이 바뀌면 <style id="live">만 갈아끼워 깜빡임을 막는다
  createEffect(() => {
    const css = props.css;
    const current = doc();
    const styleEl = current?.getElementById("live");
    if (!current || !styleEl) return;
    if (styleEl.textContent !== css) {
      const shouldTrack = props.trackChanges && hasApplied;
      const before = shouldTrack ? snapshot(current) : null;
      styleEl.textContent = css;
      if (before) {
        const changed = diffSnapshots(before, snapshot(current));
        flashChanged(current, changed);
        props.onChanged?.(changed.length);
      }
    }
    hasApplied = true;
    queueMicrotask(redraw);
  });

  createEffect(
    on(
      () => [props.widthPercent, props.showGuides, props.selector, loaded()] as const,
      () => queueMicrotask(redraw),
    ),
  );

  onCleanup(() => setLoaded(false));

  return (
    <div class="livePreviewStage">
      <iframe
        ref={frame}
        class="livePreviewFrame"
        data-testid={props.testId}
        title={props.title}
        sandbox="allow-same-origin"
        srcdoc={buildSrcdoc(props.preview)}
        style={{ width: `${props.widthPercent}%`, height: `${height()}px` }}
        onLoad={() => {
          const current = frame?.contentDocument;
          // iframe 안 클릭은 부모로 전달되지 않는다 — 카드 활성화·입력 포커스가 끊기지 않게 대신 알린다
          current?.addEventListener("click", () => {
            frame?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          });
          // 폭 변경·안쪽 스크롤(sticky 예제)에도 표시 위치를 맞춘다
          frame?.contentWindow?.addEventListener("resize", () => redraw());
          current?.addEventListener("scroll", () => redraw(), true);
          setLoaded(true);
        }}
      />
    </div>
  );
}

export type LiveNote = {
  code: string;
  note: string;
};

type CssLivePreviewProps = {
  preview: CssPreview;
  targetCss: string;
  // null이면 비활성 카드 — 목표 결과만 보여준다
  liveCss: string | null;
  selector?: string;
  lastNote?: LiveNote | null;
  /** 치는 코드 — 대상 HTML 아래, 지금 내 CSS 옆 칸에 놓인다 */
  children?: JSX.Element;
};

export function CssLivePreview(props: CssLivePreviewProps) {
  const [widthPercent, setWidthPercent] = createSignal(100);
  const [showGuides, setShowGuides] = createSignal(true);
  const [matchCount, setMatchCount] = createSignal(0);
  const [changedCount, setChangedCount] = createSignal<number | null>(null);
  const [matchLines, setMatchLines] = createSignal<Set<number> | null>(null);
  const htmlLines = tokenizeHtmlLines(props.preview.html);
  // 치는 중인 셀렉터가 있을 때만 원문 줄을 칠한다
  const isMatchLine = (index: number) =>
    props.liveCss !== null && !!props.selector && (matchLines()?.has(index) ?? false);

  let rootRef: HTMLDivElement | undefined;
  // 슬라이더·체크박스가 포커스를 가져가면 타이핑이 끊긴다 — 조작이 끝나면 앱 입력으로 돌려준다
  const returnFocus = (control: HTMLElement) => {
    control.blur();
    rootRef?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  };

  const isLive = () => props.liveCss !== null;
  const isDone = () =>
    props.liveCss !== null &&
    props.liveCss.replace(/\s+/g, "") === closeCompleted(props.targetCss).replace(/\s+/g, "");

  return (
    <div
      ref={rootRef}
      class={isLive() ? "livePreview" : "livePreview isTargetOnly"}
      onClick={(event) => {
        // label을 눌러도 클릭은 input으로 다시 전달된다 — 그 뒤에 포커스를 돌려준다
        const target = event.target;
        if (target instanceof HTMLInputElement) {
          returnFocus(target);
        }
      }}
    >
      {/* 2×2: 대상 HTML | 목표 / 치는 코드 | 지금 내 CSS — 두 열은 따로 흐른다 */}
      <div class="livePreviewCol isLeft">
      <div class="livePreviewCell livePreviewHtml">
        {/* CSS가 고르는 대상 — 목표와 같은 줄에 늘 보인다 */}
        <figure class="livePreviewPane" data-testid="preview-html">
          <figcaption class="livePreviewLabel">대상 HTML</figcaption>
          <pre class="previewHtml previewHtmlCode">
            <For each={htmlLines}>
              {(line, index) => (
                <span
                  class={isMatchLine(index()) ? "previewHtmlLine isMatch" : "previewHtmlLine"}
                  data-match={isMatchLine(index()) ? "true" : undefined}
                >
                  <For each={line}>{(token) => <span class={`htmlTok-${token.kind}`}>{token.text}</span>}</For>
                </span>
              )}
            </For>
          </pre>
        </figure>
      </div>
      <div class="livePreviewCell livePreviewCode">{props.children}</div>
      </div>
      <div class="livePreviewCol isRight">
      <div class="livePreviewCell livePreviewTarget">
          <figure class="livePreviewPane">
            <figcaption class="livePreviewLabel">목표</figcaption>
            <PreviewFrame
              preview={props.preview}
              css={props.targetCss}
              widthPercent={widthPercent()}
              showGuides={showGuides()}
              testId="preview-target"
              title="목표 결과"
            />
          </figure>
        <div class="livePreviewControls">
          <label class="livePreviewToggle">
            <input
              type="checkbox"
              checked={showGuides()}
              onChange={(event) => setShowGuides(event.currentTarget.checked)}
            />
            <span>레이아웃 선</span>
          </label>
          <Show when={props.preview.resizable}>
            <label class="livePreviewWidth">
              <span>폭 {widthPercent()}%</span>
              <input
                type="range"
                min="30"
                max="100"
                step="5"
                value={widthPercent()}
                onInput={(event) => setWidthPercent(Number(event.currentTarget.value))}
              />
            </label>
          </Show>
        </div>
      </div>
      <Show when={isLive()}>
        <div class="livePreviewCell livePreviewLive">
          <figure class="livePreviewPane isLive">
            <figcaption class="livePreviewLabel">
              {isDone() ? "지금 내 CSS · 목표와 같음" : "지금 내 CSS"}
              <Show when={props.selector}>
                <span class="livePreviewSelector" data-testid="preview-selector">
                  <code>{props.selector}</code> → 요소 {matchCount()}개 선택
                </span>
              </Show>
            </figcaption>
            <PreviewFrame
              preview={props.preview}
              css={props.liveCss ?? ""}
              widthPercent={widthPercent()}
              showGuides={showGuides()}
              testId="preview-live"
              title="지금 내 CSS 결과"
              selector={props.selector ?? ""}
              trackChanges
              onMatchCount={setMatchCount}
              onMatchLines={setMatchLines}
              onChanged={setChangedCount}
            />
          </figure>
        <Show when={isLive() && props.lastNote}>
          {(lastNote) => (
            <p class="livePreviewNote" data-testid="preview-note">
              <span class="livePreviewNoteTag">방금</span>
              <code>{lastNote().code}</code>
              <Show when={lastNote().note}>
                <span> — {lastNote().note}</span>
              </Show>
              <Show when={changedCount() !== null}>
                <span class="livePreviewNoteCount">
                  {changedCount() === 0 ? " · 화면 변화 없음" : ` · 요소 ${changedCount()}개 변경`}
                </span>
              </Show>
            </p>
          )}
        </Show>
        </div>
      </Show>
      </div>
    </div>
  );
}
