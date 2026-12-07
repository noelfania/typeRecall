// assets/raw 정합성 검증: 필수 필드, id 중복, CSS 미리보기, 시나리오→용어 링크
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rawDir = path.join(rootDir, 'assets', 'raw');

const VALID_CATEGORIES = new Set(['syntax', 'knowledge']);
const VALID_KINDS = new Set(['code-snippet', 'command', 'term', 'visual', 'note']);

const errors = [];
const seenIds = new Map();
const stats = { files: 0, parts: 0, terms: 0, visualSections: 0, notes: 0 };

function fail(file, message) {
  errors.push(`${path.relative(rootDir, file)}: ${message}`);
}

function checkId(file, id) {
  if (!id) {
    fail(file, 'id 누락');
    return;
  }
  if (seenIds.has(id)) {
    fail(file, `id 중복: ${id} (먼저 등장: ${seenIds.get(id)})`);
  } else {
    seenIds.set(id, path.relative(rootDir, file));
  }
}

async function collectYamlFiles(dir) {
  const results = [];
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  for (const entry of entries) {
    if (entry.isFile() && /\.ya?ml$/i.test(entry.name) && entry.name !== 'manifest.yaml') {
      results.push(path.join(entry.parentPath ?? entry.path, entry.name));
    }
  }
  return results.sort();
}

function validateEnvelope(file, doc) {
  checkId(file, doc.id);
  if (!VALID_CATEGORIES.has(doc.category)) fail(file, `category 값 오류: ${doc.category}`);
  if (!VALID_KINDS.has(doc.kind)) fail(file, `kind 값 오류: ${doc.kind}`);
  if (!doc.title) fail(file, 'title 누락');
  if (!doc.source?.origin && !doc.source?.archivedHtm) fail(file, 'source.origin 누락');
}

function validateParts(file, doc) {
  if (!Array.isArray(doc.parts) || doc.parts.length === 0) {
    fail(file, 'parts 비어 있음');
    return;
  }
  for (const part of doc.parts) {
    checkId(file, part.id);
    if (!part.title) fail(file, `part title 누락: ${part.id}`);
    if (!part.display || !part.typing) fail(file, `part display/typing 누락: ${part.id}`);
    if (/\t/.test(String(part.sketch ?? ""))) fail(file, `sketch에 탭 금지 (정렬이 깨짐): ${part.id}`);
    if (part.tableQuery !== undefined && typeof part.tableQuery !== "string") fail(file, `tableQuery는 문자열: ${part.id}`);
    if (part.tableQuery && !doc.sampleData) fail(file, `tableQuery인데 레슨에 sampleData 없음: ${part.id}`);
    if (part.sheet) {
      const sheet = part.sheet;
      if (!Array.isArray(sheet.sheets) || sheet.sheets.length === 0) fail(file, `sheet.sheets 비어 있음: ${part.id}`);
      if (!/^[A-Z]{1,3}\d+$/.test(String(sheet.formulaCell ?? ""))) fail(file, `sheet.formulaCell 형식 오류: ${part.id}`);
      if (!Array.isArray(sheet.expect) || sheet.expect.length === 0) fail(file, `sheet.expect 필요 (결과 검사용): ${part.id}`);
    }
    if (part.io) {
      const io = part.io;
      if (!io.input?.text || !(io.input.name || io.input.cmd)) fail(file, `io.input에 text와 name/cmd 필요: ${part.id}`);
      if (!Array.isArray(io.steps) || io.steps.length === 0) fail(file, `io.steps 비어 있음: ${part.id}`);
      for (const step of io.steps ?? []) {
        if (!step.cmd || step.text === undefined) fail(file, `io step에 cmd/text 필요: ${part.id}`);
      }
    }
    if (part.exchange) {
      const ex = part.exchange;
      const responses = Array.isArray(ex.responses) ? ex.responses : [];
      if (!ex.server || responses.length === 0) fail(file, `exchange에 server와 responses 필요: ${part.id}`);
      if (responses.length && (responses.at(-1).when ?? []).length !== 0) fail(file, `exchange 마지막 응답은 when: [] (기본 응답): ${part.id}`);
      for (const response of responses) {
        if (!/^\d{3} /.test(String(response.status ?? ''))) fail(file, `exchange status 형식 오류 (예: 200 OK): ${part.id}`);
        for (const name of response.when ?? []) {
          if (name === 'body') continue;
          if (!new RegExp(`(^|\\n)${name}:`, 'i').test(String(part.display))) fail(file, `exchange when의 헤더가 요청에 없음 (${name}): ${part.id}`);
        }
      }
      // 요청을 다 치면 첫 응답(목표)이 나와야 한다 — when이 모두 요청에 있으므로 첫 응답이 곧 목표
    }
    if (part.preview?.page) {
      if (!doc.previewPage?.html?.trim()) fail(file, `preview.page인데 previewPage.html 없음: ${part.id}`);
    } else {
      validatePreview(file, part.id, part.preview);
    }
  }
  stats.parts += doc.parts.length;
}

