import type { HighlightChar } from "./codeHighlight";

/** 서버가 돌려줄 응답 하나. when의 헤더(또는 "body")를 다 쳤으면 이 응답 */
export type HttpResponse = {
  when: string[];
  status: string;
  headers: [string, string][];
  body?: string;
};

/** 요청 원문을 치면 응답이 바뀌는 연습 — 대상(서버) | 목표(완성 요청의 응답) / 요청 | 지금 내 응답 */
export type HttpExchange = {
  /** 서버가 가진 것과 규칙 */
  server: string;
  /** 위에서부터 고른다. 마지막은 when이 빈 기본 응답 (아무것도 안 실었을 때) */
  responses: HttpResponse[];
};

/**
 * 조건(헤더 이름 또는 "body")마다 표시문에서 끝나는 위치 — 여기까지 치면 그 줄을 다 실은 것.
 * 헤더는 줄 머리의 "이름:" 줄에서 주석 앞까지, body는 코드 끝(doneAt).
 */
export function conditionEnds(chars: HighlightChar[], names: string[], doneAt: number) {
  const text = chars.map((item) => (item.tone === "comment" ? "\u0000" : item.char)).join("");
  const ends = new Map<string, number>();
  for (const name of names) {
    if (name === "body") {
      ends.set(name, doneAt);
      continue;
    }
    const pattern = new RegExp(`(^|\\n)${name.replace(/[-]/g, "\\-")}:`, "i");
    const match = pattern.exec(text);
    if (!match) {
      ends.set(name, doneAt);
      continue;
    }
    let end = match.index + match[0].length;
    while (end < text.length && text[end] !== "\n" && text[end] !== "\u0000") end += 1;
    while (end > 0 && text[end - 1] === " ") end -= 1;
    ends.set(name, end);
  }
  return ends;
}

/** 지금까지 친 길이로 서버가 줄 응답. typedLength가 null이면 다 친 것(목표) */
export function resolveResponse(exchange: HttpExchange, ends: Map<string, number>, typedLength: number | null) {
  const done = (name: string) => typedLength === null || typedLength >= (ends.get(name) ?? Infinity);
  return (
    exchange.responses.find((response) => response.when.every(done)) ??
    exchange.responses[exchange.responses.length - 1]
  );
}

/** 기본 응답(아무것도 안 실었을 때)과 다른 줄 — 요청에 실은 것이 바꾼 부분 */
export function changedLines(response: HttpResponse, base: HttpResponse) {
  const baseHeaders = new Map(base.headers.map(([name, value]) => [name.toLowerCase(), value]));
  return {
    status: response.status !== base.status,
    headers: response.headers.map(([name, value]) => baseHeaders.get(name.toLowerCase()) !== value),
    body: (response.body ?? "") !== (base.body ?? ""),
  };
}
