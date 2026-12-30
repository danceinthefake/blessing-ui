---
title: Knob
---

# Knob

Putar kenop untuk mengubah nilai.

<Demo lang="en">
  <KnobBasic />
  <template #code>

<<< ../../demos/KnobBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tetapkan `min`, `max` dan `step`. Gunakan `format` agar satuan hasil terlihat saat kenop diputar.

```ts
import { BlessKnob } from "blessing-ui";
```

Lihat juga [Slider](./slider), [Form](./form).

## API

<PropsTable name="BlessKnob" />

<script setup>
import KnobBasic from "../../demos/KnobBasic.svelte?island";
</script>
