---
title: Slider
---

# Slider

Geser penanda untuk menyesuaikan nilai.

<Demo lang="en">
  <SliderBasic />
  <template #code>

<<< ../../demos/SliderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tentukan `min`, `max` dan `step`. Gunakan `format` untuk memperlihatkan perubahan beserta satuannya.

```ts
import { BlessSlider } from "blessing-ui";
```

Lihat juga [InputNumber](./input-number), [Range](./range), [Form](./form).

## API

<PropsTable name="BlessSlider" />

<script setup>
import SliderBasic from "../../demos/SliderBasic.svelte?island";
</script>
