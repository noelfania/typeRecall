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

const scenarioParts = noteTracks
  .flatMap((track) => track.lessons.flatMap((lesson) => lesson.parts))
  .filter((part) => part.scenario?.symptomDiagram || part.scenario?.answerDiagram);

test("판단 시나리오: 증상 도식은 바로, 기본안 도식은 고른 뒤에만 보인다", async ({ page }) => {
  expect(scenarioParts.length).toBeGreaterThanOrEqual(5);
  await page.goto("/");
  await page.getByRole("tab", { name: "노트" }).click();
  await page.getByRole("navigation", { name: "노트·파일 선택" }).getByRole("button", { name: /아키텍처 판단 시나리오/ }).click();

  for (const part of scenarioParts) {
    const card = page.locator(`article[data-part-id="${part.id}"]`);
    await card.scrollIntoViewIfNeeded();
    const diagrams = card.locator('[data-testid="mermaid"]');
    const before = part.scenario!.symptomDiagram ? 1 : 0;
    await expect(diagrams).toHaveCount(before);

    await card.locator(".scenarioOption").first().click();
    const after = before + (part.scenario!.answerDiagram ? 1 : 0);
    await expect(diagrams).toHaveCount(after);
    for (let i = 0; i < after; i += 1) {
      await diagrams.nth(i).scrollIntoViewIfNeeded();
      await expect(diagrams.nth(i)).toHaveAttribute("data-state", "done", { timeout: 15_000 });
    }
  }
  await expect(page.locator(".mermaidError")).toHaveCount(0);
});
