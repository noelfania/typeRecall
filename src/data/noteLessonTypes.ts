/** 노트·용어 간 이동 링크 */
export type ContentLink = {
  kind: "note" | "lexicon";
  trackId: string;
  lessonId: string;
  partId: string;
  title: string;
};

/** 데이터가 어떤 모양으로 오가는지 — 화살표 색으로 구분 */
export type LayerZone = "http" | "dto" | "entity" | "sql";

/** 계층도의 상자 하나 */
export type LayerBox = {
  name: string;
  label: string;
  role: string;
  /** 이 계층의 대표 코드 한 줄 */
  code?: string;
  /** 계층이 아닌 바깥(클라이언트·DB)은 점선 상자 */
  outside?: boolean;
};

/** 위아래 상자 사이: 내려보내는 것 · 돌려받는 것 */
export type LayerLink = {
  down: string;
  up: string;
  zone: LayerZone;
};

/** 노트 본문 블록 — 읽기 전용 표시용 */
export type NoteBlock =
  | { type: "layers"; layers: LayerBox[]; links: LayerLink[] }
  | { type: "prose"; text: string }
  | { type: "pre"; text: string }
  | { type: "mermaid"; code: string }
  | { type: "list"; items: string[] }
  | { type: "kv"; rows: { key: string; value: string }[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "heading"; text: string };

export type ScenarioOption = {
  id: string;
  label: string;
  whenPreferred: string;
  whenAvoid: string;
};

/** 판단 훈련용 시나리오 — notes scenarios[]에서 생성 */
export type NoteScenario = {
  id: string;
  title: string;
  context: string;
  symptom: string;
  /** 증상을 그린 도식 (답을 드러내지 않는다) */
  symptomDiagram?: string;
  options: ScenarioOption[];
  defaultPick: string;
  rationale: string;
  /** 기본안 구조 — 고른 뒤에만 보인다 */
  answerDiagram?: string;
  relatedTermIds: string[];
};

export type NotePart = {
  id: string;
  title: string;
  blocks: NoteBlock[];
  scenario?: NoteScenario;
  relatedLinks?: ContentLink[];
};

export type NoteLesson = {
  id: string;
  title: string;
  fileName: string;
  sourcePath: string;
  parts: NotePart[];
};

export type NoteTrack = {
  id: string;
  label: string;
  folderName: string;
  lessons: NoteLesson[];
};

/** 언어 탭 트랙 안 소제목(section)에 놓이는 읽기 레슨 (특정 언어 전용 노트) */
export type PlacedNoteLesson = NoteLesson & {
  trackId: string;
  section: string;
};
