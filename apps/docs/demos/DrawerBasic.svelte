<script lang="ts">
  import { BlessButton, BlessDrawer, BlessText } from "blessing-ui";
  let open = $state(false);
</script>

<BlessButton
  onclick={() => {
    open = true;
  }}
>
  Open drawer
</BlessButton><BlessDrawer bind:open title="Share">
  <BlessText as="p">Drag the handle down 80px to close.</BlessText>
  <div class="row" style="margin-top: 12px">
    <BlessButton size="sm">Twitter</BlessButton>
    <BlessButton size="sm" variant="outline">Copy link</BlessButton>
  </div>
</BlessDrawer>
