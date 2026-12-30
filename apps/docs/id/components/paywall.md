---
title: Paywall
---

# Paywall

Kenali batas bacaan khusus pelanggan.

<Demo lang="en">
  <PaywallBasic />
  <template #code>

<<< ../../demos/PaywallBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tawarkan `plans` untuk pembaca baru dan `signInHref` untuk pelanggan. Periksa hak akses di server sebelum mengirim isi terbatas.

```ts
import { BlessPaywall } from "blessing-ui";
```

Lihat juga [PricingTable](./pricing-table).

## API

<PropsTable name="BlessPaywall" />

<script setup>
import PaywallBasic from "../../demos/PaywallBasic.svelte?island";
</script>
