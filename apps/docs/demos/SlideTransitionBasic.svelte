<script lang="ts">
  import { BlessButton, BlessSlideTransition, BlessText } from "blessing-ui";
  let open = $state(true);
</script>

<div class="col" style="max-width: 420px">
  <BlessButton
    size="sm"
    variant="outline"
    onclick={() => {
      open = !open;
    }}
  >
    {open ? "Hide details" : "Show details"}
  </BlessButton>
  <BlessSlideTransition>
    {#if open}
      <div style="background: var(--bless-color-surface); padding: 12px">
        <BlessText as="p">第1話「冴えない竹馬の友の口説きかた」— 2019.04.04 · 24:00</BlessText>
      </div>
    {/if}
  </BlessSlideTransition>
</div>
