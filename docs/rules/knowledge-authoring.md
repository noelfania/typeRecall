# 지식 자료 작성 규칙

정본: `assets/raw/`. 스키마·인덱스는 `assets/raw/README.md`, `assets/raw/manifest.yaml`.

## 기본

- category `knowledge` — kind: `term` | `visual` | `note`
- 수정은 raw YAML만. 앱은 `npm run validate:raw` → `npm run generate:lessons`
- 애매한 자료는 `assets/raw/_inbox/` + manifest `inbox:`
- UX/UI 부품 명칭과 프론트 **개발** 용어는 파일을 섞지 않는다  
  (`web-terms` vs `frontend-terms`)

## 학습 3층

1. **어휘** `terms/` — prompt + 짧은 영어 answer + example. 타이핑 대상.
2. **맥락** `notes/` — 언제·어디에 쓰는지. 비교 표·폴더 구조·설계 프로세스.
3. **판단** `notes` + `scenarios[]` — 증상 → 후보 → 기본안·탈락 조건.

연결: `relatedTermIds` / `relatedScenarioIds` / `relatedNoteIds`는 **존재하는 id만**.  
validate가 깨진 링크를 막는다. 생성기가 용어↔시나리오 역링크를 붙인다.

## term 카드

- 고빈도만. 본인 실무·작업(회의·설계·촬영 등)에서 자주 안 나오면 넣지 않는다.
- 시나리오 options에 나온 용어를 우선하고, 회의 고빈도면 시나리오 없이도 보강 가능.
- `한글[영어]` in example. answer는 타이핑할 영어(또는 관례 약어).
- 이미 `dev`/`rest` 등에 있으면 architecture에 중복하지 않는다.

## note · 시나리오

시나리오 최소 필드: `id`, `title`, `context`, `symptom`, `options[{id,label,whenPreferred,whenAvoid}]`, `defaultPick`, `rationale`, `relatedTermIds[]`

작성 규칙:

- 정답 암기 금지. 기본안 + 탈락 조건.
- `context`/`symptom`은 **화면 상세·OpenAPI·Figma Empty/Loading** 등 설계 산출물 톤.
- 헷갈리는 패턴 묶음 → 비교 노트 한 장 우선 (예: `architecture-boundary-map.yaml`).
- 모든 용어에 시나리오를 억지로 붙이지 않는다 (진단·기법성 용어는 카드만으로 충분할 수 있음).

## 콘텐츠 루프

1. 실무에서 막힌 판단을 한 문장으로 적는다.
2. 시나리오 1장 추가 (후보 2~3).
3. 없는 고빈도 용어만 terms에 추가.
4. `validate:raw` → `generate:lessons`.
5. 불필요 카드·시나리오는 삭제 또는 `_inbox/`.

## 제품 UI와의 관계

- 판단 드릴은 notes 탭에서 scenarios를 재사용한다. 스키마를 바꾸기 전에 UI를 키우지 않는다.
- 자유 서술 채점보다 짧은 영어 용어 타이핑·옵션 고르기가 사이트 결에 맞다.

## visual (CSS 실시간 미리보기)

- 이미지는 쓰지 않는다. 섹션마다 `preview.html`(예제 마크업)을 둔다. 친 CSS가 그 마크업에 바로 적용된다.
- 마크업에는 **맞는 요소와 안 맞는 요소를 같이** 둔다 (예: `>`는 자식 p와 손자 p).
- 값은 차이가 한눈에 보이게 (`background: #fde68a`, `outline`, 큰 색 대비). 바탕 꾸밈은 `baseCss`로.
- 선언만 치는 예문은 `wrap: .grid`처럼 감쌀 선택자를 준다. 반응형 예제는 `resizable: true`.
- `100vh`처럼 미리보기 높이와 맞물리는 값은 고정 px로 바꾸고 실무 값은 캡션에 적는다.
