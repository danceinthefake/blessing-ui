---
title: ConsentBanner
---

# ConsentBanner

Pilih kategori kuki yang boleh digunakan.

<Demo lang="en">
  <ConsentBannerBasic />
  <template #code>

<<< ../../demos/ConsentBannerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Daftarkan tujuan di `categories` dan tautkan kebijakan lewat `policyHref`. Terapkan pilihan dari `onchange` sebelum memuat fitur opsional.

```ts
import { BlessConsentBanner } from "blessing-ui";
```

Lihat juga [Banner](./banner).

## API

<PropsTable name="BlessConsentBanner" />

<script setup>
import ConsentBannerBasic from "../../demos/ConsentBannerBasic.svelte?island";
</script>
