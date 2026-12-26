<script lang="ts">
  import type { Component } from "svelte";
  import { provideExpression } from "./context.ts";
  import type { Expression } from "./expression.ts";

  let { Demo, expression }: { Demo: Component; expression: Expression } = $props();
  provideExpression(() => ({ expression, expressionMotion: false }));
</script>

<Demo />
