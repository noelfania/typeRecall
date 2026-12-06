// 미리보기 대상 HTML 원문 — 줄 단위 색칠과 "셀렉터가 고른 요소 → 원문 줄" 대응

export type HtmlTokenKind = "punct" | "tag" | "attr" | "id" | "class" | "value" | "text" | "comment";
export type HtmlToken = { kind: HtmlTokenKind; text: string };

// <!-- 주석 --> | 여는/닫는 태그 | 그 밖의 글자
const TOKEN_RE = /<!--[\s\S]*?-->|<\/?[a-zA-Z][\w-]*(?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*\s*\/?>|[^<]+|</g;
const ATTR_RE = /(\s+)([^\s=/>]+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+))?/g;

function tagTokens(raw: string): HtmlToken[] {
  const head = raw.match(/^<\/?[a-zA-Z][\w-]*/)![0];
  const close = head.startsWith("</") ? 2 : 1;
  const tokens: HtmlToken[] = [
    { kind: "punct", text: head.slice(0, close) },
    { kind: "tag", text: head.slice(close) },
  ];
  const rest = raw.slice(head.length);
  let last = 0;
  for (const m of rest.matchAll(ATTR_RE)) {
    const [, space, name, eq, value] = m;
    if (m.index! > last) tokens.push({ kind: "punct", text: rest.slice(last, m.index) });
    tokens.push({ kind: "text", text: space });
    tokens.push({ kind: "attr", text: name });
    if (eq !== undefined && value !== undefined) {
      tokens.push({ kind: "punct", text: eq });
      // id는 CSS에서 #, class는 . 으로 고른다 — 둘을 다른 색으로 보여 준다
      const kind = name === "id" ? "id" : name === "class" ? "class" : "value";
      tokens.push({ kind, text: value });
    }
    last = m.index! + m[0].length;
  }
  if (last < rest.length) tokens.push({ kind: "punct", text: rest.slice(last) });
  return tokens;
}

/** 원문을 줄별 토큰으로 나눈다 */
export function tokenizeHtmlLines(html: string): HtmlToken[][] {
  const tokens: HtmlToken[] = [];
  for (const m of html.replace(/\s+$/, "").matchAll(TOKEN_RE)) {
    const raw = m[0];
    if (raw.startsWith("<!--")) tokens.push({ kind: "comment", text: raw });
    else if (/^<\/?[a-zA-Z]/.test(raw)) tokens.push(...tagTokens(raw));
    else tokens.push({ kind: "text", text: raw });
  }
  // 토큰 안의 줄바꿈에서 줄을 나눈다
  const lines: HtmlToken[][] = [[]];
  for (const token of tokens) {
    const pieces = token.text.split("\n");
    pieces.forEach((piece, i) => {
      if (i > 0) lines.push([]);
      if (piece) lines[lines.length - 1].push({ kind: token.kind, text: piece });
    });
  }
  return lines;
}

/** 여는 태그마다 (태그 이름, 줄 번호) — 문서 순서 */
export function openTagLines(html: string): { tag: string; line: number }[] {
  const result: { tag: string; line: number }[] = [];
  const re = /<!--[\s\S]*?-->|<([a-zA-Z][\w-]*)/g;
  for (const m of html.matchAll(re)) {
    if (!m[1]) continue;
    const line = html.slice(0, m.index).split("\n").length - 1;
    result.push({ tag: m[1].toLowerCase(), line });
  }
  return result;
}

/**
 * 셀렉터가 고른 요소들이 원문 몇 번째 줄인지.
 * 브라우저가 요소를 끼워 넣어(tbody 등) 순서가 원문과 어긋나면 null — 틀리게 칠하느니 안 칠한다
 */
export function matchedSourceLines(
  html: string,
  bodyElements: Element[],
  matched: Element[],
): Set<number> | null {
  const tags = openTagLines(html);
  if (tags.length !== bodyElements.length) return null;
  for (let i = 0; i < tags.length; i += 1) {
    if (bodyElements[i].tagName.toLowerCase() !== tags[i].tag) return null;
  }
  const lines = new Set<number>();
  for (const el of matched) {
    const index = bodyElements.indexOf(el);
    if (index >= 0) lines.add(tags[index].line);
  }
  return lines;
}
