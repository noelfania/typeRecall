// 정규식 예문에서 "대상 문자열 + 패턴" 짝을 뽑고, 일치 구간을 계산한다.
// 'aAa'.match(/a/g) · var s = '...'; s.match(/.../) · var re = /.../; re.test('...') · new RegExp('..', 'g').test('..')

import type { HighlightChar } from "./codeHighlight";

export type RegexCase = {
  subject: string;
  method: string;
  /** 완성된 패턴 */
  source: string;
  flags: string;
  /** replace의 두 번째 인자 */
  replacement: string | null;
  /** 표시문 안에서 패턴 글자가 있는 구간 [start, end) — 치는 중 부분 패턴을 자를 때 */
  sourceStart: number;
  sourceEnd: number;
  /** 플래그까지 끝난 위치 — 여기까지 치면 완성 */
  doneAt: number;
};

type Token =
  | { kind: "str"; value: string; start: number; end: number; template: boolean; dynamic: boolean }
  | { kind: "re"; source: string; flags: string; start: number; end: number }
  | { kind: "id"; value: string; start: number; end: number }
  | { kind: "punct"; value: string; start: number; end: number };

const REGEX_PREV = new Set(["(", ",", "=", ":", "[", "!", "&", "|", "?", "{", "}", ";", "return", "&&", "||"]);
const STRING_METHODS = new Set(["match", "matchAll", "replace", "replaceAll", "search", "split"]);
const REGEX_METHODS = new Set(["test", "exec"]);

function unescapeString(raw: string): string {
  return raw.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, esc: string) => {
    if (esc.startsWith("u{")) return String.fromCodePoint(parseInt(esc.slice(2, -1), 16));
    if (esc.length > 1 && (esc[0] === "u" || esc[0] === "x")) return String.fromCharCode(parseInt(esc.slice(1), 16));
    return ({ n: "\n", t: "\t", r: "\r", "0": "\0" } as Record<string, string>)[esc] ?? esc;
  });
}

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const prevAllowsRegex = () => {
    const prev = tokens[tokens.length - 1];
    if (!prev) return true;
    if (prev.kind === "punct") return REGEX_PREV.has(prev.value);
    if (prev.kind === "id") return prev.value === "return";
    return false;
  };
  while (i < code.length) {
    const ch = code[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      let j = i + 1;
      let dynamic = false;
      while (j < code.length && code[j] !== ch) {
        if (code[j] === "\\") j += 1;
        else if (ch === "`" && code[j] === "$" && code[j + 1] === "{") dynamic = true;
        j += 1;
      }
      const raw = code.slice(i + 1, j);
      tokens.push({ kind: "str", value: unescapeString(raw), start: i, end: j + 1, template: ch === "`", dynamic });
      i = j + 1;
      continue;
    }
    if (ch === "/" && prevAllowsRegex()) {
      let j = i + 1;
      let inClass = false;
      while (j < code.length && code[j] !== "\n") {
        if (code[j] === "\\") j += 2;
        else if (code[j] === "[") (inClass = true), (j += 1);
        else if (code[j] === "]") (inClass = false), (j += 1);
        else if (code[j] === "/" && !inClass) break;
        else j += 1;
      }
      if (code[j] !== "/") {
        tokens.push({ kind: "punct", value: ch, start: i, end: i + 1 });
        i += 1;
        continue;
      }
      let k = j + 1;
      while (k < code.length && /[a-z]/.test(code[k])) k += 1;
      tokens.push({ kind: "re", source: code.slice(i + 1, j), flags: code.slice(j + 1, k), start: i, end: k });
      i = k;
      continue;
    }
    const word = /^[A-Za-z_$][\w$]*/.exec(code.slice(i));
    if (word) {
      tokens.push({ kind: "id", value: word[0], start: i, end: i + word[0].length });
      i += word[0].length;
      continue;
    }
    const two = code.slice(i, i + 2);
    if (two === "&&" || two === "||" || two === "=>") {
      tokens.push({ kind: "punct", value: two, start: i, end: i + 2 });
      i += 2;
      continue;
    }
    tokens.push({ kind: "punct", value: ch, start: i, end: i + 1 });
    i += 1;
  }
  return tokens;
}

type Pattern = { source: string; flags: string; sourceStart: number; sourceEnd: number; doneAt: number };

const isPunct = (t: Token | undefined, value: string) => t?.kind === "punct" && t.value === value;

/** new RegExp('src', 'flags') 이 tokens[i]에서 시작하면 [패턴, 끝 다음 인덱스] */
function readRegExpCall(tokens: Token[], i: number): [Pattern, number] | null {
  const [n, name, open, src] = tokens.slice(i, i + 4);
  if (n?.kind !== "id" || n.value !== "new" || name?.kind !== "id" || name.value !== "RegExp") return null;
  if (!isPunct(open, "(") || src?.kind !== "str" || src.dynamic) return null;
  let j = i + 4;
  let flags = "";
  let doneAt = src.end;
  if (isPunct(tokens[j], ",") && tokens[j + 1]?.kind === "str") {
    const flagToken = tokens[j + 1] as Extract<Token, { kind: "str" }>;
    flags = flagToken.value;
    doneAt = flagToken.end;
    j += 2;
  }
  if (!isPunct(tokens[j], ")")) return null;
  return [{ source: src.value, flags, sourceStart: src.start + 1, sourceEnd: src.end - 1, doneAt }, j + 1];
}

function reToPattern(t: Extract<Token, { kind: "re" }>): Pattern {
  return {
    source: t.source,
    flags: t.flags,
    sourceStart: t.start + 1,
    sourceEnd: t.start + 1 + t.source.length,
    doneAt: t.end,
  };
}

