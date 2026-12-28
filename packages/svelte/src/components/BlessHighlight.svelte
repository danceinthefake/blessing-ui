<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessHighlightProps extends BlessExpressionOptions {
    text: string;
    /** a search: its words are marked; or a list of terms, each marked as written */
    query?: string | string[];
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { highlightRanges } from "@blessing-ui/core/helpers/highlight";
  import "@blessing-ui/core/styles/components/BlessHighlight.css";

  let {
    expression,
    expressionMotion,
    text,
    query,
    class: className = "",
    ...rest
  }: BlessHighlightProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const parts = $derived.by(() => {
    const terms = Array.isArray(query) ? query : (query ?? "").split(/\s+/);
    const out: { text: string; mark: boolean }[] = [];
    let at = 0;
    for (const [a, b] of highlightRanges(text, terms)) {
      if (a > at) out.push({ text: text.slice(at, a), mark: false });
      out.push({ text: text.slice(a, b), mark: true });
      at = b;
    }
    if (at < text.length) out.push({ text: text.slice(at), mark: false });
    return out;
  });
</script>

<span
  class={["bless-highlight", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each parts as p, i (i)}{#if p.mark}<mark class="bless-highlight__mark">
        {p.text}
      </mark>{:else}{p.text}{/if}{/each}
</span>
