<script lang="ts">
  import { BlessAddressFields, BlessText, type BlessAddress } from "blessing-ui";

  let address = $state<BlessAddress>({
    country: "ID",
    line1: "Jl. Braga No. 41",
    city: "Bandung",
    region: "Jawa Barat",
  });
</script>

<div style="max-width: 480px">
  <BlessAddressFields bind:value={address} label="Shipping address" />
  <BlessText as="p" size="sm" style="margin-top: 12px">
    Change the country to see the fields move. {JSON.stringify(address)}
  </BlessText>
</div>
