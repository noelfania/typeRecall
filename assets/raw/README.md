# 교육자료 raw 데이터 (정본)

이 폴더가 프로젝트 모든 교육자료의 **단일 정본[canonical source]** 이다.
`assets/typingSource/` 등 원본 파일은 변환 후 삭제되었고, 이후 콘텐츠 수정·추가는 여기서만 한다.
앱 연동은 `npm run generate:lessons` → `src/generated/*.ts` 이다.

## 학습 3층 (아키텍처 훈련)

| 층 | 위치 | 훈련 목표 |
|----|------|-----------|
| A. 어휘 | `knowledge/terms/*` | 회의에서 바로 꺼내는 이름 |
| B. 맥락 | `knowledge/notes/*` (일반 노트) | “언제 쓰는지” 한 장 |
| C. 판단 | `knowledge/notes/*` + `scenarios[]` | 대안 비교·기본안·탈락 조건 |

시나리오는 **정답 암기가 아니라 기본안(`defaultPick`) + 탈락 조건(`whenAvoid`)** 을 남긴다.
실무에서 막힌 판단 1건 → 시나리오 1장을 추가하는 루프로 키운다.

### 콘텐츠 루프
1. 막힌 판단을 한 문장으로 적는다.
2. `notes/architecture-scenarios.yaml`에 시나리오 1장 추가.
3. 없는 고빈도 용어만 `terms/`에 추가.
4. `npm run validate:raw` → `npm run generate:lessons`.
5. 불필요 카드·시나리오는 삭제 또는 `_inbox/`.

## 두 카테고리

| category | 이름 | 내용 |
|----------|------|------|
| `syntax` | 코딩언어문법 | 직접 따라 칠 수 있는 코드·명령 예문 |
| `knowledge` | 설계및기술지식 | 용어 카드, 시각 자료, 참고 노트 |

## 폴더 구조

```text
assets/raw/
  manifest.yaml            # 전체 인덱스
  syntax/<track>/*.yaml    # 언어별 레슨 (javascript, git, sql, ...)
  knowledge/
    terms/*.yaml           # 용어 카드 (kind: term)
    visual/<slug>/         # CSS 실시간 미리보기 시각 단위 (kind: visual)
      NN-section/meta.yaml
    notes/*.yaml           # 정독용 참고 노트 (kind: note)
```

## 공통 envelope

모든 YAML은 아래 공통 필드로 시작한다. 새 kind가 생겨도 이 틀은 유지한다.

```yaml
id: language-javascript-p01   # 전역 유일
category: syntax              # syntax | knowledge
kind: code-snippet            # code-snippet | command | term | visual | note
title: P01.변수-구조분해
source:
  origin: ...                 # 출처 (삭제된 원본 경로, chat-raw 날짜 등)
```

### kind별 본문

- **`code-snippet` / `command`** (`category: syntax`) — `language`, `track{id,label}`, `parts[]`
  - part: `id`, `title`, `display`(주석 포함 화면 표시용), `typing`(실제 타이핑 대상)
  - 파트 분할 규칙은 `.cursor/rules/syntax/authoring.mdc` 기준
- **`term`** — `topic`, `terms[]`
  - term: `id`, `section`, `title`, `prompt`(설명), `answer`(타이핑할 영어), `answerDisplay`(카드에 함께 보여 줄 표기), `aliases[]`(참고용 다른 이름, 판정에는 쓰지 않음), `example`
- **`visual`** — 섹션 폴더마다 `meta.yaml` (`title.ko`, `caption.ko`, `explanation.ko`, `typingUnits[]`, `preview`)
  - `preview` (CSS 실시간 미리보기): `html`(예제 마크업, 필수), `baseCss`(바탕 스타일), `wrap`(선언만 칠 때 감쌀 선택자), `resizable`(폭 슬라이더)
  - 같은 `preview`를 CSS syntax part에도 붙일 수 있다 (예: `syntax/css/P02`)
  - 예문 값은 결과가 눈에 띄게 (`background: #fde68a` 등). `color: inherit`처럼 변화 없는 값은 쓰지 않는다
- **`note`** — `topic` + 자유 본문(`body` 또는 구조화 필드). 타이핑 비대상 참고 자료.
  - 판단 훈련: `scenarios[]` — `id`, `title`, `context`, `symptom`, `options[{id,label,whenPreferred,whenAvoid}]`, `defaultPick`, `rationale`, `relatedTermIds[]`
  - 교차 링크(선택): `relatedScenarioIds`, `relatedNoteIds`, `relatedTermIds`

## 큐레이션 원칙

- 10년차 개발자가 실무에서 자주 꺼내 쓰는 고빈도 지식만 담는다 (고빈도 게이트).
- 같은 패턴을 두 번 설명하는 반복 예문은 넣지 않는다.
- 중요한 기술 용어는 `한글[영어]` 형식으로 적는다.
- 애매해서 판단을 보류한 자료는 `_inbox/`에 두고 manifest에 표시한다.

## 변환 이력

- 2026-07-09: `assets/typingSource/` 전체(Language-* 32레슨 441파트, Rule-* 109용어)를
  raw YAML로 일회 변환 후 원본·변환 스크립트 폐기. symbol-english.txt는 오탈자 정규화 후 수기 재작성(30카드).
  visual(css-grid 6·css-selector 32섹션)은 구 `assets/knowledge/reference/visual/`에서 이동.
  채팅 수집 raw(정규식 참고표, UI 분류, SQL·dev·web 용어 추가분, TS/HTTP 노트, Git 복구·정리)를 등록.
- 2026-12-05: visual 이미지(webp/gif) 폐기 → `preview` 실시간 미리보기로 대체. CSS P02·P03에도 preview 추가.
  `_inbox/camera-terms.yaml` → `knowledge/terms/`, `_inbox/csharp-unity/` → `syntax/csharp-unity/` 정본 편입.
