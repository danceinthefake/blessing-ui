<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCollapsibleProps extends BlessExpressionOptions {
    title?: string | Snippet;
    /** native exclusive-open group (details name=) */
    name?: string;
    disabled?: boolean;
    open?: boolean;
    class?: string;
    ontoggle?: (open: boolean) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessCollapsible.css";

  let {
    expression,
    expressionMotion,
    title,
    name,
    disabled = false,
    open = $bindable(false),
    class: className = "",
    ontoggle,
    children,
    ...rest
  }: BlessCollapsibleProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  function handleToggle(e: Event) {
    const next = (e.currentTarget as HTMLDetailsElement).open;
    open = next;
    ontoggle?.(next);
  }

  function handleSummaryClick(e: MouseEvent) {
    if (disabled) e.preventDefault();
  }
</script>

<details
  class={["bless-collapsible", disabled ? "bless-collapsible--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  {open}
  {name}
  ontoggle={handleToggle}
  {...rest}
  {...expressionFrame()}
>
  <summary
    class="bless-collapsible__summary"
    tabindex={disabled ? -1 : undefined}
    aria-disabled={disabled || undefined}
    onclick={handleSummaryClick}
  >
    <span class="bless-collapsible__title">
      {#if typeof title === "function"}
        {@render title()}
      {:else if title !== undefined}
        {title}
      {/if}
    </span>
    <span class="bless-collapsible__chevron" aria-hidden="true"></span>
  </summary>
  <div class="bless-collapsible__content">
    <div class="bless-collapsible__inner">{@render children?.()}</div>
  </div>
</details>
