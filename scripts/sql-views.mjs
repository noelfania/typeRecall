// SQL 예문의 표 보기를 생성 시점에 계산한다 (Node 내장 SQLite).
// 레슨의 sampleData로 작은 DB를 만들고 각 파트의 쿼리를 실제로 돌린다.
//  - SELECT / WITH: 원본 테이블들 + 결과. 테이블 하나에 WHERE면 걸린 행을 표시
//  - UPDATE / DELETE / INSERT (트랜잭션 포함): 바뀌는 테이블의 전 → 후. 바뀐 행·지워진 행을 표시
// SQLite에서 안 되는 문법(FETCH FIRST 등)은 파트의 tableQuery로 같은 뜻의 쿼리를 준다.

import { DatabaseSync } from 'node:sqlite';

const stripComments = (sql) => sql.replace(/--.*$/gm, '').trim();

function tableNames(db) {
  return db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
    .all()
    .map((row) => row.name);
}

function snapshot(db, name) {
  const columns = db.prepare(`PRAGMA table_info(${name})`).all().map((col) => col.name);
  const rows = db.prepare(`SELECT rowid AS __rowid, * FROM ${name} ORDER BY rowid`).all();
  return {
    columns,
    rowids: rows.map((row) => row.__rowid),
    rows: rows.map((row) => columns.map((col) => row[col] ?? null)),
  };
}

const table = (title, snap, marked = [], tone = 'picked') => ({
  title,
  columns: snap.columns,
  rows: snap.rows,
  ...(marked.length ? { marked, tone } : {}),
});

/** 쿼리에 나오는 테이블 (FROM / JOIN 뒤) 중 DB에 있는 것, 나온 순서대로 */
function referencedTables(db, sql) {
  const known = new Set(tableNames(db).map((name) => name.toLowerCase()));
  const found = [];
  for (const m of sql.matchAll(/\b(?:FROM|JOIN|UPDATE|INTO)\s+([A-Za-z_]\w*)/gi)) {
    const name = m[1].toLowerCase();
    if (known.has(name) && !found.includes(name)) found.push(name);
  }
  return found;
}

/** 테이블 하나에 WHERE만 있는 쿼리면 WHERE에 걸린 행 번호들 */
function pickedRows(db, sql, name, snap) {
  if (/\bJOIN\b|\(\s*SELECT\b/i.test(sql)) return [];
  // 별칭(users u)이 있으면 rowid 앞에 붙인다. 키워드는 별칭이 아니다
  const from = new RegExp(
    `\\bFROM\\s+${name}(\\s+(?!(?:WHERE|GROUP|ORDER|LIMIT|FETCH|JOIN|INNER|LEFT|RIGHT|FULL)\\b)[A-Za-z_]\\w*)?`,
    'i',
  ).exec(sql);
  const where = /\bWHERE\b([\s\S]*?)(?=\bGROUP\s+BY\b|\bORDER\s+BY\b|\bHAVING\b|\bLIMIT\b|\bFETCH\b|;|$)/i.exec(sql);
  if (!from || !where) return [];
  try {
    const ids = db
      .prepare(`SELECT ${from[1] ? `${from[1].trim()}.` : ''}rowid AS id FROM ${name}${from[1] ?? ''} WHERE ${where[1]}`)
      .all()
      .map((row) => row.id);
    return snap.rowids.flatMap((rowid, index) => (ids.includes(rowid) ? [index] : []));
  } catch {
    return [];
  }
}

function queryResult(db, sql) {
  const statement = db.prepare(sql.replace(/;\s*$/, ''));
  const columns = statement.columns().map((col) => col.name);
  const rows = statement.all().map((row) => columns.map((col) => row[col] ?? null));
  return { title: '결과', columns, rows };
}

/**
 * @returns {Map<string, object>} part id → { kind, inputs, outputs }
 */
export function buildSqlViews(doc) {
  const views = new Map();
  if (!doc.sampleData) return views;
  for (const part of doc.parts ?? []) {
    const sql = stripComments(String(part.tableQuery ?? part.typing ?? ''));
    const isQuery = /^(SELECT|WITH)\b/i.test(sql);
    const isMutation = !isQuery && /\b(UPDATE|DELETE|INSERT)\b/i.test(sql) && !/\b(CREATE|ALTER|EXPLAIN)\b/i.test(sql);
    if (!isQuery && !isMutation) continue;

    const db = new DatabaseSync(':memory:');
    try {
      db.exec(String(doc.sampleData));
      const names = referencedTables(db, sql);
      if (isQuery) {
        const inputs = names.map((name) => {
          const snap = snapshot(db, name);
          return table(name, snap, names.length === 1 ? pickedRows(db, sql, name, snap) : []);
        });
        views.set(part.id, { kind: 'query', inputs, outputs: [queryResult(db, sql)] });
      } else {
        const before = names.map((name) => snapshot(db, name));
        db.exec(sql);
        const inputs = [];
        const outputs = [];
        names.forEach((name, i) => {
          const after = snapshot(db, name);
          const prev = before[i];
          // 전: 사라질 행 / 후: 바뀌거나 새로 생긴 행
          const removed = prev.rowids.flatMap((id, index) => (after.rowids.includes(id) ? [] : [index]));
          const changed = after.rowids.flatMap((id, index) => {
            const old = prev.rowids.indexOf(id);
            return old < 0 || JSON.stringify(prev.rows[old]) !== JSON.stringify(after.rows[index]) ? [index] : [];
          });
          inputs.push(table(`${name} (전)`, prev, removed, 'removed'));
          outputs.push(table(`${name} (후)`, after, changed, 'changed'));
        });
        views.set(part.id, { kind: 'mutation', inputs, outputs });
      }
    } catch (error) {
      // 표로 보여 줄 수 없는 문장(이미 있는 행 INSERT 등)은 건너뛴다
      if (part.tableQuery) throw new Error(`${part.id}: tableQuery 실행 실패 — ${error.message}`);
    } finally {
      db.close();
    }
  }
  return views;
}
