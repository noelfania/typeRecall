import { expect, test } from "@playwright/test";
import { openAtPart } from "./helpers";


async function readRadii(page: import("@playwright/test").Page, selectors: string[]) {
  return page.evaluate((list) => {
    return list.map((selector) => {
      const element = document.querySelector(selector);
      if (!element) {
        return { selector, radius: null };
      }
      return {
        selector,
        radius: getComputedStyle(element).borderRadius,
      };
    });
  }, selectors);
}

test.describe("개발 예문 타이핑 연습", () => {
  test("3열 Docs Shell·스크롤 카드·진행률·라운드 모서리가 보인다", async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "개발 예문 타이핑 연습" }),
    ).toBeAttached();
    await expect(page.getByLabel("문서 탐색")).toBeVisible();
    await expect(page.getByLabel("현재 레슨 파트")).toBeVisible();
    // 처음 방문하면 CSS Grid 미리보기 카드부터 시작한다
    await expect(page.getByLabel("시각 참고")).toBeVisible();
    await expect(page.locator(".typingCard.isActive")).toBeVisible();
    await expect(page.getByLabel("정확도")).toContainText(/\d+\/\d+/);
    await expect(page.getByRole("button", { name: "다시 시작" })).toBeVisible();
    await expect(page.getByRole("button", { name: "이전 파트" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: /다음 파트|처음으로/ }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /테마로 전환/ }),
    ).toBeVisible();

    // 좌측에는 레슨만, 파트 상세는 우측
    await expect(page.locator(".sidebar .partsToc")).toHaveCount(0);
    await expect(page.locator(".rightToc .partsTocLink").first()).toBeVisible();

    const navGroups = page.locator(".sidebar .navGroup");
    await expect(navGroups.first()).toBeVisible();
    expect(await navGroups.count()).toBeGreaterThan(0);

    const radii = await readRadii(page, [
      ".typingCard.isActive",
      ".btnPrimary",
      ".btnGhost",
    ]);

    for (const item of radii) {
      expect(item.radius, `${item.selector} border-radius`).not.toBe("0px");
      expect(item.radius, `${item.selector} border-radius`).not.toBeNull();
    }

    const markerColor = await page.locator(".sidebar .navMarker").evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );
    // emerald-500 ≈ rgb(16, 185, 129)
    expect(markerColor).toMatch(/rgb\(\s*16,\s*185,\s*129\s*\)/);

    await page.screenshot({
      path: testInfo.outputPath("home-scroll-stack-light.png"),
      fullPage: true,
    });
  });

  test("다시 시작 버튼으로 입력을 초기화할 수 있다", async ({ page }, testInfo) => {
    await page.goto("/");

    const practiceText = page.locator(".typingCard.isActive .practiceText");
    await expect(practiceText).toBeVisible();
    await expect(page.getByLabel("정확도")).toBeVisible();

    await page.getByRole("button", { name: "다시 시작" }).click();
    await expect(page.getByLabel("정확도")).toContainText(/0\/\d+/);

    await page.screenshot({
      path: testInfo.outputPath("reset-ready.png"),
      fullPage: true,
    });
  });

  test("우측 목차·다음·이전 파트로 활성 카드를 바꾼다", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const tocLinks = page.locator(".rightToc .partsTocLink");
    await expect(tocLinks.first()).toHaveClass(/isActive/);

    await tocLinks.nth(1).click();
    await expect(tocLinks.nth(1)).toHaveClass(/isActive/);
    await expect(page.locator(".typingCard.isActive")).toBeVisible();

    await page.getByRole("button", { name: "다음 파트" }).click();
    await expect(tocLinks.nth(2)).toHaveClass(/isActive/);

    await page.getByRole("button", { name: "이전 파트" }).click();
    await expect(tocLinks.nth(1)).toHaveClass(/isActive/);
  });

  test("테마 토글로 다크 모드를 전환한다", async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    await page.getByRole("button", { name: "다크 테마로 전환" }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);

    const stored = await page.evaluate(() =>
      localStorage.getItem("gmtl-type-recall-theme"),
    );
    expect(stored).toBe("dark");

    await page.screenshot({
      path: testInfo.outputPath("home-scroll-stack-dark.png"),
      fullPage: true,
    });

    await page.getByRole("button", { name: "라이트 테마로 전환" }).click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });

  test("타이핑 글자 크기를 60~100%로 조절하고 새로고침 뒤에도 유지한다", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const code = page.locator(".typingCard.isActive .practiceText");
    const fontSize = () =>
      code.evaluate((el) => Number.parseFloat(getComputedStyle(el).fontSize));
    const smaller = page.getByRole("button", { name: "타이핑 글자 작게" });
    const larger = page.getByRole("button", { name: "타이핑 글자 크게" });
    const base = await fontSize();

    await expect(larger).toBeDisabled();
    for (const size of [90, 80, 70, 60]) {
      await smaller.click();
      await expect(page.locator(".headerTypingSize output")).toHaveText(`${size}%`);
      expect(await fontSize()).toBeCloseTo((base * size) / 100, 1);
    }
    await expect(smaller).toBeDisabled();

    await page.reload();
    await expect(page.locator(".headerTypingSize output")).toHaveText("60%");
    expect(await fontSize()).toBeCloseTo(base * 0.6, 1);

    await larger.click();
    await expect(page.locator(".headerTypingSize output")).toHaveText("70%");
  });

  test("좁은 화면에서는 메뉴 안에서 글자 크기를 조절한다", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");

    await page.getByRole("button", { name: "메뉴 열기" }).click();
    await page.getByRole("button", { name: "타이핑 글자 작게" }).click();
    await expect(page.locator(".drawerTypingSize output")).toHaveText("90%");
  });

  test("GitHub 저장소 링크를 헤더와 좁은 화면 메뉴에 둔다", async ({ page }, testInfo) => {
    const link = page.getByRole("link", { name: "View on GitHub" });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "https://github.com/noelfania/typeRecall");
    await expect(link).toHaveAttribute("target", "_blank");
    await page.screenshot({ path: testInfo.outputPath("github-header.png") });

    await page.setViewportSize({ width: 375, height: 800 });
    await expect(link).toHaveCount(0);
    await page.getByRole("button", { name: "메뉴 열기" }).click();
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
    await page.screenshot({ path: testInfo.outputPath("github-drawer.png") });

    await link.focus();
    await page.keyboard.press("Tab");
    await expect(page.locator(".mobileDrawer button").first()).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(link).toBeFocused();
  });

  test("레슨을 옮겨도 웹 제목은 typeRecall 그대로다", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(page).toHaveTitle("typeRecall");

    await page.getByRole("tab", { name: "용어" }).click();
    await expect(page.getByLabel("용어 카드")).toBeVisible();
    await expect(page).toHaveTitle("typeRecall");
  });

  test("언어·용어 탭을 전환하고 용어 카드를 표시한다", async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    await expect(page.getByRole("tab", { name: "언어" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "용어" })).toBeVisible();
    // 처음 방문하면 CSS Grid 미리보기 카드부터 시작한다
    await expect(page.getByLabel("시각 참고")).toBeVisible();

    const languagePart = await page.locator(".typingCard.isActive").getAttribute("data-part-id");
    await page.getByRole("tab", { name: "용어" }).click();
    await expect(
      page.getByRole("heading", { name: "실무 용어 타이핑 연습" }),
    ).toBeAttached();
    await expect(page.getByLabel("용어 카드")).toBeVisible();
    await expect(page.locator(".lexiconCard.isActive")).toBeVisible();
    await expect(page.locator(".lexiconCard.isActive .lexiconPrompt")).toBeVisible();
    await expect(page.locator(".lexiconCard.isActive .lexiconExample")).toBeVisible();

    // 언어 탭으로 돌아오면 보던 파트로 돌아온다
    await page.getByRole("tab", { name: "언어" }).click();
    await expect(page.locator(".typingCard.isActive")).toHaveAttribute("data-part-id", languagePart ?? "");
    await page.getByRole("tab", { name: "용어" }).click();

    await page.screenshot({
      path: testInfo.outputPath("lexicon-tab-light.png"),
      fullPage: true,
    });
  });

  test("촬영 용어 카드는 장면을 문자 그림으로 보여 준다", async ({ page }, testInfo) => {
    await openAtPart(page, "camera-low-angle");
    const sketch = page.locator(".lexiconCard.isActive .lexiconSketch");
    await expect(sketch).toBeVisible();
    await expect(sketch).toContainText("[C]");
    // 그림은 설명 바로 아래, 정답보다 위에 온다
    const promptBox = await page.locator(".lexiconCard.isActive .lexiconPrompt").boundingBox();
    const sketchBox = await sketch.boundingBox();
    expect(sketchBox!.y).toBeGreaterThan(promptBox!.y);
    // 고정폭 글꼴이라야 줄이 맞는다
    const font = await sketch.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(font).toMatch(/monospace|Consolas|Cascadia/);
    await sketch.screenshot({ path: testInfo.outputPath("camera-sketch.png") });
  });

  test("git 파트는 명령이 커밋 그래프를 어떻게 바꾸는지 문자 그림으로 보여 준다", async ({ page }) => {
    await openAtPart(page, "language-git-p01-part-11");
    const sketch = page.locator(".typingCard.isActive .partSketch");
    await expect(sketch).toBeVisible();
    await expect(sketch).toContainText("[전]");
    await expect(sketch).toContainText("A---B---C-------M");
    // 그림은 치는 코드보다 위에 온다
    const sketchBox = await sketch.boundingBox();
    const codeBox = await page.locator(".typingCard.isActive .annotatedCode").boundingBox();
    expect(sketchBox!.y).toBeLessThan(codeBox!.y);
  });

  test("셸 파이프 파트는 2×2: 입력 | 목표(명령마다 출력) / 코드 | 지금 내 출력", async ({ page }) => {
    await openAtPart(page, "language-bash-shell-p01-part-10");
    const card = page.locator(".typingCard.isActive");
    // 입력 칸: 원본만 (칠 없음)
    const source = card.locator('[data-testid="shell-source"]');
    await expect(source.locator(".shellIoBox")).toHaveCount(1);
    await expect(source.locator(".shellIoLabel")).toHaveText("$ ls -al");
    await expect(source.locator(".shellIoLine.isPicked")).toHaveCount(0);
    // 목표: grep ".sh"가 고를 2줄과 걸린 글자 → 결과
    const goal = card.locator('[data-testid="shell-target"]').locator(".shellIoBox");
    await expect(goal).toHaveCount(2);
    await expect(goal.nth(0).locator(".shellIoLine.isPicked")).toHaveCount(2);
    await expect(goal.nth(0).locator(".shellIoHit")).toHaveText([".sh", ".sh"]);
    await expect(goal.nth(1)).toHaveClass(/isResult/);
    await expect(goal.nth(1).locator(".shellIoText")).toContainText("deploy.sh");
    // 지금 내 출력: 명령을 다 치기 전엔 실행 전, 다 치면 목표와 같다
    await expect(card.locator('[data-testid="shell-live-pending"]')).toBeVisible();
    await page.keyboard.type('ls -al | grep ".sh');
    await expect(card.locator('[data-testid="shell-live-pending"]')).toBeVisible();
    await page.keyboard.type('"');
    const live = card.locator('[data-testid="shell-live"]').locator(".shellIoBox");
    await expect(live).toHaveCount(2);
    await expect(live.nth(0).locator(".shellIoLine.isPicked")).toHaveCount(2);
  });

  test("파이프 여러 단계는 친 단계까지만 출력이 이어진다", async ({ page }) => {
    await openAtPart(page, "language-bash-shell-p04-part-4");
    const card = page.locator(".typingCard.isActive");
    const live = () => card.locator('[data-testid="shell-live"]').locator(".shellIoBox");
    // "sort" 만 쳐서는 아직 — 인자(access.log)까지 쳐야 첫 단계가 끝난다
    await page.keyboard.type("sort access");
    await expect(card.locator('[data-testid="shell-live-pending"]')).toBeVisible();
    await page.keyboard.type(".log | uniq -c");
    // sort + uniq -c (첫 명령이 고르는 명령이 아니라 입력은 입력 칸에만)
    await expect(live()).toHaveCount(2);
    await page.keyboard.type(" | sort -rn | head -n 10");
    await expect(live()).toHaveCount(4);
    await expect(card.locator(".quadLive .quadLabel")).toContainText("목표와 같음");
  });

  test("CSS Grid 시각 레슨에서 미리보기·캡션·코드 카드를 표시한다", async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    await page.getByRole("tab", { name: "언어" }).click();
    await page
      .getByRole("navigation", { name: "언어·파일 선택" })
      .getByRole("button", { name: "Grid 레이아웃 실전", exact: true })
      .click();

    await expect(page.getByLabel("시각 참고")).toBeVisible();
    await expect(page.locator(".visualCard.isActive")).toBeVisible();

    // 이미지 대신 목표 결과와 "지금 내 CSS" 두 미리보기를 보여 준다
    const activeCard = page.locator(".visualCard.isActive");
    await expect(activeCard.getByTestId("preview-target")).toBeVisible();
    await expect(activeCard.getByTestId("preview-live")).toBeVisible();
    await expect(page.locator(".visualImage")).toHaveCount(0);

    // 비활성 카드도 지금 내 CSS 칸을 드러낸다 — 치기 전(기본 CSS만) 상태
    await expect(
      page.locator(".visualCard.isInactive").first().getByTestId("preview-live"),
    ).toHaveCount(1);

    await expect(page.locator(".visualCard.isActive .visualCaption")).toBeVisible();
    await expect(page.locator(".visualCard.isActive .visualCode")).toBeVisible();

    // 긴 설명은 접혀 있어 치는 코드가 미리보기 바로 아래에 온다. 펼치면 `코드`가 서식으로 보인다
    const more = page.locator(".visualCard.isActive .visualMore");
    await expect(more).not.toHaveAttribute("open", "");
    await more.locator("summary").click();
    await expect(more.locator(".visualExplanation code").first()).toBeVisible();
    await expect(more).not.toContainText("figcaption");

    // 섹션 제목은 왼쪽 네비가 아니라 오른쪽 TOC에 있다
    await expect(
      page
        .getByLabel("현재 레슨 파트")
        .getByRole("button", { name: /좌우 반전/ }),
    ).toBeVisible();
    await expect(
      page
        .getByLabel("현재 레슨 파트")
        .getByRole("button", { name: /카드 레이아웃/ }),
    ).toBeVisible();

    await page
      .getByLabel("현재 레슨 파트")
      .getByRole("button", { name: /카드 레이아웃/ })
      .click();
    await expect(page.locator(".visualCard.isActive .visualCaption")).toContainText(
      /카드/,
    );

    await page.screenshot({
      path: testInfo.outputPath("visual-card-light.png"),
      fullPage: true,
    });
  });
});
