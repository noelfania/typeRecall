import { expect, test } from "@playwright/test";

import { lexiconTracks } from "../src/generated/lexiconLessons";
import { openAtPart } from "./helpers";

const diagramParts = lexiconTracks.flatMap((track) =>
  track.lessons.flatMap((lesson) => lesson.parts.filter((part) => part.diagram)),
);

test("용어 도식에는 답(answer·aliases)이 들어 있지 않다", () => {
  expect(diagramParts.length).toBeGreaterThanOrEqual(28);
  const leaks = diagramParts.flatMap((part) =>
    [part.answer, ...part.aliases]
      .filter((word) => word && part.diagram!.toLowerCase().includes(word.toLowerCase()))
      .map((word) => `${part.id}: ${word}`),
  );
  expect(leaks).toEqual([]);
});

test.describe("용어 카드 mermaid 도식", () => {
  // 트랙별로 한 번 열고 그 안의 도식을 모두 확인한다
  const byFirst = new Map<string, string[]>();
  for (const track of lexiconTracks) {
    const ids = track.lessons.flatMap((lesson) => lesson.parts.filter((part) => part.diagram).map((part) => part.id));
    if (ids.length) byFirst.set(track.id, ids);
  }

  for (const [trackId, ids] of byFirst) {
    test(`${trackId}: 도식 ${ids.length}개가 오류 없이 그려진다`, async ({ page }) => {
      await openAtPart(page, ids[0]);
      // 활성 카드(어두운 바탕)도 그려진다
      const active = page.locator('.lexiconCard.isActive [data-testid="mermaid"]');
      await expect(active).toHaveAttribute("data-state", "done", { timeout: 15_000 });

      for (const id of ids) {
        const diagram = page.locator(`article[data-part-id="${id}"] [data-testid="mermaid"]`);
        await diagram.scrollIntoViewIfNeeded();
        await expect(diagram).toHaveAttribute("data-state", "done", { timeout: 15_000 });
        await expect(diagram.locator("svg")).toHaveCount(1);
      }
      await expect(page.locator(".mermaidError")).toHaveCount(0);
    });
  }

  test("화면에서 먼 카드의 도식은 아직 그리지 않는다", async ({ page }) => {
    const archIds = byFirst.get([...byFirst.keys()].find((key) => /arch/.test(key))!)!;
    await openAtPart(page, archIds[0]);
    const far = page.locator(`article[data-part-id="${archIds[archIds.length - 1]}"] [data-testid="mermaid"]`);
    await expect(far).toHaveAttribute("data-state", "loading");
  });
});
