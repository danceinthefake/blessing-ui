---
title: MiniPlayer
---

# MiniPlayer

Kendalikan pemutaran sambil menjelajah.

<Demo>
  <MiniPlayerBasic />
  <template #code>

<<< ../../demos/MiniPlayerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan `playing` dan `position` ke pemutar utama. Gunakan `onopen` untuk kembali ke tampilan lengkap tanpa mengulang rekaman. Pada layar sempit, waktu tersembunyi dan tombol kendali pindah ke baris sendiri. Penggeser tetap menyebutkan waktu.

```ts
import { BlessMiniPlayer } from "blessing-ui";
```

Lihat juga [AudioPlayer](./audio-player).

## API

<PropsTable name="BlessMiniPlayer" />

<script setup>
import MiniPlayerBasic from "../../demos/MiniPlayerBasic.svelte?island";
</script>
