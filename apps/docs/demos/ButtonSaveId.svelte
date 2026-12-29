<script lang="ts">
  import { BlessButton } from "blessing-ui";

  let pending = $state(false);
  let saved = $state(false);

  async function save() {
    if (pending) return;
    pending = true;
    await new Promise((resolve) => setTimeout(resolve, 800));
    saved = true;
    pending = false;
  }
</script>

<p role="status">
  {pending
    ? "Menyimpan…"
    : saved
      ? "Tersimpan di contoh ini. Jam kerja belum dikirim."
      : "Jumat, 9 jam. Belum disimpan."}
</p>
<BlessButton loading={pending} onclick={save}>
  {saved ? "Simpan lagi" : "Simpan draf"}
</BlessButton>
