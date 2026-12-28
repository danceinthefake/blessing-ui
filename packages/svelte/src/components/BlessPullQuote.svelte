<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPullQuoteProps extends BlessExpressionOptions {
    /** the quote, without quote marks */
    text?: string;
    /** who said it */
    speaker?: string;
    /** a role or a source under the name */
    role?: string;
    /** a link to the source, for the cite attribute */
    cite?: string;
    align?: "start" | "center";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessPullQuote.css";

  let {
    expression,
    expressionMotion,
    text,
    speaker,
    role,
    cite,
    align = "start",
    class: className = "",
    children,
    ...rest
  }: BlessPullQuoteProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));
</script>

<figure
  class={["bless-pullquote", `is-${align}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <blockquote class="bless-pullquote__quote" {cite}>
    <p>
      {#if children}
        {@render children()}
      {:else}
        {text}
      {/if}
    </p>
  </blockquote>
  {#if speaker}
    <figcaption class="bless-pullquote__by">
      <span class="bless-pullquote__speaker">{speaker}</span>
      {#if role}
        <span class="bless-pullquote__role">{role}</span>
      {/if}
    </figcaption>
  {/if}
</figure>
