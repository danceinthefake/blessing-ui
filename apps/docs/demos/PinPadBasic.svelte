<script lang="ts">
  import { BlessPinPad } from "blessing-ui";

  let pin = $state("");
  let wrong = $state(false);
  // the demo PIN is 1984; a real app checks the PIN on the server
  function check(value: string) {
    wrong = value !== "1984";
    if (wrong) setTimeout(() => (pin = ""), 600);
  }
</script>

<div style="display: grid; justify-items: center; gap: 12px">
  <BlessPinPad
    bind:value={pin}
    invalid={wrong}
    onfinish={check}
    onchange={() => {
      if (wrong && pin) wrong = false;
    }}
  />
  <p aria-live="polite" style="min-height: 1.6em">
    {wrong ? "Wrong PIN. Try again." : pin.length === 4 ? "Unlocked." : "Enter 1984."}
  </p>
</div>
