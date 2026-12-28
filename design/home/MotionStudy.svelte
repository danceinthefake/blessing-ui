<script lang="ts">
  import { choice, updateView } from "./view";
  import { onMount } from "svelte";
  import {
    blessExpressions,
    provideExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  import { examples } from "./passages";
  import MotionSample from "./MotionSample.svelte";
  import Coast from "./Coast.svelte";
  let { topic, motion = $bindable() }: { topic: number; motion: boolean } = $props();
  let read = $state(false);
  let slow = $state(choice("slow", ["1", "0"], "0") === "1");
  $effect(() => updateView({ slow: slow && "1" }));
  let reduced = $state(false);
  let sequence = $state(0);
  let title: HTMLHeadingElement;
  provideExpression(() => ({ expressionMotion: motion }));
  onMount(() => {
    title.focus({ preventScroll: true });
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (reduced = media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  });
  function toggle() {
    read = !read;
    sequence++;
  }
</script>

<main class="playground study">
  <div class="play-head">
    <div>
      <a class="guide-link" href="#playground">← Back to playground</a>
      <h1 tabindex="-1" bind:this={title}>One more <em>page.</em></h1>
      <p>Scroll to a sample. Mark it as read, then mark it as unread.</p>
    </div>
    <div class="scene"><Coast /></div>
  </div>
  <div class="preferences">
    <label><input type="checkbox" bind:checked={motion} />Expression animation</label>
    <label><input type="checkbox" bind:checked={slow} disabled={reduced} />Slow preview</label>
  </div>
  <p class="note">
    {reduced
      ? "Your system requests reduced motion. All four cues stay off."
      : slow
        ? "Enabled cues play at quarter speed. The status changes immediately."
        : "Choose On or Off to override a sample."}
  </p>
  <div class="controls-row">
    <div class="passage">
      <strong>{examples[topic].title}</strong>
      <span role="status">{read ? "Read this session" : "Still to read"}</span>
    </div>
    <button class="primary" onclick={toggle}>{read ? "Mark as unread" : "Mark as read"}</button>
  </div>
  <div class="samples">
    {#each blessExpressions as expression}
      <MotionSample {expression} {sequence} {read} {reduced} {slow} />
    {/each}
  </div>
  <p class="note">
    Returning to the playground clears the reading status and individual overrides.
  </p>
</main>

<style>
  .study {
    /* Reserve the longer status in both the toolbar and the samples. */
    --status-width: 9em;
  }
  .controls-row,
  .preferences,
  .passage,
  label {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }
  .preferences {
    font-size: 0.875rem;
    gap: 0 24px;
  }
  .preferences + .note {
    margin-top: 4px;
  }
  .controls-row {
    padding: 12px 0;
    margin-bottom: 20px;
    border-block: 1px solid var(--line);
    gap: 12px 24px;
    font-size: 0.875rem;
  }
  .passage {
    gap: 8px 16px;
  }
  .passage strong {
    font-size: 1rem;
  }
  .passage span {
    width: var(--status-width);
    max-width: 100%;
    color: var(--pink);
    font-weight: 650;
  }
  label,
  button {
    min-height: 44px;
    font-weight: 600;
    cursor: pointer;
    gap: 8px;
  }
  button.primary {
    width: 168px;
    justify-content: center;
    padding: 8px 12px;
  }
  input {
    margin: 0;
    width: 20px;
    height: 20px;
    accent-color: var(--pink);
  }
  .note {
    margin: 16px 0;
    color: var(--secondary);
    font-size: 0.875rem;
  }
  .samples {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  @media (min-height: 360px) {
    .controls-row {
      position: sticky;
      top: 0;
      z-index: 1;
      background: var(--canvas);
    }
    .samples :global(select) {
      scroll-margin-top: 160px;
    }
  }
  @media (max-width: 760px) {
    .samples {
      grid-template-columns: minmax(0, 1fr);
    }
    .controls-row {
      gap: 8px 16px;
    }
    .preferences {
      gap: 0 12px;
    }
    .passage {
      gap: 4px 8px;
    }
  }
</style>
