import { expect, test } from "@playwright/test";

import { languageTracks } from "../src/generated/languageLessons";
import { lexiconTracks } from "../src/generated/lexiconLessons";
import { visualTracks } from "../src/generated/visualLessons";
import { annotateCode } from "../src/lib/codeAnnotations";
import { openTagLines } from "../src/lib/htmlSource";
import { parseStep, simulate } from "../src/lib/shellIo";
import { typingTarget } from "./helpers";

const KEYBOARD_ONLY =
  /^[\x21-\x7eᄀ-ᇿ぀-ヿ㄰-㆏㐀-鿿가-힣]+$/;

// 원본 폴더(assets/raw/syntax/<폴더>) 이름. 묶음 트랙 안에서도 도구별로 가린다
const COMMAND_FOLDERS = new Set(["bash-shell", "git", "docker", "excel"]);

// 설명이 없어도 되는 자명한 줄: 닫는 괄호, 여는 중괄호, import류, 닫는 태그, 셸 블록 끝
const TRIVIAL_LINE =
  /^([\]\)\}>]+[;,)]*|\{|import\s.*|using\s.*|package\s.*|from\s.+\simport\s.*|use\s.*|<\/[\w-]+>|end|fi|done|esac)$/;

/**
 * 여러 줄 문자열 안이라 줄 끝에 주석을 달 수 없는 줄 번호.
 * 템플릿 리터럴(`), 자바 텍스트 블록("""), heredoc(<<'EOF' … EOF), YAML 블록 문자열(key: | 아래 들여쓴 줄)
 */
