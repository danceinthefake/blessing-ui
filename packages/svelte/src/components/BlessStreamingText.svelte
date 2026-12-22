<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessStreamingTextProps extends BlessExpressionOptions {
    /** all the text that has come in so far; it grows as parts arrive */
    text: string;
    /** the last part came in: the caret goes away and screen readers read the text */
    done?: boolean;
    /** letters a second, to show the text at an even pace between parts; 0 shows each part at once */
    pace?: number;
    class?: string;
    children?: Snippet<[{ text: string }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/components/BlessStreamingText.css";

  let {
    expression,
    expressionMotion,
    text,
    done = false,
    pace = 0,
    class: className = "",
    children,
    ...rest
  }: BlessStreamingTextProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  // the first text only; the effect below follows text after that
  let shown = $state(untrack(() => text));
  let timer: ReturnType<typeof setInterval> | undefined;

  const stop = () => {
    clearInterval(timer);
    timer = undefined;
  };

  $effect(() => {
    const t = text;
    const d = done;
    const p = pace;
    if (!t.startsWith(shown)) shown = "";
    if (!p || d || reducedMotion()) {
      stop();
      shown = t;
      return;
    }
    if (timer) return;
    const TICK = 30;
    timer = setInterval(() => {
      const want = text;
      const step = Math.max(
        1,
        Math.round((pace * TICK) / 1000),
        Math.ceil((want.length - shown.length) / 40),
      );
      shown = want.slice(0, shown.length + step);
      if (shown.length >= want.length) stop();
    }, TICK);
    return stop;
  });
</script>

<div
  class={["bless-streaming", className].filter(Boolean).join(" ")}
  aria-busy={!done}
  aria-live="polite"
  {...rest}
  {...expressionFrame()}
>
  {#if children}
    {@render children({ text: shown })}
  {:else}
    {shown}
  {/if}{#if !done}
    <span class="bless-streaming__caret" aria-hidden="true"></span>
  {/if}
</div>
