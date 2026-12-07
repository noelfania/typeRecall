import { For, Show } from "solid-js";
import type { JSX } from "solid-js";
import type { SqlTable, SqlView } from "../data/sqlViewTypes";
import { QuadLayout } from "./QuadLayout";

function TableBox(props: {
  table: SqlTable;
  isResult?: boolean;
  plain?: boolean;
}) {
  const isMarked = (index: number) =>
    !props.plain && (props.table.marked?.includes(index) ?? false);
  return (
    <figure class={props.isResult ? "sqlTableBox isResult" : "sqlTableBox"}>
      <figcaption class="sqlTableTitle">{props.table.title}</figcaption>
      <div class="sqlTableScroll">
        <table class="sqlTable">
          <thead>
            <tr>
              <For each={props.table.columns}>
                {(column) => <th>{column}</th>}
              </For>
            </tr>
          </thead>
          <tbody>
            <For each={props.table.rows}>
              {(row, index) => (
                <tr
                  class={
                    isMarked(index())
                      ? `isMarked tone-${props.table.tone ?? "picked"}`
                      : undefined
                  }
                  data-marked={isMarked(index()) ? "true" : undefined}
                >
                  <For each={row}>
                    {(cell) => (
                      <td>
                        <Show
                          when={cell !== null}
                          fallback={<span class="sqlNull">NULL</span>}
                        >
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

/** 실행 결과: 칠할 행이 있는 원본(WHERE에 걸린 행·지워질 행) + 결과 표 */
function ResultView(props: { view: SqlView; testId: string }) {
  const markedInputs = () =>
    props.view.inputs.filter((table) => table.marked?.length);
  return (
    <div class="sqlTables" data-testid={props.testId}>
      <For each={markedInputs()}>{(table) => <TableBox table={table} />}</For>
      <For each={props.view.outputs}>
        {(table) => <TableBox table={table} isResult />}
      </For>
    </div>
  );
}

type Props = {
  view: SqlView;
  /** 활성 카드에서 표시문 몇 글자째까지 쳤는지. null = 비활성 카드 */
  typedLength: number | null;
  /** 이 위치까지 치면 쿼리를 다 친 것 */
  doneAt: number;
  /** 치는 코드 — 원본 아래, 지금 내 쿼리 옆 칸에 놓인다 */
  children?: JSX.Element;
};

/**
 * CSS 카드와 같은 2×2: 원본 테이블 | 목표(실행 결과) / 치는 코드 | 지금 내 쿼리.
 * 결과는 생성 시점에 샘플 DB로 실제로 돌린 것 — 쿼리를 끝까지 치면 지금 내 쿼리 칸에 나타난다.
 */
export function SqlTablePanel(props: Props) {
  // 비활성 카드도 지금 내 쿼리 칸을 드러낸다 — 실행 전 상태
  const isDone = () =>
    props.typedLength !== null && props.typedLength >= props.doneAt;
  const isQuery = () => props.view.kind === "query";

  return (
    <QuadLayout
      class="sqlPanel"
      testId="sql-panel"
      sourceLabel={isQuery() ? "원본 테이블" : "실행 전"}
      source={
        <div class="sqlTables" data-testid="sql-source">
          <For each={props.view.inputs}>
            {(table) => <TableBox table={table} plain />}
          </For>
        </div>
      }
      targetLabel={isQuery() ? "목표 · 실행 결과" : "목표 · 실행 후"}
      target={<ResultView view={props.view} testId="sql-target" />}
      code={props.children}
      liveDone={isDone()}
      liveLabel={isDone() ? "지금 내 쿼리 · 목표와 같음" : "지금 내 쿼리"}
      live={
        <Show
          when={isDone()}
          fallback={
            <p class="sqlPending" data-testid="sql-live-pending">
              아직 실행 전 — 끝까지 치면 실행 결과가 나옵니다
            </p>
          }
        >
          <ResultView view={props.view} testId="sql-live" />
        </Show>
      }
    />
  );
}
