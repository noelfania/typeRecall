import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { openAtPart, typingTarget } from "./helpers";

test("SQL 레슨의 모든 조회(SELECT/WITH) 파트에 표 보기가 있다", () => {
  const missing: string[] = [];
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      // SQL 트랙 = 표준 SQL 레슨 + PostgreSQL 전용 레슨. 둘 다 실제 PostgreSQL(PGlite)로 표를 계산한다
      if (!/^language-sql-/.test(lesson.id)) continue;
      for (const part of lesson.parts) {
        const sql = part.content.replace(/--.*$/gm, "").trim();
        if (/^(SELECT|WITH)\b/i.test(sql) && !part.sqlView) missing.push(part.id);
      }
    }
  }
  expect(missing, missing.join(", ")).toEqual([]);
});

function partTarget(partId: string) {
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      const part = lesson.parts.find((item) => item.id === partId);
      if (part) return typingTarget(part.displayContent || part.content, lesson.language);
    }
  }
  throw new Error(partId);
}

test.describe("SQL 2×2 칸", () => {
  test("원본은 칠 없이, 목표는 WHERE에 걸린 행과 결과, 지금 내 쿼리는 다 치면 결과", async ({ page }) => {
    const partId = "language-sql-p01-part-4";
    await openAtPart(page, partId);
    const card = page.locator(".typingCard.isActive");
    const source = card.locator('[data-testid="sql-source"]');
    await expect(source.locator(".sqlTableTitle")).toHaveText(["users"]);
    await expect(source.locator('tr[data-marked="true"]')).toHaveCount(0);
    await expect(source.locator(".sqlNull")).toHaveText("NULL");

    const goal = card.locator('[data-testid="sql-target"]');
    // user_age >= 30 → kim(30), kang(41). park은 NULL이라 걸리지 않는다
    await expect(goal.locator('tr[data-marked="true"] td:nth-child(2)')).toHaveText(["kim", "kang"]);
    await expect(goal.locator(".sqlTableBox.isResult tbody tr")).toHaveCount(2);

    // 치기 전: 실행 전
    await expect(card.locator('[data-testid="sql-live-pending"]')).toBeVisible();
    const target = partTarget(partId);
    await page.keyboard.type(target.slice(0, -1));
    await expect(card.locator('[data-testid="sql-live-pending"]')).toBeVisible();
    await page.keyboard.type(target.slice(-1));
    const live = card.locator('[data-testid="sql-live"]');
    await expect(live.locator(".sqlTableBox.isResult tbody tr")).toHaveCount(2);
    await expect(card.locator(".quadLive .quadLabel")).toContainText("목표와 같음");
  });

  test("LEFT JOIN은 짝이 없는 행을 NULL로 남긴다", async ({ page }) => {
    await openAtPart(page, "language-sql-p03-part-2");
    const result = page.locator('.typingCard.isActive [data-testid="sql-target"] .sqlTableBox.isResult');
    await expect(result.locator("tbody tr").last()).toContainText("choi");
    await expect(result.locator("tbody tr").last().locator(".sqlNull")).toHaveCount(1);
  });

  test("UPDATE·DELETE·트랜잭션: 실행 전 | 목표(실행 후)로 나누고 바뀐 행을 칠한다", async ({ page }) => {
    await openAtPart(page, "language-sql-p01-part-8");
    let card = page.locator(".typingCard.isActive");
    await expect(card.locator(".quadSource .quadLabel")).toHaveText("실행 전");
    await expect(card.locator('[data-testid="sql-source"] .sqlTableTitle')).toHaveText(["users (전)"]);
    const goal = card.locator('[data-testid="sql-target"]');
    // DELETE … WHERE user_id = 2 → 목표에서 lee가 지워질 행, 실행 후 3행
    await expect(goal.locator("tr.tone-removed")).toContainText("lee");
    await expect(goal.locator(".sqlTableBox.isResult tbody tr")).toHaveCount(3);

    await openAtPart(page, "language-sql-p04-part-8");
    card = page.locator(".typingCard.isActive");
    // 계좌 1 → 2로 100 이체: 두 행 모두 바뀜
    const after = card.locator('[data-testid="sql-target"] .sqlTableBox.isResult');
    await expect(after.locator("tr.tone-changed")).toHaveCount(2);
    await expect(after.locator("tbody")).toContainText("400");
  });

});
