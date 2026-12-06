// 셸 텍스트 처리 예시 (입력 → 단계별 출력)
// 화면: 다음 단계가 무엇을 고르는지(grep 패턴·sed 찾을 말)를 앞 칸에서 칠한다
// 검사: 손으로 적은 출력이 실제 명령 결과와 같은지 흉내 내 확인한다

export type ShellIo = {
  input: { label: string; text: string };
  steps: { cmd: string; text: string; note?: string }[];
};

export type ShellStep =
  | { kind: "grep"; pattern: RegExp }
  | { kind: "sed"; find: RegExp; replace: string }
  | { kind: "sort"; numeric: boolean; reverse: boolean }
  | { kind: "uniq-c" }
  | { kind: "head"; count: number }
  | { kind: "unknown" };

/** 따옴표를 존중해 셸 단어로 나눈다 */
function shellWords(cmd: string): string[] {
  const words: string[] = [];
  const re = /'([^']*)'|"((?:[^"\\]|\\.)*)"|(\S+)/g;
  for (const m of cmd.matchAll(re)) words.push(m[1] ?? m[2]?.replace(/\\(.)/g, "$1") ?? m[3]);
  return words;
}

// grep은 기본 정규식(BRE) — 예시에 쓰는 범위(. 와 글자)에서는 JS 정규식과 같다
const toRegExp = (pattern: string, flags = "") => new RegExp(pattern.replace(/\\([(){}|+?])/g, "$1"), flags);

export function parseStep(cmd: string): ShellStep {
  const [name, ...args] = shellWords(cmd);
  const plain = args.filter((arg) => !arg.startsWith("-"));
  const opts = args.filter((arg) => arg.startsWith("-")).join("");
  if (name === "grep" && plain[0]) return { kind: "grep", pattern: toRegExp(plain[0]) };
  if (name === "sed") {
    const m = /^s\/((?:[^/\\]|\\.)*)\/((?:[^/\\]|\\.)*)\/(g?)$/.exec(plain[0] ?? "");
    if (m) return { kind: "sed", find: toRegExp(m[1], m[3]), replace: m[2] };
  }
  if (name === "sort") return { kind: "sort", numeric: opts.includes("n"), reverse: opts.includes("r") };
  if (name === "uniq" && opts.includes("c")) return { kind: "uniq-c" };
  if (name === "head") {
    const n = args.indexOf("-n");
    return { kind: "head", count: n >= 0 ? Number(args[n + 1]) : 10 };
  }
  return { kind: "unknown" };
}

const byteCompare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** 단계 하나를 흉내 낸다 (검사용). 흉내 낼 수 없으면 null */
export function simulate(step: ShellStep, lines: string[]): string[] | null {
  switch (step.kind) {
    case "grep":
      return lines.filter((line) => step.pattern.test(line));
    case "sed":
      return lines.map((line) => line.replace(step.find, step.replace));
    case "sort": {
      const sorted = [...lines].sort((a, b) => {
        // GNU sort: -n 값이 같으면 줄 전체로 다시 비교 (-r이면 그것도 뒤집힌다)
        const diff = step.numeric ? parseFloat(a) - parseFloat(b) || byteCompare(a, b) : byteCompare(a, b);
        return step.reverse ? -diff : diff;
      });
      return sorted;
    }
    case "uniq-c": {
      const out: string[] = [];
      let prev: string | null = null;
      let count = 0;
      for (const line of [...lines, "\u0000end"]) {
        if (line === prev) {
          count += 1;
          continue;
        }
        if (prev !== null) out.push(`${String(count).padStart(7)} ${prev}`);
        prev = line;
        count = 1;
      }
      return out;
    }
    case "head":
      return lines.slice(0, step.count);
    default:
      return null;
  }
}

export type MarkedLine = { segments: { text: string; hit: boolean }[]; picked: boolean };

/** 다음 단계가 고르는 부분을 칠한 줄들 — grep은 걸린 줄과 글자, sed는 바뀔 글자 */
export function markForNext(text: string, next: ShellStep | null): MarkedLine[] {
  return text.split("\n").map((line) => {
    const pattern = next?.kind === "grep" ? next.pattern : next?.kind === "sed" ? next.find : null;
    if (!pattern) return { segments: [{ text: line, hit: false }], picked: false };
    const global = new RegExp(pattern.source, "g");
    const segments: { text: string; hit: boolean }[] = [];
    let last = 0;
    for (const m of line.matchAll(global)) {
      if (m[0].length === 0) continue;
      if (m.index! > last) segments.push({ text: line.slice(last, m.index), hit: false });
      segments.push({ text: m[0], hit: true });
      last = m.index! + m[0].length;
    }
    if (last < line.length) segments.push({ text: line.slice(last), hit: false });
    const picked = segments.some((segment) => segment.hit);
    return { segments: segments.length ? segments : [{ text: "", hit: false }], picked };
  });
}
