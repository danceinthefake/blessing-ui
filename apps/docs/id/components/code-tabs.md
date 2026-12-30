---
title: CodeTabs
---

# CodeTabs

Bandingkan penerapan dalam beberapa bahasa.

<Demo lang="en">
  <CodeTabsBasic />
  <template #code>

<<< ../../demos/CodeTabsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `tabs` dengan contoh yang setara. Gunakan `group` agar pilihan yang sama berlaku pada kelompok contoh terkait.

```ts
import { BlessCodeTabs } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block).

## API

<PropsTable name="BlessCodeTabs" />

<script setup>
import CodeTabsBasic from "../../demos/CodeTabsBasic.svelte?island";
</script>
