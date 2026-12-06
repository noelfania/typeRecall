import { expect, test } from "@playwright/test";

import { noteTracks } from "../src/generated/noteLessons";

const notesWithDiagrams = noteTracks.flatMap((track) =>
  track.lessons
    .map((lesson) => ({
      lesson,
      count: lesson.parts.reduce((n, part) => n + part.blocks.filter((block) => block.type === "mermaid").length, 0),
    }))
    .filter((item) => item.count > 0),
);

test("도식이 있는 노트가 있다", () => {
  expect(notesWithDiagrams.map((item) => item.lesson.title)).toEqual(
    expect.arrayContaining([expect.stringMatching(/REST/), expect.stringMatching(/연동 경계/), expect.stringMatching(/상세설계/)]),
  );
});

test.describe("노트 mermaid 도식", () => {
  for (const { lesson, count } of notesWithDiagrams) {
    test(`${lesson.title}: 도식 ${count}개가 오류 없이 그려진다`, async ({ page }) => {
      await page.goto("/");
      await page.getByRole("tab", { name: "노트" }).click();
      await page
        .getByRole("navigation", { name: "노트·파일 선택" })
        .getByRole("button", { name: new RegExp(lesson.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) })
        .click();

      const diagrams = page.locator('[data-testid="mermaid"]');
      await expect(diagrams).toHaveCount(count);
      for (let i = 0; i < count; i += 1) {
        const diagram = diagrams.nth(i);
        await diagram.scrollIntoViewIfNeeded();
        await expect(diagram).toHaveAttribute("data-state", "done", { timeout: 15_000 });
        await expect(diagram.locator("svg")).toHaveCount(1);
      }
      await expect(page.locator(".mermaidError")).toHaveCount(0);
    });
  }
});
