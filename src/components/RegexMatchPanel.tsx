import { For, Show, createMemo } from "solid-js";
import type { JSX } from "solid-js";
import type { RegexCase, RegexResult } from "../lib/regexCases";
import { compile, runCase, segmentSubject } from "../lib/regexCases";
import { QuadLayout } from "./QuadLayout";

type CaseState = "pending" | "typing" | "done";

type CaseView = {
  state: CaseState;
  result: RegexResult | null;
};

type CaseListProps = {
  cases: RegexCase[];
  /** 표시문 몇 글자째까지 쳤는지. null = 완성 상태 */
  typedLength: number | null;
  /** source = 대상 문자열만 / match = 패턴으로 칠하고 결과 */
  mode: "source" | "match";
  testId: string;
};

/** 예문마다 패턴 머리 + 대상 문자열 (match 모드면 일치 부분을 칠한다) */
function CaseList(props: CaseListProps) {
  // 쓰다 만 패턴이 문법 오류면 직전에 성공한 결과를 유지한다
  const lastValid = new Map<number, RegexResult>();

  const views = createMemo((): CaseView[] =>
    props.cases.map((c, index) => {
      if (props.mode === "source") return { state: "pending", result: null };
      const full = compile(c.source, c.flags);
      if (props.typedLength === null || props.typedLength >= c.doneAt) {
        return { state: "done", result: full ? runCase(c, full) : null };
      }
      const typedChars = props.typedLength - c.sourceStart;
      if (typedChars <= 0) {
        lastValid.delete(index);
        return { state: "pending", result: null };
      }
      const partial = compile(
        c.source.slice(0, Math.min(typedChars, c.source.length)),
        c.flags,
      );
      if (partial) {
        lastValid.set(index, runCase(c, partial));
      }
      return { state: "typing", result: lastValid.get(index) ?? null };
    }),
  );

  return (
    <div class="regexCases" data-testid={props.testId}>
      <For each={props.cases}>
        {(c, index) => {
          const view = () => views()[index()];
          const segments = () =>
            segmentSubject(c.subject, view()?.result?.spans ?? []);
          return (
            <div
              class="regexCase"
              data-state={props.mode === "match" ? view()?.state : undefined}
            >
              <Show when={props.mode === "match"}>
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
              </Show>
              <pre class="regexSubject">
                <For each={segments()}>
                  {(segment) => (
                    <span
                      class={
                        segment.group === null
                          ? undefined
                          : `regexHit regexGroup-${Math.min(segment.group, 3)}`
                      }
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
  );
}

type Props = {
  cases: RegexCase[];
  /** 활성 카드에서 표시문 몇 글자째까지 쳤는지. null이면 비활성 카드 — 완성 결과를 보여 준다 */
  typedLength: number | null;
  /** 치는 코드 — 대상 문자열 아래, 지금 내 패턴 옆 칸에 놓인다 */
  children?: JSX.Element;
};

/**
 * CSS 카드와 같은 2×2: 대상 문자열 | 목표 / 치는 코드 | 지금 내 패턴.
 * 패턴을 치는 동안 지금까지 친 패턴으로 일치 부분을 칠한다.
 */
export function RegexMatchPanel(props: Props) {
  // 비활성 카드도 지금 내 패턴을 드러낸다 — 0글자 친(치기 전) 상태
  const typed = () => props.typedLength ?? 0;
  const isDone = () =>
    props.typedLength !== null &&
    props.cases.every((c) => props.typedLength! >= c.doneAt);

  return (
    <QuadLayout
      class="regexPanel"
      testId="regex-panel"
      sourceLabel="대상 문자열"
      source={
        <CaseList
          cases={props.cases}
          typedLength={null}
          mode="source"
          testId="regex-source"
        />
      }
      targetLabel="목표"
      target={
        <CaseList
          cases={props.cases}
          typedLength={null}
          mode="match"
          testId="regex-target"
        />
      }
      code={props.children}
      liveDone={isDone()}
      liveLabel={isDone() ? "지금 내 패턴 · 목표와 같음" : "지금 내 패턴"}
      live={
        <CaseList
          cases={props.cases}
          typedLength={typed()}
          mode="match"
          testId="regex-live"
        />
      }
    />
  );
}
