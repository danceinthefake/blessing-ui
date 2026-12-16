<script lang="ts">
  import { BlessCardInput, BlessLabel } from "blessing-ui";
  let card = $state("");
</script>

<div class="col">
  <BlessLabel for="d-cc">Card number</BlessLabel>
  <BlessCardInput id="d-cc" bind:value={card} />
  <small>digits: {card || "—"} · try 4242 4242 4242 4242 or 3782 822463 10005</small>
</div>
