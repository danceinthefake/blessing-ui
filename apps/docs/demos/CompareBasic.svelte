<script lang="ts">
  import { BlessCompare } from "blessing-ui";
  import { shots } from "./_data";
  let pos = $state(50);
</script>

<div class="col" style="max-width: 480px">
  <BlessCompare bind:value={pos} style="aspect-ratio: 3 / 2">
    {#snippet before()}
      <img src={shots[6].src} alt="Episode 1 key frame, flat colour" />{/snippet}
    {#snippet after()}
      <img src={shots[0].src} alt="Episode 1 key frame, final grade" />{/snippet}
  </BlessCompare>
  <small>{pos}% · drag or use ← →</small>
  <BlessCompare orientation="vertical" label="Compare top and bottom" style="aspect-ratio: 3 / 2">
    {#snippet before()}
      <img src={shots[2].src} alt="Poster, red draft" />{/snippet}
    {#snippet after()}
      <img src={shots[3].src} alt="Poster, orange final" />{/snippet}
  </BlessCompare>
</div>
