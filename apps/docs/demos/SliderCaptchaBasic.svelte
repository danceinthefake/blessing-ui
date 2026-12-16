<script lang="ts">
  import { BlessButton, BlessSliderCaptcha } from "blessing-ui";

  let verified = $state(false);
  let captcha = $state<ReturnType<typeof BlessSliderCaptcha>>();
  let took = $state<number | null>(null);
</script>

<div class="col" style="max-width: 360px">
  <BlessSliderCaptcha
    bind:this={captcha}
    bind:verified
    src="/hero-light.png"
    onverify={(e) => {
      took = e.ms;
    }}
  />
  <BlessButton disabled={!verified}>Send</BlessButton>
  {#if verified}
    <small>Solved in {took} ms.</small>
  {/if}
  {#if verified}
    <BlessButton
      variant="ghost"
      size="sm"
      onclick={() => {
        captcha?.reset();
      }}
    >
      Try again
    </BlessButton>
  {/if}
</div>
