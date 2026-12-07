// assets/raw (정본) → src/generated/*.ts 생성
// syntax/* → languageLessons.ts
// knowledge/terms → lexiconLessons.ts
// knowledge/visual → visualLessons.ts
// knowledge/notes → noteLessons.ts
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { buildSqlViews, closeSqlEngine } from './sql-views.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rawDir = path.join(rootDir, 'assets', 'raw');
const outputDir = path.join(rootDir, 'src', 'generated');

/** 레슨 파일명 정렬 = 좌측 네비 순서 (P01, P02, ...) */
async function collectYamlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => entry.isFile() && /\.ya?ml$/i.test(entry.name))
    .map((entry) => path.join(entry.parentPath ?? entry.path, entry.name))
    .sort((left, right) => left.localeCompare(right, 'en'));
}

async function readYaml(filePath) {
  return parse(await readFile(filePath, 'utf8'));
}

function relPath(filePath) {
  return path.relative(rootDir, filePath).replace(/\\/g, '/');
}

// ---- syntax → languageLessons ----

// 어떤 언어의 라이브러리·프레임워크·방언·도구는 그 언어 트랙 아래 소제목(section)으로 묶는다
const TRACK_PARENT = {
  typescript: 'javascript',
  react: 'javascript',
  lodash: 'javascript',
  yup: 'javascript',
  'regex-for-javascript': 'javascript',
  'spring-boot': 'java',
  gradle: 'java',
};
const SECTION_LABEL = { 'regex-for-javascript': 'RegEx' };
// SQL은 PostgreSQL 하나로 배운다 — RETURNING·ILIKE·upsert·jsonb도 본 레슨 안에 (표 보기도 실제 PostgreSQL로 계산)
const PARENT_LABEL = { javascript: 'JavaScript', sql: 'SQL (PostgreSQL)', java: 'Java' };

async function buildLanguageTracks() {
  const files = await collectYamlFiles(path.join(rawDir, 'syntax'));
  /** @type {Map<string, { id: string, label: string, lessons: object[] }>} */
  const trackMap = new Map();

  for (const file of files) {
    const doc = await readYaml(file);
    const ownTrackId = doc.track?.id ?? 'etc';
    const parentId = TRACK_PARENT[ownTrackId];
    const trackId = parentId ?? ownTrackId;
    const section = parentId ? (SECTION_LABEL[ownTrackId] ?? doc.track?.label ?? ownTrackId) : undefined;
    if (!trackMap.has(trackId)) {
      trackMap.set(trackId, {
        id: trackId,
        label: parentId ? PARENT_LABEL[parentId] : (doc.track?.label ?? trackId),
        folderName: trackId,
        lessons: [],
      });
    }
    // SQL 레슨: 샘플 DB로 각 파트의 쿼리를 돌려 표를 만든다
    const sqlViews = await buildSqlViews(doc);
    trackMap.get(trackId).lessons.push({
      id: doc.id,
      title: displayLessonTitle(doc.title),
      fileName: path.basename(file),
      sourcePath: relPath(file),
      language: doc.language ?? 'text',
      ...(section ? { section, sectionOrder: Object.keys(TRACK_PARENT).indexOf(ownTrackId) } : {}),
      parts: withPagePreviews(doc).map(({ part, preview }) => ({
        id: part.id,
        title: part.title,
        content: part.typing,
        displayContent: part.display,
        ...(preview ? { preview } : {}),
        ...(part.sketch ? { sketch: String(part.sketch).replace(/\s+$/, "") } : {}),
        ...(part.io ? { io: toShellIo(part.io) } : {}),
        ...(part.exchange ? { exchange: toHttpExchange(part.exchange) } : {}),
        ...(sqlViews.has(part.id) ? { sqlView: sqlViews.get(part.id) } : {}),
        ...(part.sheet ? { sheet: toSheetSpec(part.sheet) } : {}),
      })),
    });
  }

  for (const track of trackMap.values()) {
    // 부모 레슨 먼저, 그다음 TRACK_PARENT 순서로 소제목별 (각 묶음 안은 파일 순서)
    track.lessons = track.lessons
      .map((lesson, index) => ({ lesson, index }))
      .sort((a, b) => (a.lesson.sectionOrder ?? -1) - (b.lesson.sectionOrder ?? -1) || a.index - b.index)
      .map(({ lesson }) => {
        delete lesson.sectionOrder;
        return lesson;
      });
  }
  return [...trackMap.values()].sort((left, right) =>
    left.label.localeCompare(right.label, 'en'),
  );
}

// ---- knowledge/terms → lexiconLessons ----

