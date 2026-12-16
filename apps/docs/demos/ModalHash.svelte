<script lang="ts">
  import { BlessButton, BlessModal, BlessText } from "blessing-ui";
  let open = $state(false);
</script>

<BlessButton href="#chara-megumi">Open via #chara-megumi</BlessButton><BlessModal
  bind:open
  hash="chara-megumi"
  size="lg"
  title="加藤恵"
>
  <BlessText as="p">
    opened from the URL hash — reload keeps it open, closing clears the hash.
  </BlessText>
</BlessModal>
