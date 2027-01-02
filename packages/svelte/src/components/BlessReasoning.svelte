<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessReasoningLabels {
    thinking: string;
    thought: (seconds: number) => string;
    done: string;
  }

  export interface BlessReasoningProps extends BlessExpressionOptions {
    text?: string;
    streaming?: boolean;
    duration?: number;
    open?: boolean;
    labels?: Partial<BlessReasoningLabels>;
    onopenchange?: (open: boolean) => void;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessReasoning.css";

  let {
    expression,
    expressionMotion,
    text: textProp,
    streaming = false,
    duration,
    open = $bindable<boolean | undefined>(undefined),
    labels,
    onopenchange,
    children,
    class: className = "",
    ...rest
  }: BlessReasoningProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReasoning");
  const text = $derived<BlessReasoningLabels>({
    thinking: "Thinking…",
    thought: (s: number) => (s < 1 ? "Thought for a moment" : `Thought for ${s} s`),
    done: "Reasoning",
    ...(pack() as Partial<BlessReasoningLabels>),
    ...labels,
  });

  // the first state only; the effect below follows streaming after that
  let shown = $state(untrack(() => open ?? streaming));
  let touched = $state(false);
  let started = 0;
  let measured = $state<number | undefined>();
  let body = $state<HTMLElement>();

  $effect(() => {
    if (streaming) {
      started = Date.now();
      if (!touched) shown = true;
    } else if (started) {
      measured = Math.round((Date.now() - started) / 1000);
      // a reader with focus inside keeps the panel open
      if (!touched && !body?.contains(document.activeElement)) shown = false;
    }
  });

  $effect(() => {
    if (open !== undefined) shown = open;
  });

  const seconds = $derived(duration ?? measured);
  const head = $derived(
    streaming ? text.thinking : seconds !== undefined ? text.thought(seconds) : text.done,
  );

  function toggle(e: Event) {
    const now = (e.currentTarget as HTMLDetailsElement).open;
    if (now === shown) return;
    touched = true;
    shown = now;
    open = now;
    onopenchange?.(now);
  }
</script>

<details
  class={["bless-reasoning", streaming ? "is-streaming" : "", className].filter(Boolean).join(" ")}
  open={shown}
  ontoggle={toggle}
  {...rest}
  {...expressionFrame()}
>
  <summary class="bless-disclosure bless-reasoning__head">
    <svg
      class="bless-reasoning__icon"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      aria-hidden="true"
    >
      <path
        d="M8 1.5a4.5 4.5 0 0 0-2.6 8.2V12h5.2V9.7A4.5 4.5 0 0 0 8 1.5ZM6 14h4"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span class="bless-reasoning__title">{head}</span>
  </summary>
  <div bind:this={body} class="bless-reasoning__body" aria-busy={streaming || undefined}>
    {#if children}{@render children()}{:else}{textProp}{/if}
  </div>
</details>
