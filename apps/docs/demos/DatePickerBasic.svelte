<script lang="ts">
  import { BlessDatePicker, BlessLabel } from "blessing-ui";
  let picked = $state<string>();
  let stay = $state<[string, string]>();
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessLabel for="d-dp">Release date</BlessLabel>
    <BlessDatePicker id="d-dp" bind:value={picked} locale="en-US" />
    <small>{picked}</small>
  </div>
  <div class="col">
    <BlessLabel for="d-dr">Stay</BlessLabel>
    <BlessDatePicker
      id="d-dr"
      bind:value={stay}
      range
      placeholder="Check-in – check-out"
      locale="en-US"
    />
  </div>
  <div class="col">
    <BlessLabel>States</BlessLabel>
    <BlessDatePicker value="2019-09-25" invalid size="sm" />
    <BlessDatePicker disabled />
  </div>
</div>
