<script lang="ts">
  import { BlessInputMask, BlessLabel } from "blessing-ui";
  let phone = $state("");
  let raw = $state("");
  let card = $state("");
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessLabel for="d-phone">Phone</BlessLabel>
    <BlessInputMask
      id="d-phone"
      bind:value={phone}
      mask="###-####-####"
      onraw={(e) => {
        raw = e;
      }}
    />
    <small>masked: {phone || "—"} · raw: {raw || "—"}</small>
  </div>
  <div class="col">
    <BlessLabel for="d-card">Card</BlessLabel>
    <BlessInputMask id="d-card" bind:value={card} mask="#### #### #### ####" />
  </div>
  <div class="col">
    <BlessLabel for="d-plate">Plate</BlessLabel>
    <BlessInputMask id="d-plate" mask="AA-## **" placeholder="AB-12 C3" />
  </div>
</div>