const TOPIC_LABEL_MAP = {
  dev: '개발 용어',
  web: '웹 UX·UI',
  frontend: '프론트엔드',
  rest: 'REST',
  sql: 'SQL·DB',
  symbol: '기호·영문',
  architecture: '아키텍처',
  camera: '촬영',
};
const TOPIC_ORDER = [
  'architecture',
  'dev',
  'frontend',
  'web',
  'rest',
  'sql',
  'symbol',
  'camera',
];

async function buildLexiconTracks(drillsByTerm = new Map()) {
  const files = await collectYamlFiles(path.join(rawDir, 'knowledge', 'terms'));
  const trackMap = new Map();

  for (const file of files) {
    const doc = await readYaml(file);
    const topic = doc.topic ?? 'etc';
    if (!trackMap.has(topic)) {
      trackMap.set(topic, {
        id: `terms-${topic}`,
        label: TOPIC_LABEL_MAP[topic] ?? topic,
        folderName: topic,
        lessons: [],
      });
    }
    trackMap.get(topic).lessons.push({
      id: doc.id,
      title: doc.title,
      fileName: path.basename(file),
      sourcePath: relPath(file),
      parts: (doc.terms ?? []).map((term) => ({
        id: term.id,
        title: term.title,
        section: term.section ?? '',
        prompt: term.prompt,
        answer: term.answer,
        displayAnswer: term.answerDisplay ?? term.answer,
        aliases: term.aliases ?? [],
        example: term.example ? `예: ${term.example}` : '',
        ...(term.sketch ? { sketch: String(term.sketch).replace(/\s+$/, '') } : {}),
        ...(term.diagram ? { diagram: String(term.diagram).trim() } : {}),
        relatedDrills: drillsByTerm.get(term.id) ?? [],
      })),
    });
  }

  return [...trackMap.values()].sort((left, right) => {
    const li = TOPIC_ORDER.indexOf(left.folderName);
    const ri = TOPIC_ORDER.indexOf(right.folderName);
    return (li === -1 ? 99 : li) - (ri === -1 ? 99 : ri);
  });
}

// ---- knowledge/visual → visualLessons ----

const VISUAL_LESSON_LABEL_MAP = {
  'css-grid': 'Grid 레이아웃 실전',
  'css-selector': '셀렉터 실전',
};

/** P01.파일-탐색-검색 → 파일 탐색 검색 */
function displayLessonTitle(title) {
  return String(title ?? '')
    .replace(/^P\d+\./, '')
    .replace(/-/g, ' ')
    .trim();
}

// CSS 실시간 미리보기 스펙: 예제 HTML + 바탕 CSS (+ 선언만 칠 때 감쌀 선택자, 폭 슬라이더)
/**
 * 레슨 공용 화면(previewPage)을 쓰는 파트(preview.page: true)는
 * 앞서 친 파트들의 CSS가 이미 적용된 화면에서 시작한다 — 한 화면이 파트마다 완성되어 간다
 */
function withPagePreviews(doc) {
  const page = doc.previewPage;
  let stacked = String(page?.baseCss ?? "");
  return (doc.parts ?? []).map((part) => {
    if (!part.preview) return { part, preview: null };
    if (!part.preview.page) return { part, preview: toPreview(part.preview) };
    const preview = toPreview({ html: page.html, baseCss: stacked, resizable: part.preview.resizable });
    stacked += `
${part.typing}`;
    return { part, preview };
  });
}

/** 엑셀 예시 시트: 빈 칸은 null. 첫 시트에 수식이 들어간다 */
function toSheetSpec(sheet) {
  const cell = (value) => (value === undefined || value === null || value === '' ? null : value);
  return {
    sheets: sheet.sheets.map((s) => ({
      name: String(s.name),
      rows: (s.rows ?? []).map((row) => (row ?? []).map(cell)),
      ...(s.tables ? { tables: s.tables } : {}),
    })),
    formulaCell: String(sheet.formulaCell),
    ...(sheet.fill ? { fill: String(sheet.fill) } : {}),
    expect: (sheet.expect ?? []).map(cell),
  };
}

/** io.input은 파일(name) 또는 앞 명령(cmd)의 출력 */
function toHttpExchange(exchange) {
  const trim = (text) => String(text ?? '').replace(/\s+$/, '');
  return {
    server: trim(exchange.server),
    responses: exchange.responses.map((response) => ({
      when: (response.when ?? []).map(String),
      status: String(response.status),
      headers: Object.entries(response.headers ?? {}).map(([name, value]) => [name, String(value)]),
      ...(response.body !== undefined ? { body: trim(response.body) } : {}),
    })),
  };
}

