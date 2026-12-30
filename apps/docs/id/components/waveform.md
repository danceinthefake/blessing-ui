---
title: Waveform
---

# Waveform

Temukan bagian tertentu dalam rekaman.

<Demo>
  <WaveformBasic />
  <template #code>

<<< ../../demos/WaveformBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tampilkan bentuk gelombang lewat `peaks` atau `src`. Gunakan `onseek` untuk memindahkan pemutaran ke posisi pilihan.

```ts
import { BlessWaveform } from "blessing-ui";
```

Lihat juga [AudioPlayer](./audio-player).

## API

<PropsTable name="BlessWaveform" />

<script setup>
import WaveformBasic from "../../demos/WaveformBasic.svelte?island";
</script>
