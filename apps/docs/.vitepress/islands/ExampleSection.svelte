<script lang="ts">
  import { onMount, type Snippet } from "svelte";
  import { blessExpressions, provideExpression, type BlessExpressionOptions } from "blessing-ui";

  let { children }: { children: Snippet } = $props();
  // A shared link can change the preview without overwriting the reader's site choice.
  let presentation = $state<BlessExpressionOptions>({});
  provideExpression(() => presentation);
  onMount(() => {
    const params = new URLSearchParams(location.search);
    presentation.expression = blessExpressions.find((name) => name === params.get("expression"));
    if (params.get("motion") === "off") presentation.expressionMotion = false;
  });
</script>

{@render children()}
