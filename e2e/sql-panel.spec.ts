import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { openAtPart } from "./helpers";

test("SQL 레슨의 모든 조회(SELECT/WITH) 파트에 표 보기가 있다", () => {
  const missing: string[] = [];
  for (const track of languageTracks) {
    if (track.id !== "sql") continue;
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        const sql = part.content.replace(/--.*$/gm, "").trim();
        if (/^(SELECT|WITH)\b/i.test(sql) && !part.sqlView) missing.push(part.id);
      }
    }
  }
  expect(missing, missing.join(", ")).toEqual([]);
});

test.describe("SQL 표 보기", () => {
  test("WHERE에 걸린 원본 행이 칠해지고 결과 표가 나온다", async ({ page }) => {
    await openAtPart(page, "language-sql-p01-part-4");
    const panel = page.locator('.typingCard.isActive [data-testid="sql-panel"]');
    await expect(panel).toHaveAttribute("open", "");
    const [users, result] = [panel.locator(".sqlTableBox").nth(0), panel.locator(".sqlTableBox.isResult")];
    await expect(users.locator(".sqlTableTitle")).toHaveText("users");
    // user_age >= 30 → kim(30), kang(41). park은 NULL이라 걸리지 않는다
    await expect(users.locator('tr[data-marked="true"] td:nth-child(2)')).toHaveText(["kim", "kang"]);
    await expect(result.locator("tbody tr")).toHaveCount(2);
    await expect(users.locator(".sqlNull")).toHaveText("NULL");
  });

  test("LEFT JOIN은 짝이 없는 행을 NULL로 남긴다", async ({ page }) => {
    await openAtPart(page, "language-sql-p03-part-2");
    const result = page.locator('.typingCard.isActive [data-testid="sql-panel"] .sqlTableBox.isResult');
    await expect(result.locator("tbody tr").last()).toContainText("choi");
    await expect(result.locator("tbody tr").last().locator(".sqlNull")).toHaveCount(1);
  });

  test("UPDATE·DELETE·트랜잭션은 전 → 후를 보여 주고 바뀐 행을 칠한다", async ({ page }) => {
    await openAtPart(page, "language-sql-p01-part-8");
    let panel = page.locator('.typingCard.isActive [data-testid="sql-panel"]');
    await expect(panel.locator("summary")).toHaveText("실행 전 → 후");
    await expect(panel.locator(".sqlTableTitle")).toHaveText(["users (전)", "users (후)"]);
    // DELETE … WHERE user_id = 2 → 전 표에서 lee가 지워질 행
    await expect(panel.locator(".sqlTableBox").first().locator("tr.tone-removed")).toContainText("lee");
    await expect(panel.locator(".sqlTableBox.isResult tbody tr")).toHaveCount(3);

    await openAtPart(page, "language-sql-p04-part-8");
    panel = page.locator('.typingCard.isActive [data-testid="sql-panel"]');
    // 계좌 1 → 2로 100 이체: 두 행 모두 바뀜
    await expect(panel.locator(".sqlTableBox.isResult tr.tone-changed")).toHaveCount(2);
    await expect(panel.locator(".sqlTableBox.isResult tbody")).toContainText("400");
  });
});
