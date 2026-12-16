<script lang="ts">
  import { BlessResizable } from "blessing-ui";
  let split = $state(40);
</script>

<div style="height: 200px; max-width: 720px; border: 1px solid var(--bless-color-border)">
  <BlessResizable bind:value={split} min={20} max={80}>
    {#snippet a()}
      <div style="padding: 16px">
        Pane A — {split}%
        <br />
        <small>drag, ← →, Home/End, dbl-click resets</small>
      </div>{/snippet}
    {#snippet b()}
      <BlessResizable direction="vertical">
        {#snippet a()}
          <div style="padding: 16px">Pane B1</div>{/snippet}
        {#snippet b()}
          <div style="padding: 16px">Pane B2 (nested vertical)</div>{/snippet}
      </BlessResizable>{/snippet}
  </BlessResizable>
</div>
