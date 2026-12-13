<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { Placement } from "../runes/useFloating.svelte";

  export interface BlessHoverCardProps {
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
  import "@blessing-ui/core/styles/components/BlessHoverCard.css";
  import BlessPopover from "./BlessPopover.svelte";

  let {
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
>
  {@render children?.()}
</BlessPopover>