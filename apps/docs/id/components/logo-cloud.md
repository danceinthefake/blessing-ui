---
title: LogoCloud
---

# LogoCloud

Kenali organisasi yang berpartisipasi.

<Demo lang="en">
  <LogoCloudBasic />
  <template #code>

<<< ../../demos/LogoCloudBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan logo beserta nama organisasi ke `logos`. Gunakan `title` untuk menjelaskan hubungan mereka.

```ts
import { BlessLogoCloud } from "blessing-ui";
```

## API

<PropsTable name="BlessLogoCloud" />

<script setup>
import LogoCloudBasic from "../../demos/LogoCloudBasic.svelte?island";
</script>
