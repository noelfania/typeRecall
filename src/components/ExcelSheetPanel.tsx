import { For, Show, createMemo } from "solid-js";
import type { CellValue, FormulaRef, SheetData, SheetSpec } from "../lib/excelFormula";
import { colName, evaluateFormula, formulaRefs, resultCells } from "../lib/excelFormula";

// 엑셀이 수식 속 참조마다 다른 색 테두리를 그리는 것과 같은 순서의 색
const REF_COLORS = ["#2563eb", "#dc2626", "#7c3aed", "#059669", "#d97706"];

type Props = {
  spec: SheetSpec;
  formula: string;
  /** 표시문 안에서 수식이 시작하는 위치 */
  formulaOffset: number;
  /** 활성 카드에서 표시문 몇 글자째까지 쳤는지. null = 비활성 카드 (완성 상태) */
  typedLength: number | null;
};

/** 작은 시트: 수식 속 참조를 친 만큼 같은 색으로 칠하고, 수식을 다 치면 결과가 들어간다 */
export function ExcelSheetPanel(props: Props) {
  let rootRef: HTMLDetailsElement | undefined;
  const refs = createMemo(() => formulaRefs(props.spec, props.formula));
  const typedIn = (end: number) => props.typedLength === null || props.typedLength >= props.formulaOffset + end;
  const isDone = () => typedIn(props.formula.length);
  const visibleRefs = () => refs().filter((ref) => typedIn(ref.end));
  const colorOf = (ref: FormulaRef) => REF_COLORS[refs().indexOf(ref) % REF_COLORS.length];

  const results = createMemo(() =>
    resultCells(props.spec).map((cell, index) => ({ ...cell, value: evaluateFormula(props.spec, props.formula, index) })),
  );

  // 수식 표시줄: 참조 부분만 색 글자로
  const formulaSegments = () => {
    const out: { text: string; color?: string }[] = [];
    let last = 0;
    for (const ref of refs()) {
      if (ref.start > last) out.push({ text: props.formula.slice(last, ref.start) });
      out.push({ text: ref.text, color: typedIn(ref.end) ? colorOf(ref) : undefined });
      last = ref.end;
    }
    if (last < props.formula.length) out.push({ text: props.formula.slice(last) });
    return out;
  };

  const refAt = (sheet: SheetData, row: number, col: number) => {
    // 나중 참조가 위에 그려진다 (엑셀처럼 겹치면 마지막 색)
    const hits = visibleRefs().filter(
      (ref) => ref.area && ref.area.sheet === sheet.name && row >= ref.area.top && row <= ref.area.bottom && col >= ref.area.left && col <= ref.area.right,
    );
    return hits[hits.length - 1];
  };

  const resultAt = (sheet: SheetData, row: number, col: number) =>
    sheet === props.spec.sheets[0] ? results().find((cell) => cell.row === row && cell.col === col) : undefined;

  const show = (value: CellValue | undefined) => (value === null || value === undefined ? "" : String(value));

  return (
    <details
      ref={rootRef}
      class="excelPanel"
      open
      data-testid="excel-panel"
      onClick={(event) => {
        // 접기/펼치기가 타이핑 포커스를 가져가지 않게
        const summary = event.target instanceof Element ? event.target.closest("summary") : null;
        if (summary instanceof HTMLElement) {
          queueMicrotask(() => {
            summary.blur();
            rootRef?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
          });
        }
      }}
    >
      <summary>시트에서 보기</summary>
      <div class="excelBody">
        <div class="excelFormulaBar">
          <span class="excelCellName">{props.spec.fill ?? props.spec.formulaCell}</span>
          <span class="excelFx">fx</span>
          <code class="excelFormula">
            <For each={formulaSegments()}>
              {(segment) => (
                <Show when={segment.color} fallback={segment.text}>
                  <span class="excelRefText" style={{ color: segment.color }}>
                    {segment.text}
                  </span>
                </Show>
              )}
            </For>
          </code>
        </div>
        <For each={props.spec.sheets}>
          {(sheet, sheetIndex) => {
            const resultCols = () => (sheetIndex() === 0 ? results().map((cell) => cell.col) : []);
            const resultRows = () => (sheetIndex() === 0 ? results().map((cell) => cell.row) : []);
            const colCount = () => Math.max(...sheet.rows.map((row) => row.length), ...resultCols().map((c) => c + 1));
            const rowCount = () => Math.max(sheet.rows.length, ...resultRows().map((r) => r + 1));
            return (
              <figure class="excelSheet">
                <Show when={props.spec.sheets.length > 1}>
                  <figcaption class="excelSheetName">{sheet.name}</figcaption>
                </Show>
                <div class="excelScroll">
                  <table class="excelGrid">
                    <thead>
                      <tr>
                        <th class="excelCorner" />
                        <For each={Array.from({ length: colCount() }, (_, c) => c)}>{(c) => <th>{colName(c)}</th>}</For>
                      </tr>
                    </thead>
                    <tbody>
                      <For each={Array.from({ length: rowCount() }, (_, r) => r)}>
                        {(r) => (
                          <tr>
                            <th>{r + 1}</th>
                            <For each={Array.from({ length: colCount() }, (_, c) => c)}>
                              {(c) => {
                                const ref = () => refAt(sheet, r, c);
                                const result = () => resultAt(sheet, r, c);
                                // 엑셀처럼 범위의 바깥 테두리만 그린다
                                const refStyle = () => {
                                  const hit = ref();
                                  if (!hit?.area) return undefined;
                                  const color = colorOf(hit);
                                  const { top, bottom, left, right } = hit.area;
                                  const edges = [
                                    r === top ? `inset 0 2px 0 ${color}` : "",
                                    r === Math.min(bottom, rowCount() - 1) ? `inset 0 -2px 0 ${color}` : "",
                                    c === left ? `inset 2px 0 0 ${color}` : "",
                                    c === right ? `inset -2px 0 0 ${color}` : "",
                                  ].filter(Boolean);
                                  return { "--ref": color, "box-shadow": edges.join(", ") || "none" };
                                };
                                return (
                                  <td
                                    class={[ref() ? "isRef" : "", result() ? "isResult" : ""].filter(Boolean).join(" ") || undefined}
                                    style={refStyle()}
                                    data-ref={ref() ? String(refs().indexOf(ref()!)) : undefined}
                                    data-result={result() ? "true" : undefined}
                                  >
                                    {result() ? (isDone() ? show(result()!.value) : "") : show(sheet.rows[r]?.[c])}
                                  </td>
                                );
                              }}
                            </For>
                          </tr>
                        )}
                      </For>
                    </tbody>
                  </table>
                </div>
              </figure>
            );
          }}
        </For>
      </div>
    </details>
  );
}
