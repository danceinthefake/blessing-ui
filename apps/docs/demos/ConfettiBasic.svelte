<script lang="ts">
  import { BlessButton, BlessConfetti } from "blessing-ui";

  let confetti = $state<ReturnType<typeof BlessConfetti>>();
  let done = $state(false);
  function celebrate(e: MouseEvent) {
    done = false;
    confetti?.fire(e.currentTarget as HTMLElement);
  }
</script>

<div class="row">
  <BlessButton onclick={celebrate}>Mark as done</BlessButton>
  <BlessButton
    variant="outline"
    onclick={() => {
      confetti?.fire(undefined, 270);
    }}
  >
    From the middle
  </BlessButton>
  <span aria-live="polite">{done ? "Finished." : ""}</span>
  <BlessConfetti
    bind:this={confetti}
    onfinish={() => {
      done = true;
    }}
  />
</div>
