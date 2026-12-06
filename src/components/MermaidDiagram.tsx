import { Show, createEffect, createSignal, onCleanup, onMount } from "solid-js";

type Mermaid = typeof import("mermaid").default;

let mermaidLoad: Promise<Mermaid> | undefined;
// mermaid는 크다 — 도식이 처음 화면에 나올 때만 따로 불러온다
const loadMermaid = () => (mermaidLoad ??= import("mermaid").then((mod) => mod.default));

const FONT = '"Segoe UI", "Noto Sans KR", ui-sans-serif, system-ui, sans-serif';
// neutral 테마의 마인드맵 가지는 회색 단계라 연한 가지가 거의 안 보인다 — 밝은 카드엔 색 가지를 준다
const BRANCH_COLORS = ["#bfdbfe", "#bbf7d0", "#fde68a", "#fecaca", "#ddd6fe", "#a5f3fc", "#fed7aa", "#fbcfe8"];
const LIGHT_BRANCHES = Object.fromEntries(
  BRANCH_COLORS.flatMap((color, i) => [
    [`cScale${i}`, color],
    [`cScaleLabel${i}`, "#27272a"],
  ]),
);
const cache = new Map<string, string>();
// initialize는 전역 설정이라 테마가 다른 렌더가 섞이지 않게 한 줄로 세운다
let queue: Promise<unknown> = Promise.resolve();
let seq = 0;

export function renderMermaid(code: string, dark: boolean): Promise<string> {
  const key = `${dark ? "d" : "l"}:${code}`;
  const hit = cache.get(key);
  if (hit) return Promise.resolve(hit);
  const job = queue.then(async () => {
    const mermaid = await loadMermaid();
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: dark ? "dark" : "neutral",
      fontFamily: FONT,
      themeVariables: { fontFamily: FONT, fontSize: "14px", ...(dark ? {} : LIGHT_BRANCHES) },
      flowchart: { htmlLabels: false, curve: "basis" },
      sequence: { mirrorActors: false, useMaxWidth: true },
    });
    const { svg } = await mermaid.render(`mermaid-${++seq}`, code);
    cache.set(key, svg);
    return svg;
  });
  queue = job.catch(() => undefined);
  return job;
}

type Props = {
  code: string;
  /** 활성 카드는 어두운 바탕 */
  dark: boolean;
};

/** 노트 본문의 ```mermaid 블록을 그림으로 */
export function MermaidDiagram(props: Props) {
  const [svg, setSvg] = createSignal<string>();
  const [error, setError] = createSignal<string>();
  // 용어 레슨은 카드가 수십 장 — 화면 근처에 온 도식만 그린다
  const [seen, setSeen] = createSignal(false);
  let figureRef: HTMLElement | undefined;
  let alive = true;
  onCleanup(() => (alive = false));

  onMount(() => {
    if (!figureRef || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(figureRef);
    onCleanup(() => observer.disconnect());
  });

  createEffect(() => {
    if (!seen()) return;
    const code = props.code;
    const dark = props.dark;
    renderMermaid(code, dark).then(
      (out) => {
        if (!alive || code !== props.code || dark !== props.dark) return;
        setError(undefined);
        setSvg(out);
      },
      (err: unknown) => {
        if (!alive) return;
        setError(err instanceof Error ? err.message : String(err));
      },
    );
  });

  return (
    <figure ref={figureRef} class="mermaidDiagram" data-testid="mermaid" data-state={error() ? "error" : svg() ? "done" : "loading"}>
      <Show
        when={!error()}
        fallback={
          <div class="mermaidError">
            <p>도식을 그리지 못했습니다: {error()}</p>
            <pre class="notePre">{props.code}</pre>
          </div>
        }
      >
        <Show when={svg()} fallback={<div class="mermaidLoading">도식 불러오는 중…</div>}>
          <div class="mermaidSvg" innerHTML={svg()} />
        </Show>
      </Show>
    </figure>
  );
}
