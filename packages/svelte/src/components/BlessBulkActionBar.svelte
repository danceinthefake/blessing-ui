<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessBulkActionBarLabels {
    label: string;
    selected: (n: number) => string;
    clear: string;
  }

  export interface BlessBulkActionBarProps extends BlessExpressionOptions {
    /** how many rows are selected; the bar shows when it is more than 0 */
    count: number;
    /** on the bottom of the window, not the bottom of its box */
    fixed?: boolean;
    labels?: Partial<BlessBulkActionBarLabels>;
    class?: string;
    onclear?: () => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fly } from "svelte/transition";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { useRovingFocus } from "../runes/useRovingFocus.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessBulkActionBar.css";

  let {
    expression,
    expressionMotion,
    count,
    fixed = false,
    labels,
    class: className = "",
    onclear,
    children,
    ...rest
  }: BlessBulkActionBarProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessBulkActionBar");
  const text = $derived<BlessBulkActionBarLabels>({
    label: "Selected items",
    selected: (n: number) => `${n} selected`,
    clear: "Clear selection",
    ...(pack() as Partial<BlessBulkActionBarLabels>),
    ...labels,
  });

  let bar = $state<HTMLElement>();
  useRovingFocus(() => bar);
</script>

<div
  class={["bless-bulkbar", fixed ? "bless-bulkbar--fixed" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <!-- always in the page, so a change of the count is spoken -->
  <span class="bless-sr" aria-live="polite">{count > 0 ? text.selected(count) : ""}</span>
  {#if count > 0}
    <div
      bind:this={bar}
      class="bless-bulkbar__bar"
      role="toolbar"
      aria-label={text.label}
      transition:fly={{ y: 12, duration: reducedMotion() ? 0 : 150 }}
    >
      <strong class="bless-bulkbar__count" aria-hidden="true">{text.selected(count)}</strong>
      <div class="bless-bulkbar__actions">{@render children?.()}</div>
      <button
        type="button"
        class="bless-bulkbar__clear"
        aria-label={text.clear}
        title={text.clear}
        onclick={() => onclear?.()}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.75" />
        </svg>
      </button>
    </div>
  {/if}
</div>
