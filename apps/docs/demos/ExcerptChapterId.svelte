<script lang="ts">
  import { BlessExcerpt } from "blessing-ui";
  let open = $state(false);
</script>

<BlessExcerpt
  title="Kereta terakhir"
  subtitle="Bab 4 dari draf Maya"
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
    Pintu sudah tertutup ketika kondektur menjulurkan kepala dan mengangkat tangan. Di seberang rel,
    seorang gadis berjaket biru berlari menuruni tangga.
  </p>
  <p>
    Aku melirik jam. Kereta terakhir tak pernah menunggu. Gadis itu tiba di peron seberang dan
    berhenti terengah-engah.
  </p>
  <p>
    Lalu ia mengangkat bendera merah kecil. Kondektur membalas dengan lambaian benderanya. Di
    belakangku seorang kakek tertawa.
  </p>
  <p>
    “Ayahnya pensiun malam ini,” katanya. “Ia berjanji putrinya boleh melepas keberangkatan
    terakhirnya.”
  </p>
</BlessExcerpt>
<p role="status"><code>open = {String(open)}</code></p>
