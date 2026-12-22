<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessKanbanColumn<T = unknown> {
    id: string;
    title: string;
    items: T[];
    limit?: number;
  }

  export interface BlessKanbanLabels<T = unknown> {
    card: (index: number, column: string) => string;
    moved: (column: string, position: number, total: number) => string;
    position: (column: string, position: number, total: number) => string;
    dropped: (column: string, position: number) => string;
    full: (column: string) => string;
    grabbed: string;
    cancelled: string;
    hint: string;
    roleDescription: string;
  }

  export interface BlessKanbanProps<T = unknown> extends BlessExpressionOptions {
    columns?: BlessKanbanColumn<T>[];
    rowKey?: (item: T) => string | number;
    label?: string;
    labels?: Partial<BlessKanbanLabels<T>>;
    onmove?: (
      item: T,
      from: { column: string; index: number },
      to: { column: string; index: number },
    ) => void;
    class?: string;
    header?: Snippet<[{ column: BlessKanbanColumn<T> }]>;
    card?: Snippet<[{ item: T; column: BlessKanbanColumn<T>; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onMount, tick } from "svelte";
  import { flip } from "svelte/animate";
  import { useAutoScroll } from "@blessing-ui/core/utils/useAutoScroll";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessKanban.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    columns = $bindable<BlessKanbanColumn<T>[]>([]),
    rowKey,
    label,
    labels,
    onmove,
    class: className = "",
    header,
    card,
    ...rest
  }: BlessKanbanProps<T> = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessKanban");
  const text = $derived({
    card: (i: number, col: string) => `Move card ${i} of ${col}`,
    moved: (col: string, p: number, n: number) => `Moved to ${col}, position ${p} of ${n}`,
    position: (col: string, p: number, n: number) => `${col}, position ${p} of ${n}`,
    dropped: (col: string, p: number) => `Dropped in ${col}, position ${p}`,
    full: (col: string) => `${col} is full`,
    grabbed:
      "Grabbed. Up and down move it in the column, left and right to another column, Space drops it, Escape cancels.",
    cancelled: "Cancelled, order restored",
    hint: "Press Space to grab a card. Up and down move it in its column, left and right to another column. Space drops it, Escape cancels.",
    roleDescription: "sortable card",
    ...pack(),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();
  let live = $state("");
  const hintId = $props.id();
  const hint = `${hintId}-hint`;
  let drag = $state<{ col: number; index: number } | null>(null);
  let over = $state<{ col: number; index: number } | null>(null);
  let held = $state<{ col: number; index: number } | null>(null);

  let snapshot: BlessKanbanColumn<T>[] = [];
  let origin = { col: 0, index: 0 };
  let at = { x: 0, y: 0 };

  const flipDuration = reducedMotion() ? 0 : undefined;

  const auto = useAutoScroll(
    () => root,
    () => place(at.x, at.y),
  );

  onMount(() => () => auto.stop());

  const full = (col: number, from: number) => {
    const c = columns[col]!;
    return col !== from && c.limit != null && c.items.length >= c.limit;
  };

  function relocate(from: number, index: number, to: number, atIndex: number) {
    const fromId = columns[from]!.id;
    const next = columns.map((c) => ({ ...c, items: c.items.slice() }));
    const [item] = next[from]!.items.splice(index, 1);
    next[to]!.items.splice(atIndex, 0, item!);
    columns = next;
    onmove?.(item!, { column: fromId, index }, { column: columns[to]!.id, index: atIndex });
  }

  function colAt(x: number, y: number) {
    for (const el of document.elementsFromPoint(x, y)) {
      const c = (el as HTMLElement).closest?.("[data-kanban-col]");
      if (c && root?.contains(c)) return c as HTMLElement;
    }
    return null;
  }

  function track(e: PointerEvent) {
    at = { x: e.clientX, y: e.clientY };
    auto.point(e.clientX, e.clientY);
    place(e.clientX, e.clientY);
  }

  function place(x: number, y: number) {
    if (!drag) return;
    const el = colAt(x, y);
    if (!el) {
      over = null;
      return;
    }
    const col = Number(el.dataset.kanbanCol);
    if (full(col, drag.col)) {
      over = null;
      return;
    }
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-kanban-card]"));
    const slot = cards.filter((c) => {
      const r = c.getBoundingClientRect();
      return r.top + r.height / 2 < y;
    }).length;
    over = { col, index: slot };
  }

  function grab(col: number, index: number, e: PointerEvent) {
    if (e.button) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag = { col, index };
    over = { col, index };
    at = { x: e.clientX, y: e.clientY };
    auto.point(e.clientX, e.clientY);
    auto.start();
  }

  function drop() {
    const d = drag;
    const o = over;
    auto.stop();
    drag = over = null;
    if (!d || !o) return;
    const atIndex = o.col === d.col && o.index > d.index ? o.index - 1 : o.index;
    if (o.col === d.col && atIndex === d.index) return;
    relocate(d.col, d.index, o.col, atIndex);
    live = text.moved(columns[o.col]!.title, atIndex + 1, columns[o.col]!.items.length);
  }

  function cancelDrag() {
    auto.stop();
    drag = over = null;
  }

  const refocus = (col: number, index: number) =>
    tick().then(() => root?.querySelector<HTMLElement>(`[data-grip="${col}:${index}"]`)?.focus());

  function step(c: number, i: number, to: number, atIndex: number) {
    const n = columns.length;
    if (to < 0 || to >= n) return;
    if (full(to, c)) {
      live = text.full(columns[to]!.title);
      return;
    }
    const len = columns[to]!.items.length - (to === c ? 1 : 0);
    atIndex = Math.min(Math.max(atIndex, 0), len);
    if (to === c && atIndex === i) return;
    relocate(c, i, to, atIndex);
    held = { col: to, index: atIndex };
    live = text.position(columns[to]!.title, atIndex + 1, columns[to]!.items.length);
    refocus(to, atIndex);
  }

  function onKey(c: number, i: number, e: KeyboardEvent) {
    const k = logicalKey(e);
    const h = held;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!h) {
        held = { col: c, index: i };
        origin = { col: c, index: i };
        snapshot = columns.map((x) => ({ ...x, items: x.items.slice() }));
        live = text.grabbed;
      } else {
        held = null;
        live = text.dropped(columns[c]!.title, i + 1);
      }
    } else if (e.key === "Escape" && h) {
      e.preventDefault();
      columns = snapshot;
      held = null;
      live = text.cancelled;
      refocus(origin.col, origin.index);
    } else if (h) {
      if (k === "ArrowUp") {
        e.preventDefault();
        step(c, i, c, i - 1);
      } else if (k === "ArrowDown") {
        e.preventDefault();
        step(c, i, c, i + 1);
      } else if (k === "ArrowLeft") {
        e.preventDefault();
        step(c, i, c - 1, i);
      } else if (k === "ArrowRight") {
        e.preventDefault();
        step(c, i, c + 1, i);
      }
    }
  }

  function release() {
    requestAnimationFrame(() => {
      if (held && !root?.contains(document.activeElement)) held = null;
    });
  }

  function mark(c: number, i: number) {
    const o = over;
    if (!o || o.col !== c || !drag) return null;
    return o.index === i ? "before" : null;
  }

  function endMark(c: number) {
    return over?.col === c && drag && over.index >= columns[c]!.items.length;
  }
