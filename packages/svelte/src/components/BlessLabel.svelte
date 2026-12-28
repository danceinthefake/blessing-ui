<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessLabelProps extends BlessExpressionOptions {
    for?: string;
    /** draws the * only; put `required` on the control too */
    required?: boolean;
    /** a word or two after the label ("optional"); it is part of the label's accessible name */
    hint?: string;
    disabled?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessLabel.css";

  let {
    expression,
    expressionMotion,
    for: htmlFor,
    required = false,
    hint,
    disabled = false,
    class: className = "",
    children,
    ...rest
  }: BlessLabelProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));
</script>

<label
  class={["bless-label", disabled ? "bless-label--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  for={htmlFor}
  {...rest}
  {...expressionFrame()}
>
  <span class="bless-label__text">{@render children?.()}</span>
  {#if required}
    <span class="bless-label__required" aria-hidden="true">*</span>
  {/if}
  {#if hint}
    <span class="bless-label__hint">{hint}</span>
  {/if}
</label>
