<script lang="ts">
  import { lexer } from "marked";
  import { BlessButton, BlessMarkdownPreview } from "blessing-ui";

  const layouts = ["editorial", "studio", "story"] as const;
  let variant = $state<(typeof layouts)[number]>("editorial");
  let source = $state(`# A letter from the studio

At six, the last tram rattled past our window. We had one hour to finish the first issue of **Paper Lantern**.

## The cover

Mira pinned the proof to the wall. From the other end of the room, the title was barely visible.

> [!TIP]
> Step back from the screen. Can you still read the title?

## The last change

We made the title larger and sent the page to print.

~~~css
.cover h1 {
  font-size: clamp(2rem, 6vw, 5rem);
}
~~~

![The studio website](/hero-light.png)`);
</script>

<div class="row" role="group" aria-label="Preview layout">
  {#each layouts as layout}
    <BlessButton variant={variant === layout ? "solid" : "outline"} aria-pressed={variant === layout}
      onclick={() => variant = layout}>{layout[0]?.toUpperCase()}{layout.slice(1)}</BlessButton>
  {/each}
</div>
<BlessMarkdownPreview {variant} {lexer} bind:source editable idPrefix="letter-" />
