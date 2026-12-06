// 엑셀 수식 미니 계산기 — 예문에 나오는 함수만 (MATCH INDEX COUNTIF IF SUM XLOOKUP VLOOKUP IFERROR, & + - 비교)
// 수식 속 참조(A2:A100, 표[열], 시트!A:B)를 위치와 함께 뽑아 시트에 같은 색으로 칠할 때도 쓴다

export type CellValue = string | number | null;

export type SheetData = {
  name: string;
  /** 1행부터. null = 빈 칸 */
  rows: CellValue[][];
  /** 표 이름 → 범위 (첫 행이 머리글) */
  tables?: Record<string, string>;
};

export type SheetSpec = {
  /** 첫 시트가 수식이 들어가는 시트 */
  sheets: SheetData[];
  /** 수식 칸 (fill이 있으면 첫 칸) */
  formulaCell: string;
  /** 수식을 아래로 채운 범위 (C2:C4) — 상대 참조가 행마다 내려간다 */
  fill?: string;
  /** 칸마다 기대 결과 (검사용) */
  expect: CellValue[];
};

type ErrorValue = { error: string };
type Scalar = string | number | boolean | null | ErrorValue;
type Value = Scalar | Scalar[][];

export type Area = { sheet: string; top: number; left: number; bottom: number; right: number };

export type FormulaRef = {
  text: string;
  start: number;
  end: number;
  /** 시트에서 칠할 영역 (화면에 보이는 데이터 범위로 잘림) */
  area: Area | null;
};

// —— 주소 ——

const colIndex = (letters: string) => [...letters].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
export const colName = (index: number) => {
  let n = index + 1;
  let out = "";
  while (n > 0) {
    const r = (n - 1) % 26;
    out = String.fromCharCode(65 + r) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
};

export function parseCell(addr: string): { row: number; col: number } {
  const m = /^\$?([A-Z]{1,3})\$?(\d+)$/.exec(addr);
  if (!m) throw new Error(`bad cell ${addr}`);
  return { row: Number(m[2]) - 1, col: colIndex(m[1]) };
}

function parseArea(sheet: SheetData, text: string): Area {
  const [a, b = a] = text.split(":");
  if (/^[A-Z]+$/.test(a)) {
    return { sheet: sheet.name, top: 0, bottom: Math.max(0, sheet.rows.length - 1), left: colIndex(a), right: colIndex(b) };
  }
  const p = parseCell(a);
  const q = parseCell(b);
  return { sheet: sheet.name, top: p.row, left: p.col, bottom: q.row, right: q.col };
}

// —— 토큰 ——

type Token =
  | { t: "num"; v: number; s: number; e: number }
  | { t: "str"; v: string; s: number; e: number }
  | { t: "ref"; v: string; sheet: string | null; s: number; e: number }
  | { t: "table"; table: string; column: string; s: number; e: number }
  | { t: "fn"; v: string; s: number; e: number }
  | { t: "bool"; v: boolean; s: number; e: number }
  | { t: "op"; v: string; s: number; e: number };

const NAME = "[A-Za-z_\\u3131-\\uD7A3][\\w.\\u3131-\\uD7A3]*";
const CELLREF = "\\$?[A-Z]{1,3}\\$?\\d+(?::\\$?[A-Z]{1,3}\\$?\\d+)?|[A-Z]{1,3}:[A-Z]{1,3}";

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const rest = () => src.slice(i);
  while (i < src.length) {
    if (/\s/.test(src[i])) {
      i += 1;
      continue;
    }
    let m: RegExpExecArray | null;
    if ((m = /^"((?:[^"]|"")*)"/.exec(rest()))) {
      tokens.push({ t: "str", v: m[1].replace(/""/g, '"'), s: i, e: i + m[0].length });
    } else if ((m = /^\d+(\.\d+)?/.exec(rest()))) {
      tokens.push({ t: "num", v: Number(m[0]), s: i, e: i + m[0].length });
    } else if ((m = new RegExp(`^(${NAME})\\[([^\\]]+)\\]`).exec(rest()))) {
      tokens.push({ t: "table", table: m[1], column: m[2], s: i, e: i + m[0].length });
    } else if ((m = new RegExp(`^(${NAME})!(${CELLREF})`).exec(rest()))) {
      tokens.push({ t: "ref", v: m[2], sheet: m[1], s: i, e: i + m[0].length });
    } else if ((m = new RegExp(`^(${CELLREF})(?![\\w(])`).exec(rest()))) {
      tokens.push({ t: "ref", v: m[1], sheet: null, s: i, e: i + m[0].length });
    } else if ((m = /^(TRUE|FALSE)(?![\w(])/.exec(rest()))) {
      tokens.push({ t: "bool", v: m[1] === "TRUE", s: i, e: i + m[0].length });
    } else if ((m = new RegExp(`^(${NAME})(?=\\()`).exec(rest()))) {
      tokens.push({ t: "fn", v: m[1].toUpperCase(), s: i, e: i + m[0].length });
    } else if ((m = /^(<>|>=|<=|[-+*/&=<>(),{};])/.exec(rest()))) {
      tokens.push({ t: "op", v: m[1], s: i, e: i + m[0].length });
    } else {
      throw new Error(`수식을 읽을 수 없음: ${rest()}`);
    }
    i += m[0].length;
  }
  return tokens;
}

