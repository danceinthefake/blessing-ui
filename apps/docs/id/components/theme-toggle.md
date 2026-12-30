---
title: ThemeToggle
---

# ThemeToggle

Alihkan tampilan antara terang dan gelap.

<Demo>
  <ThemeToggleBasic />
  <template #code>

<<< ../../demos/ThemeToggleBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa pilihan `mode` dan beri `label` yang menjelaskan perubahan tampilan.

```ts
import { BlessThemeToggle } from "blessing-ui";
```

## API

<PropsTable name="BlessThemeToggle" />

<script setup>
import ThemeToggleBasic from "../../demos/ThemeToggleBasic.svelte?island";
</script>
