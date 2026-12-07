// SQL 예문의 표 보기를 생성 시점에 계산한다 — PGlite(실제 PostgreSQL을 WASM으로).
// 레슨의 sampleData로 작은 DB를 만들고 각 파트의 쿼리를 실제로 돌린다.
//  - SELECT / WITH: 원본 테이블들 + 결과. 테이블 하나에 WHERE면 걸린 행을 표시
//  - UPDATE / DELETE / INSERT (트랜잭션 포함): 바뀌는 테이블의 전 → 후. 바뀐 행·지워진 행을 표시.
//    RETURNING이 있으면 돌려받은 행도 결과로 붙인다
// 브라우저에는 엔진을 싣지 않는다 — 결과만 생성물에 들어간다.

import { PGlite } from '@electric-sql/pglite';

const stripComments = (sql) => sql.replace(/--.*$/gm, '').trim();

/** @type {PGlite | null} */
let shared = null;
async function engine() {
  if (!shared) shared = await PGlite.create();
  return shared;
}

const JSON_TYPES = new Set([114, 3802]);

/** 화면에 보일 값: jsonb는 JSON 원문("Seoul"처럼 따옴표까지), 날짜는 YYYY-MM-DD */
function cell(value, typeId) {
  if (value === null || value === undefined) return null;
  if (JSON_TYPES.has(typeId)) return JSON.stringify(value);
  if (value instanceof Date) {
    const iso = value.toISOString();
    return iso.endsWith('T00:00:00.000Z') ? iso.slice(0, 10) : iso.replace('.000Z', 'Z');
  }
  if (typeof value === 'bigint') return Number(value);
  return value;
}

async function rows(db, sql) {
  const result = await db.query(sql, [], { rowMode: 'array' });
  return {
    columns: result.fields.map((field) => field.name),
    rows: result.rows.map((row) => row.map((value, i) => cell(value, result.fields[i].dataTypeID))),
  };
}

async function tableNames(db) {
  const result = await db.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public'");
  return result.rows.map((row) => row.tablename);
}

/** 기본 키 컬럼 — 행을 알아보는 열쇠 (UPDATE 뒤에도 같은 행인지) */
async function primaryKey(db, name) {
  const result = await db.query(
    `SELECT a.attname FROM pg_index i
       JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY(i.indkey)
      WHERE i.indrelid = '${name}'::regclass AND i.indisprimary`,
  );
  return result.rows.map((row) => row.attname);
}

/** 표 하나의 모습. keys = 행마다 알아보는 값 (기본 키, 없으면 행 전체) */
async function snapshot(db, name) {
  const pk = await primaryKey(db, name);
  const order = pk.length ? pk.join(', ') : 'ctid';
  const { columns, rows: data } = await rows(db, `SELECT *, ctid::text AS __ctid FROM ${name} ORDER BY ${order}`);
  const body = data.map((row) => row.slice(0, -1));
  const keyOf = (row) => JSON.stringify(pk.length ? pk.map((col) => row[columns.indexOf(col)]) : row);
  return {
    columns: columns.slice(0, -1),
    rows: body,
    keys: body.map(keyOf),
    ctids: data.map((row) => row[row.length - 1]),
  };
}

const table = (title, snap, marked = [], tone = 'picked') => ({
  title,
  columns: snap.columns,
  rows: snap.rows,
  ...(marked.length ? { marked, tone } : {}),
});

/** 쿼리에 나오는 테이블 (FROM / JOIN 뒤) 중 DB에 있는 것, 나온 순서대로 */
async function referencedTables(db, sql) {
  const known = new Set((await tableNames(db)).map((name) => name.toLowerCase()));
  const found = [];
  for (const m of sql.matchAll(/\b(?:FROM|JOIN|UPDATE|INTO)\s+([A-Za-z_]\w*)/gi)) {
    const name = m[1].toLowerCase();
    if (known.has(name) && !found.includes(name)) found.push(name);
  }
  return found;
}

