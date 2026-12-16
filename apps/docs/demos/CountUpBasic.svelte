<script lang="ts">
  import { BlessButton, BlessCountUp } from "blessing-ui";

  let n = $state(12840);
  const bump = () => (n += Math.round(Math.random() * 5000));
</script>

<div class="col">
  <p style="font-size: 2rem; margin: 0"><BlessCountUp value={n} locale="en" /></p>
  <p style="font-size: 2rem; margin: 0">
    <BlessCountUp
      value={n / 100}
      locale="en"
      odometer
      options={{ style: "currency", currency: "USD" }}
    />
  </p>
  <BlessButton onclick={bump}>Add sales</BlessButton>
</div>
