---
title: Reasoning
---

# Reasoning

Buka ringkasan penalaran lalu tutup kembali.

<Demo lang="en">
  <ReasoningBasic />
  <template #code>

<<< ../../demos/ReasoningBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `text` dengan ringkasan yang boleh dibaca pengguna. Gunakan `streaming` saat ringkasan masih diperbarui dan `duration` saat selesai.

```ts
import { BlessReasoning } from "blessing-ui";
```

Lihat juga [ToolCall](./tool-call).

## API

<PropsTable name="BlessReasoning" />

<script setup>
import ReasoningBasic from "../../demos/ReasoningBasic.svelte?island";
</script>
