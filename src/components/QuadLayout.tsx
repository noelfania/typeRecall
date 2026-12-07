import { Show } from "solid-js";
import type { JSX } from "solid-js";

/*
 * UI 대전제 (CLAUDE.md): 모든 연습 카드는
 *   대상(무엇에) | 목표(완성 결과)
 *   타이핑       | 지금 내 것(친 만큼의 결과)
 * 로 보여 준다. 치는 코드 바로 옆에 그 결과가 있어야 한다.
 * 새 연습 패널은 이 컴포넌트로 만든다 — 같은 폭·줄 정렬·좁은 화면 한 열 쌓기가 여기서 정해진다.
 */

// 칸마다 라벨·내용을 따로 받는다 — 객체 하나로 묶으면 라벨이 바뀔 때마다 내용 컴포넌트가 다시 만들어져
// 상태(정규식 직전 결과, 미리보기 iframe)를 잃는다.
type Props = {
  /** 패널 고유 클래스 (excelPanel 등) */
  class?: string;
  testId: string;
  /** 대상 — 없는 트랙(YAML·HTML 등)이면 목표가 윗줄 전체를 쓴다 */
  sourceLabel?: JSX.Element;
  source?: JSX.Element;
  targetLabel: JSX.Element;
  target: JSX.Element;
  /** 치는 코드 */
  code: JSX.Element;
  /** 지금 내 것 — 늘 있다. 비활성 카드는 치기 전 상태 */
  liveLabel: JSX.Element;
  live: JSX.Element;
  /** 완성되면 라벨 색을 바꾸는 데 쓴다 */
  liveDone?: boolean;
  ref?: (el: HTMLDivElement) => void;
  onClick?: (event: MouseEvent) => void;
};

export function QuadLayout(props: Props) {
  const hasSource = () => props.sourceLabel !== undefined;
  return (
    <div
      ref={props.ref}
      class={["quad", hasSource() ? "" : "noSource", props.class ?? ""]
        .filter(Boolean)
        .join(" ")}
      data-testid={props.testId}
      onClick={(event) => props.onClick?.(event)}
    >
      <Show when={hasSource()}>
        <div class="quadCell quadSource">
          <figure class="quadFigure">
            <figcaption class="quadLabel">{props.sourceLabel}</figcaption>
            {props.source}
          </figure>
        </div>
      </Show>
      <div class="quadCell quadTarget">
        <figure class="quadFigure">
          <figcaption class="quadLabel">{props.targetLabel}</figcaption>
          {props.target}
        </figure>
      </div>
      <div class="quadCell quadCode">{props.code}</div>
      <div
        class={
          props.liveDone ? "quadCell quadLive isDone" : "quadCell quadLive"
        }
      >
        <figure class="quadFigure">
          <figcaption class="quadLabel">{props.liveLabel}</figcaption>
          {props.live}
        </figure>
      </div>
    </div>
  );
}
