<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { BlessMenuItem } from "./menu";

  export interface BlessContextMenuProps {
    items: BlessMenuItem[];
    checked?: Record<string, boolean>;
    radios?: Record<string, string>;
    class?: string;
    onselect?: (item: BlessMenuItem) => void;
    trigger?: Snippet<[{ open: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import BlessDropdownMenu from "./BlessDropdownMenu.svelte";

  let {
    items,
    checked,
    radios,
    class: className = "",
    onselect,
    trigger,
    ...rest
  }: BlessContextMenuProps = $props();
</script>

<BlessDropdownMenu
  {items}
  {checked}
  {radios}
  context
  block
  placement="bottom-start"
  class={className}
  onselect={(item) => onselect?.(item)}
  {trigger}
  {...rest}
/>