function toShellIo(io) {
  const trim = (text) => String(text ?? '').replace(/\s+$/, '');
  return {
    input: {
      label: io.input.cmd ? `$ ${io.input.cmd}` : String(io.input.name),
      text: trim(io.input.text),
    },
    steps: io.steps.map((step) => ({
      cmd: String(step.cmd),
      text: trim(step.text),
      ...(step.note ? { note: String(step.note) } : {}),
    })),
  };
}

function toPreview(preview) {
  return {
    html: String(preview.html ?? ''),
    baseCss: String(preview.baseCss ?? ''),
    wrap: preview.wrap ? String(preview.wrap) : '',
    resizable: Boolean(preview.resizable),
  };
}

async function buildVisualTracks() {
  const visualRoot = path.join(rawDir, 'knowledge', 'visual');
  const files = (await collectYamlFiles(visualRoot)).filter(
    (file) => path.basename(file) === 'meta.yaml',
  );
  const lessonsBySlug = new Map();

  for (const file of files) {
    const meta = await readYaml(file);
    const folderSlug = path
      .relative(visualRoot, path.dirname(file))
      .split(path.sep)[0];
    if (!lessonsBySlug.has(folderSlug)) {
      lessonsBySlug.set(folderSlug, []);
    }

    const codeUnits = (meta.typingUnits ?? []).filter(
      (unit) => unit.kind === 'code-snippet',
    );
    const codeContents = codeUnits
      .map((unit) => String(unit.content ?? '').trim())
      .filter(Boolean);
    const caption = meta.caption?.ko ?? '';
    const content = codeContents.length > 0 ? codeContents.join('\n') : caption;

    lessonsBySlug.get(folderSlug).push({
      slug: meta.slug ?? path.basename(path.dirname(file)),
      part: {
        id: meta.id,
        title: meta.title?.ko ?? meta.slug ?? '섹션',
        content,
        displayContent: content,
        language: codeUnits[0]?.language ?? (codeContents.length > 0 ? 'css' : 'text'),
        ...(meta.preview ? { preview: toPreview(meta.preview) } : {}),
        caption,
        explanation: meta.explanation?.ko ?? '',
        displayCaptions: (meta.typingUnits ?? [])
          .filter((unit) => unit.kind === 'caption')
          .map((unit) => String(unit.content ?? '').trim())
          .filter(Boolean),
      },
    });
  }

  const lessons = [...lessonsBySlug.entries()]
    .sort(([left], [right]) => left.localeCompare(right, 'en'))
    .map(([slug, sections]) => ({
      id: `visual-${slug}`,
      title: VISUAL_LESSON_LABEL_MAP[slug] ?? slug,
      slug,
      sourcePath: `assets/raw/knowledge/visual/${slug}`,
      parts: sections
        .sort((left, right) => left.slug.localeCompare(right.slug, 'en'))
        .map((section) => section.part),
    }));

  return [{ id: 'visual-css', label: 'CSS', folderName: 'css', lessons }];
}

// ---- knowledge/notes → noteLessons ----

const NOTE_TOPIC_LABEL_MAP = {
  architecture: '아키텍처',
  frontend: '프론트엔드',
  rest: 'HTTP·REST 통신',
  tools: '도구·검색',
};
const NOTE_TOPIC_ORDER = ['architecture', 'frontend', 'rest', 'tools'];
// 같은 주제 안 순서 (기초 → 패턴). 없는 노트는 파일 순서 뒤
const NOTE_LESSON_ORDER = ['knowledge-notes-http-response', 'knowledge-notes-rest-patterns'];

function trimText(value) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .trim();
}

function sectionId(lessonId, title, index) {
  const slug = String(title)
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/gi, '-')
    .replace(/^-|-$/g, '');
  return `${lessonId}__${slug || `s${index + 1}`}`;
}

function pushProse(blocks, text) {
  const value = trimText(text);
  if (value) blocks.push({ type: 'prose', text: value });
}

function pushPre(blocks, text) {
  const value = trimText(text);
  if (value) blocks.push({ type: 'pre', text: value });
}

function pushMermaid(blocks, code) {
  const value = trimText(code);
  if (value) blocks.push({ type: 'mermaid', code: value });
}

function pushList(blocks, items) {
  const cleaned = (items ?? []).map((item) => String(item).trim()).filter(Boolean);
  if (cleaned.length) blocks.push({ type: 'list', items: cleaned });
}

