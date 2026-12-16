<script lang="ts">
  import { BlessButton, BlessSteps } from "blessing-ui";
  let step = $state(1);
  const steps = [
    { label: "Cart", description: "3 items" },
    { label: "Shipping" },
    { label: "Payment" },
    { label: "Done" },
  ];
</script>

<div class="col" style="max-width: 640px">
  <BlessSteps bind:value={step} {steps} clickable />
  <div class="row">
    <BlessButton
      size="sm"
      variant="outline"
      disabled={step === 0}
      onclick={() => {
        step--;
      }}
    >
      Back
    </BlessButton>
    <BlessButton
      size="sm"
      disabled={step === steps.length - 1}
      onclick={() => {
        step++;
      }}
    >
      Next
    </BlessButton>
  </div>
  <BlessSteps value={2} steps={steps.slice(0, 3)} orientation="vertical" />
</div>
