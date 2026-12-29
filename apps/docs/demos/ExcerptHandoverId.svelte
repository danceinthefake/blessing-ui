<script lang="ts">
  import { BlessExcerpt } from "blessing-ui";
  let open = $state(false);
</script>

<BlessExcerpt
  title="Serah terima Jumat"
  subtitle="Tim sore di meja pengemasan"
  maxHeight="8rem"
  alwaysControls
  bind:open
  labels={{
    expand: "Baca semua",
    collapse: "Ringkas",
    openReader: "Mode baca",
    closeReader: "Tutup",
  }}
>
  <p>
    Label pesanan 204 tiba setelah penjemputan terakhir. Enam kotak sudah disegel di rak B. Biarkan
    di sana sampai ada konfirmasi penjemputan.
  </p>
  <p>
    Tim sore sudah mencocokkan alamat pengiriman dengan faktur. Alamatnya benar. Label lama di laci
    atas sudah ditandai tidak berlaku.
  </p>
  <p>Rina akan menelepon kurir pukul 08.30 dan mencatat nomor penjemputan di buku pengiriman.</p>
  <p>Setelah nomornya tercatat, pindai keenam label baru dan pindahkan kotak ke area muat.</p>
</BlessExcerpt>
<p role="status"><code>open = {String(open)}</code></p>
