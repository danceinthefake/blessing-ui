---
title: ToolCall
---

# ToolCall

Periksa hasil pemanggilan alat.

<Demo lang="en">
  <ToolCallBasic />
  <template #code>

<<< ../../demos/ToolCallBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `name` dan `input` dengan `status` lalu buka `output`. Jangan sertakan kredensial dalam data yang ditampilkan.

```ts
import { BlessToolCall } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input), [StreamingText](./streaming-text), [CodeBlock](./code-block).

## API

<PropsTable name="BlessToolCall" />

<script setup>
import ToolCallBasic from "../../demos/ToolCallBasic.svelte?island";
</script>
