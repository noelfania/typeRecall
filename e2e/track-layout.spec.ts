import { expect, test } from "@playwright/test";

// 묶는 기준: 어떤 언어의 라이브러리·프레임워크·방언·도구는 그 언어 아래 소제목으로,
// 특정 언어 전용 노트는 그 언어 안 읽기 레슨으로 둔다.

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
});

test("언어 탭: 하위 트랙은 부모 아래 소제목으로 묶인다", async ({ page }) => {
  await page.getByRole("tab", { name: "언어" }).click();
  const nav = page.getByRole("navigation", { name: "언어·파일 선택" });
  const titles = await nav.locator(".navGroupTitle").allTextContents();
  for (const gone of ["TypeScript", "React", "Lodash", "Yup", "RegEx for JavaScript", "PostgreSQL", "Spring Boot", "Gradle", "VS Code", "Docker", "Kubernetes"]) {
    expect(titles).not.toContain(gone);
  }
  const sectionsOf = (label: string) =>
    nav.locator(".navGroup").filter({ has: page.locator(".navGroupTitle", { hasText: new RegExp(`^${label}$`) }) }).locator(".navSection");
  await expect(sectionsOf("JavaScript")).toHaveText(["TypeScript", "React", "Lodash", "Yup", "RegEx"]);
  await expect(sectionsOf("SQL \\(PostgreSQL\\)")).toHaveText(["다른 DB에서는"]);
  await expect(sectionsOf("Java")).toHaveText(["Spring Boot", "Gradle"]);
  await expect(sectionsOf("컨테이너")).toHaveText(["Docker", "Kubernetes"]);
});

test("언어 탭 JavaScript › RegEx 끝의 정규식 참고표는 노트 표로 열린다", async ({ page }) => {
  await page.getByRole("tab", { name: "언어" }).click();
  await page
    .getByRole("navigation", { name: "언어·파일 선택" })
    .getByRole("button", { name: /정규식 참고표/ })
    .click();
  const card = page.locator(".noteCard").filter({ hasText: "일반 문자" }).first();
  await expect(card).toBeVisible();
  await expect(card).toContainText("줄바꿈을 제외한 아무 문자");
  // 읽기 레슨이라 타이핑 입력칸이 없다
  await expect(page.locator(".typingCard:not(.noteCard)")).toHaveCount(0);
});

test("노트 탭: 도구·검색과 HTTP·REST 통신으로 묶이고, 옮긴 주제는 없다", async ({ page }) => {
  await page.getByRole("tab", { name: "노트" }).click();
  const nav = page.getByRole("navigation", { name: "노트·파일 선택" });
  const titles = await nav.locator(".navGroupTitle").allTextContents();
  expect(titles).toEqual(["HTTP·REST 통신", "프론트엔드", "도구·검색", "아키텍처"]);
  const lessonsOf = (label: string) =>
    nav.locator(".navGroup").filter({ has: page.locator(".navGroupTitle", { hasText: label }) }).locator(".navLink");
  await expect(lessonsOf("HTTP·REST 통신")).toHaveText([/웹 요청의 여정/, /HTTP 통신 한 장/, /REST 통신/, /로그인 유지/]);
  await expect(lessonsOf("도구·검색")).toHaveText([/개발자 도구/, /VS Code/, /Windows/]);
});

test("용어 탭 웹 UX·UI에 UI 부품 분류 이름이 카드로 있다", async ({ page }) => {
  await page.getByRole("tab", { name: "용어" }).click();
  await page
    .getByRole("navigation", { name: /용어/ })
    .locator(".navGroup")
    .filter({ hasText: "웹 UX·UI" })
    .locator(".navLink")
    .first()
    .click();
  const toc = page.locator(".rightToc");
  for (const name of ["벤토 그리드", "명령 팔레트", "결제 폼", "사이드바 레이아웃"]) {
    await expect(toc.getByText(name, { exact: false }).first()).toBeAttached();
  }
});

test("옛 저장 위치(묶이기 전 typescript 트랙)로 열어도 그 레슨이 열린다", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "gmtl-type-recall-position",
      JSON.stringify({
        tab: "language",
        trackId: "typescript",
        lessonId: "language-typescript-p02",
        partId: "language-typescript-p02-part-1",
      }),
    );
  });
  await page.goto("/");
  await expect(page.locator(".navLink.isActive")).toContainText("실무 패턴");
  await expect(page.locator(".typingCard.isActive")).toHaveAttribute("data-part-id", "language-typescript-p02-part-1");
});

test("옛 저장 위치(묶이기 전 kubernetes 트랙)로 열어도 그 레슨이 열린다", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "gmtl-type-recall-position",
      JSON.stringify({
        tab: "language",
        trackId: "kubernetes",
        lessonId: "language-kubernetes-p02",
        partId: "language-kubernetes-p02-part-1",
      }),
    );
  });
  await page.goto("/");
  await expect(page.locator(".navLink.isActive")).toContainText("배포와 되돌리기");
  await expect(page.locator(".typingCard.isActive")).toHaveAttribute("data-part-id", "language-kubernetes-p02-part-1");
});
