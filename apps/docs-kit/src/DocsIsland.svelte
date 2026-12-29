<script>
  import { provideExpression } from "blessing-ui";
  import { preferences } from "../../docs/.vitepress/islands/preferences.svelte";

  let { Island, props } = $props();
  provideExpression(() => ({ expression: preferences.expression }));
</script>

<Island {...props} />
