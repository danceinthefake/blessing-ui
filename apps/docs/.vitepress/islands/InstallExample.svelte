<script lang="ts">
  import { onMount } from "svelte";
  import { blessExpressions, provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import FirstButton from "../../demos/FirstButton.svelte";
  import FirstButtonId from "../../demos/FirstButtonId.svelte";
  import Coast from "./home/Coast.svelte";

  let { lang }: { lang: "en" | "id" } = $props();

  // Keep presentation in the guide. The copied example also runs on the published package.
  let presentation = $state<BlessExpressionOptions>({});
  provideExpression(() => presentation);
  onMount(() => {
    const params = new URLSearchParams(location.search);
    presentation.expression = blessExpressions.find((name) => name === params.get("expression"));
    if (params.get("motion") === "off") presentation.expressionMotion = false;
  });
</script>

<div class="first-button vp-raw">
  <div class="scene"><Coast /></div>
  <div class="chapter">
    {#if lang === "id"}<FirstButtonId />{:else}<FirstButton />{/if}
  </div>
</div>

<style>
  @import "./install.css";

  .first-button {
    display: grid;
    grid-template-columns: 32% 1fr;
    margin-top: 24px;
    border-radius: 12px;
    background: var(--bless-color-surface);
    color: var(--bless-color-text);
    overflow: hidden;
  }
  .scene {
    position: relative;
  }
  .scene :global(svg) {
    position: absolute;
    width: 100%;
    height: 100%;
  }
  .chapter {
    padding: 24px;
  }
  .chapter :global(strong) {
    font:
      1.5rem/1.25 Georgia,
      serif;
  }
  .chapter :global(p) {
    margin: 4px 0 16px;
    color: var(--bless-color-text-muted);
    line-height: 1.5;
  }
  .chapter :global(button) {
    min-width: 12rem;
    min-height: 44px;
  }
  @media (max-width: 559px) {
    .first-button {
      margin-top: 16px;
      grid-template-columns: 1fr;
    }
    .scene {
      height: 72px;
      overflow: hidden;
    }
    .scene :global(svg) {
      height: auto;
      top: 50%;
      transform: translateY(-68%);
    }
    .chapter {
      padding: 16px;
    }
    .chapter :global(strong) {
      font-size: 1.25rem;
    }
    .chapter :global(button) {
      width: 100%;
      min-width: 0;
    }
  }
</style>
