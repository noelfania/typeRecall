import { expect, type Locator, type Page } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { lexiconTracks } from "../src/generated/lexiconLessons";
import { visualTracks } from "../src/generated/visualLessons";
import { buildHighlightChars } from "../src/lib/codeHighlight";

export function typingTarget(text: string, language: string) {
  return buildHighlightChars(text, language)
    .filter((item) => item.logicalIndex !== null)
    .map((item) => item.char)
    .join("");
}

/** 저장된 위치를 심어 해당 파트에서 앱을 연다 */
export async function openAtPart(page: Page, partId: string) {
  const position = findPosition(partId);
  await page.addInitScript((value) => {
    localStorage.setItem("gmtl-type-recall-position", JSON.stringify(value));
  }, position);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  // 카드 머리를 누른다 — 가운데를 누르면 미리보기 폭 슬라이더 같은 조작부가 걸릴 수 있다
  await page.locator(".typingCard.isActive .typingCardHeader").click();
}

function findPosition(partId: string) {
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      if (lesson.parts.some((part) => part.id === partId)) {
        return {
          tab: "language",
          trackId: track.id,
          lessonId: lesson.id,
          partId,
        };
      }
    }
  }
  for (const track of visualTracks) {
    for (const lesson of track.lessons) {
      if (lesson.parts.some((part) => part.id === partId)) {
        // 시각 레슨은 언어 탭의 CSS 트랙에 합쳐져 있다
        return { tab: "language", trackId: "css", lessonId: lesson.id, partId };
      }
    }
  }
  for (const track of lexiconTracks) {
    for (const lesson of track.lessons) {
      if (lesson.parts.some((part) => part.id === partId)) {
        return {
          tab: "lexicon",
          trackId: track.id,
          lessonId: lesson.id,
          partId,
        };
      }
    }
  }
  throw new Error(`파트를 찾을 수 없음: ${partId}`);
}

/**
 * UI 대전제(AGENTS.md) 검사 — 대상 | 목표 / 타이핑 | 지금 내 것.
 * 대상은 목표 왼쪽 같은 줄, 코드와 지금 내 것은 같은 줄·같은 폭, 모든 칸은 카드 안, 접기 없음.
 */
export async function expectQuadLayout(card: Locator) {
  const quad = card.locator(".quad").first();
  await expect(quad).toBeVisible();
  await expect(quad.locator("details")).toHaveCount(0);
  // 스크롤 중에도 칸끼리 비교할 수 있게 모든 위치를 한 시점에 잰다
  const boxes = await card.evaluate((cardEl) => {
    const quadEl = cardEl.querySelector(".quad")!;
    const rect = (el: Element | null) => {
      if (!el) return null;
      const { x, y, width, height } = el.getBoundingClientRect();
      return { x, y, width, height };
    };
    const line = (name: string, side: "Top" | "Left") =>
      Number.parseFloat(
        getComputedStyle(quadEl.querySelector(`:scope > .${name}`)!)[`border${side}Width`],
      );
    const cell = (name: string) => rect(quadEl.querySelector(`:scope > .${name}`));
    return {
      card: rect(cardEl)!,
      source: cell("quadSource"),
      target: cell("quadTarget")!,
      code: cell("quadCode")!,
      live: cell("quadLive")!,
      lines: {
        middle: [line("quadCode", "Top"), line("quadLive", "Top")],
        center: [line("quadTarget", "Left"), line("quadLive", "Left")],
      },
      // 칸은 카드 바닥까지 차므로, 잘리는지는 칸 안 내용의 아래끝으로 본다
      contentBottom: Math.max(
        ...["quadCode", "quadLive"].flatMap((name) =>
          [...quadEl.querySelectorAll(`:scope > .${name} > *`)].map(
            (el) => el.getBoundingClientRect().bottom,
          ),
        ),
      ),
    };
  });
  const { card: cardBox, source, target, code, live, lines, contentBottom } = boxes;
  const cells = [target, code, live];
  if (source) {
    expect(Math.abs(source.y - target.y)).toBeLessThan(2);
    expect(source.x + source.width).toBeLessThanOrEqual(target.x + 1);
    expect(Math.abs(source.width - target.width)).toBeLessThan(2);
    cells.push(source);
  }
  expect(Math.abs(code.y - live.y)).toBeLessThan(2);
  expect(Math.abs(code.width - live.width)).toBeLessThan(2);
  expect(code.x + code.width).toBeLessThanOrEqual(live.x + 1);
  expect(code.y).toBeGreaterThanOrEqual(target.y + target.height - 1);
  for (const cell of cells) {
    expect(cell.x).toBeGreaterThanOrEqual(cardBox.x - 1);
    expect(cell.x + cell.width).toBeLessThanOrEqual(
      cardBox.x + cardBox.width + 1,
    );
  }
  expect(contentBottom).toBeLessThanOrEqual(cardBox.y + cardBox.height - 8);
  // 네 칸 사이 십자 구분선 — 칸끼리 맞닿아야 선이 끊기지 않는다
  expect(Math.min(...lines.middle)).toBeGreaterThan(0);
  expect(lines.center[1]).toBeGreaterThan(0);
  expect(Math.abs(target.y + target.height - live.y)).toBeLessThan(1);
  if (source) {
    expect(lines.center[0]).toBeGreaterThan(0);
    expect(Math.abs(target.x - live.x)).toBeLessThan(1);
  }
}