// —— 참조 위치 (화면 색칠용) ——

export function findSheet(spec: SheetSpec, name: string | null): SheetData | undefined {
  return name ? spec.sheets.find((s) => s.name === name) : spec.sheets[0];
}

function tableArea(spec: SheetSpec, table: string, column: string): Area | null {
  for (const sheet of spec.sheets) {
    const range = sheet.tables?.[table];
    if (!range) continue;
    const area = parseArea(sheet, range);
    const header = sheet.rows[area.top] ?? [];
    for (let c = area.left; c <= area.right; c += 1) {
      if (String(header[c] ?? "") === column) return { sheet: sheet.name, top: area.top + 1, bottom: area.bottom, left: c, right: c };
    }
  }
  return null;
}

/** 화면에 있는 데이터까지만 (A2:A100 → A2:A6) */
function clip(spec: SheetSpec, area: Area): Area {
  const sheet = findSheet(spec, area.sheet) ?? spec.sheets[0];
  return { ...area, bottom: Math.min(area.bottom, Math.max(area.top, sheet.rows.length - 1)) };
}

/** 수식 속 참조들 — 나온 순서대로 (색 번호 = 순서) */
export function formulaRefs(spec: SheetSpec, formula: string): FormulaRef[] {
  const refs: FormulaRef[] = [];
  for (const token of tokenize(formula)) {
    if (token.t === "ref") {
      const sheet = findSheet(spec, token.sheet);
      refs.push({ text: formula.slice(token.s, token.e), start: token.s, end: token.e, area: sheet ? clip(spec, parseArea(sheet, token.v)) : null });
    } else if (token.t === "table") {
      const area = tableArea(spec, token.table, token.column);
      refs.push({ text: formula.slice(token.s, token.e), start: token.s, end: token.e, area });
    }
  }
  return refs;
}

// —— 계산 ——

const NA: ErrorValue = { error: "#N/A" };
const isError = (v: unknown): v is ErrorValue => typeof v === "object" && v !== null && !Array.isArray(v) && "error" in v;

function flat(v: Value): Scalar[] {
  return Array.isArray(v) ? v.flat() : [v];
}

function scalar(v: Value): Scalar {
  return Array.isArray(v) ? (v[0]?.[0] ?? null) : v;
}

function same(a: Scalar, b: Scalar) {
  if (typeof a === "string" && typeof b === "string") return a.toLowerCase() === b.toLowerCase();
  return (a ?? "") === (b ?? "");
}

const num = (v: Scalar) => (typeof v === "number" ? v : typeof v === "boolean" ? Number(v) : Number(v ?? 0) || 0);
const text = (v: Scalar) => (v === null ? "" : typeof v === "boolean" ? (v ? "TRUE" : "FALSE") : String(v));

type Ctx = { spec: SheetSpec; rowOffset: number };

function readArea(ctx: Ctx, area: Area): Scalar[][] {
  const sheet = findSheet(ctx.spec, area.sheet)!;
  const bottom = Math.min(area.bottom, sheet.rows.length - 1);
  const out: Scalar[][] = [];
  for (let r = area.top; r <= bottom; r += 1) {
    const row: Scalar[] = [];
    for (let c = area.left; c <= area.right; c += 1) row.push(sheet.rows[r]?.[c] ?? null);
    out.push(row);
  }
  return out;
}

/** 수식을 아래로 채우면 $ 없는 행 번호가 내려간다 */
function shiftRef(ref: string, offset: number) {
  return ref.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)/g, (_, d1, col, d2, row) => `${d1}${col}${d2}${d2 ? row : Number(row) + offset}`);
}

function call(name: string, args: Value[]): Value {
  switch (name) {
    case "MATCH": {
      const index = flat(args[1]).findIndex((v) => same(v, scalar(args[0])));
      return index < 0 ? NA : index + 1;
    }
    case "INDEX": {
      const area = Array.isArray(args[0]) ? args[0] : [[args[0]]];
      if (isError(scalar(args[1]))) return scalar(args[1]);
      const r = num(scalar(args[1]));
      const c = args[2] === undefined ? 1 : num(scalar(args[2]));
      // 한 행짜리 범위는 두 번째 인자가 열 위치
      if (area.length === 1 && args[2] === undefined) return area[0][r - 1] ?? { error: "#REF!" };
      return area[r - 1]?.[c - 1] ?? { error: "#REF!" };
    }
    case "COUNTIF": {
      const cells = flat(args[0]);
      const count = (crit: Scalar) => cells.filter((v) => same(v, crit)).length;
      return Array.isArray(args[1]) ? args[1].map((row) => row.map(count)) : count(scalar(args[1]));
    }
    case "SUM":
      return args.flatMap(flat).reduce<number>((sum, v) => sum + (typeof v === "number" ? v : 0), 0);
    case "IF": {
      const cond = scalar(args[0]);
      if (isError(cond)) return cond;
      return (typeof cond === "boolean" ? cond : num(cond) !== 0) ? scalar(args[1]) : args[2] === undefined ? false : scalar(args[2]);
    }
    case "IFERROR":
      return isError(scalar(args[0])) ? scalar(args[1]) : scalar(args[0]);
    case "XLOOKUP": {
      const index = flat(args[1]).findIndex((v) => same(v, scalar(args[0])));
      if (index < 0) return args[3] === undefined ? NA : scalar(args[3]);
      return flat(args[2])[index] ?? NA;
    }
    case "VLOOKUP": {
      const area = Array.isArray(args[1]) ? args[1] : [[args[1]]];
      const row = area.find((r) => same(r[0], scalar(args[0])));
      return row ? (row[num(scalar(args[2])) - 1] ?? { error: "#REF!" }) : NA;
    }
    default:
      return { error: "#NAME?" };
  }
}

