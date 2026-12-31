<script lang="ts">
  import { BlessButton } from "blessing-ui";

  let read = $state(false);
</script>

<strong>Bab 4, Kereta terakhir</strong>
<p role="status">{read ? "Sudah dibaca" : "Belum dibaca"}</p>
<BlessButton variant="outline" style="min-width: min(100%, 13.5em)" onclick={() => (read = !read)}>
  {read ? "Urungkan" : "Tandai sudah dibaca"}
</BlessButton>
