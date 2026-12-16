<script lang="ts">
  import { BlessField, BlessInput, BlessSignaturePad } from "blessing-ui";
  let sig = $state("");
  let typed = $state("");
</script>

<div class="col" style="max-width: 480px">
  <BlessSignaturePad bind:value={sig} height={140} />
  <!-- a pointer-only control always has another way: the same consent, typed -->
  <BlessField label="Or type your full name" description="Counts the same as a signature">
    <BlessInput bind:value={typed} autocomplete="name" />
  </BlessField>
  {#if sig}
    <div class="row">
      <small>exported:</small>
      <img
        src={sig}
        alt="signature preview"
        style="height: 48px; border: 1px solid var(--bless-color-border)"
      />
    </div>
  {/if}
</div>
