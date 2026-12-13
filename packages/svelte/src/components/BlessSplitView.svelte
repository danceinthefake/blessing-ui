<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessSplitViewLabels {
    back: string;
  }

  export interface BlessSplitViewProps {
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
    /** detail pane (Vue `detail` slot) */
    detailPane?: Snippet<[{ stacked: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessSplitView.css";
  import { tick } from "svelte";
  import { readStore, writeStore } from "@blessing-ui/core/utils/storage";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessResizable from "./BlessResizable.svelte";

  let {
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

  $effect(() => {
    if (!storageKey) return;
    writeStore(storageKey, String(size));
  });

  $effect(() => {
    void detail;
    if (!narrow) return;
    void tick().then(() => {
      if (detail) detailEl?.focus();
      else masterEl?.focus();
    });
  });

  function back() {
    detail = false;
    onback?.();
  }

  const openDetail = () => (detail = true);
</script>

<div bind:this={root} class={["bless-split", narrow ? "bless-split--stacked" : "", className].filter(Boolean).join(" ")} {...rest}>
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