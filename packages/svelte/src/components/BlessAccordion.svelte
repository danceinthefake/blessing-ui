<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessAccordionProps {
    type?: "single" | "multiple";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessAccordion.css";
  import { setContext } from "svelte";
  import { accordionKey, type AccordionContext } from "./accordion";

  let {
    type = "single",
    class: className = "",
    children,
    ...rest
  }: BlessAccordionProps = $props();

  const uid = $props.id();

  setContext<AccordionContext>(accordionKey, {
    get name() {
      return type === "single" ? `bless-acc-${uid}` : undefined;
    },
  });
</script>

<div class={["bless-accordion", className].filter(Boolean).join(" ")} {...rest}>
  {@render children?.()}
</div>
