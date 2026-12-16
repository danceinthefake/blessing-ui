<script lang="ts">
  import { BlessCheckbox } from "blessing-ui";
  let picks = $state<string[]>(["eriri"]);
</script>

<div class="row">
  {#each ["megumi", "eriri", "utaha"] as h (h)}
    <BlessCheckbox bind:checked={picks} value={h}>{h}</BlessCheckbox>
  {/each}
  <small>picks: {JSON.stringify(picks, null, 2)}</small>
</div>
