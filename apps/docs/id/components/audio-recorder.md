---
title: AudioRecorder
---

# AudioRecorder

Rekam suara lalu tinjau hasilnya.

<Demo lang="en">
  <AudioRecorderBasic />
  <template #code>

<<< ../../demos/AudioRecorderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Batasi lama rekaman lewat `maxDuration`. Gunakan `onrecord` setelah perekaman berhenti dan tangani `onerror` bila mikrofon tidak tersedia.

```ts
import { BlessAudioRecorder } from "blessing-ui";
```

Lihat juga [AudioPlayer](./audio-player), [Waveform](./waveform).

## API

<PropsTable name="BlessAudioRecorder" />

<script setup>
import AudioRecorderBasic from "../../demos/AudioRecorderBasic.svelte?island";
</script>
