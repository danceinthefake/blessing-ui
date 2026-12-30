---
title: AudioPlayer
---

# AudioPlayer

Dengarkan rekaman lalu jeda pemutaran.

<Demo lang="en">
  <AudioPlayerBasic />
  <template #code>

<<< ../../demos/AudioPlayerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun daftar `tracks`. Periksa `time` saat dijeda dan bedakan `onpause` dari `onended` saat rekaman selesai.

```ts
import { BlessAudioPlayer } from "blessing-ui";
```

## API

<PropsTable name="BlessAudioPlayer" />

<script setup>
import AudioPlayerBasic from "../../demos/AudioPlayerBasic.svelte?island";
</script>
