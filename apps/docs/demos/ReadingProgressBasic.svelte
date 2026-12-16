<script lang="ts">
  import { BlessReadingProgress } from "blessing-ui";

  // on a real page, leave out `target` and `position`: the bar follows the page at the top of the window
  let article = $state<HTMLElement>();
  const paragraph =
    "A quiet room matters more than an expensive microphone. Hard walls send the voice back, and the microphone hears the echo a moment later. Soft things break up that echo: curtains, a sofa, a full bookshelf, or a wardrobe of clothes. Before you buy anything, record one minute in each room of your home and listen with headphones. Pick the room with the least echo, and put the microphone close to your mouth, about one hand away. ";
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users need to focus this region) -->
<div
  bind:this={article}
  tabindex="0"
  role="region"
  aria-label="Article"
  style="max-width: 560px; height: 260px; overflow-y: auto; border: 1px solid var(--bless-color-border);"
>
  {#if article}
    <BlessReadingProgress target={article} position="sticky" minutes wpm={120} />
  {/if}
  <article style="padding: 16px">
    <h3 style="margin: 0 0 12px">Sound on a small budget</h3>
    {#each Array.from({ length: 8 }, (_, n) => n + 1) as n (n)}
      <p style="margin: 0 0 12px">{paragraph}</p>
    {/each}
  </article>
</div>
