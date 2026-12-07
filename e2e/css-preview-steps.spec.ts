import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { visualTracks } from "../src/generated/visualLessons";
import { openAtPart, typingTarget } from "./helpers";

// 선언을 하나 끝낼 때마다(`;`) 미리보기 화면이 실제로 바뀌는지 검사한다.
// 바뀌지 않는 게 정상인 선언만 아래 허용 목록에 둔다 (상태 셀렉터·변수 선언·기본값과 같은 값).
const NO_CHANGE_ALLOWED = new Set<string>([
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
  // :hover는 포인터 상태, cursor는 모양만 바뀌어 미리보기 화면에 드러나지 않는다
  "language-css-p01-part-8|opacity: 0.9;",
  "language-css-p01-part-8|cursor: not-allowed;",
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

test.describe("대상 HTML 원문", () => {
  test("셀렉터 레슨은 원문이 늘 보이고, 치는 셀렉터가 고른 줄이 칠해진다", async ({ page }) => {
    await openAtPart(page, "css-selector-02-basic-selectors");
    const panel = page.locator('.visualCard.isActive [data-testid="preview-html"]');
    await expect(panel.locator(".previewHtmlCode")).toBeVisible();
    // id는 #, class는 . 으로 고른다 — 원문에서 이름이 따로 칠해져 있다
    await expect(panel.locator(".htmlTok-id")).toHaveText('"main"');
    await expect(panel.locator(".htmlTok-class").first()).toHaveText('"note"');

    await page.keyboard.type("p {");
    const matched = panel.locator(".previewHtmlLine.isMatch");
    await expect(matched).toHaveCount(3);
    for (const line of await matched.allTextContents()) {
      expect(line.trim().startsWith("<p")).toBe(true);
    }
  });

  test("다른 CSS 미리보기도 대상 HTML 원문을 늘 보여 주고, 치는 셀렉터가 고른 줄을 칠한다", async ({ page }) => {
    await openAtPart(page, "language-css-p02-part-1");
    const panel = page.locator('.typingCard.isActive [data-testid="preview-html"]');
    // 접기 없이 늘 보인다
    await expect(panel.locator("summary")).toHaveCount(0);
    await expect(panel.locator(".livePreviewLabel")).toHaveText("대상 HTML");
    await expect(panel.locator(".previewHtmlCode")).toContainText("text-center");

    await page.keyboard.type(".text-left   { text-align: left;");
    await expect(page.locator('.typingCard.isActive [data-testid="preview-note"]')).toContainText(
      "text-align: left;",
    );
    await expect(panel.locator(".previewHtmlLine.isMatch")).toHaveCount(1);
  });
});

// 2×2 배치: 대상 HTML | 목표 / 치는 코드 | 지금 내 CSS
test.describe("CSS 카드 배치", () => {
  const boxes = async (page: import("@playwright/test").Page, card: string) => {
    const root = page.locator(card);
    const box = async (selector: string) => (await root.locator(selector).first().boundingBox())!;
    return {
      html: await box('[data-testid="preview-html"]'),
      target: await box('[data-testid="preview-target"]'),
      code: await box(".livePreviewCode .practiceText"),
      live: await box('[data-testid="preview-live"]'),
    };
  };

  for (const [partId, card] of [
    ["css-selector-02-basic-selectors", ".visualCard.isActive"],
    ["language-css-p01-part-2", ".typingCard.isActive"],
    ["language-css-p02-part-6", ".typingCard.isActive"],
  ] as const) {
    test(`${partId}: 왼쪽 대상 HTML→코드, 오른쪽 목표→지금 내 CSS`, async ({ page }) => {
      await openAtPart(page, partId);
      const b = await boxes(page, card);
      // 윗줄: 대상 HTML 왼쪽, 목표 오른쪽
      expect(b.html.x + b.html.width).toBeLessThanOrEqual(b.target.x);
      expect(Math.abs(b.html.y - b.target.y)).toBeLessThan(40);
      // 왼쪽 열: 코드는 대상 HTML 바로 밑
      expect(b.code.y).toBeGreaterThan(b.html.y + b.html.height - 1);
      expect(b.code.x + b.code.width).toBeLessThanOrEqual(b.live.x);
      // 오른쪽 열: 지금 내 CSS는 목표 밑
      expect(b.live.y).toBeGreaterThan(b.target.y + b.target.height - 1);
      expect(Math.abs(b.live.x - b.target.x)).toBeLessThan(4);
      // 4분할: 아랫줄 두 칸이 같은 높이에서 시작하고, 두 열의 폭이 같다
      const root = page.locator(card);
      const codeCell = (await root.locator(".livePreviewCode").boundingBox())!;
      const liveCell = (await root.locator(".livePreviewLive").boundingBox())!;
      expect(Math.abs(codeCell.y - liveCell.y)).toBeLessThan(2);
      expect(Math.abs(codeCell.width - liveCell.width)).toBeLessThan(2);
      // 지금 내 CSS가 카드 안에 다 들어온다 (둥근 모서리에 잘리지 않음)
      const cardBox = (await root.boundingBox())!;
      expect(liveCell.y + liveCell.height).toBeLessThanOrEqual(cardBox.y + cardBox.height - 8);
    });
  }

  test("좁은 화면에서는 대상 HTML → 목표 → 코드 → 지금 내 CSS 순으로 쌓는다", async ({ page }) => {
    await openAtPart(page, "language-css-p01-part-2");
    await page.setViewportSize({ width: 420, height: 900 });
    const b = await boxes(page, ".typingCard.isActive");
    expect(b.target.y).toBeGreaterThan(b.html.y + b.html.height - 1);
    expect(b.code.y).toBeGreaterThan(b.target.y + b.target.height - 1);
    expect(b.live.y).toBeGreaterThan(b.code.y + b.code.height - 1);
  });
});
