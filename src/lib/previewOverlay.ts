// CSS 미리보기 iframe 위에 그리는 학습용 표시
// - 셀렉터가 고른 요소(초록), 방금 바뀐 요소(주황), grid 칸 선·flex 주축(보라)
// 오버레이는 <html> 바로 아래(body의 형제)에 둔다. body 안에 넣으면 :last-child·nth 예제 결과가 바뀐다.

const OVERLAY_ID = "__tr-overlay";
const COLORS = {
  match: "#10b981",
  flash: "#f97316",
  guide: "#a855f7",
};

type Layer = "guides" | "matches" | "flash";

// 예제 CSS(`* {}` 등)에 덮이지 않게 모든 속성을 !important 인라인으로 준다
function styleText(styles: Record<string, string | number>) {
  return Object.entries(styles)
    .map(([prop, value]) => `${prop}: ${value} !important;`)
    .join(" ");
}

const RESET = {
  margin: 0,
  padding: 0,
  border: 0,
  background: "transparent",
  "box-sizing": "border-box",
  "pointer-events": "none",
  "font-family": "system-ui, sans-serif",
  "line-height": 1.2,
};

function getOverlay(doc: Document): HTMLElement {
  let overlay = doc.getElementById(OVERLAY_ID);
  if (!overlay) {
    overlay = doc.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.setAttribute(
      "style",
      styleText({ ...RESET, position: "absolute", left: 0, top: 0, width: 0, height: 0, "z-index": 2147483647 }),
    );
    for (const name of ["guides", "matches", "flash"] satisfies Layer[]) {
      const layer = doc.createElement("div");
      layer.dataset.layer = name;
      layer.setAttribute("style", styleText({ ...RESET, position: "absolute", left: 0, top: 0 }));
      overlay.appendChild(layer);
    }
    doc.documentElement.appendChild(overlay);
  }
  return overlay;
}

function getLayer(doc: Document, name: Layer): HTMLElement {
  return getOverlay(doc).querySelector(`[data-layer="${name}"]`) as HTMLElement;
}

function isOverlay(doc: Document, el: Element) {
  const overlay = doc.getElementById(OVERLAY_ID);
  return !!overlay && (el === overlay || overlay.contains(el));
}

/** 화면에 보이는 학습 대상 요소 (head·style·오버레이 제외) */
function visibleElements(doc: Document, elements: Iterable<Element>) {
  return [...elements].filter((el) => {
    if (isOverlay(doc, el) || el.closest("head")) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0;
  });
}

function pageRect(doc: Document, el: Element) {
  const rect = el.getBoundingClientRect();
  const win = doc.defaultView;
  return {
    left: rect.left + (win?.scrollX ?? 0),
    top: rect.top + (win?.scrollY ?? 0),
    width: rect.width,
    height: rect.height,
  };
}

function addBox(doc: Document, layer: HTMLElement, el: Element, color: string, dashed = false) {
  const rect = pageRect(doc, el);
  const box = doc.createElement("div");
  box.setAttribute(
    "style",
    styleText({
      ...RESET,
      position: "absolute",
      left: `${rect.left - 2}px`,
      top: `${rect.top - 2}px`,
      width: `${rect.width + 4}px`,
      height: `${rect.height + 4}px`,
      border: `2px ${dashed ? "dashed" : "solid"} ${color}`,
      "border-radius": "4px",
    }),
  );
  layer.appendChild(box);
  return box;
}

function addLabel(doc: Document, layer: HTMLElement, text: string, left: number, top: number, color: string) {
  const label = doc.createElement("div");
  label.textContent = text;
  label.setAttribute(
    "style",
    styleText({
      ...RESET,
      position: "absolute",
      left: `${left}px`,
      top: `${top}px`,
      padding: "0 3px",
      "font-size": "10px",
      "font-weight": 700,
      color: "#fff",
      background: color,
      "border-radius": "3px",
      "white-space": "nowrap",
    }),
  );
  layer.appendChild(label);
}

