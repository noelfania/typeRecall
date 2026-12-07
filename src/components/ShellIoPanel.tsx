import { For, Show } from "solid-js";
import type { JSX } from "solid-js";
import type { ShellIo } from "../lib/shellIo";
import { markForNext, parseStep } from "../lib/shellIo";
import { QuadLayout } from "./QuadLayout";

type Box = { label: string; text: string; note?: string; isResult: boolean };

/**
 * 입력 → 명령마다의 출력을 count단계까지. 다음 명령이 고를 부분을 앞 칸에서 칠한다
 * (다음 명령도 이미 친 경우에만 — 아직 안 친 명령의 선택을 미리 보여 주지 않는다)
 */
function Chain(props: { io: ShellIo; count: number; testId: string }) {
  // 결과 칸에서 입력을 다시 보여 주는 건 첫 명령이 입력에서 무언가를 고를 때(grep·sed)만 — 그 외엔 입력 칸과 겹친다
  const firstPicks = () => {
    const first = props.io.steps[0];
    const kind = first ? parseStep(first.cmd).kind : "unknown";
    return kind === "grep" || kind === "sed";
  };
  const withInput = () => props.count === 0 || firstPicks();
  const boxes = (): Box[] => [
    ...(withInput()
      ? [
          {
            label: props.io.input.label,
            text: props.io.input.text,
            isResult: false,
          },
        ]
      : []),
    ...props.io.steps.slice(0, props.count).map((step, index) => ({
      label: step.cmd,
      text: step.text,
      note: step.note,
      isResult: index === props.io.steps.length - 1,
    })),
  ];

  return (
    <div class="shellIoBoxes" data-testid={props.testId}>
      <For each={boxes()}>
        {(box, index) => {
          // 이 칸 다음 명령 (입력 칸을 뺐으면 칸 번호가 하나 당겨진다)
          const stepIndex = () => index() + (withInput() ? 0 : 1);
          const next = () => {
            const step =
              stepIndex() < props.count
                ? props.io.steps[stepIndex()]
                : undefined;
            return step ? parseStep(step.cmd) : null;
          };
          return (
            <figure class={box.isResult ? "shellIoBox isResult" : "shellIoBox"}>
              <figcaption class="shellIoLabel">
                <Show
                  when={stepIndex() > 0}
                  fallback={<span>{box.label}</span>}
                >
                  <span class="shellIoArrow">↓</span>
                  <code>{box.label}</code>
                </Show>
              </figcaption>
              <pre class="shellIoText">
                <For each={markForNext(box.text, next())}>
                  {(line) => (
                    <span
                      class={
                        line.picked ? "shellIoLine isPicked" : "shellIoLine"
                      }
                    >
                      <For each={line.segments}>
                        {(segment) =>
                          segment.hit ? (
                            <mark class="shellIoHit">{segment.text}</mark>
                          ) : (
                            segment.text
                          )
                        }
                      </For>
                    </span>
                  )}
                </For>
              </pre>
              <Show when={box.note}>
                <p class="shellIoNote">{box.note}</p>
              </Show>
            </figure>
          );
        }}
      </For>
    </div>
  );
}

type Props = {
  io: ShellIo;
  /** 활성 카드에서 표시문 몇 글자째까지 쳤는지. null = 비활성 카드 */
  typedLength: number | null;
  /** 명령마다 표시문에서 끝나는 위치 — 여기까지 치면 그 단계의 출력이 나온다 */
  stepEnds: number[];
  /** 치는 코드 — 입력 아래, 지금 내 출력 옆 칸에 놓인다 */
  children?: JSX.Element;
};

/** CSS 카드와 같은 2×2: 입력 | 목표(단계별 출력) / 치는 코드 | 지금 내 출력 */
export function ShellIoPanel(props: Props) {
  // 비활성 카드도 지금 내 출력 칸을 드러낸다 — 실행 전 상태
  const doneSteps = () =>
    props.typedLength === null
      ? 0
      : props.stepEnds.filter((end) => props.typedLength! >= end).length;
  const isDone = () => doneSteps() >= props.io.steps.length;

  return (
    <QuadLayout
      class="shellIo"
      testId="shell-io"
      sourceLabel="입력"
      source={<Chain io={props.io} count={0} testId="shell-source" />}
      targetLabel="목표 · 출력"
      target={
        <Chain
          io={props.io}
          count={props.io.steps.length}
          testId="shell-target"
        />
      }
      code={props.children}
      liveDone={isDone()}
      liveLabel={isDone() ? "지금 내 출력 · 목표와 같음" : "지금 내 출력"}
      live={
        <Show
          when={doneSteps() > 0}
          fallback={
            <p class="sqlPending" data-testid="shell-live-pending">
              아직 실행 전 — 명령을 끝까지 치면 출력이 나옵니다
            </p>
          }
        >
          <Chain io={props.io} count={doneSteps()} testId="shell-live" />
        </Show>
      }
    />
  );
}
