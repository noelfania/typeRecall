// CSS 실시간 미리보기 스펙 — raw의 preview 필드를 그대로 옮긴다
export type CssPreview = {
  html: string;
  baseCss: string;
  // 타이핑 내용이 선언뿐일 때 감쌀 선택자 (예: ".grid")
  wrap: string;
  // 폭 슬라이더 표시 여부 (반응형 예제)
  resizable: boolean;
  // 대상 HTML 원문을 처음부터 펼쳐 둘지 (셀렉터 레슨)
  htmlOpen: boolean;
};
