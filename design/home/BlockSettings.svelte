<script lang="ts">
  import {
    blessExpressions,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  let {
    expression = $bindable(),
    motion = $bindable(),
    language = $bindable(),
    notice,
    children,
  }: {
    expression: BlessExpression;
    motion: boolean;
    language: "en" | "id";
    notice: string;
    children: Snippet;
  } = $props();
  let width = $state("auto");
  let available = $state(0);
</script>

<div class="toolbar">
  <label>
    Expression<select bind:value={expression} class="expression">
      {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
    </select>
  </label>
  <label>
    Block language<select bind:value={language}>
      <option value="en">English</option>
      <option value="id" lang="id">Bahasa Indonesia</option>
    </select>
  </label>
  <label>
    Panel width<select bind:value={width}>
      <option value="auto">Auto</option>
      <option value="260px">260 px</option>
      <option value="460px">460 px</option>
    </select>
  </label>
  <label><input type="checkbox" bind:checked={motion} /> Expression animation</label>
</div>
<div class="preview-info">
  <small>{notice}</small>
  {#if width !== "auto"}<small>
      {#if available < parseInt(width)}Panels fit the available {available} px.{:else}Each panel is {parseInt(
          width,
        )} px wide.{/if}
    </small>{/if}
</div>
<div
  bind:clientWidth={available}
  class="panels"
  lang={language}
  data-width={width}
  style:--panel-width={width}
>
  {@render children()}
</div>

<style>
  .toolbar,
  .preview-info,
  label {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
  .toolbar {
    gap: 16px 32px;
    margin-top: 32px;
    padding: 16px 0;
    border-block: 1px solid var(--line);
    font-weight: 600;
    font-size: 0.875rem;
  }
  label,
  select {
    min-height: 44px;
    min-width: 44px;
  }
  label {
    cursor: pointer;
    gap: 8px;
  }
  select {
    border: 1px solid var(--edge-color);
    padding: 8px 12px;
    border-radius: 12px;
    max-width: 100%;
  }
  .expression {
    text-transform: capitalize;
  }
  input {
    width: 20px;
    height: 20px;
    accent-color: var(--pink);
    margin: 0;
  }
  .preview-info {
    gap: 8px 24px;
    margin: 12px 0 24px;
    justify-content: space-between;
    color: var(--secondary);
  }
  .panels {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: clamp(32px, 5vw, 76px);
    margin-bottom: 24px;
  }
  .panels:not([data-width="auto"]) {
    grid-template-columns: repeat(auto-fit, min(100%, var(--panel-width)));
    justify-content: center;
    gap: 32px;
  }
  .panels > :global(*) {
    min-width: 0;
  }
  .panels :global(.bless-button) {
    max-width: 100%;
    white-space: normal;
    line-height: 1.4;
    padding-block: 8px;
  }
  @media (max-width: 850px) {
    .panels {
      grid-template-columns: minmax(0, 1fr);
    }
    .toolbar {
      margin-top: 20px;
      gap: 12px 20px;
    }
  }
  @media (max-width: 540px) {
    .toolbar {
      display: grid;
      gap: 12px;
    }
    label:has(select) {
      display: grid;
      grid-template-columns: 7rem minmax(0, 1fr);
    }
  }
</style>
