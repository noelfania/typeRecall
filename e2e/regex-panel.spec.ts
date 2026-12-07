import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { buildHighlightChars } from "../src/lib/codeHighlight";
import { codeWithoutComments, compile, extractRegexCases } from "../src/lib/regexCases";
import { openAtPart, typingTarget } from "./helpers";

const REGEX_LESSONS = new Set([
  "language-regex-for-javascript-p01",
  "language-regex-for-javascript-p02",
  "language-regex-for-javascript-p03",
  "language-javascript-p09",
]);
// 패턴을 템플릿 문자열로 만들어 대상·패턴을 정적으로 알 수 없는 파트
const NO_CASE_ALLOWED = new Set(["language-javascript-p09-part-19"]);

function partText(partId: string) {
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      const part = lesson.parts.find((item) => item.id === partId);
      if (part) return typingTarget(part.displayContent || part.content, lesson.language);
    }
  }
  throw new Error(partId);
}

test("정규식 레슨의 모든 파트에서 대상 문자열과 패턴을 뽑을 수 있다", () => {
  const missing: string[] = [];
  const broken: string[] = [];
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      if (!REGEX_LESSONS.has(lesson.id)) continue;
      for (const part of lesson.parts) {
        const text = part.displayContent || part.content;
        const cases = extractRegexCases(codeWithoutComments(buildHighlightChars(text, lesson.language)));
        if (cases.length === 0 && !NO_CASE_ALLOWED.has(part.id)) missing.push(part.id);
        for (const c of cases) {
          if (!compile(c.source, c.flags)) broken.push(`${part.id}: /${c.source}/${c.flags}`);
        }
      }
    }
  }
  expect(missing, missing.join("\n")).toEqual([]);
  expect(broken, broken.join("\n")).toEqual([]);
});

test.describe("정규식 2×2 칸", () => {
  test("지금 내 패턴: 치는 동안 지금까지 친 패턴으로 일치 부분이 칠해진다", async ({ page }) => {
    const partId = "language-regex-for-javascript-p01-part-5";
    await openAtPart(page, partId);
    const card = page.locator(".typingCard.isActive");
    const live = card.locator('[data-testid="regex-live"]');
    const first = live.locator(".regexCase").first();
    await expect(live.locator(".regexCase")).toHaveCount(2);
    await expect(first).toHaveAttribute("data-state", "pending");

    // 'grey gray'.match(/gr 까지 — 아직 [ae]y 전이라 "gr" 두 군데만 칠해진다
    const target = partText(partId);
    await page.keyboard.type(target.slice(0, target.indexOf("/gr") + 3));
    await expect(first).toHaveAttribute("data-state", "typing");
    await expect(first.locator(".regexHit")).toHaveText(["gr", "gr"]);

    // 쓰다 만 문자 클래스 [a 는 문법 오류 — 직전 결과를 유지한다
    await page.keyboard.type("[a");
    await expect(first.locator(".regexHit")).toHaveText(["gr", "gr"]);

    await page.keyboard.type("e]y/g);");
    await expect(first).toHaveAttribute("data-state", "done");
    await expect(first.locator(".regexHit")).toHaveText(["grey", "gray"]);
    await expect(first.locator('[data-testid="regex-result"]')).toHaveText("일치 2개");
  });

  test("대상은 문자열만, 목표는 치기 전부터 완성 결과", async ({ page }) => {
    await openAtPart(page, "language-regex-for-javascript-p01-part-5");
    const card = page.locator(".typingCard.isActive");
    const source = card.locator('[data-testid="regex-source"]');
    await expect(source.locator(".regexHit")).toHaveCount(0);
    await expect(source.locator(".regexCaseHead")).toHaveCount(0);
    await expect(source.locator(".regexSubject").first()).toHaveText("grey gray");
    const goal = card.locator('[data-testid="regex-target"]').locator(".regexCase").first();
    await expect(goal).toHaveAttribute("data-state", "done");
    await expect(goal.locator(".regexHit")).toHaveText(["grey", "gray"]);
  });

  test("캡처 그룹은 다른 색으로 칠해지고 비활성 카드는 지금 내 패턴이 치기 전 상태", async ({ page }) => {
    await openAtPart(page, "language-regex-for-javascript-p01-part-6");
    // 바로 다음 카드(part-7)는 비활성 — 목표에 완성 결과
    const next = page.locator('article[data-part-id="language-regex-for-javascript-p01-part-7"]');
    // 비활성 카드도 지금 내 패턴을 드러낸다 — 치기 전 상태
    await expect(next.locator('[data-testid="regex-live"] .regexCase')).toHaveAttribute("data-state", "pending");
    const goal = next.locator('[data-testid="regex-target"]');
    await expect(goal.locator(".regexCase")).toHaveAttribute("data-state", "done");
    // 그룹마다 색이 다르다: 1 = 연, 2 = 월, 3 = 일. 사이의 "-"는 전체 일치(0) 색
    await expect(goal.locator(".regexGroup-1")).toHaveText("2026");
    await expect(goal.locator(".regexGroup-2")).toHaveText("03");
    await expect(goal.locator(".regexGroup-3")).toHaveText("18");
    await expect(goal.locator(".regexGroup-0")).toHaveText(["-", "-"]);
    await expect(goal.locator('[data-testid="regex-result"]')).toHaveText('→ "2026-03-18"');
  });

  test("다 치면 라벨이 목표와 같음으로 바뀐다", async ({ page }) => {
    const partId = "language-regex-for-javascript-p01-part-2";
    await openAtPart(page, partId);
    const card = page.locator(".typingCard.isActive");
    await page.keyboard.type(partText(partId));
    await expect(card.locator(".quadLive .quadLabel")).toContainText("목표와 같음");
  });
});
