import { For, Show, createMemo } from "solid-js";
import type { RegexCase, RegexResult } from "../lib/regexCases";
import { compile, runCase, segmentSubject } from "../lib/regexCases";

type CaseState = "pending" | "typing" | "done";

type CaseView = {
  state: CaseState;
  result: RegexResult | null;
};

type Props = {
  cases: RegexCase[];
  /** 활성 카드에서 표시문 몇 글자째까지 쳤는지. null이면 비활성 카드 — 완성 결과를 보여 준다 */
  typedLength: number | null;
};

/**
 * 정규식 예문의 대상 문자열. 패턴을 치는 동안 지금까지 친 패턴으로 일치 부분을 칠한다
 * (CSS 미리보기에서 치는 셀렉터가 고른 요소를 칠하는 것과 같은 감각)
 */
export function RegexMatchPanel(props: Props) {
  let rootRef: HTMLDetailsElement | undefined;
  // 쓰다 만 패턴이 문법 오류면 직전에 성공한 결과를 유지한다
  const lastValid = new Map<number, RegexResult>();

  const views = createMemo((): CaseView[] =>
    props.cases.map((c, index) => {
      const full = compile(c.source, c.flags);
      if (props.typedLength === null || props.typedLength >= c.doneAt) {
        return { state: "done", result: full ? runCase(c, full) : null };
      }
      const typedChars = props.typedLength - c.sourceStart;
      if (typedChars <= 0) {
        lastValid.delete(index);
        return { state: "pending", result: null };
      }
      const partial = compile(c.source.slice(0, Math.min(typedChars, c.source.length)), c.flags);
      if (partial) {
        lastValid.set(index, runCase(c, partial));
      }
      return { state: "typing", result: lastValid.get(index) ?? null };
    }),
  );

  return (
    <details
      ref={rootRef}
      class="regexPanel"
      open
      data-testid="regex-panel"
      onClick={(event) => {
        // 접기/펼치기가 타이핑 포커스를 가져가지 않게 — 카드 쪽으로 클릭을 다시 알린다
        const summary = event.target instanceof Element ? event.target.closest("summary") : null;
        if (summary instanceof HTMLElement) {
          queueMicrotask(() => {
            summary.blur();
            rootRef?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          });
        }
      }}
    >
      <summary>대상 문자열</summary>
      <div class="regexCases">
        <For each={props.cases}>
          {(c, index) => {
            const view = () => views()[index()];
            const segments = () => segmentSubject(c.subject, view()?.result?.spans ?? []);
            return (
              <div class="regexCase" data-state={view()?.state}>
                <div class="regexCaseHead">
                  <code class="regexCasePattern">
                    /{c.source}/{c.flags}
                  </code>
                  <span class="regexCaseMethod">.{c.method}()</span>
                  <Show when={view()?.state !== "pending" && view()?.result}>
                    {(result) => (
                      <span class="regexCaseResult" data-testid="regex-result">
                        {result().summary}
                      </span>
                    )}
                  </Show>
                </div>
                <pre class="regexSubject">
                  <For each={segments()}>
                    {(segment) => (
                      <span
                        class={segment.group === null ? undefined : `regexHit regexGroup-${Math.min(segment.group, 3)}`}
                      >
                        {segment.text.replace(/\n/g, "↵\n")}
                      </span>
                    )}
                  </For>
                </pre>
              </div>
            );
          }}
        </For>
      </div>
    </details>
  );
}
