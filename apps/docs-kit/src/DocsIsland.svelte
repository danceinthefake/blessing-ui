<script>
  import { provideExpression } from "blessing-ui";
  import { preferences } from "../../docs/.vitepress/islands/preferences.svelte";

  import ExampleSection from "../../docs/.vitepress/islands/ExampleSection.svelte";

  let { Island, props, section = false } = $props();
  provideExpression(() => ({ expression: preferences.expression }));
</script>

{#if section}
  <ExampleSection><Island {...props} /></ExampleSection>
{:else}
  <Island {...props} />
{/if}
