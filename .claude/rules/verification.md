# 검증 범위

고친 것에 맞춰 확인한다. 푸시하면 GitHub Verify가 전체 테스트를 다시 돌린다.

| 고친 것 | 확인 |
|---|---|
| 노트 글만 (`assets/raw/knowledge/notes/`) | `npm run build`, 노트 관련 테스트, 바뀐 카드 화면 확인 |
| 앱 코드 · CSS · `scripts/` · 문법 카드 | `npm run build`, `npm run test:e2e` 전체 |

노트 관련 테스트:

```bash
npx playwright test e2e/note-mermaid.spec.ts e2e/track-layout.spec.ts e2e/architecture-drill.spec.ts e2e/content-integrity.spec.ts
```

## 푸시한 뒤

배포·Verify가 끝나기를 기다리거나 지켜보지 않는다. 푸시했다고 알리고 끝낸다. 결과는 사용자가 물을 때만 확인한다.
