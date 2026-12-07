import type { CssPreview } from "./cssPreviewTypes";
import type { HttpExchange } from "../lib/httpExchange";
import type { ShellIo } from "../lib/shellIo";
import type { SqlView } from "./sqlViewTypes";
import type { SheetSpec } from "../lib/excelFormula";

export type LanguagePart = {
  id: string;
  title: string;
  content: string;
  displayContent: string;
  preview?: CssPreview;
  /** 문자로 그린 그림 — 커밋 그래프처럼 명령이 무엇을 바꾸는지 */
  sketch?: string;
  /** 셸 텍스트 처리: 입력 → 명령마다의 출력 */
  io?: ShellIo;
  /** HTTP: 요청 원문을 치면 서버 응답이 바뀐다 */
  exchange?: HttpExchange;
  /** SQL: 샘플 데이터로 돌린 원본 → 결과 표 */
  sqlView?: SqlView;
  /** 엑셀: 수식이 참조하는 범위를 칠해 보여 줄 작은 시트 */
  sheet?: SheetSpec;
};

export type LanguageLesson = {
  id: string;
  title: string;
  fileName: string;
  sourcePath: string;
  language: string;
  /** 부모 트랙 아래 소제목 (TypeScript·PostgreSQL·Spring Boot 등). 부모 본래 레슨은 없음 */
  section?: string;
  parts: LanguagePart[];
};

export type LanguageTrack = {
  id: string;
  label: string;
  folderName: string;
  lessons: LanguageLesson[];
};
