<script lang="ts">
  import { BlessInplace, BlessInput } from "blessing-ui";
  let title = $state("第3話 フラグの立たない");
</script>

<div class="col">
  <BlessInplace dismissible>
    {#snippet display()}
      {title || "Click to edit"}{/snippet}
    {#snippet content({ close })}
      <BlessInput
        bind:value={title}
        aria-label="Episode title"
        size="sm"
        onkeydown={(e: KeyboardEvent) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          close();
        }}
      />{/snippet}
  </BlessInplace>
  <small>click the title · Enter, Esc or × to finish</small>
</div>
