---
title: PullQuote
---

# PullQuote

Tonjolkan satu kalimat dari artikel.

<Demo lang="en">
  <PullQuoteBasic />
  <template #code>

<<< ../../demos/PullQuoteBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `text` dengan kutipan dan `speaker` dengan nama penutur. Cantumkan rujukan lewat `cite`.

```ts
import { BlessPullQuote } from "blessing-ui";
```

Lihat juga [Testimonials](./testimonials).

## API

<PropsTable name="BlessPullQuote" />

<script setup>
import PullQuoteBasic from "../../demos/PullQuoteBasic.svelte?island";
</script>