</script>

<div
  bind:this={root}
  class={["bless-kanban", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label ?? "Board"}
  {...rest}
  {...expressionFrame()}
>
  {#each columns as col, c (col.id)}
    <section
      class={[
        "bless-kanban__col",
        col.limit != null && col.items.length >= col.limit ? "bless-kanban__col--full" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-kanban-col={c}
      aria-label={col.title}
    >
      <header class="bless-kanban__head">
        {#if header}
          {@render header({ column: col })}
        {:else}
          <h3 class="bless-kanban__title">{col.title}</h3>
        {/if}
        <span class="bless-kanban__count">
          {col.items.length}{#if col.limit != null}{" / "}{col.limit}{/if}
        </span>
      </header>
      <ul
        class={["bless-kanban__list", endMark(c) ? "bless-kanban__list--end" : ""]
          .filter(Boolean)
          .join(" ")}
        role="list"
      >
        {#each col.items as item, i (rowKey ? rowKey(item) : i)}
          {@const m = mark(c, i)}
          <li
            data-kanban-card
            class={[
              "bless-kanban__card",
              drag?.col === c && drag.index === i ? "bless-kanban__card--drag" : "",
              held?.col === c && held.index === i ? "bless-kanban__card--held" : "",
              m ? `bless-kanban__card--${m}` : "",
            ]
              .filter(Boolean)
              .join(" ")}
            animate:flip={{ duration: flipDuration }}
          >
            <button
              type="button"
              class="bless-kanban__grip"
              data-grip={`${c}:${i}`}
              aria-label={text.card(i + 1, col.title)}
              aria-roledescription={text.roleDescription}
              aria-pressed={held?.col === c && held.index === i}
              aria-describedby={hint}
              onpointerdown={(e) => grab(c, i, e)}
              onpointermove={track}
              onpointerup={drop}
              onpointercancel={cancelDrag}
              onkeydown={(e) => onKey(c, i, e)}
              onblur={release}
            >
              <span aria-hidden="true">⋮⋮</span>
            </button>
            <div class="bless-kanban__body">
              {#if card}
                {@render card({ item, column: col, index: i })}
              {:else}
                {item}
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
  <span id={hint} hidden>{text.hint}</span>
  <span class="bless-kanban__live bless-sr" aria-live="polite">{live}</span>
</div>
