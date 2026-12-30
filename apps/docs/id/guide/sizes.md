---
title: Ukuran bundle
---

# Ukuran bundle

Cari Button lalu bandingkan ukuran JavaScript dan CSS-nya. Setiap baris mengukur satu komponen yang diimpor sendiri beserta bagian yang dipakainya.

<Demo title="Setiap komponen">
  <SizesTable />
  <template #code>

<<< ../../demos/SizesTable.svelte

  </template>
</Demo>

## Cara angka ini dibuat

- Pemeriksaan memasang paket yang sudah dikemas ke sebuah aplikasi contoh, seperti Anda memasangnya dari npm.
- Pemeriksaan membundel setiap komponen sendirian dengan Vite, diperkecil, lalu meng-gzip JS dan CSS-nya.
- Svelte tidak dihitung, karena aplikasi Anda sudah memilikinya. Token desain (sekitar 2 KB) juga tidak dihitung, karena aplikasi memuatnya sekali untuk semua komponen.
- Komponen yang memakai komponen lain ikut menghitungnya. Misalnya, `BlessDataTable` termasuk paginasi dan select-nya.
- `BlessEditor`, `BlessChart`, dan `BlessMarkdown` tidak menghitung Tiptap, Unovis, dan marked, yang Anda pasang sendiri.

Dua komponen yang berbagi satu bagian hanya membayarnya sekali di aplikasi Anda, jadi jumlah dua baris lebih besar dari biaya sebenarnya bila dipakai bersama. Pemeriksaan berjalan di setiap push, sehingga tabel ini sesuai dengan kode terbaru. Untuk melihat biaya seluruh library, baca [Instalasi](./install).

<script setup>
import SizesTable from "../../demos/SizesTable.svelte?island";
</script>
