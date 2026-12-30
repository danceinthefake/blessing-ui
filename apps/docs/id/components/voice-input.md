---
title: VoiceInput
---

# VoiceInput

Ucapkan permintaan lalu periksa teksnya.

<Demo lang="en">
  <VoiceInputBasic />
  <template #code>

<<< ../../demos/VoiceInputBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Atur `lang` sesuai bahasa penutur. Tinjau hasil `onresult` sebelum mengirim dan sediakan masukan ketik bila `onerror` dipanggil.

```ts
import { BlessVoiceInput } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input), [AudioRecorder](./audio-recorder).

## API

<PropsTable name="BlessVoiceInput" />

<script setup>
import VoiceInputBasic from "../../demos/VoiceInputBasic.svelte?island";
</script>
