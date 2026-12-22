<script lang="ts">
  import {
    blessExpressions,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  let {
    expression = $bindable(),
    motion = $bindable(),
    notice,
  }: { expression: BlessExpression; motion: boolean; notice: string } = $props();
</script>

<div class="toolbar">
  <label>
    Expression<select bind:value={expression}>
      {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
    </select>
  </label>
  <label><input type="checkbox" bind:checked={motion} /> Expression animation</label>
  <small>{notice}</small>
</div>

<style>
  .toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px 32px;
    margin: 32px 0;
    padding: 16px 0;
    border-block: 1px solid var(--line);
    font-size: 0.875rem;
    font-weight: 600;
  }
  label,
  select {
    min-height: 44px;
    min-width: 44px;
  }
  label {
    display: flex;
    align-items: center;
    cursor: pointer;
    flex-wrap: wrap;
  }
  select {
    border: 1px solid var(--edge-color);
    border-radius: 10px;
    padding: 6px 12px;
    text-transform: capitalize;
  }
  input {
    width: 20px;
    height: 20px;
    accent-color: var(--pink);
    margin: 0;
  }
  small {
    margin-left: auto;
    font-size: 0.8125rem;
    color: var(--secondary);
  }
  @media (max-width: 850px) {
    small {
      margin-left: 0;
    }
    .toolbar {
      gap: 4px 16px;
      margin: 20px 0;
    }
  }
</style>
