---
title: Tabs
---

# Tabs

Pindah tampilan dengan tombol panah.

<Demo lang="en">
  <TabsBasic />
  <template #code>

<<< ../../demos/TabsBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Manual">
  <TabsManual />
  <template #code>

<<< ../../demos/TabsManual.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tekan Tab untuk masuk ke deretan tab. Gunakan Home atau End untuk menuju ujung. Dengan `activation="manual"`, tekan Enter atau Spasi untuk membuka panel pilihan.

```ts
import { BlessTabs } from "blessing-ui";
```

Lihat juga [Stepper](./stepper).

## API

<PropsTable name="BlessTabs" />

<script setup>
import TabsBasic from "../../demos/TabsBasic.svelte?island";
import TabsManual from "../../demos/TabsManual.svelte?island";
</script>
