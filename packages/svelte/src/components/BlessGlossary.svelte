<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export interface BlessGlossaryProps extends BlessExpressionOptions {
    /** what the term means, in a sentence or two */
    definition: string;
    /** the word to define in the tip, if it differs from the text in the line */
    term?: string;
    placement?: Placement;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import BlessTooltip from "./BlessTooltip.svelte";
  import "@blessing-ui/core/styles/components/BlessGlossary.css";

  let {
    expression,
    expressionMotion,
    definition,
    term,
    placement = "top",
    class: className = "",
    children: label,
    ...rest
  }: BlessGlossaryProps = $props();
</script>

<BlessTooltip {placement} delay={200} {expression} {expressionMotion}>
  {#snippet children()}
    <button type="button" class={["bless-glossary", className].filter(Boolean).join(" ")} {...rest}>
      {@render label?.()}
    </button>
  {/snippet}
  {#snippet content()}
    <span class="bless-glossary__tip">
      {#if term}
        <strong class="bless-glossary__term">{term}</strong>
      {/if}
      <span>{definition}</span>
    </span>
  {/snippet}
</BlessTooltip>