function addLine(doc: Document, layer: HTMLElement, styles: Record<string, string | number>) {
  const line = doc.createElement("div");
  line.setAttribute("style", styleText({ ...RESET, position: "absolute", ...styles }));
  layer.appendChild(line);
}

// —— 셀렉터 일치 ——

/** 예제 HTML이 만든 요소 전부 (문서 순서, 오버레이 제외) — 원문 줄과 짝지을 때 쓴다 */
export function bodyElements(doc: Document): Element[] {
  if (!doc.body) return [];
  return [...doc.body.querySelectorAll("*")].filter((el) => !isOverlay(doc, el));
}

/** 셀렉터가 고른 요소에 초록 박스를 그리고 그 요소들을 돌려준다. 쓰다 만 셀렉터(문법 오류)면 null을 돌려 직전 표시를 유지한다 */
export function drawMatches(doc: Document, selector: string): Element[] | null {
  const layer = getLayer(doc, "matches");
  if (!selector) {
    layer.replaceChildren();
    return [];
  }
  let found: Element[];
  try {
    found = visibleElements(doc, doc.querySelectorAll(selector));
  } catch {
    return null;
  }
  layer.replaceChildren();
  for (const el of found) {
    addBox(doc, layer, el, COLORS.match);
  }
  return found;
}

// —— 변경 감지 ——

const WATCHED_PROPS = [
  "color",
  "background-color",
  "background-image",
  "display",
  "visibility",
  "opacity",
  "font-size",
  "font-style",
  "font-weight",
  "text-align",
  "text-overflow",
  "white-space",
  "overflow-x",
  "overflow-y",
  "border-top-style",
  "border-top-width",
  "border-top-color",
  "outline-style",
  "outline-width",
  "outline-color",
  "border-top-left-radius",
  "box-shadow",
  "position",
  "z-index",
  "accent-color",
  "transition-duration",
  "animation-name",
  "object-fit",
];
const PSEUDO_PROPS: [string, string[]][] = [
  ["::before", ["content", "color", "margin-left", "margin-right"]],
  ["::after", ["content", "color", "margin-left", "margin-right"]],
  ["::first-letter", ["color", "background-color", "font-size"]],
  ["::first-line", ["color", "background-color"]],
];

export type Snapshot = Map<Element, string>;

export function snapshot(doc: Document): Snapshot {
  const result: Snapshot = new Map();
  const win = doc.defaultView;
  if (!win || !doc.body) return result;
  for (const el of [doc.body, ...doc.body.querySelectorAll("*")]) {
    const rect = el.getBoundingClientRect();
    const style = win.getComputedStyle(el);
    const parts = [
      Math.round(rect.left),
      Math.round(rect.top),
      Math.round(rect.width),
      Math.round(rect.height),
      ...WATCHED_PROPS.map((prop) => style.getPropertyValue(prop)),
    ];
    for (const [pseudo, props] of PSEUDO_PROPS) {
      const pseudoStyle = win.getComputedStyle(el, pseudo);
      parts.push(...props.map((prop) => pseudoStyle.getPropertyValue(prop)));
    }
    result.set(el, parts.join("|"));
  }
  return result;
}

export function diffSnapshots(before: Snapshot, after: Snapshot): Element[] {
  const changed: Element[] = [];
  for (const [el, signature] of after) {
    if (before.get(el) !== signature) {
      changed.push(el);
    }
  }
  // 부모가 바뀌어 자식이 모두 움직였다면 가장 바깥 요소만 남기지 않고 모두 보여 준다 (flex 자식 이동 등)
  return changed;
}

/** 방금 바뀐 요소를 주황 박스로 잠깐 보여 준다 */
export function flashChanged(doc: Document, elements: Element[]) {
  const layer = getLayer(doc, "flash");
  layer.replaceChildren();
  for (const el of visibleElements(doc, elements)) {
    const box = addBox(doc, layer, el, COLORS.flash);
    const animation = box.animate?.([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], {
      duration: 1100,
      easing: "ease-out",
      fill: "forwards",
    });
    if (animation) {
      animation.onfinish = () => box.remove();
    }
  }
}

