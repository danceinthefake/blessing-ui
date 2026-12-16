<script lang="ts">
  import { BlessInputNumber, BlessLabel } from "blessing-ui";
  let qty = $state(2);
  let price = $state(1980);
</script>

<div class="row" style="align-items: flex-start">
  <div class="col" style="max-width: 200px">
    <BlessLabel for="d-qty">Quantity</BlessLabel>
    <BlessInputNumber id="d-qty" bind:value={qty} min={1} max={9} />
  </div>
  <div class="col" style="max-width: 240px">
    <BlessLabel for="d-price">Price</BlessLabel>
    <BlessInputNumber
      id="d-price"
      bind:value={price}
      step={100}
      format={{ style: "currency", currency: "JPY" }}
      locale="ja-JP"
      buttons={false}
      suffix="税込"
    />
  </div>
  <div class="col" style="max-width: 200px">
    <BlessLabel>Disabled</BlessLabel>
    <BlessInputNumber value={5} disabled size="sm" label="Disabled quantity" />
  </div>
</div>