function multilineStringLines(texts: string[]) {
  const inside = new Set<number>();
  let backticks = 0;
  let textBlock = false;
  let heredocEnd: string | null = null;
  let blockIndent: number | null = null;

  texts.forEach((text, index) => {
    const indent = text.length - text.trimStart().length;
    if (heredocEnd !== null) {
      inside.add(index);
      if (text.trim() === heredocEnd) heredocEnd = null;
      return;
    }
    if (blockIndent !== null) {
      if (!text.trim() || indent > blockIndent) {
        inside.add(index);
        return;
      }
      blockIndent = null;
    }
    const before = backticks;
    // 정규식 문자 클래스 안의 ` 는 문자열 시작이 아니다 — /[`'"]/
    backticks += (text.replace(/\[[^\]]*\]/g, "").match(/`/g) ?? []).length;
    // 문자열이 열린 채 끝나거나 이전 줄에서 이어진 줄
    if (before % 2 === 1 || backticks % 2 === 1) inside.add(index);

    // 여는 줄에는 주석을 달 수 없고, 닫는 줄까지 문자열이다
    const togglesTextBlock = (text.match(/"""/g) ?? []).length % 2 === 1;
    if (textBlock || togglesTextBlock) inside.add(index);
    if (togglesTextBlock) textBlock = !textBlock;

    const heredoc = text.match(/<<-?\s*['"]?(\w+)['"]?/);
    if (heredoc) {
      inside.add(index);
      heredocEnd = heredoc[1];
    }
    if (/:\s*[|>][-+]?\s*$/.test(text)) blockIndent = indent;
  });
  // heredoc을 감싼 명령 치환을 닫는 줄 — )"
  texts.forEach((text, index) => {
    if (inside.has(index - 1) && /^\)"?$/.test(text.trim())) inside.add(index);
  });
  return inside;
}

function allParts() {
  const parts: { id: string; target: string }[] = [];
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        parts.push({
          id: part.id,
          target: typingTarget(part.displayContent || part.content, lesson.language),
        });
      }
    }
  }
  for (const track of visualTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        parts.push({
          id: part.id,
          target: typingTarget(part.displayContent, part.language),
        });
      }
    }
  }
  for (const track of lexiconTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        parts.push({ id: part.id, target: typingTarget(part.answer, "text") });
      }
    }
  }
  return parts;
}

test.describe("콘텐츠 무결성", () => {
  test("모든 파트의 입력 대상이 비어 있지 않고 키보드로 칠 수 있다", () => {
    const parts = allParts();
    expect(parts.length).toBeGreaterThan(900);

    const invalid = parts
      .filter((part) => !KEYBOARD_ONLY.test(part.target))
      .map((part) => part.id);
    expect(invalid).toEqual([]);
  });

  test("모든 CSS 시각 파트에 실시간 미리보기 마크업이 있다", () => {
    const missing = visualTracks
      .flatMap((track) => track.lessons.flatMap((lesson) => lesson.parts))
      .filter((part) => !part.preview?.html.trim())
      .map((part) => part.id);
    expect(missing).toEqual([]);
  });

  test("문자열 안의 주석 기호는 입력 대상에 남는다", () => {
    expect(typingTarget("var a = '// AAA';", "javascript")).toBe("vara='//AAA';");
    expect(typingTarget('echo "# no" # yes', "shell")).toBe('echo"#no"');
  });

  test("줄 설명으로 나눠도 입력할 글자가 순서대로 모두 남는다", () => {
    for (const track of languageTracks) {
      for (const lesson of track.lessons) {
        for (const part of lesson.parts) {
          const display = part.displayContent || part.content;
          const visible = annotateCode(display, lesson.language, part.title)
            .flatMap((line) => line.chars)
            .filter((item) => item.logicalIndex !== null)
            .map((item) => item.char)
            .join("");
          expect(visible, part.id).toBe(typingTarget(display, lesson.language));
        }
      }
    }
  });

  test("주석을 코드 줄의 설명으로 나눈다", () => {
    const notesOf = (display: string, language: string, title = "제목") =>
      annotateCode(display, language, title).map((line) => ({
        code: line.chars.map((item) => item.char).join(""),
        notes: line.notes,
      }));

    // 제목은 버리고, 줄 끝 주석은 그 줄에, 자기 줄 주석은 다음 줄에 붙는다
    expect(
      notesOf("// 제목\n// 앞 설명\nconst a = 1;   // 끝 설명", "javascript"),
    ).toEqual([
      {
        code: "const a = 1;",
        notes: [
          { kind: "note", text: "앞 설명" },
          { kind: "note", text: "끝 설명" },
        ],
      },
    ]);
    // 제목 뒤의 설명은 살린다
    expect(notesOf("// 제목 — 뜻 설명\nrun();", "javascript")[0].notes).toEqual([
      { kind: "note", text: "뜻 설명" },
    ]);
    // 결과값은 구분한다
    expect(notesOf("2 ** 10 // 1024", "javascript")[0].notes).toEqual([
      { kind: "result", text: "1024" },
    ]);
    expect(notesOf("x(); // 결과: abc", "javascript")[0].notes).toEqual([
      { kind: "result", text: "abc" },
    ]);
    // 값으로 시작하는 문장은 결과가 아니다
    for (const text of ["null|undefined → 재할당: 99", "0이면 거짓", "true면 통과"]) {
      expect(notesOf(`x(); // ${text}`, "javascript")[0].notes).toEqual([
        { kind: "note", text },
      ]);
    }
    // 값 뒤의 괄호 설명은 결과로 둔다
    expect(notesOf("2 ** 3 ** 2 // 512 (3**2=9, 2**9=512)", "javascript")[0].notes).toEqual([
      { kind: "result", text: "512 (3**2=9, 2**9=512)" },
    ]);
    // 여러 줄 결과값은 하나로 합친다
    expect(notesOf("run();\n// [\n//   1,\n// ]", "javascript")[0].notes).toEqual([
      { kind: "result", text: "[ 1, ]" },
    ]);
    // 변수에 담긴 값은 결과다
    expect(notesOf("f(); // adA=10, adB=20", "javascript")[0].notes[0].kind).toBe("result");
    // 정규식의 이스케이프된 슬래시는 주석이 아니다
    expect(notesOf("a.match(/x:\\/\\//) // 설명", "javascript")[0].code).toBe("a.match(/x:\\/\\//)");
    // 명령어의 문장 설명은 결과가 아니다
    expect(notesOf("git pull # 결과: 최신 이력 반영", "shell")[0].notes).toEqual([
      { kind: "note", text: "최신 이력 반영" },
    ]);
    // 코드 뒤에 남은 주석은 앞 줄에 붙는다
    expect(notesOf("run();\n// 끝난 뒤 설명", "javascript")[0].notes).toEqual([
      { kind: "note", text: "끝난 뒤 설명" },
    ]);
    // 주석 처리된 코드는 코드 자리에 남고, 그 설명만 떼어 낸다
    const commented = notesOf("// obj = {};   // 재할당 불가\nrun();", "javascript")[0];
    expect(commented.code).toBe("// obj = {};");
    expect(commented.notes).toEqual([{ kind: "note", text: "재할당 불가" }]);
    // 문자열 안의 // 는 주석이 아니다
    expect(notesOf("a = '// x'; // 설명", "javascript")[0].code).toBe("a = '// x';");
  });

  test("예문의 의미 있는 코드 줄에 설명이 달려 있다", () => {
    const failures: string[] = [];
    for (const track of languageTracks) {
      for (const lesson of track.lessons) {
        const isCommandLesson = COMMAND_FOLDERS.has(lesson.sourcePath.split("/")[3]);
        for (const part of lesson.parts) {
          const lines = annotateCode(part.displayContent || part.content, lesson.language, part.title).map(
            (line) => ({ text: line.chars.map((item) => item.char).join(""), noted: line.notes.length > 0 }),
          );
          const inString = multilineStringLines(lines.map((line) => line.text));
          const meaningful = lines.filter(
            (line, index) => line.text.trim() && !TRIVIAL_LINE.test(line.text.trim()) && !inString.has(index),
          );
          if (meaningful.length === 0) continue;
          const notedCount = meaningful.filter((line) => line.noted).length;

          // 명령어 레슨은 한 줄이 곧 파트라 설명 하나 이상이면 된다
          if (isCommandLesson) {
            if (notedCount === 0) failures.push(`${part.id}: 설명 없음`);
            continue;
          }
          // 체이닝은 단계마다 무엇을 하는지 적어야 한다
          for (const line of meaningful) {
            if (/^\.[A-Za-z_]/.test(line.text.trim()) && !line.noted) {
              failures.push(`${part.id}: 체이닝 줄 설명 없음 — ${line.text.trim()}`);
            }
          }
          if (notedCount / meaningful.length < 0.7) {
            failures.push(`${part.id}: 설명 ${notedCount}/${meaningful.length}줄`);
          }
        }
      }
    }
    expect(failures).toEqual([]);
  });

  test("CSS 주석은 입력 대상에서 빠진다", () => {
    expect(typingTarget("/* 설명 */\na { color: red; }", "css")).toBe("a{color:red;}");
  });
});

