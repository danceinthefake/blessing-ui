---
title: TabPanels
---

# TabPanels

Geser ke panel di sebelahnya.

<Demo lang="en">
  <TabPanelsBasic />
  <template #code>

<<< ../../demos/TabPanelsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Aktifkan `swipeable` untuk berpindah dengan sentuhan. Hubungkan `value` dengan tab agar penanda dan panel selalu sesuai.

```ts
import { BlessTabPanels } from "blessing-ui";
```

Lihat juga [Tabs](./tabs), [BottomTabs](./bottom-tabs).

## API

<PropsTable name="BlessTabPanels" />

<script setup>
import TabPanelsBasic from "../../demos/TabPanelsBasic.svelte?island";
</script>
