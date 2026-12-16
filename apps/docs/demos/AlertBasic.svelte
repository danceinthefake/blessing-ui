<script lang="ts">
  import { tick } from "svelte";

  import { BlessAlert, BlessButton } from "blessing-ui";
  let open = $state(true);
  let failed = $state(false);
  let again = $state<HTMLElement>();
  // the alert is gone, and focus with it: hand it to the next button
  async function dismissed() {
    await tick();
    again?.querySelector("button")?.focus();
  }
</script>

<div class="col" style="max-width: 560px">
  <BlessAlert bind:open title="Blu-ray BOX" dismissible ondismiss={dismissed}>
    2019.09.25 発売。{#snippet icon()}
      ★{/snippet}
  </BlessAlert>
  <BlessAlert title="Heads up" color="warning">Tickets sell out fast.</BlessAlert>
  {#if failed}
    <BlessAlert color="danger" live="alert">Payment failed. Try again.</BlessAlert>
  {/if}
  <BlessAlert color="success">Saved.</BlessAlert>
  <BlessAlert color="info" title="New episode" dismissible>
    Episode 0 streams from Friday.
  </BlessAlert>
  <div class="row">
    {#if !open}
      <span bind:this={again}>
        <BlessButton size="sm" onclick={() => (open = true)}>show again</BlessButton>
      </span>
    {/if}
    <BlessButton
      size="sm"
      variant="outline"
      color="danger"
      onclick={() => {
        failed = !failed;
      }}
    >
      {failed ? "clear" : "fail a payment"}
    </BlessButton>
  </div>
</div>