function pushKv(blocks, rows) {
  const cleaned = (rows ?? [])
    .map((row) => ({
      key: String(row.key ?? row.name ?? row.expression ?? '').trim(),
      value: String(row.value ?? row.role ?? row.description ?? '').trim(),
    }))
    .filter((row) => row.key || row.value);
  if (cleaned.length) blocks.push({ type: 'kv', rows: cleaned });
}

function pushTable(blocks, headers, rows) {
  const cleanHeaders = (headers ?? []).map((h) => String(h).trim());
  const cleanRows = (rows ?? [])
    .map((row) => row.map((cell) => String(cell ?? '').trim()))
    .filter((row) => row.some(Boolean));
  if (cleanHeaders.length && cleanRows.length) {
    blocks.push({ type: 'table', headers: cleanHeaders, rows: cleanRows });
  }
}

function pushHeading(blocks, text) {
  const value = trimText(text);
  if (value) blocks.push({ type: 'heading', text: value });
}

const LAYER_ZONES = new Set(['http', 'dto', 'entity', 'sql']);

/** ```layers 펜스(YAML) → 계층도 블록. links는 위아래 상자 사이마다 하나 */
function toLayersBlock(lessonId, source) {
  const spec = parse(source);
  const layers = (spec?.layers ?? []).map((layer) => ({
    name: trimText(layer.name),
    label: trimText(layer.label),
    role: trimText(layer.role),
    ...(layer.code ? { code: trimText(layer.code) } : {}),
    ...(layer.outside ? { outside: true } : {}),
  }));
  const links = (spec?.links ?? []).map((link) => ({
    down: trimText(link.down),
    up: trimText(link.up),
    zone: link.zone,
  }));
  if (layers.length < 2 || links.length !== layers.length - 1) {
    throw new Error(`${lessonId}: layers ${layers.length}개면 links는 ${layers.length - 1}개여야 함`);
  }
  const badZone = links.find((link) => !LAYER_ZONES.has(link.zone));
  if (badZone) {
    throw new Error(`${lessonId}: links.zone은 http | dto | entity | sql — ${badZone.zone}`);
  }
  return { type: 'layers', layers, links };
}

