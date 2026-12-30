---
title: IconPicker
---

# IconPicker

Pilih simbol untuk sebuah tindakan.

<Demo lang="en">
  <IconPickerBasic />
  <template #code>

<<< ../../demos/IconPickerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan kumpulan simbol ke `icons`. Sesuaikan `viewBox` dengan koordinat gambar agar tepi ikon tidak terpotong.

```ts
import { BlessIconPicker } from "blessing-ui";
```

Lihat juga [EmojiPicker](./emoji-picker).

## API

<PropsTable name="BlessIconPicker" />

<script setup>
import IconPickerBasic from "../../demos/IconPickerBasic.svelte?island";
</script>
