---
title: RuleBuilder
---

# RuleBuilder

Tentukan kapan aturan harus dijalankan.

<Demo lang="en">
  <RuleBuilderBasic />
  <template #code>

<<< ../../demos/RuleBuilderBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih pemicu dari `triggers`, lalu syarat dan tindakannya. Gunakan `onchange` untuk draf dan `onsave` saat menyimpan.

```ts
import { BlessRuleBuilder } from "blessing-ui";
```

Lihat juga [QueryBuilder](./query-builder).

## API

<PropsTable name="BlessRuleBuilder" />

<script setup>
import RuleBuilderBasic from "../../demos/RuleBuilderBasic.svelte?island";
</script>
