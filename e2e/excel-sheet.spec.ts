import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { evaluateFormula, formulaRefs, resultCells } from "../src/lib/excelFormula";
import { openAtPart, typingTarget } from "./helpers";

function sheetParts() {
  return languageTracks.flatMap((track) =>
    track.lessons.flatMap((lesson) =>
      lesson.parts.filter((part) => part.sheet).map((part) => ({ part, language: lesson.language })),
    ),
  );
}

const formulaOf = (text: string) => text.split("\n").filter((line) => line.trim().startsWith("=")).pop()!.trim();

// 시트 결과는 계산기로 낸다 — 적어 둔 기대값과 같아야 계산기와 예시 데이터가 둘 다 맞다
test("엑셀 예시 시트의 수식 결과가 기대값과 같고 모든 참조가 시트 위치를 찾는다", () => {
  const wrong: string[] = [];
  const parts = sheetParts();
  expect(parts.length).toBeGreaterThanOrEqual(10);
  for (const { part } of parts) {
    const spec = part.sheet!;
    const formula = formulaOf(part.displayContent || part.content);
    const got = resultCells(spec).map((_, index) => evaluateFormula(spec, formula, index));
    const norm = (v: unknown) => (v === "" ? null : v);
    if (JSON.stringify(got.map(norm)) !== JSON.stringify(spec.expect.map(norm))) {
      wrong.push(`${part.id}: ${formula} → ${JSON.stringify(got)} (기대 ${JSON.stringify(spec.expect)})`);
    }
    for (const ref of formulaRefs(spec, formula)) {
      if (!ref.area) wrong.push(`${part.id}: 참조 위치를 못 찾음 ${ref.text}`);
    }
  }
  expect(wrong, wrong.join("\n")).toEqual([]);
});

test.describe("엑셀 시트 칸", () => {
  test("참조를 친 만큼 범위가 같은 색으로 칠해지고, 수식을 다 치면 결과가 들어간다", async ({ page }) => {
    const partId = "language-excel-p01-part-2";
    await openAtPart(page, partId);
    const panel = page.locator('.typingCard.isActive [data-testid="excel-panel"]');
    await expect(panel).toHaveAttribute("open", "");
    await expect(panel.locator("td.isRef")).toHaveCount(0);

    const part = sheetParts().find((item) => item.part.id === partId)!;
    const target = typingTarget(part.part.displayContent, part.language);
    // =MATCH(B7, 까지 — 첫 참조 B7만 칠해진다
    await page.keyboard.type(target.slice(0, target.indexOf("B7") + 2));
    await expect(panel.locator('td[data-ref="0"]')).toHaveText(["103"]);
    await expect(panel.locator('td[data-result="true"]')).toHaveText("");

    // A2:A100 까지 — 화면에 있는 A2:A7이 두 번째 색으로
    await page.keyboard.type(target.slice(target.indexOf("B7") + 2, target.indexOf("A100") + 4));
    await expect(panel.locator('td[data-ref="1"]')).toHaveCount(6);

    await page.keyboard.type(target.slice(target.indexOf("A100") + 4));
    await expect(panel.locator('td[data-result="true"]')).toHaveText("3");
  });

  test("표 이름 참조와 다른 시트 참조도 칠하고, 아래로 채운 결과를 보여 준다", async ({ page }) => {
    await openAtPart(page, "language-excel-p01-part-3");
    // 다음 카드(part-4)는 비활성 — 완성 상태: 사원목록[성명]·[사원ID] 열이 칠해지고 결과 park
    const next = page.locator('article[data-part-id="language-excel-p01-part-4"] [data-testid="excel-panel"]');
    await expect(next.locator('td[data-ref="0"]')).toHaveText(["kim", "lee", "park", "choi", "kang"]);
    await expect(next.locator('td[data-result="true"]')).toHaveText("park");

    await openAtPart(page, "language-excel-p02-part-1");
    const panel = page.locator('.typingCard.isActive [data-testid="excel-panel"]');
    await expect(panel.locator(".excelSheetName")).toHaveText(["사원", "부서목록"]);
    // 아래로 채운 수식 칸 3개 (치기 전이라 비어 있음)
    await expect(panel.locator('td[data-result="true"]')).toHaveText(["", "", ""]);
    // 다음 카드(IFERROR+VLOOKUP)는 완성 상태 — 부서목록!A:B가 칠해지고, 없는 부서(99)는 빈칸
    const vlookup = page.locator('article[data-part-id="language-excel-p02-part-2"] [data-testid="excel-panel"]');
    await expect(vlookup.locator('td[data-result="true"]')).toHaveText(["dev", "sales", ""]);
    await expect(vlookup.locator('td[data-ref="1"]')).toHaveCount(8);
  });
});
