<script lang="ts">
  import { BlessInput } from "blessing-ui";
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessInput size="sm" placeholder="sm" aria-label="Small">
      {#snippet prefix()}
        ¥{/snippet}
    </BlessInput>
  </div>
  <div class="col">
    <BlessInput placeholder="md" type="search" aria-label="Medium">
      {#snippet suffix()}
        ⌘K{/snippet}
    </BlessInput>
  </div>
  <div class="col"><BlessInput size="lg" placeholder="lg" aria-label="Large" /></div>
</div>
