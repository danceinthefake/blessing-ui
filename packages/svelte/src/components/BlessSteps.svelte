<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessStep {
    label: string;
    description?: string;
  }

  export interface BlessStepsLabels {
    go: (number: number, label: string) => string;
  }

  export interface BlessStepsProps extends BlessExpressionOptions {
    steps: BlessStep[];
    orientation?: "horizontal" | "vertical";
    /** completed steps are buttons that call onselect; "all" makes every step one */
    clickable?: boolean | "all";
    label?: string;
    labels?: Partial<BlessStepsLabels>;
    value?: number;
    onselect?: (index: number) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSteps.css";

  let {
    expression,
    expressionMotion,
    steps,
    orientation = "horizontal",
    clickable,
    label = "Progress",
    labels,
    value = $bindable(0),
    onselect,
    class: className = "",
    ...rest
  }: BlessStepsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSteps");
  const text = $derived<BlessStepsLabels>({
    go: (n: number, l: string) => `Go to step ${n}: ${l}`,
    ...(pack() as Partial<BlessStepsLabels>),
    ...labels,
  });

  function canGo(i: number): boolean {
    return clickable === "all" ? i !== value : !!clickable && i < value;
  }

  async function selectStep(i: number, e: MouseEvent) {
    const from = e.currentTarget as HTMLElement;
    const item = from.closest("li");
    const held = document.activeElement === from;
    value = i;
    onselect?.(i);
    await tick();
    // onselect can move the focus, and then it must stay there
    if (held && !from.isConnected && document.activeElement === document.body) item?.focus();
  }
</script>

<ol
  role="list"
  class={["bless-steps", `bless-steps--${orientation}`, className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {#each steps as s, i (s.label)}
    {@const interactive = canGo(i)}
    <!-- the chosen step takes the focus from its button, without a Tab stop of its own -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <li
      class={[
        "bless-steps__item",
        i < value ? "bless-steps__item--done" : "",
        i === value ? "bless-steps__item--current" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-current={i === value ? "step" : undefined}
      tabindex={i === value ? -1 : undefined}
    >
      {#if interactive}
        <button
          type="button"
          class="bless-steps__marker"
          aria-label={text.go(i + 1, s.label)}
          onclick={(e) => selectStep(i, e)}
        >
          <span aria-hidden="true">{i < value ? "✓" : i + 1}</span>
        </button>
      {:else}
        <div class="bless-steps__marker">
          <span aria-hidden="true">{i < value ? "✓" : i + 1}</span>
        </div>
      {/if}
      <span class="bless-steps__text">
        <span class="bless-steps__label">{s.label}</span>
        {#if s.description}
          <span class="bless-steps__desc">{s.description}</span>
        {/if}
      </span>
    </li>
  {/each}
</ol>