/** 마크다운 body → 섹션(파트) 배열 */
function sectionsFromMarkdownBody(lessonId, title, body) {
  const text = trimText(body);
  if (!text) {
    return [{ id: sectionId(lessonId, title, 0), title, blocks: [] }];
  }

  const chunks = [];
  const fenceRe = /```([\w-]*)\n([\s\S]*?)```/g;
  let last = 0;
  let match;
  while ((match = fenceRe.exec(text)) !== null) {
    if (match.index > last) {
      chunks.push({ kind: 'md', text: text.slice(last, match.index) });
    }
    const kind = match[1] === 'layers' || match[1] === 'mermaid' ? match[1] : 'pre';
    chunks.push({ kind, text: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    chunks.push({ kind: 'md', text: text.slice(last) });
  }

  /** @type {{ title: string, blocks: object[] }[]} */
  const sections = [{ title, blocks: [] }];

  function current() {
    return sections[sections.length - 1];
  }

  function appendMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const heading = line.match(/^##\s+(.+)$/);
      if (heading) {
        sections.push({ title: heading[1].trim(), blocks: [] });
        i += 1;
        continue;
      }
      if (/^\|.+\|$/.test(line.trim()) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        const headers = line
          .trim()
          .slice(1, -1)
          .split('|')
          .map((cell) => cell.trim());
        i += 2;
        const rows = [];
        while (i < lines.length && /^\|.+\|$/.test(lines[i].trim())) {
          rows.push(
            lines[i]
              .trim()
              .slice(1, -1)
              .split('|')
              .map((cell) => cell.trim()),
          );
          i += 1;
        }
        pushTable(current().blocks, headers, rows);
        continue;
      }
      const proseLines = [];
      while (
        i < lines.length &&
        !lines[i].match(/^##\s+/) &&
        !(/^\|.+\|$/.test(lines[i].trim()) &&
          i + 1 < lines.length &&
          /^\|[\s:|-]+\|$/.test(lines[i + 1].trim()))
      ) {
        proseLines.push(lines[i]);
        i += 1;
      }
      pushProse(current().blocks, proseLines.join('\n'));
    }
  }

  for (const chunk of chunks) {
    if (chunk.kind === 'layers') {
      current().blocks.push(toLayersBlock(lessonId, chunk.text));
    } else if (chunk.kind === 'mermaid') {
      pushMermaid(current().blocks, chunk.text);
    } else if (chunk.kind === 'pre') {
      pushPre(current().blocks, chunk.text);
    } else {
      appendMarkdown(chunk.text);
    }
  }

  return sections
    .filter((section) => section.blocks.length > 0 || sections.length === 1)
    .map((section, index) => ({
      id: sectionId(lessonId, section.title, index),
      title: section.title,
      blocks: section.blocks,
    }));
}

function convertProjectStructure(doc) {
  const parts = [];
  {
    const blocks = [];
    pushProse(blocks, doc.idea);
    parts.push({
      id: sectionId(doc.id, '개요', 0),
      title: '개요',
      blocks,
    });
  }
  if (doc.backend) {
    const blocks = [];
    pushProse(blocks, doc.backend.title);
    pushPre(blocks, doc.backend.tree);
    pushMermaid(blocks, doc.backend.flow);
    pushKv(blocks, doc.backend.layers);
    parts.push({
      id: sectionId(doc.id, '백엔드', 1),
      title: '백엔드',
      blocks,
    });
  }
  if (doc.frontend) {
    const blocks = [];
    pushProse(blocks, doc.frontend.title);
    pushPre(blocks, doc.frontend.tree);
    pushMermaid(blocks, doc.frontend.flow);
    pushKv(blocks, doc.frontend.folders);
    parts.push({
      id: sectionId(doc.id, '프론트엔드', 2),
      title: '프론트엔드',
      blocks,
    });
  }
  if (doc.quickChecks?.length) {
    const blocks = [];
    pushList(blocks, doc.quickChecks);
    parts.push({
      id: sectionId(doc.id, '체크', 3),
      title: '체크',
      blocks,
    });
  }
  return parts;
}

// 랜딩 섹션 역할 묶음을 마인드맵으로 — 데이터(roleGroups)에서 바로 만든다
function roleGroupsMindmap(roleGroups) {
  const lines = ['mindmap', '  root((랜딩 섹션 역할))'];
  for (const group of roleGroups) {
    lines.push(`    ${group.label}`);
    for (const item of group.items ?? []) lines.push(`      ${item}`);
  }
  return lines.join('\n');
}

function convertUiTaxonomy(doc) {
  const parts = [];
  for (const [index, group] of (doc.taxonomy ?? []).entries()) {
    const blocks = [];
    for (const category of group.categories ?? []) {
      pushHeading(blocks, category.name);
      pushList(blocks, category.items);
    }
    parts.push({
      id: sectionId(doc.id, group.group, index),
      title: group.group,
      blocks,
    });
  }
  if (doc.roleGroups?.length) {
    const blocks = [];
    pushMermaid(blocks, roleGroupsMindmap(doc.roleGroups));
    for (const group of doc.roleGroups) {
      pushHeading(blocks, `${group.label} (${group.role})`);
      pushList(blocks, group.items);
    }
    parts.push({
      id: sectionId(doc.id, '역할 그룹', parts.length),
      title: '역할 그룹',
      blocks,
    });
  }
  if (doc.muiCategories?.length) {
    const blocks = [];
    for (const category of doc.muiCategories) {
      pushHeading(blocks, category.name);
      pushList(blocks, category.items);
    }
    parts.push({
      id: sectionId(doc.id, 'MUI', parts.length),
      title: 'MUI',
      blocks,
    });
  }
  if (doc.frequency?.length) {
    const blocks = [];
    pushKv(
      blocks,
      doc.frequency.map((item) => ({
        key: item.name,
        value: '★'.repeat(item.stars ?? 0),
      })),
    );
    parts.push({
      id: sectionId(doc.id, '고빈도', parts.length),
      title: '고빈도',
      blocks,
    });
  }
  return parts;
}

function convertRegexReference(doc) {
  const parts = (doc.sections ?? []).map((section, index) => {
    const blocks = [];
    pushKv(blocks, section.rows);
    pushProse(blocks, section.notes);
    return {
      id: sectionId(doc.id, section.title, index),
      title: section.title,
      blocks,
    };
  });
  if (doc.practiceSites?.length) {
    const blocks = [];
    pushList(
      blocks,
      doc.practiceSites.map(
        (site) => `${site.name} — ${site.url}${site.note ? ` (${site.note})` : ''}`,
      ),
    );
    parts.push({
      id: sectionId(doc.id, '연습 사이트', parts.length),
      title: '연습 사이트',
      blocks,
    });
  }
  if (doc.dailyRoutine) {
    const blocks = [];
    pushProse(blocks, doc.dailyRoutine);
    parts.push({
      id: sectionId(doc.id, '루틴', parts.length),
      title: '루틴',
      blocks,
    });
  }
  return parts;
}

function convertRestPatterns(doc) {
  const parts = [];
  for (const [index, pattern] of (doc.patterns ?? []).entries()) {
    const blocks = [];
    pushMermaid(blocks, pattern.diagram);
    pushList(blocks, pattern.steps);
    parts.push({
      id: sectionId(doc.id, pattern.title, index + 1),
      title: pattern.title,
      blocks,
    });
  }
  if (doc.expressExample) {
    const blocks = [];
    pushPre(blocks, doc.expressExample);
    parts.push({
      id: sectionId(doc.id, 'Express 예시', parts.length),
      title: 'Express 예시',
      blocks,
    });
  }
  if (doc.storageCompare?.length) {
    const blocks = [];
    pushKv(blocks, doc.storageCompare);
    parts.push({
      id: sectionId(doc.id, '저장소 비교', parts.length),
      title: '저장소 비교',
      blocks,
    });
  }
  return parts;
}

function convertFrontendDesign(doc) {
  const parts = [];
  {
    const blocks = [];
    pushProse(blocks, doc.trend);
    pushMermaid(blocks, doc.diagram);
    parts.push({
      id: sectionId(doc.id, '개요', 0),
      title: '개요',
      blocks,
    });
  }
  for (const [index, layer] of (doc.layers ?? []).entries()) {
    const blocks = [];
    pushProse(blocks, layer.role);
    pushHeading(blocks, '산출물');
    pushList(blocks, layer.artifacts);
    pushHeading(blocks, '체크');
    pushList(blocks, layer.checklist);
    parts.push({
      id: sectionId(doc.id, layer.name, index + 1),
      title: layer.name,
      blocks,
    });
  }
  if (doc.specTemplate?.length) {
    const blocks = [];
    for (const section of doc.specTemplate) {
      pushHeading(blocks, section.section);
      pushMermaid(blocks, section.diagram);
      pushList(blocks, section.items);
    }
    parts.push({
      id: sectionId(doc.id, '설계서 템플릿', parts.length),
      title: '설계서 템플릿',
      blocks,
    });
  }
  if (doc.quickChecks?.length) {
    const blocks = [];
    pushList(blocks, doc.quickChecks);
    parts.push({
      id: sectionId(doc.id, '체크', parts.length),
      title: '체크',
      blocks,
    });
  }
  return parts;
}

function convertArchitectureScenarios(doc) {
  const parts = [];
  {
    const blocks = [];
    pushProse(
      blocks,
      '정답 암기가 아니다. 후보를 고른 뒤 기본안·탈락 조건과 맞춰 본다.',
    );
    parts.push({
      id: sectionId(doc.id, '개요', 0),
      title: '개요',
      blocks,
    });
  }
  for (const [index, scenario] of (doc.scenarios ?? []).entries()) {
    parts.push({
      id: sectionId(doc.id, scenario.title, index + 1),
      title: scenario.title,
      // 시나리오 카드는 scenario 필드만으로 그린다
      blocks: [],
      scenario: {
        id: scenario.id,
        title: scenario.title,
        context: scenario.context,
        symptom: scenario.symptom,
        ...(trimText(scenario.symptomDiagram) ? { symptomDiagram: trimText(scenario.symptomDiagram) } : {}),
        options: (scenario.options ?? []).map((option) => ({
          id: option.id,
          label: option.label,
          whenPreferred: option.whenPreferred,
          whenAvoid: option.whenAvoid,
        })),
        defaultPick: scenario.defaultPick,
        rationale: scenario.rationale,
        ...(trimText(scenario.answerDiagram) ? { answerDiagram: trimText(scenario.answerDiagram) } : {}),
        relatedTermIds: scenario.relatedTermIds ?? [],
      },
    });
  }
  return parts;
}

function convertNoteDoc(doc) {
  if (doc.scenarios) {
    return convertArchitectureScenarios(doc);
  }
  if (doc.body) {
    return sectionsFromMarkdownBody(doc.id, doc.title, doc.body);
  }
  if (doc.backend || doc.frontend) {
    return convertProjectStructure(doc);
  }
  if (doc.taxonomy) {
    return convertUiTaxonomy(doc);
  }
  if (doc.sections && Array.isArray(doc.sections) && doc.sections[0]?.rows) {
    return convertRegexReference(doc);
  }
  if (doc.patterns) {
    return convertRestPatterns(doc);
  }
  if (doc.layers && doc.specTemplate !== undefined) {
    return convertFrontendDesign(doc);
  }
  // 미지 스키마: 남은 필드를 JSON pre로 노출
  const skip = new Set(['id', 'category', 'kind', 'topic', 'title', 'source']);
  const rest = Object.fromEntries(
    Object.entries(doc).filter(([key]) => !skip.has(key)),
  );
  return [
    {
      id: sectionId(doc.id, doc.title, 0),
      title: doc.title,
      blocks: [{ type: 'pre', text: JSON.stringify(rest, null, 2) }],
    },
  ];
}

async function buildNoteTracks() {
  const files = await collectYamlFiles(path.join(rawDir, 'knowledge', 'notes'));
  const trackMap = new Map();
  /** @type {Map<string, object>} */
  const docsByLessonId = new Map();

  for (const file of files) {
    const doc = await readYaml(file);
    if (doc.kind !== 'note') continue;
    const topic = doc.topic ?? 'etc';
    if (!trackMap.has(topic)) {
      trackMap.set(topic, {
        id: `notes-${topic}`,
        label: NOTE_TOPIC_LABEL_MAP[topic] ?? topic,
        folderName: topic,
        lessons: [],
      });
    }
    const lesson = {
      id: doc.id,
      title: doc.title,
      fileName: path.basename(file),
      sourcePath: relPath(file),
      parts: convertNoteDoc(doc),
      // 특정 언어 전용 노트는 언어 탭 그 트랙 안 읽기 레슨으로 간다
      ...(doc.placement ? { placement: { trackId: doc.placement.track, section: doc.placement.section } } : {}),
    };
    trackMap.get(topic).lessons.push(lesson);
    docsByLessonId.set(doc.id, doc);
  }

  const tracks = [...trackMap.values()].sort((left, right) => {
    const li = NOTE_TOPIC_ORDER.indexOf(left.folderName);
    const ri = NOTE_TOPIC_ORDER.indexOf(right.folderName);
    return (li === -1 ? 99 : li) - (ri === -1 ? 99 : ri);
  });

  for (const track of tracks) {
    const rank = (lesson) => {
      const index = NOTE_LESSON_ORDER.indexOf(lesson.id);
      return index === -1 ? 99 : index;
    };
    track.lessons = track.lessons
      .map((lesson, index) => ({ lesson, index }))
      .sort((a, b) => rank(a.lesson) - rank(b.lesson) || a.index - b.index)
      .map(({ lesson }) => lesson);
  }

  wireNoteCrossLinks(tracks, docsByLessonId);
  return tracks;
}

/** @param {object[]} noteTracks */
function buildDrillsByTerm(noteTracks) {
  /** @type {Map<string, object[]>} */
  const map = new Map();
  for (const track of noteTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        if (!part.scenario?.relatedTermIds?.length) continue;
        const link = {
          kind: 'note',
          trackId: track.id,
          lessonId: lesson.id,
          partId: part.id,
          title: part.title,
        };
        for (const termId of part.scenario.relatedTermIds) {
          if (!map.has(termId)) map.set(termId, []);
          map.get(termId).push(link);
        }
      }
    }
  }
  return map;
}

