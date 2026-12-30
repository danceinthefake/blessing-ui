---
title: Fieldset
---

# Fieldset

Kelompokkan isian yang berkaitan di bawah satu judul.

<Demo lang="en">
  <FieldsetBasic />
  <template #code>

<<< ../../demos/FieldsetBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan tujuan kelompok lewat `legend`. Aktifkan `toggleable` bila isian bisa dilipat.

```ts
import { BlessFieldset } from "blessing-ui";
```

Lihat juga [Panel](./panel), [Collapsible](./collapsible).

## API

<PropsTable name="BlessFieldset" />

<script setup>
import FieldsetBasic from "../../demos/FieldsetBasic.svelte?island";
</script>
