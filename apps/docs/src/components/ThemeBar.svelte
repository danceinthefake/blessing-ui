<script lang="ts">
  import { blessPalettes, useTheme, type BlessTheme } from "blessing-ui";

  const theme = useTheme();
  const moods: BlessTheme[] = ["light", "dark", "golden", "system"];
</script>

<div class="theme-bar">
  {#each moods as mood (mood)}
    <button type="button" aria-pressed={theme.theme === mood} onclick={() => theme.set(mood)}>
      {mood}
    </button>
  {/each}
  {#each blessPalettes as p (p.name)}
    <button
      type="button"
      class="swatch"
      aria-label={p.name}
      aria-pressed={theme.palette === p.name}
      style:background={p.color}
      onclick={() => theme.setPalette(p.name)}
    ></button>
  {/each}
</div>

<style>
  .theme-bar {
    display: flex;
    gap: 0.25rem;
    align-items: center;
  }

  button {
    min-height: 2rem;
    min-width: 2rem;
    padding: 0.25rem 0.5rem;
    border: 1px solid var(--bless-color-border);
    border-radius: 999px;
    background: var(--bless-color-surface);
    color: var(--bless-color-text);
    font: inherit;
    font-size: 0.75rem;
    cursor: pointer;
  }

  button[aria-pressed="true"] {
    border-color: var(--bless-color-accent);
  }

  .swatch {
    padding: 0;
  }
</style>
