import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { visualTracks } from "../src/generated/visualLessons";
import { openAtPart, typingTarget } from "./helpers";

// 선언을 하나 끝낼 때마다(`;`) 미리보기 화면이 실제로 바뀌는지 검사한다.
// 바뀌지 않는 게 정상인 선언만 아래 허용 목록에 둔다 (상태 셀렉터·변수 선언·기본값과 같은 값).
const NO_CHANGE_ALLOWED = new Set<string>([
  // 이미 2행에 있어 행 지정만으로는 그대로 — 다음 줄 grid-column에서 이동한다
  "css-grid-01-flip-layout|grid-row: 2;",
  // 방문·호버·클릭 상태가 되어야 보인다
  "css-selector-03-link-selectors|color: #7c3aed;",
  "css-selector-03-link-selectors|background: #fde68a;",
  "css-selector-03-link-selectors|color: #ef4444;",
  "language-css-p03-part-3|background-color: #111827;",
  // 변수 선언만으로는 화면이 바뀌지 않는다 — 사용처(var()) 줄에서 바뀐다
  "css-selector-29-root|--color-text: #2563eb;",
  "css-selector-29-root|--mgn-text: 1.5em;",
  // 링크를 눌러 해시가 바뀌어야 보인다
  "css-selector-32-target|display: block;",
  // 안쪽을 스크롤해야 달라붙는 게 보인다
  "language-css-p03-part-2|top: 0;",
]);

type PreviewPart = { id: string; target: string; card: string };

function previewParts(): PreviewPart[] {
  const parts: PreviewPart[] = [];
  for (const track of visualTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        if (part.preview) {
          parts.push({ id: part.id, target: typingTarget(part.displayContent, part.language), card: ".visualCard" });
        }
      }
    }
  }
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        if (part.preview) {
          parts.push({
            id: part.id,
            target: typingTarget(part.displayContent || part.content, lesson.language),
            card: ".typingCard",
          });
        }
      }
    }
  }
  return parts;
}

test.describe("CSS 미리보기 선언 단위 변화", () => {
  for (const part of previewParts()) {
    test(`선언마다 화면이 바뀐다: ${part.id}`, async ({ page }) => {
      await openAtPart(page, part.id);
      const note = page.locator(`${part.card}.isActive [data-testid="preview-note"]`);
      const steps = part.target.split(/(?<=;)/).filter((step) => step.includes(";"));
      const unchanged: string[] = [];
      let typed = 0;
      for (const step of steps) {
        await page.keyboard.type(step);
        typed += step.length;
        await expect(note).toBeVisible();
        // 번쩍임 계산이 끝나 개수가 표시될 때까지 기다린다
        await expect(note).toContainText(/요소 \d+개 변경|화면 변화 없음/);
        const text = (await note.textContent()) ?? "";
        const declaration = text.replace(/^방금/, "").split(" — ")[0].split(" · ")[0].trim();
        if (text.includes("화면 변화 없음")) {
          unchanged.push(`${part.id}|${declaration}`);
        }
      }
      expect(typed).toBeGreaterThan(0);
      const unexpected = unchanged.filter((key) => !NO_CHANGE_ALLOWED.has(key));
      expect(unexpected, unexpected.join("\n")).toEqual([]);
    });
  }
});