/**
 * 비교 노트 ↔ 시나리오 ↔ (문서 related*) 양방향 링크
 * @param {object[]} noteTracks
 * @param {Map<string, object>} docsByLessonId
 */
function wireNoteCrossLinks(noteTracks, docsByLessonId) {
  /** @type {Map<string, { trackId: string, lesson: object }>} */
  const lessonIndex = new Map();
  /** @type {Map<string, { trackId: string, lessonId: string, partId: string, title: string }>} */
  const scenarioPartIndex = new Map();

  for (const track of noteTracks) {
    for (const lesson of track.lessons) {
      lessonIndex.set(lesson.id, { trackId: track.id, lesson });
      for (const part of lesson.parts) {
        if (part.scenario?.id) {
          scenarioPartIndex.set(part.scenario.id, {
            trackId: track.id,
            lessonId: lesson.id,
            partId: part.id,
            title: part.title,
          });
        }
      }
    }
  }

  for (const track of noteTracks) {
    for (const lesson of track.lessons) {
      const doc = docsByLessonId.get(lesson.id);
      if (!doc) continue;

      /** @type {object[]} */
      const links = [];

      for (const scenarioId of doc.relatedScenarioIds ?? []) {
        const target = scenarioPartIndex.get(scenarioId);
        if (target) {
          links.push({
            kind: 'note',
            trackId: target.trackId,
            lessonId: target.lessonId,
            partId: target.partId,
            title: `판단: ${target.title}`,
          });
        }
      }

      for (const noteId of doc.relatedNoteIds ?? []) {
        const target = lessonIndex.get(noteId);
        if (target?.lesson.parts[0]) {
          links.push({
            kind: 'note',
            trackId: target.trackId,
            lessonId: target.lesson.id,
            partId: target.lesson.parts[0].id,
            title: target.lesson.title,
          });
        }
      }

      for (const termId of doc.relatedTermIds ?? []) {
        links.push({
          kind: 'lexicon',
          trackId: '',
          lessonId: '',
          partId: termId,
          title: termId,
        });
      }

      if (links.length === 0) continue;

      // 개요(첫 파트)에 모아서 학습 경로로 노출
      const anchor = lesson.parts[0];
      if (anchor) {
        anchor.relatedLinks = [...(anchor.relatedLinks ?? []), ...links];
      }

      // 시나리오 파트에는 비교 노트(relatedNoteIds)만 반복 노출
      const noteLinks = [];
      for (const noteId of doc.relatedNoteIds ?? []) {
        const target = lessonIndex.get(noteId);
        if (target?.lesson.parts[0]) {
          noteLinks.push({
            kind: 'note',
            trackId: target.trackId,
            lessonId: target.lesson.id,
            partId: target.lesson.parts[0].id,
            title: target.lesson.title,
          });
        }
      }
      if (noteLinks.length) {
        for (const part of lesson.parts) {
          if (!part.scenario) continue;
          part.relatedLinks = [...(part.relatedLinks ?? []), ...noteLinks];
        }
      }
    }
  }
}

