---
title: Transcript
---

# Transcript

Ikuti ucapan melalui transkrip.

<Demo lang="en">
  <TranscriptBasic />
  <template #code>

<<< ../../demos/TranscriptBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan potongan `cues` dengan waktu pemutar `time`. Gunakan `onseek` untuk kembali ke ucapan yang dipilih.

```ts
import { BlessTranscript } from "blessing-ui";
```

Lihat juga [ChapterList](./chapter-list).

## API

<PropsTable name="BlessTranscript" />

<script setup>
import TranscriptBasic from "../../demos/TranscriptBasic.svelte?island";
</script>
