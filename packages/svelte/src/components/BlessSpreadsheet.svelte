<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  /** The name of a column as in a spreadsheet app: A … Z, AA, AB … */
  export function columnName(i: number): string {
    let s = "";
    for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26))
      s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
    return s;
  }

  /** Text copied from a spreadsheet app (tabs between cells, new lines between rows) as rows of cells. */
  export function parseTsv(text: string): string[][] {
    const rows = text.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n");
    return rows.map((r) => r.split("\t"));
  }

  export interface BlessSpreadsheetProps extends BlessExpressionOptions {
    /** the names over the columns; default: A, B, C … */
    columns?: string[];
    /** at least this many columns, for an empty sheet */
    minColumns?: number;
    readonly?: boolean;
    /** names the grid for screen readers */
    label?: string;
    /** the cells, row by row, as text */
    value?: string[][];
    onchange?: (value: string[][]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import "@blessing-ui/core/styles/components/BlessSpreadsheet.css";

  let {
    expression,
    expressionMotion,
    columns,
    minColumns = 0,
    readonly = false,
    label = "Spreadsheet",
    value = $bindable<string[][]>([]),
    onchange,
    class: className = "",
    ...rest
  }: BlessSpreadsheetProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const colCount = $derived(
    Math.max(minColumns, columns?.length ?? 0, ...value.map((r) => r.length), 1),
  );
  const heads = $derived(Array.from({ length: colCount }, (_, i) => columns?.[i] ?? columnName(i)));
  const cellValue = (r: number, c: number) => value[r]?.[c] ?? "";
  const numeric = (v: string) => v.trim() !== "" && !Number.isNaN(Number(v.replace(/,/g, "")));

  // the active cell, and the other corner of the selection
  let at = $state({ r: 0, c: 0 });
  let anchor = $state({ r: 0, c: 0 });
  const range = $derived({
    r0: Math.min(at.r, anchor.r),
    r1: Math.max(at.r, anchor.r),
    c0: Math.min(at.c, anchor.c),
    c1: Math.max(at.c, anchor.c),
  });
  const inRange = (r: number, c: number) =>
    r >= range.r0 && r <= range.r1 && c >= range.c0 && c <= range.c1;

  let table = $state<HTMLTableElement | undefined>();

  function focusCell() {
    tick().then(() =>
      table
        ?.querySelector<HTMLElement>(`[data-cell="${at.r}:${at.c}"]`)
        ?.focus({ preventScroll: false }),
    );
  }

  function go(r: number, c: number, extend = false) {
    at = {
      r: Math.min(Math.max(0, r), Math.max(0, value.length - 1)),
      c: Math.min(Math.max(0, c), colCount - 1),
    };
    if (!extend) anchor = { ...at };
    focusCell();
  }

  /** writes a block of text into the sheet from a corner; new rows come at the end when needed */
  function write(r0: number, c0: number, block: string[][], addRow = false): number {
    const next = value.map((r) => [...r]);
    block.forEach((line, i) =>
      line.forEach((v, j) => {
        const c = c0 + j;
        if (c >= colCount) return;
        const row = (next[r0 + i] ??= []);
        while (row.length < c) row.push("");
        row[c] = v;
      }),
    );
    // one write only: the model updates through the parent, so a second write would start from the old rows
    const nextRows = addRow ? [...next, []] : next;
    value = nextRows;
    onchange?.(nextRows);
    return nextRows.length;
  }

  let editing = $state(false);
  let draft = $state("");

  function edit(start?: string) {
    if (readonly) return;
    editing = true;
    draft = start ?? cellValue(at.r, at.c);
    tick().then(() => table?.querySelector<HTMLInputElement>(".bless-spreadsheet__input")?.focus());
  }

  // `refocus` is false on blur: the person already went to another field
  function commit(dr: number, dc: number, refocus = true) {
    if (!editing) return;
    // Enter on the last row adds a row, as in a spreadsheet app
    const count = write(at.r, at.c, [[draft]], dr > 0 && at.r + dr >= value.length);
    editing = false;
    at = {
      r: Math.min(Math.max(0, at.r + dr), count - 1),
      c: Math.min(Math.max(0, at.c + dc), colCount - 1),
    };
    anchor = { ...at };
    if (refocus) focusCell();
  }

  function cancel() {
    editing = false;
    focusCell();
  }

  function clear() {
    if (readonly) return;
    const { r0, r1, c0, c1 } = range;
    write(
      r0,
      c0,
      Array.from({ length: r1 - r0 + 1 }, () => Array<string>(c1 - c0 + 1).fill("")),
    );
  }

  function onKey(e: KeyboardEvent) {
    if (editing) return;
    const { r, c } = at;
    const mod = e.ctrlKey || e.metaKey;
    const moves: Record<string, [number, number]> = {
      ArrowUp: [r - 1, c],
      ArrowDown: [r + 1, c],
      ArrowLeft: [r, c - 1],
      ArrowRight: [r, c + 1],
      Home: mod ? [0, 0] : [r, 0],
      End: mod ? [value.length - 1, colCount - 1] : [r, colCount - 1],
    };
    const m = moves[e.key];
    if (m) {
      e.preventDefault();
      const rtl = table ? getComputedStyle(table).direction === "rtl" : false;
      if (rtl && (e.key === "ArrowLeft" || e.key === "ArrowRight")) m[1] = c - (m[1] - c);
      go(m[0], m[1], e.shiftKey);
    } else if (e.key === "Tab") {
      if (c + (e.shiftKey ? -1 : 1) < 0 || c + (e.shiftKey ? -1 : 1) >= colCount) return;
      e.preventDefault();
      go(r, c + (e.shiftKey ? -1 : 1));
    } else if (e.key === "Enter" || e.key === "F2") {
      e.preventDefault();
      edit();
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      clear();
    } else if (e.key.length === 1 && !mod && !e.altKey) {
      // typing on a cell replaces its text, as in a spreadsheet app
      e.preventDefault();
      edit(e.key);
    }
  }

  function onEditKey(e: KeyboardEvent) {
    e.stopPropagation();
    if (isComposing(e)) return;
    if (e.key === "Enter") {
      e.preventDefault();
      commit(e.shiftKey ? -1 : 1, 0);
    } else if (e.key === "Tab") {
      e.preventDefault();
      commit(0, e.shiftKey ? -1 : 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    }
  }

  function selectedTsv(): string {
    const { r0, r1, c0, c1 } = range;
    const out: string[] = [];
    for (let r = r0; r <= r1; r++) {
      const line: string[] = [];
      for (let c = c0; c <= c1; c++) line.push(cellValue(r, c));
      out.push(line.join("\t"));
    }
    return out.join("\n");
  }

  function onCopy(e: ClipboardEvent, cut = false) {
    if (editing) return;
    e.preventDefault();
    e.clipboardData?.setData("text/plain", selectedTsv());
    if (cut) clear();
  }

  function onPaste(e: ClipboardEvent) {
    if (editing || readonly) return;
    const text = e.clipboardData?.getData("text/plain");
    if (!text) return;
    e.preventDefault();
    const block = parseTsv(text);
    const count = write(range.r0, range.c0, block);
    anchor = { r: range.r0, c: range.c0 };
    at = {
      r: Math.min(anchor.r + block.length - 1, count - 1),
      c: Math.min(anchor.c + Math.max(...block.map((l) => l.length)) - 1, colCount - 1),
    };
  }

  function onDown(e: PointerEvent, r: number, c: number) {
    if (editing) commit(0, 0);
    go(r, c, e.shiftKey);
  }
</script>

<div
  class={["bless-spreadsheet", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <table
    bind:this={table}
    class="bless-spreadsheet__table"
    role="grid"
    aria-label={label}
    aria-rowcount={value.length + 1}
    aria-colcount={colCount + 1}
    aria-readonly={readonly || undefined}
    aria-multiselectable={true}
    onkeydown={onKey}
    oncopy={(e) => onCopy(e)}
    oncut={(e) => onCopy(e, !readonly)}
    onpaste={onPaste}
  >
    <thead>
      <tr>
        <td class="bless-spreadsheet__corner"></td>
        {#each heads as h, c (c)}
          <th scope="col" class="bless-spreadsheet__col">{h}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each value as _, r (r)}
        <tr>
          <th scope="row" class="bless-spreadsheet__row">{r + 1}</th>
          {#each heads as head, c (c)}
            {@const val = cellValue(r, c)}
            <td
              role="gridcell"
              class={[
                "bless-spreadsheet__cell",
                at.r === r && at.c === c ? "is-active" : "",
                numeric(val) ? "is-number" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              data-cell={`${r}:${c}`}
              tabindex={at.r === r && at.c === c ? 0 : -1}
              aria-selected={inRange(r, c)}
              onpointerdown={(e) => onDown(e, r, c)}
              ondblclick={() => edit()}
            >
              {#if editing && at.r === r && at.c === c}
                <input
                  bind:value={draft}
                  class="bless-spreadsheet__input"
                  aria-label={`${head}${r + 1}`}
                  onkeydown={onEditKey}
                  onblur={() => commit(0, 0, false)}
                />
              {:else}
                {val}
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
