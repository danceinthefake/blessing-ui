---
title: PullToRefresh
---

# PullToRefresh

Tarik daftar ke bawah untuk memuat hasil terbaru.

<Demo lang="en">
  <PullToRefreshBasic />
  <template #code>

<<< ../../demos/PullToRefreshBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tarik melewati `threshold`. Kembalikan proses pemuatan dari `onrefresh` agar indikator menunggu hasilnya.

```ts
import { BlessPullToRefresh } from "blessing-ui";
```

## API

<PropsTable name="BlessPullToRefresh" />

<script setup>
import PullToRefreshBasic from "../../demos/PullToRefreshBasic.svelte?island";
</script>
