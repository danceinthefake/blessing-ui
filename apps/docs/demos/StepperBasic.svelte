<script lang="ts">
  import { BlessInput, BlessStepper, useToast } from "blessing-ui";
  let step = $state(0);
  const toast = useToast();
  const steps = [{ label: "Account" }, { label: "Profile" }, { label: "Review" }];
</script>

<div style="max-width: 560px">
  <BlessStepper
    bind:current={step}
    {steps}
    onfinish={() => {
      toast.success("Done");
    }}
  >
    {#snippet children({ index })}
      {#if index === 0}
        <div class="col">
          <BlessInput placeholder="email" aria-label="Email" />
          <BlessInput placeholder="Enter password" type="password" aria-label="Password" />
        </div>
      {:else if index === 1}
        <div class="col"><BlessInput placeholder="display name" aria-label="Display name" /></div>
      {:else}
        <p>Everything looks good.</p>
      {/if}
    {/snippet}
  </BlessStepper>
</div>
