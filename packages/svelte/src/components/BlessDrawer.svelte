<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessDrawerLabels {
    close: string;
  }

  export interface BlessDrawerProps {
    title?: string;
    dismissible?: boolean;
    labels?: Partial<BlessDrawerLabels>;
    open?: boolean;
    class?: string;
    onclose?: () => void;
    titleSlot?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSheet from "./BlessSheet.svelte";

  let {
    title,
    dismissible = true,
    labels,
    open = $bindable(false),
    class: className = "",
    onclose,
    titleSlot,
    children,
    footer,
    ...rest
  }: BlessDrawerProps = $props();

  const pack = useLabelPack("BlessDrawer");
  const text = $derived<BlessDrawerLabels>({
    close: "Close",
    ...(pack() as Partial<BlessDrawerLabels>),
    ...labels,
  });

  function handleClose() {
    onclose?.();
  }
</script>

<BlessSheet
  bind:open
  side="bottom"
  handle
  {title}
  {dismissible}
  labels={text}
  class={["bless-drawer", className].filter(Boolean).join(" ")}
  onclose={handleClose}
  {...rest}
>
  {#if titleSlot}
    {#snippet title()}
      {@render titleSlot()}
    {/snippet}
  {/if}
  {@render children?.()}
  {#if footer}
    {#snippet footer()}
      {@render footer()}
    {/snippet}
  {/if}
</BlessSheet>