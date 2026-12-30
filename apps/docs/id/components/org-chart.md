---
title: OrgChart
---

# OrgChart

Telusuri garis pelaporan dalam organisasi.

<Demo lang="en">
  <OrgChartBasic />
  <template #code>

<<< ../../demos/OrgChartBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun hubungan antaranggota dalam `nodes`. Pilih satu orang dan ikuti cabangnya untuk menemukan atasannya.

```ts
import { BlessOrgChart } from "blessing-ui";
```

Lihat juga [Tree](./tree).

## API

### BlessOrgChart

<PropsTable name="BlessOrgChart" />

<script setup>
import OrgChartBasic from "../../demos/OrgChartBasic.svelte?island";
</script>
