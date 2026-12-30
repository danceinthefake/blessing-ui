---
title: Lyrics
---

# Lyrics

Ikuti baris yang sedang dinyanyikan.

<Demo lang="en">
  <LyricsBasic />
  <template #code>

<<< ../../demos/LyricsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan `lines` menurut waktu. Perbarui `position` bersama pemutar dan tangani `onseek` saat pembaca memilih baris.

```ts
import { BlessLyrics } from "blessing-ui";
```

Lihat juga [Transcript](./transcript).

## API

<PropsTable name="BlessLyrics" />

<script setup>
import LyricsBasic from "../../demos/LyricsBasic.svelte?island";
</script>
