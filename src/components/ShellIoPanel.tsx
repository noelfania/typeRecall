import { For, Show } from "solid-js";
import type { ShellIo } from "../lib/shellIo";
import { markForNext, parseStep } from "../lib/shellIo";

type Box = { label: string; text: string; note?: string; isResult: boolean };

/** 입력 → 명령마다의 출력. 다음 명령이 고를 부분을 앞 칸에서 칠한다 */
export function ShellIoPanel(props: { io: ShellIo }) {
  let rootRef: HTMLDetailsElement | undefined;
  const boxes = (): Box[] => [
    { label: props.io.input.label, text: props.io.input.text, isResult: false },
    ...props.io.steps.map((step, index) => ({
      label: step.cmd,
      text: step.text,
      note: step.note,
      isResult: index === props.io.steps.length - 1,
    })),
  ];

  return (
    <details
      ref={rootRef}
      class="shellIo"
      open
      data-testid="shell-io"
      onClick={(event) => {
        // 접기/펼치기가 타이핑 포커스를 가져가지 않게
        const summary = event.target instanceof Element ? event.target.closest("summary") : null;
        if (summary instanceof HTMLElement) {
          queueMicrotask(() => {
            summary.blur();
            rootRef?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          });
        }
      }}
    >
      <summary>입력 → 출력 예시</summary>
      <div class="shellIoBoxes">
        <For each={boxes()}>
          {(box, index) => {
            const next = () => {
              const step = props.io.steps[index()];
              return step ? parseStep(step.cmd) : null;
            };
            return (
              <figure class={box.isResult ? "shellIoBox isResult" : "shellIoBox"}>
                <figcaption class="shellIoLabel">
                  <Show when={index() > 0} fallback={<span>{box.label}</span>}>
                    <span class="shellIoArrow">↓</span>
                    <code>{box.label}</code>
                  </Show>
                </figcaption>
                <pre class="shellIoText">
                  <For each={markForNext(box.text, next())}>
                    {(line) => (
                      <span class={line.picked ? "shellIoLine isPicked" : "shellIoLine"}>
                        <For each={line.segments}>
                          {(segment) => (segment.hit ? <mark class="shellIoHit">{segment.text}</mark> : segment.text)}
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
    </details>
  );
}
