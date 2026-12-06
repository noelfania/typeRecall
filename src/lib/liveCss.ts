import type { HighlightChar } from "./codeHighlight";

// 입력 진행분을 "적용 가능한 CSS"로 바꾼다.
// - 표시문 원문 그대로 자른다 (판정 대상은 공백이 빠져 `div p` 같은 선택자가 깨진다)
// - 마지막 `;` 또는 `}`까지만 남겨 쓰다 만 선언이 화면을 흔들지 않게 한다
// - 닫히지 않은 `{` 수만큼 `}`를 붙인다
export function toLiveCss(chars: HighlightChar[], typedCount: number): string {
  const typedText = typedDisplayPrefix(chars, typedCount);
  return typedText ? closeCompleted(typedText) : "";
}

/** 표시문 원문을 친 글자까지 자른다 (주석·공백 포함) */
export function typedDisplayPrefix(chars: HighlightChar[], typedCount: number): string {
  const end = lastTypedIndex(chars, typedCount);
  if (end < 0) {
    return "";
  }
  return chars
    .slice(0, end + 1)
    .map((item) => item.char)
    .join("");
}

function lastTypedIndex(chars: HighlightChar[], typedCount: number) {
  if (typedCount <= 0) {
    return -1;
  }
  let end = -1;
  for (let index = 0; index < chars.length; index += 1) {
    const logical = chars[index].logicalIndex;
    if (logical !== null && logical < typedCount) {
      end = index;
    }
  }
  return end;
}

/**
 * 방금 끝낸 선언(`;`)의 logicalIndex. 아직 없으면 null.
 * 닫는 `}`는 미리보기가 이미 대신 닫아 주므로 화면을 바꾸지 않는다 — 안내는 마지막 선언에 머문다
 */
export function lastCompletedLogical(chars: HighlightChar[], typedCount: number): number | null {
  const end = lastTypedIndex(chars, typedCount);
  for (let index = end; index >= 0; index -= 1) {
    const item = chars[index];
    if (item.tone !== "comment" && item.logicalIndex !== null && item.char === ";") {
      return item.logicalIndex;
    }
  }
  return null;
}

// 화면 요소에 매칭할 수 없는 가상 요소는 떼어 낸다 (p::first-line → p)
const PSEUDO_ELEMENT = /::?(before|after|first-line|first-letter|placeholder|marker|selection)\b/g;

/**
 * 지금 작성 중인 규칙의 셀렉터.
 * `{` 전이면 친 데까지, 블록 안이면 그 블록의 셀렉터. 선언만 치는 예문은 wrap 선택자.
 */
export function currentSelector(prefix: string, wrap: string): string {
  if (wrap) {
    return prefix.trim() ? wrap : "";
  }
  const text = prefix.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\*[\s\S]*$/, "");
  const segment = text.slice(text.lastIndexOf("}") + 1);
  const open = segment.indexOf("{");
  const selector = open >= 0 ? segment.slice(0, open) : segment;
  return selector
    .split(",")
    .map((part) => part.replace(PSEUDO_ELEMENT, "").trim())
    .filter(Boolean)
    .join(", ");
}

export function closeCompleted(text: string): string {
  // 완성된 주석은 지우고, 열린 채 끝난 주석은 잘라낸다
  const withoutComments = text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\*[\s\S]*$/, "");
  const cut = Math.max(withoutComments.lastIndexOf(";"), withoutComments.lastIndexOf("}"));
  if (cut < 0) {
    return "";
  }
  const kept = withoutComments.slice(0, cut + 1);
  let depth = 0;
  for (const char of kept) {
    if (char === "{") depth += 1;
    if (char === "}") depth = Math.max(0, depth - 1);
  }
  return kept + "}".repeat(depth);
}

// 선언만 치는 예문은 지정 선택자로 감싼다
export function wrapCss(css: string, wrap: string): string {
  if (!wrap || !css.trim()) {
    return css;
  }
  return `${wrap} {\n${css}\n}`;
}
