<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessEmptyProps extends BlessExpressionOptions {
    title?: string | Snippet;
    description?: string | Snippet;
    /** framed (default) or plain, for inside a table or list */
    variant?: "outline" | "plain";
    class?: string;
    icon?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessEmpty.css";

  let {
    expression,
    expressionMotion,
    title,
    description,
    variant = "outline",
    class: className = "",
    icon,
    children,
    ...rest
  }: BlessEmptyProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<div
  class={["bless-empty", `bless-empty--${variant}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if icon}
    <span class="bless-empty__icon" aria-hidden="true">{@render icon()}</span>
  {/if}
  {#if title}
    <strong class="bless-empty__title">
      {#if typeof title === "function"}
        {@render title()}
      {:else}
        {title}
      {/if}
    </strong>
  {/if}
  {#if description}
    <p class="bless-empty__desc">
      {#if typeof description === "function"}
        {@render description()}
      {:else}
        {description}
      {/if}
    </p>
  {/if}
  {#if children}
    <div class="bless-empty__actions">{@render children()}</div>
  {/if}
</div>