function validateTerms(file, doc) {
  if (!Array.isArray(doc.terms) || doc.terms.length === 0) {
    fail(file, 'terms 비어 있음');
    return;
  }
  for (const term of doc.terms) {
    checkId(file, term.id);
    if (!term.title) fail(file, `term title 누락: ${term.id}`);
    if (!term.prompt) fail(file, `term prompt 누락: ${term.id}`);
    if (!term.answer) fail(file, `term answer 누락: ${term.id}`);
    // 촬영 용어는 구도·무브라 그림 없이는 감이 오지 않는다
    if (doc.topic === "camera" && !String(term.sketch ?? "").trim()) fail(file, `camera term sketch 누락: ${term.id}`);
    if (/	/.test(String(term.sketch ?? ""))) fail(file, `sketch에 탭 금지 (정렬이 깨짐): ${term.id}`);
    // 도식은 치기 전에 보이므로 답을 담으면 안 된다
    if (term.diagram) {
      const diagram = String(term.diagram).toLowerCase();
      for (const word of [term.answer, ...(term.aliases ?? [])]) {
        if (word && diagram.includes(String(word).toLowerCase())) fail(file, `diagram에 답이 보임 (${word}): ${term.id}`);
      }
    }
  }
  stats.terms += doc.terms.length;
}

function validateNoteScenarios(file, doc, termIds) {
  if (!Array.isArray(doc.scenarios)) return;
  for (const scenario of doc.scenarios) {
    checkId(file, scenario.id);
    if (!scenario.title) fail(file, `scenario title 누락: ${scenario.id}`);
    if (!scenario.context) fail(file, `scenario context 누락: ${scenario.id}`);
    if (!scenario.symptom) fail(file, `scenario symptom 누락: ${scenario.id}`);
    if (!scenario.defaultPick) fail(file, `scenario defaultPick 누락: ${scenario.id}`);
    if (!scenario.rationale) fail(file, `scenario rationale 누락: ${scenario.id}`);
    if (!Array.isArray(scenario.options) || scenario.options.length === 0) {
      fail(file, `scenario options 비어 있음: ${scenario.id}`);
      continue;
    }
    const optionIds = new Set();
    for (const option of scenario.options) {
      if (!option.id || !option.label) {
        fail(file, `scenario option id/label 누락: ${scenario.id}`);
      }
      if (optionIds.has(option.id)) {
        fail(file, `scenario option id 중복: ${scenario.id}/${option.id}`);
      }
      optionIds.add(option.id);
      if (!option.whenPreferred) fail(file, `whenPreferred 누락: ${scenario.id}/${option.id}`);
      if (!option.whenAvoid) fail(file, `whenAvoid 누락: ${scenario.id}/${option.id}`);
    }
    if (!optionIds.has(scenario.defaultPick)) {
      fail(file, `defaultPick이 options에 없음: ${scenario.id}/${scenario.defaultPick}`);
    }
    for (const termId of scenario.relatedTermIds ?? []) {
      if (!termIds.has(termId)) {
        fail(file, `relatedTermIds 없음: ${scenario.id} → ${termId}`);
      }
    }
  }
}

