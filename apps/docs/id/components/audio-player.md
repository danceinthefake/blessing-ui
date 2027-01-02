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

Susun daftar `tracks`. Gunakan tombol panah, Home, atau End untuk menggeser posisi. Periksa `time` saat dijeda dan bedakan `onpause` dari `onended` saat rekaman selesai.

```ts
import { BlessAudioPlayer } from "blessing-ui";
```

## API

<PropsTable name="BlessAudioPlayer" />

<script setup>
import AudioPlayerBasic from "../../demos/AudioPlayerBasic.svelte?island";
</script>