async function writeGenerated(fileName, typeName, importPath, varName, data) {
  const content = `import type { ${typeName} } from '../data/${importPath}';

export const ${varName}: ${typeName}[] = ${JSON.stringify(data, null, 2)} as ${typeName}[];
`;
  await writeFile(path.join(outputDir, fileName), content, 'utf8');
  console.log(`생성 완료: src/generated/${fileName}`);
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  const [language, visual, notes] = await Promise.all([
    buildLanguageTracks(),
    buildVisualTracks(),
    buildNoteTracks(),
  ]);
  const drillsByTerm = buildDrillsByTerm(notes);
  const lexicon = await buildLexiconTracks(drillsByTerm);

  // relatedTermIds on notes: fill track/lesson from lexicon
  for (const track of notes) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        if (!part.relatedLinks?.length) continue;
        part.relatedLinks = part.relatedLinks.map((link) => {
          if (link.kind !== 'lexicon' || link.trackId) return link;
          for (const lexTrack of lexicon) {
            for (const lexLesson of lexTrack.lessons) {
              const term = lexLesson.parts.find((item) => item.id === link.partId);
              if (term) {
                return {
                  kind: 'lexicon',
                  trackId: lexTrack.id,
                  lessonId: lexLesson.id,
                  partId: term.id,
                  title: term.title,
                };
              }
            }
          }
          return link;
        });
      }
    }
  }

  await writeGenerated('languageLessons.ts', 'LanguageTrack', 'languageLessonTypes', 'languageTracks', language);
  await writeGenerated('lexiconLessons.ts', 'LexiconTrack', 'lexiconLessonTypes', 'lexiconTracks', lexicon);
  await writeGenerated('visualLessons.ts', 'VisualTrack', 'visualLessonTypes', 'visualTracks', visual);
  // 언어 탭에 놓인 노트는 노트 탭에서 빼고 따로 낸다
  const placedNotes = [];
  for (const track of notes) {
    for (const lesson of track.lessons) {
      if (!lesson.placement) continue;
      const { placement, ...rest } = lesson;
      placedNotes.push({ ...rest, trackId: placement.trackId, section: placement.section });
    }
    track.lessons = track.lessons.filter((lesson) => !lesson.placement);
  }
  const visibleNotes = notes.filter((track) => track.lessons.length > 0);
  await writeGenerated('noteLessons.ts', 'NoteTrack', 'noteLessonTypes', 'noteTracks', visibleNotes);
  await writeGenerated(
    'languageNoteLessons.ts',
    'PlacedNoteLesson',
    'noteLessonTypes',
    'languageNoteLessons',
    placedNotes,
  );

  const partCount = language.reduce((acc, t) => acc + t.lessons.reduce((a, l) => a + l.parts.length, 0), 0);
  const termCount = lexicon.reduce((acc, t) => acc + t.lessons.reduce((a, l) => a + l.parts.length, 0), 0);
  const noteCount = visibleNotes.reduce((acc, t) => acc + t.lessons.length, 0);
  const drillLinks = [...drillsByTerm.values()].reduce((acc, list) => acc + list.length, 0);
  console.log(
    `syntax ${language.length}트랙 ${partCount}파트 / terms ${lexicon.length}트랙 ${termCount}카드 / visual ${visual[0].lessons.length}레슨 / notes ${visibleNotes.length}토픽 ${noteCount}노트 (+언어 탭 ${placedNotes.length}) / term→drill ${drillLinks}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => closeSqlEngine());