// —— grid 칸 선 · flex 주축 ——

function px(value: string) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function trackSizes(value: string) {
  if (!value || value === "none") return [];
  return value
    .split(/\s+/)
    .filter((token) => token.endsWith("px"))
    .map(px);
}

/** 트랙 크기와 gap으로 라인 위치를 구한다. gap 안의 라인은 가운데에 그린다 */
function linePositions(start: number, tracks: number[], gap: number) {
  const positions = [start];
  let cursor = start;
  tracks.forEach((size, index) => {
    cursor += size;
    const isLast = index === tracks.length - 1;
    positions.push(isLast ? cursor : cursor + gap / 2);
    cursor += isLast ? 0 : gap;
  });
  return positions;
}

export function drawLayoutGuides(doc: Document, enabled: boolean) {
  const layer = getLayer(doc, "guides");
  layer.replaceChildren();
  const win = doc.defaultView;
  if (!enabled || !win || !doc.body) return;

  for (const el of visibleElements(doc, [doc.body, ...doc.body.querySelectorAll("*")])) {
    const style = win.getComputedStyle(el);
    const rect = pageRect(doc, el);
    const contentLeft = rect.left + px(style.borderLeftWidth) + px(style.paddingLeft);
    const contentTop = rect.top + px(style.borderTopWidth) + px(style.paddingTop);
    const contentWidth = el.clientWidth - px(style.paddingLeft) - px(style.paddingRight);
    const contentHeight = el.clientHeight - px(style.paddingTop) - px(style.paddingBottom);

    if (style.display === "grid" || style.display === "inline-grid") {
      const columns = linePositions(contentLeft, trackSizes(style.gridTemplateColumns), px(style.columnGap));
      const rows = linePositions(contentTop, trackSizes(style.gridTemplateRows), px(style.rowGap));
      columns.forEach((x, index) => {
        addLine(doc, layer, {
          left: `${x}px`,
          top: `${contentTop}px`,
          width: 0,
          height: `${contentHeight}px`,
          "border-left": `1px dashed ${COLORS.guide}`,
        });
        addLabel(doc, layer, String(index + 1), x - 5, contentTop - 12, COLORS.guide);
      });
      rows.forEach((y, index) => {
        addLine(doc, layer, {
          left: `${contentLeft}px`,
          top: `${y}px`,
          width: `${contentWidth}px`,
          height: 0,
          "border-top": `1px dashed ${COLORS.guide}`,
        });
        if (index > 0) addLabel(doc, layer, String(index + 1), contentLeft - 12, y - 6, COLORS.guide);
      });
    }

    if (style.display === "flex" || style.display === "inline-flex") {
      const direction = style.flexDirection;
      const isColumn = direction.startsWith("column");
      const isReverse = direction.endsWith("reverse");
      const arrow = isColumn ? (isReverse ? "↑" : "↓") : isReverse ? "←" : "→";
      if (isColumn) {
        const x = contentLeft + contentWidth - 6;
        addLine(doc, layer, {
          left: `${x}px`,
          top: `${contentTop}px`,
          width: 0,
          height: `${contentHeight}px`,
          "border-left": `2px solid ${COLORS.guide}`,
          opacity: 0.6,
        });
        addLabel(doc, layer, `주축 ${arrow}`, x - 34, contentTop, COLORS.guide);
      } else {
        const y = contentTop + contentHeight - 2;
        addLine(doc, layer, {
          left: `${contentLeft}px`,
          top: `${y}px`,
          width: `${contentWidth}px`,
          height: 0,
          "border-top": `2px solid ${COLORS.guide}`,
          opacity: 0.6,
        });
        addLabel(doc, layer, `주축 ${arrow}`, contentLeft + contentWidth - 40, y - 14, COLORS.guide);
      }
    }
  }
}
