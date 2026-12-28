<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTypingIndicatorProps extends BlessExpressionOptions {
    names: string[];
    labels?: Partial<{
      one: (name: string) => string;
      two: (a: string, b: string) => string;
      many: (name: string, more: number) => string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessTypingIndicator.css";

  let {
    expression,
    expressionMotion,
    names,
    labels,
    class: className = "",
    ...rest
  }: BlessTypingIndicatorProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTypingIndicator");
  const text = $derived({
    one: (n: string) => `${n} is typing…`,
    two: (a: string, b: string) => `${a} and ${b} are typing…`,
    many: (n: string, more: number) => `${n} and ${more} others are typing…`,
    ...(pack() as Partial<{
      one: (name: string) => string;
      two: (a: string, b: string) => string;
      many: (name: string, more: number) => string;
    }>),
    ...labels,
  });

  const line = $derived.by(() => {
    const a = names[0];
    const b = names[1];
    if (!a) return "";
    if (!b) return text.one(a);
    return names.length === 2 ? text.two(a, b) : text.many(a, names.length - 1);
  });
</script>

<div
  class={["bless-typing", className].filter(Boolean).join(" ")}
  role="status"
  {...rest}
  {...expressionFrame()}
>
  {#if line}
    <span class="bless-typing__dots" aria-hidden="true">
      <span></span><span></span><span></span>
    </span>
    <span>{line}</span>
  {/if}
</div>
