// SQL 표 보기 — 생성 시점에 샘플 DB로 쿼리를 돌린 결과 (scripts/sql-views.mjs)
export type SqlCell = string | number | null;

export type SqlTable = {
  title: string;
  columns: string[];
  rows: SqlCell[][];
  /** 표시할 행 번호: picked = WHERE에 걸린 행, removed = 지워질 행, changed = 바뀌거나 생긴 행 */
  marked?: number[];
  tone?: "picked" | "removed" | "changed";
};

export type SqlView = {
  /** query = 원본 테이블 → 결과, mutation = 전 → 후 */
  kind: "query" | "mutation";
  inputs: SqlTable[];
  outputs: SqlTable[];
};
