<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessListProps extends BlessExpressionOptions {
    divided?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import "@blessing-ui/core/styles/components/BlessList.css";

  let {
    expression,
    expressionMotion,
    divided = true,
    class: className = "",
    children,
    ...rest
  }: BlessListProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  // role="list" on the <ul>: Safari drops list semantics from a list styled with list-style: none
</script>

<ul
  class={["bless-stagger", "bless-list", divided ? "bless-list--divided" : "", className]
    .filter(Boolean)
    .join(" ")}
  role="list"
  {...rest}
  {...appearance}
  data-bless-view="list"
>
  {@render children?.()}
</ul>
