<script lang="ts">
  import { BlessLabel, BlessPasswordInput } from "blessing-ui";
  let pw = $state("Megumi1");
</script>

<div class="col">
  <BlessLabel for="d-pw">Password</BlessLabel>
  <BlessPasswordInput id="d-pw" bind:value={pw} meter placeholder="at least 8 characters" />
</div>
