<script lang="ts">
  import { BlessButton, BlessProgress } from "blessing-ui";
  let value = $state(35);
</script>

<div class="col">
  <BlessProgress {value} label="Upload" showValue />
  <BlessProgress value={80} color="success" size="sm" label="Synced" />
  <BlessProgress value={20} color="danger" size="lg" label="Battery" />
  <BlessProgress
    value={42}
    max={128}
    label="Download"
    showValue
    format={(v, m) => `${v} of ${m} MB`}
  />
  <BlessProgress label="Preparing" />
  <div class="row">
    <BlessButton
      size="sm"
      onclick={() => {
        value = Math.min(100, value + 15);
      }}
    >
      +15
    </BlessButton>
    <BlessButton
      size="sm"
      variant="outline"
      onclick={() => {
        value = 0;
      }}
    >
      Reset
    </BlessButton>
  </div>
</div>
