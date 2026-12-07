# CLAUDE.md

## UI 대전제 — 2×2 연습 카드

모든 연습 카드는 **대상(무엇에) | 목표(완성 결과) / 타이핑 | 지금 내 것(친 만큼의 결과)** 으로 보여 준다. 치는 코드 바로 옆에 그 결과가 있어야 한다.

1. 대상과 목표는 늘 펼쳐 둔다. 접기(`<details>`)는 쓰지 않는다.
2. 두 열은 같은 폭이고, 칸의 줄은 맞춘다. 비활성 카드도 4칸을 모두 보여 준다. 이때 "지금 내 것"은 치기 전 상태다. 좁은 화면에서는 대상 → 목표 → 타이핑 → 지금 내 것 순서로 한 열에 쌓는다.
3. 친 만큼의 결과를 계산할 수 없으면 "아직 실행 전"이라고 쓰고, 다 치면 결과를 보여 준다(SQL·bash). 완성되면 라벨에 "· 목표와 같음"을 붙인다.
4. 대상이 없는 트랙은 `source`를 빼고 목표가 윗줄 전체를 쓰게 한다. 2×2가 맞지 않는 트랙(git·docker 문자 그림, 실행해야 결과가 나오는 언어)에는 억지로 넣지 않는다.

새 패널을 만들 때:

- `src/components/QuadLayout.tsx`로 만든다. 패널은 칸에 들어갈 내용만 만든다.
- 칸은 `sourceLabel`·`source`처럼 라벨과 내용을 따로 넘긴다. `{ label, content }` 객체로 묶으면 라벨이 바뀔 때마다 내용이 다시 만들어진다.
- 해당 파트가 `e2e/quad-layout.spec.ts`의 대상 목록에 잡히는지 확인한다. 검사 함수는 `e2e/helpers.ts`의 `expectQuadLayout`이다.

## 탭·트랙 분류

- 어떤 언어의 라이브러리·프레임워크·방언·도구는 그 언어 트랙 아래 소제목으로 묶는다. 원본 YAML의 `track:`은 그대로 두고, `scripts/generate-lessons.mjs`의 `TRACK_PARENT`와 manifest의 `parent:`에 적는다.
- 특정 언어 전용 노트는 노트 YAML에 `placement: { track, section }`을 달아 언어 탭 그 소제목 끝의 읽기 레슨으로 둔다.
- 노트 탭은 언어에 매이지 않는 주제(아키텍처·프론트엔드·HTTP·REST 통신·도구·검색)만 둔다. 이름 맞히기에 쓸 어휘는 노트가 아니라 용어 카드로 만든다.
- 레슨·파트 id는 옮겨도 바꾸지 않는다. 진행 기록과 저장 위치가 id를 쓰고, 옛 위치는 `locateLesson`이 찾아 준다.

## 데이터

- 레슨 원본은 raw YAML이다. 고친 뒤 `npm run validate:raw`와 `npm run generate:lessons`를 차례로 돌리면 `src/generated`가 만들어진다. 생성물은 손으로 고치지 않는다.
- SQL은 PostgreSQL 하나로 배운다. 표 보기는 생성 시점에 PGlite(실제 PostgreSQL WASM, `scripts/sql-views.mjs`)로 쿼리를 돌려 만든다. 브라우저에는 엔진을 싣지 않는다. 다른 DB 문법은 타이핑하지 않고 노트 `sql-dialects.yaml`의 차이표로만 둔다.

## 검증

- `npx tsc --noEmit`
- `npm run test:e2e` (Playwright)