/** 테이블 하나에 WHERE만 있는 쿼리면 WHERE에 걸린 행 번호들 */
async function pickedRows(db, sql, name, snap) {
  if (/\bJOIN\b|\(\s*SELECT\b/i.test(sql)) return [];
  // 별칭(users u)이 있으면 ctid 앞에 붙인다. 키워드는 별칭이 아니다
  const from = new RegExp(
    `\\bFROM\\s+${name}(\\s+(?!(?:WHERE|GROUP|ORDER|LIMIT|FETCH|JOIN|INNER|LEFT|RIGHT|FULL)\\b)[A-Za-z_]\\w*)?`,
    'i',
  ).exec(sql);
  const where = /\bWHERE\b([\s\S]*?)(?=\bGROUP\s+BY\b|\bORDER\s+BY\b|\bHAVING\b|\bLIMIT\b|\bFETCH\b|;|$)/i.exec(sql);
  if (!from || !where) return [];
  try {
    const alias = from[1] ? `${from[1].trim()}.` : '';
    const result = await db.query(`SELECT ${alias}ctid::text AS id FROM ${name}${from[1] ?? ''} WHERE ${where[1]}`);
    const ids = result.rows.map((row) => row.id);
    return snap.ctids.flatMap((ctid, index) => (ids.includes(ctid) ? [index] : []));
  } catch {
    return [];
  }
}

/** 문장을 하나씩 돌리고, RETURNING이 있는 문장의 돌려받은 행을 모은다 */
async function runMutation(db, sql) {
  const statements = sql.split(/;\s*(?:\n|$)/).map((item) => item.trim()).filter(Boolean);
  const returned = [];
  for (const statement of statements) {
    if (/\bRETURNING\b/i.test(statement)) returned.push(await rows(db, statement));
    else await db.exec(statement);
  }
  return returned;
}

/**
 * @returns {Promise<Map<string, object>>} part id → { kind, inputs, outputs }
 */
export async function buildSqlViews(doc) {
  const views = new Map();
  if (!doc.sampleData) return views;
  const db = await engine();
  for (const part of doc.parts ?? []) {
    const sql = stripComments(String(part.tableQuery ?? part.typing ?? ''));
    const isQuery = /^(SELECT|WITH)\b/i.test(sql);
    const isMutation = !isQuery && /\b(UPDATE|DELETE|INSERT)\b/i.test(sql) && !/\b(CREATE|ALTER|EXPLAIN)\b/i.test(sql);
    if (!isQuery && !isMutation) continue;

    // 파트마다 빈 DB에서 시작한다
    await db.exec('DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public;');
    try {
      await db.exec(String(doc.sampleData));
      const names = await referencedTables(db, sql);
      if (isQuery) {
        const inputs = [];
        for (const name of names) {
          const snap = await snapshot(db, name);
          inputs.push(table(name, snap, names.length === 1 ? await pickedRows(db, sql, name, snap) : []));
        }
        const result = await rows(db, sql.replace(/;\s*$/, ''));
        views.set(part.id, { kind: 'query', inputs, outputs: [{ title: '결과', ...result }] });
      } else {
        const before = [];
        for (const name of names) before.push(await snapshot(db, name));
        const returned = await runMutation(db, sql);
        const inputs = [];
        const outputs = [];
        for (const [i, name] of names.entries()) {
          const after = await snapshot(db, name);
          const prev = before[i];
          // 전: 사라질 행 / 후: 바뀌거나 새로 생긴 행 (기본 키로 같은 행을 알아본다)
          const removed = prev.keys.flatMap((key, index) => (after.keys.includes(key) ? [] : [index]));
          const changed = after.keys.flatMap((key, index) => {
            const old = prev.keys.indexOf(key);
            return old < 0 || JSON.stringify(prev.rows[old]) !== JSON.stringify(after.rows[index]) ? [index] : [];
          });
          inputs.push(table(`${name} (전)`, prev, removed, 'removed'));
          outputs.push(table(`${name} (후)`, after, changed, 'changed'));
        }
        for (const result of returned) outputs.push({ title: 'RETURNING 결과', ...result });
        views.set(part.id, { kind: 'mutation', inputs, outputs });
      }
    } catch (error) {
      // 표로 보여 줄 수 없는 문장(이미 있는 행 INSERT 등)은 건너뛴다
      if (part.tableQuery) throw new Error(`${part.id}: tableQuery 실행 실패 — ${error.message}`);
    }
  }
  return views;
}

export async function closeSqlEngine() {
  if (shared) await shared.close();
  shared = null;
}
