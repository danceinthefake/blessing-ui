<script lang="ts">
  import { BlessInput, BlessPasswordMeter } from "blessing-ui";
  let pw = $state("Megumi1");
</script>

<div class="col">
  <BlessInput
    bind:value={pw}
    type="password"
    placeholder="password"
    aria-label="Password"
    autocomplete="new-password"
  />
  <BlessPasswordMeter value={pw} showRules />
</div>
