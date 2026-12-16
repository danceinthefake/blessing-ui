<script lang="ts">
  import { BlessLabel, BlessPhoneInput } from "blessing-ui";
  let phone = $state("");
  let country = $state<string>();
</script>

<div class="col">
  <BlessLabel for="d-phone2">Phone</BlessLabel>
  <BlessPhoneInput id="d-phone2" bind:value={phone} bind:country defaultCountry="ID" />
  <small>value: {phone || "—"} · country: {country ?? "—"}</small>
</div>