function validateNoteCrossRefs(file, doc, termIds, scenarioIds, noteIds) {
  for (const termId of doc.relatedTermIds ?? []) {
    if (!termIds.has(termId)) {
      fail(file, `relatedTermIds 없음: ${doc.id} → ${termId}`);
    }
  }
  for (const scenarioId of doc.relatedScenarioIds ?? []) {
    if (!scenarioIds.has(scenarioId)) {
      fail(file, `relatedScenarioIds 없음: ${doc.id} → ${scenarioId}`);
    }
  }
  for (const noteId of doc.relatedNoteIds ?? []) {
    if (!noteIds.has(noteId)) {
      fail(file, `relatedNoteIds 없음: ${doc.id} → ${noteId}`);
    }
  }
}

function validatePreview(file, ownerId, preview) {
  if (preview === undefined) return;
  if (!preview || typeof preview.html !== 'string' || !preview.html.trim()) {
    fail(file, `preview.html 누락: ${ownerId}`);
  }
  if (preview?.baseCss !== undefined && typeof preview.baseCss !== 'string') {
    fail(file, `preview.baseCss는 문자열이어야 함: ${ownerId}`);
  }
}

function validateVisual(file, doc) {
  if (!doc.title?.ko) fail(file, 'title.ko 누락');
  if (doc.images) fail(file, 'images는 폐기됨 — preview로 대체');
  if (!doc.preview) fail(file, `preview 누락: ${doc.id}`);
  validatePreview(file, doc.id, doc.preview);
  stats.visualSections += 1;
}

async function main() {
  const files = await collectYamlFiles(rawDir);
  /** @type {{ file: string, doc: object }[]} */
  const parsed = [];

  for (const file of files) {
    let doc;
    try {
      doc = parse(await readFile(file, 'utf8'));
    } catch (error) {
      fail(file, `YAML 파싱 실패: ${error.message}`);
      continue;
    }
    if (!doc || typeof doc !== 'object') {
      fail(file, '문서가 비어 있음');
      continue;
    }
    parsed.push({ file, doc });
  }

  const termIds = new Set();
  const scenarioIds = new Set();
  const noteIds = new Set();
  for (const { file, doc } of parsed) {
    // _inbox는 생성기가 읽지 않으므로 참조 대상이 될 수 없다
    if (path.relative(rawDir, file).startsWith('_inbox')) continue;
    if (doc.kind === 'term') {
      for (const term of doc.terms ?? []) {
        if (term?.id) termIds.add(term.id);
      }
    }
    if (doc.kind === 'note') {
      if (doc.id) noteIds.add(doc.id);
      for (const scenario of doc.scenarios ?? []) {
        if (scenario?.id) scenarioIds.add(scenario.id);
      }
    }
  }

  for (const { file, doc } of parsed) {
    stats.files += 1;

    if (doc.kind === 'visual') {
      checkId(file, doc.id);
      validateVisual(file, doc);
      continue;
    }

    validateEnvelope(file, doc);
    if (doc.kind === 'code-snippet' || doc.kind === 'command') validateParts(file, doc);
    if (doc.kind === 'term') validateTerms(file, doc);
    if (doc.kind === 'note') {
      // 특정 언어 전용 노트는 언어 탭 그 트랙 소제목에 놓는다
      if (doc.placement && (!['javascript', 'java', 'sql'].includes(doc.placement.track) || !doc.placement.section)) {
        fail(file, `placement는 track(javascript·java·sql)과 section이 필요: ${JSON.stringify(doc.placement)}`);
      }
      validateNoteScenarios(file, doc, termIds);
      validateNoteCrossRefs(file, doc, termIds, scenarioIds, noteIds);
      stats.notes += 1;
    }
  }

  console.log(
    `검사: ${stats.files}파일 / 파트 ${stats.parts} / 용어 ${stats.terms} / 시각 섹션 ${stats.visualSections} / 노트 ${stats.notes}`,
  );
  if (errors.length > 0) {
    console.error(`\n오류 ${errors.length}건:`);
    for (const message of errors) console.error(`- ${message}`);
    process.exitCode = 1;
  } else {
    console.log('오류 없음');
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
