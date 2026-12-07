import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { openAtPart, typingTarget } from "./helpers";

// HTTP 통신 감 잡기: 요청 원문을 치면 옆 칸의 서버 응답이 바뀐다 (대상 서버 | 목표 응답 / 요청 | 지금 내 응답)

function partText(partId: string) {
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      const part = lesson.parts.find((item) => item.id === partId);
      if (part) return typingTarget(part.displayContent || part.content, lesson.language);
    }
  }
  throw new Error(partId);
}

test.describe("HTTP 요청 → 응답", () => {
  test("Authorization 줄을 다 싣는 순간 401 → 200", async ({ page }) => {
    const partId = "language-http-p01-part-4";
    await openAtPart(page, partId);
    const card = page.locator(".typingCard.isActive");
    const live = card.getByTestId("http-live");
    await expect(card.getByTestId("http-source")).toContainText("로그인한 사용자만");
    await expect(card.getByTestId("http-target")).toHaveAttribute("data-status", "200");
    await expect(live).toHaveAttribute("data-status", "401");

    const target = partText(partId);
    const tokenEnd = target.length;
    // 토큰 끝 한 글자 전까지는 아직 401
    await page.keyboard.type(target.slice(0, tokenEnd - 1));
    await expect(live).toHaveAttribute("data-status", "401");
    await page.keyboard.type(target.slice(tokenEnd - 1));
    await expect(live).toHaveAttribute("data-status", "200");
    await expect(live.locator(".httpStatus")).toHaveClass(/isChanged/);
    await expect(card.locator(".quadLive .quadLabel")).toContainText("목표와 같음");
  });

  test("If-None-Match를 실으면 200 → 304, 본문이 사라진다", async ({ page }) => {
    const partId = "language-http-p02-part-1";
    await openAtPart(page, partId);
    const live = page.locator(".typingCard.isActive").getByTestId("http-live");
    await expect(live).toHaveAttribute("data-status", "200");
    await expect(live.locator(".httpBody")).toHaveCount(1);
    await page.keyboard.type(partText(partId));
    await expect(live).toHaveAttribute("data-status", "304");
    await expect(live.locator(".httpBody")).toHaveCount(0);
  });

  test("POST: Content-Type만 실으면 400, 본문까지 실으면 201 + Location", async ({ page }) => {
    const partId = "language-http-p01-part-3";
    await openAtPart(page, partId);
    const live = page.locator(".typingCard.isActive").getByTestId("http-live");
    await expect(live).toHaveAttribute("data-status", "415");
    const target = partText(partId);
    const bodyAt = target.indexOf("{");
    await page.keyboard.type(target.slice(0, bodyAt));
    await expect(live).toHaveAttribute("data-status", "400");
    await page.keyboard.type(target.slice(bodyAt));
    await expect(live).toHaveAttribute("data-status", "201");
    await expect(live).toContainText("Location: /orders/1024");
  });

  test("비활성 다음 카드는 아무것도 안 실은 요청의 응답을 보여 준다", async ({ page }) => {
    await openAtPart(page, "language-http-p02-part-4");
    const next = page.locator(".typingCard.isActive + .typingCard");
    await expect(next.getByTestId("http-live")).toHaveAttribute("data-status", "200");
    await expect(next.getByTestId("http-live")).not.toContainText("Access-Control-Allow-Origin");
    await expect(next.getByTestId("http-target")).toContainText("Access-Control-Allow-Origin");
  });
});
