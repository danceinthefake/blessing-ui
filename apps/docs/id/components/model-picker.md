---
title: ModelPicker
---

# ModelPicker

Pilih model untuk permintaan berikutnya.

<Demo lang="en">
  <ModelPickerBasic />
  <template #code>

<<< ../../demos/ModelPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan pilihan di `models`. Periksa `value` sebelum mengirim agar permintaan memakai model yang dipilih.

```ts
import { BlessModelPicker } from "blessing-ui";
```

Lihat juga [PromptInput](./prompt-input), [Select](./select), [Listbox](./listbox).

## API

<PropsTable name="BlessModelPicker" />

<script setup>
import ModelPickerBasic from "../../demos/ModelPickerBasic.svelte?island";
</script>
