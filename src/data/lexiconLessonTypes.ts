export type ContentLink = {
  kind: "note" | "lexicon";
  trackId: string;
  lessonId: string;
  partId: string;
  title: string;
};

export type LexiconPart = {
  id: string;
  title: string;
  section: string;
  prompt: string;
  answer: string;
  displayAnswer: string;
  /** 참고용 다른 이름. 판정은 answer만 사용한다 */
  aliases: string[];
  example: string;
  /** 문자로 그린 장면 — 구도·카메라 무브처럼 그림이 있어야 이해되는 용어 */
  sketch?: string;
  /** mermaid 도식 — 흐름·구조로 봐야 감이 오는 용어. 답(answer·aliases)은 넣지 않는다 */
  diagram?: string;
  /** 이 용어가 등장하는 판단 시나리오 */
  relatedDrills?: ContentLink[];
};

export type LexiconLesson = {
  id: string;
  title: string;
  fileName: string;
  sourcePath: string;
  parts: LexiconPart[];
};

export type LexiconTrack = {
  id: string;
  label: string;
  folderName: string;
  lessons: LexiconLesson[];
};