function evaluateTokens(tokens: Token[], ctx: Ctx): Value {
  let pos = 0;
  const peek = () => tokens[pos];
  const isOp = (v: string) => peek()?.t === "op" && (peek() as { v: string }).v === v;
  const expect = (v: string) => {
    if (!isOp(v)) throw new Error(`'${v}' 필요`);
    pos += 1;
  };

  const primary = (): Value => {
    const tok = tokens[pos++];
    if (!tok) throw new Error("수식이 끝남");
    switch (tok.t) {
      case "num":
      case "str":
      case "bool":
        return tok.v;
      case "ref": {
        const sheet = findSheet(ctx.spec, tok.sheet);
        if (!sheet) return { error: "#REF!" };
        const area = parseArea(sheet, shiftRef(tok.v, ctx.rowOffset));
        const cells = readArea(ctx, area);
        return tok.v.includes(":") ? cells : (cells[0]?.[0] ?? null);
      }
      case "table": {
        const area = tableArea(ctx.spec, tok.table, tok.column);
        return area ? readArea(ctx, area) : { error: "#REF!" };
      }
      case "fn": {
        expect("(");
        const args: Value[] = [];
        if (!isOp(")")) {
          args.push(comparison());
          while (isOp(",")) {
            pos += 1;
            args.push(comparison());
          }
        }
        expect(")");
        return call(tok.v, args);
      }
      case "op":
        if (tok.v === "(") {
          const v = comparison();
          expect(")");
          return v;
        }
        if (tok.v === "{") {
          const row: Scalar[] = [scalar(comparison())];
          while (isOp(",")) {
            pos += 1;
            row.push(scalar(comparison()));
          }
          expect("}");
          return [row];
        }
        if (tok.v === "-") return -num(scalar(primary()));
        throw new Error(`예상 밖 '${tok.v}'`);
    }
  };

  const binary = (next: () => Value, ops: string[], apply: (op: string, a: Scalar, b: Scalar) => Scalar) => (): Value => {
    let left = next();
    while (peek()?.t === "op" && ops.includes((peek() as { v: string }).v)) {
      const op = (tokens[pos++] as { v: string }).v;
      const right = next();
      const a = scalar(left);
      const b = scalar(right);
      left = isError(a) ? a : isError(b) ? b : apply(op, a, b);
    }
    return left;
  };

  const term = binary(primary, ["*", "/"], (op, a, b) => (op === "*" ? num(a) * num(b) : num(a) / num(b)));
  const sum = binary(term, ["+", "-"], (op, a, b) => (op === "+" ? num(a) + num(b) : num(a) - num(b)));
  const concat = binary(sum, ["&"], (_, a, b) => text(a) + text(b));
  const comparison = binary(concat, ["=", "<>", ">", "<", ">=", "<="], (op, a, b) => {
    const [x, y] = typeof a === "number" || typeof b === "number" ? [num(a), num(b)] : [text(a), text(b)];
    return { "=": x === y, "<>": x !== y, ">": x > y, "<": x < y, ">=": x >= y, "<=": x <= y }[op] ?? false;
  });

  const value = comparison();
  if (pos < tokens.length) throw new Error("수식 뒤에 남은 글자");
  return value;
}

/** 수식 결과 (칸 하나). 채우기 범위의 n번째 칸이면 rowOffset = n */
export function evaluateFormula(spec: SheetSpec, formula: string, rowOffset = 0): CellValue {
  const value = scalar(evaluateTokens(tokenize(formula.replace(/^=/, "")), { spec, rowOffset }));
  if (isError(value)) return value.error;
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  return value;
}

/** 결과가 들어가는 칸들 (fill이 없으면 formulaCell 하나) */
export function resultCells(spec: SheetSpec): { row: number; col: number }[] {
  if (!spec.fill) return [parseCell(spec.formulaCell)];
  const [a, b] = spec.fill.split(":");
  const p = parseCell(a);
  const q = parseCell(b ?? a);
  const cells = [];
  for (let r = p.row; r <= q.row; r += 1) cells.push({ row: r, col: p.col });
  return cells;
}