/** 주석을 공백으로 지운 코드 — 위치는 표시문과 같다 */
export function codeWithoutComments(chars: HighlightChar[]): string {
  return chars.map((c) => (c.tone === "comment" && c.char !== "\n" ? " " : c.char)).join("");
}

export function extractRegexCases(code: string): RegexCase[] {
  const tokens = tokenize(code);
  const strings = new Map<string, string>();
  const patterns = new Map<string, Pattern>();
  const cases: RegexCase[] = [];

  // 값 하나를 읽는다: 문자열 / 정규식 / new RegExp(...) / 변수
  const readValue = (i: number): { str?: string; pattern?: Pattern; next: number } | null => {
    const t = tokens[i];
    if (!t) return null;
    if (t.kind === "str") return t.dynamic ? null : { str: t.value, next: i + 1 };
    if (t.kind === "re") return { pattern: reToPattern(t), next: i + 1 };
    const call = readRegExpCall(tokens, i);
    if (call) return { pattern: call[0], next: call[1] };
    if (t.kind === "id") {
      if (strings.has(t.value)) return { str: strings.get(t.value), next: i + 1 };
      if (patterns.has(t.value)) return { pattern: patterns.get(t.value), next: i + 1 };
    }
    return null;
  };

  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i];
    // var name = '...' | /.../ | new RegExp(...)
    if (t.kind === "id" && ["var", "let", "const"].includes(t.value)) {
      const name = tokens[i + 1];
      if (name?.kind === "id" && isPunct(tokens[i + 2], "=")) {
        const value = readValue(i + 3);
        if (value?.str !== undefined) strings.set(name.value, value.str);
        if (value?.pattern) patterns.set(name.value, value.pattern);
      }
      continue;
    }
    const receiver = readValue(i);
    if (!receiver) continue;
    const dot = tokens[receiver.next];
    const method = tokens[receiver.next + 1];
    if (!isPunct(dot, ".") || method?.kind !== "id" || !isPunct(tokens[receiver.next + 2], "(")) continue;
    const arg = readValue(receiver.next + 3);
    if (!arg) continue;

    if (receiver.pattern && REGEX_METHODS.has(method.value) && arg.str !== undefined) {
      cases.push({ subject: arg.str, method: method.value, replacement: null, ...receiver.pattern });
    } else if (receiver.str !== undefined && STRING_METHODS.has(method.value) && arg.pattern) {
      let replacement: string | null = null;
      const comma = tokens[arg.next];
      const rep = tokens[arg.next + 1];
      if (isPunct(comma, ",") && rep?.kind === "str" && !rep.dynamic) replacement = rep.value;
      cases.push({ subject: receiver.str, method: method.value, replacement, ...arg.pattern });
    }
  }
  return cases;
}

// —— 일치 계산 ——

export type MatchSpan = { start: number; end: number; group: number };

export type RegexResult = {
  /** 일치 구간 (group 0 = 전체 일치, 1.. = 캡처 그룹) */
  spans: MatchSpan[];
  matchCount: number;
  /** 화면에 붙일 결과 요약 */
  summary: string;
};

export function compile(source: string, flags: string): RegExp | null {
  try {
    // d: 그룹 위치(indices)를 받으려고 붙인다
    return new RegExp(source, flags.includes("d") ? flags : `${flags}d`);
  } catch {
    return null;
  }
}

const show = (value: unknown) => JSON.stringify(value);

export function runCase(c: Pick<RegexCase, "subject" | "method" | "replacement">, re: RegExp): RegexResult {
  const global = re.flags.includes("g");
  const all = global ? [...c.subject.matchAll(re)] : [re.exec(c.subject)].filter((m): m is RegExpExecArray => !!m);
  const spans: MatchSpan[] = [];
  for (const m of all) {
    const indices = (m as RegExpExecArray & { indices?: [number, number][] }).indices;
    if (!indices) continue;
    indices.forEach((range, group) => {
      if (range && range[1] > range[0]) spans.push({ start: range[0], end: range[1], group });
    });
  }
  const plain = new RegExp(re.source, re.flags.replace("d", ""));
  let summary: string;
  switch (c.method) {
    case "test":
      summary = String(plain.test(c.subject));
      break;
    case "replace":
    case "replaceAll":
      summary = c.replacement === null ? `일치 ${all.length}개` : `→ ${show(c.subject.replace(plain, c.replacement))}`;
      break;
    case "search":
      summary = `위치 ${c.subject.search(plain)}`;
      break;
    case "split":
      summary = `→ ${show(c.subject.split(plain))}`;
      break;
    default:
      summary = all.length === 0 ? "일치 없음" : global ? `일치 ${all.length}개` : `→ ${show(all[0][0])}`;
  }
  return { spans, matchCount: all.length, summary };
}

export type Segment = { text: string; group: number | null };

/** 대상 문자열을 같은 색 구간으로 나눈다 (안쪽 그룹이 바깥 일치보다 우선) */
export function segmentSubject(subject: string, spans: MatchSpan[]): Segment[] {
  const level: (number | null)[] = new Array(subject.length).fill(null);
  const sorted = [...spans].sort((a, b) => a.group - b.group);
  for (const span of sorted) {
    for (let i = span.start; i < span.end; i += 1) level[i] = span.group;
  }
  const segments: Segment[] = [];
  for (let i = 0; i < subject.length; i += 1) {
    const last = segments[segments.length - 1];
    if (last && last.group === level[i]) last.text += subject[i];
    else segments.push({ text: subject[i], group: level[i] });
  }
  return segments;
}
