---
title: Excerpt
---

# Excerpt

Mengapa kereta itu menunggu? Pilih **Baca semua**, buka **Mode baca**, lalu tekan Escape.

<Demo>
  <ExcerptChapterId />
  <template #code>

<<< ../../demos/ExcerptChapterId.svelte

  </template>
</Demo>

Bab ini tetap terbuka. Nilai `open` hanya mengatur teks di halaman. Dialog memiliki status sendiri.

## Siapa yang akan menelepon kurir?

Langsung buka **Mode baca**. Setelah ditutup, ringkasan tetap pendek dan `open` tetap bernilai `false`.

<Demo>
  <ExcerptHandoverId />
  <template #code>

<<< ../../demos/ExcerptHandoverId.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `maxHeight` untuk membatasi tinggi ringkasan. Secara bawaan, tombol muncul jika teks terlalu panjang. Kedua contoh memakai `alwaysControls` agar tombol langsung terlihat. Gunakan `reader={false}` jika pembaca cukup memperluas teks di halaman.

## API

<PropsTable name="BlessExcerpt" />

<script setup>
import ExcerptChapterId from "../../demos/ExcerptChapterId.svelte?island";
import ExcerptHandoverId from "../../demos/ExcerptHandoverId.svelte?island";
</script>
