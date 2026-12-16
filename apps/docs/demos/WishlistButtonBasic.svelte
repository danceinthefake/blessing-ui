<script lang="ts">
  import { BlessWishlistButton } from "blessing-ui";

  let saved = $state(false);
  // the count from the server, plus this reader
  const count = $derived(41 + (saved ? 1 : 0));
</script>

<div style="display: flex; gap: 12px; align-items: center">
  <BlessWishlistButton bind:value={saved} name="USB microphone" {count} />
  <BlessWishlistButton value={true} name="Foam panels" />
</div>
