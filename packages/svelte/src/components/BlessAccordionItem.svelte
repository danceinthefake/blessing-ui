<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessAccordionItemProps {
    title?: string | Snippet;
    disabled?: boolean;
    open?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { getContext } from "svelte";
  import { accordionKey, type AccordionContext } from "./accordion";
  import BlessCollapsible from "./BlessCollapsible.svelte";

  let {
    title,
    disabled = false,
    open = $bindable(false),
    class: className = "bless-accordion__item",
    children,
    ...rest
  }: BlessAccordionItemProps = $props();

  const acc = getContext<AccordionContext | null>(accordionKey);
</script>

<BlessCollapsible
  bind:open
  {title}
  {disabled}
  name={acc?.name}
  class={className}
  {...rest}
>
  {@render children?.()}
</BlessCollapsible>