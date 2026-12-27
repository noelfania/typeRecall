import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { visualTracks } from "../src/generated/visualLessons";
import { buildHighlightChars } from "../src/lib/codeHighlight";
import { codeWithoutComments, extractRegexCases } from "../src/lib/regexCases";
import { expectQuadLayout, openAtPart } from "./helpers";

// UI 대전제(AGENTS.md): 패널이 붙는 모든 파트는 대상 | 목표 / 타이핑 | 지금 내 것 2×2다.
// 새 패널을 만들면 여기 대상 목록에 들어가는지 확인한다.
const REGEX_PANEL_LESSONS = new Set([
  "language-regex-for-javascript-p01",
  "language-regex-for-javascript-p02",
  "language-regex-for-javascript-p03",
  "language-javascript-p09",
]);

type Kind = "css" | "excel" | "regex" | "sql" | "shell" | "http";
const parts: { id: string; kind: Kind }[] = [];
for (const track of languageTracks) {
  for (const lesson of track.lessons) {
    for (const part of lesson.parts) {
      const text = part.displayContent || part.content;
      if (part.preview) parts.push({ id: part.id, kind: "css" });
      else if (part.sqlView) parts.push({ id: part.id, kind: "sql" });
      else if (part.io) parts.push({ id: part.id, kind: "shell" });
      else if (part.exchange) parts.push({ id: part.id, kind: "http" });
      else if (
        part.sheet &&
        text.split("\n").some((line) => line.trim().startsWith("="))
      )
        parts.push({ id: part.id, kind: "excel" });
      else if (
        REGEX_PANEL_LESSONS.has(lesson.id) &&
        extractRegexCases(
          codeWithoutComments(buildHighlightChars(text, lesson.language)),
        ).length > 0
      )
        parts.push({ id: part.id, kind: "regex" });
    }
  }
}
for (const track of visualTracks) {
  for (const lesson of track.lessons) {
    for (const part of lesson.parts)
      if (part.preview) parts.push({ id: part.id, kind: "css" });
  }
}

test("대상 목록에 패널 종류가 모두 있다", () => {
  const kinds = new Set(parts.map((part) => part.kind));
  expect([...kinds].sort()).toEqual(["css", "excel", "http", "regex", "shell", "sql"]);
});

test.describe("2×2 대전제", () => {
  for (const part of parts) {
    test(`${part.kind} ${part.id}`, async ({ page }) => {
      await openAtPart(page, part.id);
      const card = page.locator(".typingCard.isActive");
      await expectQuadLayout(card);
      // 다음 카드가 같은 패널이면 비활성이라도 지금 내 것 칸을 드러낸다
      const next = page.locator(".typingCard.isActive + .typingCard");
      if (
        (await next.count()) > 0 &&
        (await next.locator(".quad").count()) > 0
      ) {
        await expect(next.locator(".quad > .quadLive")).toHaveCount(1);
      }
    });
  }
});

test.describe("좁은 화면은 대상 → 목표 → 코드 → 지금 내 것 한 열", () => {
  const firstOf = (kind: Kind) => parts.find((part) => part.kind === kind)!;
  for (const kind of ["css", "excel", "regex", "sql", "shell", "http"] as Kind[]) {
    test(kind, async ({ page }) => {
      await openAtPart(page, firstOf(kind).id);
      await page.setViewportSize({ width: 420, height: 900 });
      const quad = page.locator(".typingCard.isActive .quad").first();
      for (const cell of await quad.locator(":scope > .quadCell").all()) {
        await expect(cell).toHaveCSS("border-left-width", "0px");
      }
      const ys: number[] = [];
      for (const area of [
        ".quadSource",
        ".quadTarget",
        ".quadCode",
        ".quadLive",
      ]) {
        const cell = quad.locator(`:scope > ${area}`);
        if ((await cell.count()) === 0) continue;
        const b = (await cell.boundingBox())!;
        ys.push(b.y);
      }
      expect(ys.length).toBeGreaterThanOrEqual(3);
      for (let i = 1; i < ys.length; i++)
        expect(ys[i]).toBeGreaterThan(ys[i - 1]);
    });
  }
});
