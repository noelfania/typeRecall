import { For, Show } from "solid-js";
import type { JSX } from "solid-js";
import type { HttpExchange, HttpResponse } from "../lib/httpExchange";
import { changedLines, resolveResponse } from "../lib/httpExchange";
import { QuadLayout } from "./QuadLayout";

/** 상태 코드 첫 자리로 색 — 2xx 성공, 3xx 다른 곳으로, 4xx 요청 문제, 5xx 서버 문제 */
function statusClass(status: string) {
  return `httpStatus is${status.charAt(0)}xx`;
}

/** 응답 원문: 상태줄 / 헤더 / 빈 줄 / 본문. 기본 응답과 달라진 줄은 칠한다 */
function ResponseView(props: { response: HttpResponse; base: HttpResponse; testId: string }) {
  const changed = () => changedLines(props.response, props.base);
  return (
    <pre class="httpResponse" data-testid={props.testId} data-status={props.response.status.slice(0, 3)}>
      <span class={changed().status ? `${statusClass(props.response.status)} isChanged` : statusClass(props.response.status)}>
        HTTP/1.1 {props.response.status}
      </span>
      {/* 한 줄 = 한 블록 — 줄바꿈돼도 한 덩어리로 칠한다 */}
      <For each={props.response.headers}>
        {([name, value], index) => (
          <span class={changed().headers[index()] ? "httpHeader isChanged" : "httpHeader"}>
            <span class="httpHeaderName">{name}</span>: {value}
          </span>
        )}
      </For>
      <Show when={props.response.body}>
        {(body) => <span class={changed().body ? "httpBody isChanged" : "httpBody"}>{body()}</span>}
      </Show>
    </pre>
  );
}

type Props = {
  exchange: HttpExchange;
  /** 활성 카드에서 표시문 몇 글자째까지 쳤는지. null = 비활성 카드 (치기 전) */
  typedLength: number | null;
  /** 조건(헤더 이름·body)마다 표시문에서 끝나는 위치 */
  ends: Map<string, number>;
  /** 치는 요청 원문 */
  children?: JSX.Element;
};

/** 2×2: 서버 | 목표 응답 / 치는 요청 | 지금 내 응답 — 헤더 한 줄을 다 실으면 응답이 바뀐다 */
export function HttpExchangePanel(props: Props) {
  const base = () => props.exchange.responses[props.exchange.responses.length - 1];
  const target = () => resolveResponse(props.exchange, props.ends, null);
  // 비활성 카드도 지금 내 응답을 드러낸다 — 아무것도 안 실은 요청의 응답
  const live = () => resolveResponse(props.exchange, props.ends, props.typedLength ?? 0);
  const isDone = () => props.typedLength !== null && live() === target();

  return (
    <QuadLayout
      class="httpExchange"
      testId="http-exchange"
      sourceLabel="대상 · 서버"
      source={
        <pre class="httpServer" data-testid="http-source">
          {props.exchange.server}
        </pre>
      }
      targetLabel="목표 · 응답"
      target={<ResponseView response={target()} base={base()} testId="http-target" />}
      code={props.children}
      liveDone={isDone()}
      liveLabel={isDone() ? "지금 내 응답 · 목표와 같음" : "지금 내 응답"}
      live={<ResponseView response={live()} base={base()} testId="http-live" />}
    />
  );
}
