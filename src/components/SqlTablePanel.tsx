import { For, Show } from "solid-js";
import type { SqlTable, SqlView } from "../data/sqlViewTypes";

function TableBox(props: { table: SqlTable; isResult?: boolean }) {
  const isMarked = (index: number) => props.table.marked?.includes(index) ?? false;
  return (
    <figure class={props.isResult ? "sqlTableBox isResult" : "sqlTableBox"}>
      <figcaption class="sqlTableTitle">{props.table.title}</figcaption>
      <div class="sqlTableScroll">
        <table class="sqlTable">
          <thead>
            <tr>
              <For each={props.table.columns}>{(column) => <th>{column}</th>}</For>
            </tr>
          </thead>
          <tbody>
            <For each={props.table.rows}>
              {(row, index) => (
                <tr
                  class={isMarked(index()) ? `isMarked tone-${props.table.tone ?? "picked"}` : undefined}
                  data-marked={isMarked(index()) ? "true" : undefined}
                >
                  <For each={row}>
                    {(cell) => (
                      <td>
                        <Show when={cell !== null} fallback={<span class="sqlNull">NULL</span>}>
                          {String(cell)}
                        </Show>
                      </td>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
    </figure>
  );
}

/** 샘플 데이터로 쿼리를 실제로 돌린 표: 원본 → 결과, 또는 전 → 후 */
export function SqlTablePanel(props: { view: SqlView }) {
  let rootRef: HTMLDetailsElement | undefined;
  return (
    <details
      ref={rootRef}
      class="sqlPanel"
      open
      data-testid="sql-panel"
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
      <summary>{props.view.kind === "query" ? "데이터 → 결과" : "실행 전 → 후"}</summary>
      <div class="sqlPanelBody">
        <div class="sqlTables">
          <For each={props.view.inputs}>{(table) => <TableBox table={table} />}</For>
        </div>
        <p class="sqlArrow">↓ {props.view.kind === "query" ? "실행 결과" : "실행 후"}</p>
        <div class="sqlTables">
          <For each={props.view.outputs}>{(table) => <TableBox table={table} isResult />}</For>
        </div>
      </div>
    </details>
  );
}
