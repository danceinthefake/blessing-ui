<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessOrderListLabels {
    up: (position: number) => string;
    down: (position: number) => string;
    moved: (position: number, total: number) => string;
  }

  export interface BlessOrderListProps<T = unknown> extends BlessExpressionOptions {
    value?: T[];
    rowKey?: (item: T, index: number) => string | number;
    label?: string;
    buttons?: boolean;
    labels?: Partial<BlessOrderListLabels>;
    class?: string;
    children?: Snippet<[{ item: T; index: number }]>;
    onmove?: (from: number, to: number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T = unknown">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessOrderList.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<T[]>([]),
    rowKey,
    label = "Reorder",
    buttons = true,
    labels,
    class: className = "",
    children,
    onmove,
    ...rest
  }: BlessOrderListProps<T> = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOrderList");
  const text = $derived<BlessOrderListLabels>({
    up: (p) => `Move item ${p} up`,
    down: (p) => `Move item ${p} down`,
    moved: (p, n) => `Moved to position ${p} of ${n}`,
    ...(pack() as Partial<BlessOrderListLabels>),
    ...labels,
  });

  const id = $props.id();
  const hint = `${id}-hint`;
  let root = $state<HTMLElement | undefined>();
  let drag = $state<number | null>(null);
  let over = $state<number | null>(null);
  let live = $state("");

  function move(from: number, to: number) {
    if (from === to || to < 0 || to >= value.length) return;
    const arr = value.slice();
    const [it] = arr.splice(from, 1);
    arr.splice(to, 0, it!);
    value = arr;
    onmove?.(from, to);
    live = text.moved(to + 1, arr.length);
  }

  function onDrop(i: number) {
    if (drag != null) move(drag, i);
    drag = over = null;
  }

  function refocus(i: number) {
    requestAnimationFrame(() =>
      root?.querySelectorAll<HTMLElement>(".bless-order__item")[i]?.focus(),
    );
  }

  function onKey(i: number, e: KeyboardEvent) {
    if (!e.altKey) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      move(i, i - 1);
      refocus(i - 1);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(i, i + 1);
      refocus(i + 1);
    }
  }

  function step(i: number, d: -1 | 1) {
    move(i, i + d);
    requestAnimationFrame(() => {
      const row = root?.querySelectorAll<HTMLElement>(".bless-order__item")[i + d];
      const btn = row?.querySelector<HTMLButtonElement>(
        d < 0 ? ".bless-order__up" : ".bless-order__down",
      );
      (btn && !btn.disabled ? btn : row)?.focus();
    });
  }
</script>

<div
  bind:this={root}
  class={["bless-order", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-order__list" role="list" aria-label={label}>
    {#each value as item, i (rowKey ? rowKey(item, i) : i)}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (each item takes focus, so that the keyboard can move it) -->
      <li
        class={[
          "bless-order__item",
          drag === i ? "bless-order__item--drag" : "",
          over === i ? "bless-order__item--over" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        draggable="true"
        tabindex="0"
        aria-describedby={hint}
        ondragstart={() => (drag = i)}
        ondragover={(e) => {
          e.preventDefault();
          over = i;
        }}
        ondragleave={() => {
          if (over === i) over = null;
        }}
        ondrop={(e) => {
          e.preventDefault();
          onDrop(i);
        }}
        ondragend={() => {
          drag = over = null;
        }}
        onkeydown={(e) => onKey(i, e)}
      >
        <span class="bless-order__grip" aria-hidden="true">⋮⋮</span>
        <span class="bless-order__body">
          {#if children}
            {@render children({ item, index: i })}
          {:else}
            {String(item)}
          {/if}
        </span>
        {#if buttons}
          <span class="bless-order__btns">
            <button
              type="button"
              class="bless-order__up"
              aria-label={text.up(i + 1)}
              disabled={i === 0}
              onclick={() => step(i, -1)}
            >
              ↑
            </button>
            <button
              type="button"
              class="bless-order__down"
              aria-label={text.down(i + 1)}
              disabled={i === value.length - 1}
              onclick={() => step(i, 1)}
            >
              ↓
            </button>
          </span>
        {/if}
      </li>
    {/each}
  </ul>
  <span id={hint} hidden>Alt plus arrow keys move it.</span>
  <span class="bless-order__live bless-sr" aria-live="polite">{live}</span>
</div>
