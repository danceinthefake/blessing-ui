<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessAccordionProps extends BlessExpressionOptions {
    type?: "single" | "multiple";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { setContext } from "svelte";
  import { accordionKey, type AccordionContext } from "./accordion";
  import "@blessing-ui/core/styles/components/BlessAccordion.css";

  let {
    expression,
    expressionMotion,
    type = "single",
    class: className = "",
    children,
    ...rest
  }: BlessAccordionProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const uid = $props.id();

  setContext<AccordionContext>(accordionKey, {
    get name() {
      return type === "single" ? `bless-acc-${uid}` : undefined;
    },
  });
</script>

<div
  class={["bless-accordion", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</div>