// 원문 줄 강조는 "원문 여는 태그 순서 = 브라우저가 만든 요소 순서"일 때만 켜진다.
// 브라우저가 요소를 끼워 넣는 HTML(tbody 등)이 들어오면 그 레슨만 강조가 꺼지므로 여기서 잡는다
test("모든 CSS 미리보기 HTML은 원문 태그 순서와 화면 요소 순서가 같다", async ({ page }) => {
  const previews: { id: string; html: string }[] = [];
  for (const track of [...visualTracks, ...languageTracks]) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts as { id: string; preview?: { html: string } }[]) {
        if (part.preview) previews.push({ id: part.id, html: part.preview.html });
      }
    }
  }
  expect(previews.length).toBeGreaterThan(40);
  const broken: string[] = [];
  for (const preview of previews) {
    const tags = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(`<!DOCTYPE html><html><head></head><body>${html}</body></html>`, "text/html");
      return [...doc.body.querySelectorAll("*")].map((el) => el.tagName.toLowerCase());
    }, preview.html);
    const source = openTagLines(preview.html).map((tag) => tag.tag);
    if (tags.join(",") !== source.join(",")) broken.push(`${preview.id}: ${source.join(",")} ≠ ${tags.join(",")}`);
  }
  expect(broken, broken.join("\n")).toEqual([]);
});

// 원본 typing 필드가 표시문에서 치는 글자와 어긋나면(잘린 문자열, 이중 역슬래시 등) 데이터가 깨진 것이다
test("언어 파트의 typing 필드는 표시문의 입력 글자와 같다", () => {
  const mismatched: string[] = [];
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        if (!part.displayContent) continue;
        if (typingTarget(part.displayContent, lesson.language) !== typingTarget(part.content, lesson.language)) {
          mismatched.push(part.id);
        }
      }
    }
  }
  expect(mismatched, mismatched.join(", ")).toEqual([]);
});


// 셸 입력 → 출력 예시는 손으로 적는다 — 명령을 흉내 내 적은 출력이 맞는지 확인한다
test("셸 입력 → 출력 예시의 단계별 출력이 실제 명령 결과와 같다", () => {
  const wrong: string[] = [];
  let checked = 0;
  for (const track of languageTracks) {
    for (const lesson of track.lessons) {
      for (const part of lesson.parts) {
        if (!part.io) continue;
        let lines = part.io.input.text.split("\n");
        for (const step of part.io.steps) {
          const result = simulate(parseStep(step.cmd), lines);
          if (result === null) {
            wrong.push(`${part.id}: 흉내 낼 수 없는 명령 ${step.cmd}`);
            break;
          }
          const written = step.text.split("\n");
          if (JSON.stringify(result) !== JSON.stringify(written)) {
            wrong.push(`${part.id} / ${step.cmd}: 기대 ${JSON.stringify(result)} / 적힘 ${JSON.stringify(written)}`);
          }
          lines = written;
          checked += 1;
        }
      }
    }
  }
  expect(checked).toBeGreaterThan(5);
  expect(wrong, wrong.join(" | ")).toEqual([]);
});
