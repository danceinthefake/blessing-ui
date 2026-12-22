<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export interface BlessHoverCardProps extends BlessExpressionOptions {
    placement?: Placement;
    openDelay?: number;
    closeDelay?: number;
    open?: boolean;
    class?: string;
    trigger?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/components/BlessHoverCard.css";

  let {
    expression,
    expressionMotion,
    placement = "bottom",
    openDelay = 400,
    closeDelay = 200,
    open = $bindable(false),
    class: className = "",
    trigger,
    children,
    ...rest
  }: BlessHoverCardProps = $props();
</script>

<BlessPopover
  bind:open
  trigger="hover"
  {placement}
  {openDelay}
  {closeDelay}
  class={["bless-hover-card", className].filter(Boolean).join(" ")}
  anchor={trigger}
  {...rest}
  {expression}
  {expressionMotion}
>
  {@render children?.()}
</BlessPopover>
