<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPanelProps extends BlessExpressionOptions {
    title?: string | Snippet;
    toggleable?: boolean;
    surface?: "bg" | "surface";
    /** heading level of the title, to fit the page's outline */
    level?: 2 | 3 | 4 | 5 | 6;
    collapsed?: boolean;
    onchange?: (collapsed: boolean) => void;
    actions?: Snippet;
    footer?: Snippet;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessPanel.css";

  let {
    expression,
    expressionMotion,
    title,
    toggleable = false,
    surface = "bg",
    level = 3,
    collapsed = $bindable(false),
    onchange,
    actions,
    footer,
    children,
    class: className = "",
    ...rest
  }: BlessPanelProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const id = $props.id();

  function toggle() {
    collapsed = !collapsed;
    onchange?.(collapsed);
  }
</script>

<section
  class={["bless-panel", `bless-panel--${surface}`, className].filter(Boolean).join(" ")}
  aria-labelledby={`${id}-t`}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-panel__header">
    <svelte:element this={`h${level}`} id={`${id}-t`} class="bless-panel__title">
      {#if typeof title === "function"}
        {@render title()}
      {:else if title !== undefined}
        {title}
      {/if}
    </svelte:element>
    <div class="bless-panel__actions">
      {@render actions?.()}
      {#if toggleable}
        <button
          type="button"
          class="bless-panel__toggle"
          aria-expanded={!collapsed}
          aria-controls={id}
          aria-labelledby={`${id}-t`}
          onclick={toggle}
        >
          <span aria-hidden="true">{collapsed ? "+" : "−"}</span>
        </button>
      {/if}
    </div>
  </header>
  <div {id} class="bless-panel__body" style:display={collapsed ? "none" : undefined}>
    {@render children?.()}
  </div>
  {#if footer && !collapsed}
    <footer class="bless-panel__footer">
      {@render footer()}
    </footer>
  {/if}
</section>
