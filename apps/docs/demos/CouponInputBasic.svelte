<script lang="ts">
  import { BlessCouponInput, BlessOrderSummary, type BlessCoupon } from "blessing-ui";

  const lines = [
    { id: 1, name: "Home Studio hoodie", note: "Size M · Black", price: 48, quantity: 1 },
    { id: 2, name: "Pop filter", price: 12, quantity: 2 },
  ];
  let applied = $state<BlessCoupon>();
  let error = $state<string>();
  let loading = $state(false);
  const discount = $derived(applied ? 7.2 : 0);

  // a stand-in for your server: LISTENER10 takes 10% off, every other code fails
  function apply(code: string) {
    loading = true;
    error = undefined;
    setTimeout(() => {
      loading = false;
      if (code === "LISTENER10") applied = { code, saving: "10% off" };
      else error = `The code ${code} is not valid. Try LISTENER10.`;
    }, 600);
  }
</script>

<div style="max-width: 380px; display: flex; flex-direction: column; gap: 12px">
  <BlessCouponInput
    {applied}
    {error}
    {loading}
    onapply={apply}
    onremove={() => {
      applied = undefined;
    }}
  />
  <BlessOrderSummary {lines} {discount} discountLabel={applied?.code} shipping={0} />
</div>
