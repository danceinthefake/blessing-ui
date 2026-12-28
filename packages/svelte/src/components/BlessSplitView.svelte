<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSplitViewLabels {
    back: string;
  }

  export interface BlessSplitViewProps extends BlessExpressionOptions {
    breakpoint?: number;
    min?: number;
    max?: number;
    storageKey?: string;
    label?: string;
    labels?: Partial<BlessSplitViewLabels>;
    /** master pane width in % */
    size?: number;
    /** when stacked: is the detail showing */
    detail?: boolean;
    class?: string;
    onback?: () => void;
    master?: Snippet<[{ open: () => void; stacked: boolean }]>;
    /** the detail pane */
    detailPane?: Snippet<[{ stacked: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick, untrack } from "svelte";
  import { readStore, writeStore } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessResizable from "./BlessResizable.svelte";
  import "@blessing-ui/core/styles/components/BlessSplitView.css";

  let {
    expression,
    expressionMotion,
    breakpoint = 560,
    min = 20,
    max = 60,
    storageKey,
    label = "Resize list",
    labels,
    size = $bindable(35),
    detail = $bindable(false),
    class: className = "",
    onback,
    master,
    detailPane: detailSnippet,
    ...rest
  }: BlessSplitViewProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSplitView");
  const text = $derived<BlessSplitViewLabels>({
    back: "Back",
    ...(pack() as Partial<BlessSplitViewLabels>),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();
  let narrow = $state(false);
  let detailEl = $state<HTMLElement | undefined>();
  let masterEl = $state<HTMLElement | undefined>();

  function measure() {
    narrow = (root?.clientWidth ?? Infinity) < breakpoint;
  }

  $effect(() => {
    if (storageKey) {
      const v = parseFloat(readStore(storageKey) ?? "");
      if (v >= min && v <= max) size = v;
    }
    measure();
    const el = root;
    if (typeof ResizeObserver === "undefined" || !el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  });

  // Like a watch: save the size only after it changes, not on the first render.
  let savedSize: number | undefined;
  $effect(() => {
    const v = size;
    if (savedSize === undefined) {
      savedSize = v;
      return;
    }
    if (v === savedSize) return;
    savedSize = v;
    if (storageKey) writeStore(storageKey, String(v));
  });

  // stacked: hand focus to the pane that just appeared, so keyboard and screen-reader users are not left on nothing
  let shownDetail: boolean | undefined;
  $effect(() => {
    const d = detail;
    if (shownDetail === undefined || d === shownDetail) {
      shownDetail = d;
      return;
    }
    shownDetail = d;
    if (!untrack(() => narrow)) return;
    void tick().then(() => {
      if (d) detailEl?.focus();
      else masterEl?.focus();
    });
  });

  function back() {
    detail = false;
    onback?.();
  }

  const openDetail = () => (detail = true);
</script>

<div
  bind:this={root}
  class={["bless-split", narrow ? "bless-split--stacked" : "", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if narrow}
    {#if !detail}
      <div bind:this={masterEl} class="bless-split__pane" tabindex="-1">
        {#if master}
          {@render master({ open: openDetail, stacked: true })}
        {/if}
      </div>
    {:else}
      <div bind:this={detailEl} class="bless-split__pane" tabindex="-1">
        <button type="button" class="bless-split__back" onclick={back}>
          <span aria-hidden="true">←</span>
          {text.back}
        </button>
        {#if detailSnippet}
          {@render detailSnippet({ stacked: true })}
        {/if}
      </div>
    {/if}
  {:else}
    <BlessResizable bind:value={size} {min} {max} {label}>
      {#snippet a()}
        {#if master}
          {@render master({ open: openDetail, stacked: false })}
        {/if}
      {/snippet}
      {#snippet b()}
        {#if detailSnippet}
          {@render detailSnippet({ stacked: false })}
        {/if}
      {/snippet}
    </BlessResizable>
  {/if}
</div>
