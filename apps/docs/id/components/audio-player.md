---
title: AudioPlayer
---

# AudioPlayer

Dengarkan rekaman lalu jeda pemutaran.

<Demo>
  <AudioPlayerBasic />
  <template #code>

<<< ../../demos/AudioPlayerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun daftar `tracks`. Gunakan tombol panah, Home, atau End untuk menggeser posisi. Pembaca layar membacakan posisi seperti "1:23 dari 3:45" (`labels.time`). Periksa `time` saat dijeda dan bedakan `onpause` dari `onended` saat rekaman selesai.

```ts
import { BlessAudioPlayer } from "blessing-ui";
```

## API

<PropsTable name="BlessAudioPlayer" />

<script setup>
import AudioPlayerBasic from "../../demos/AudioPlayerBasic.svelte?island";
</script>
