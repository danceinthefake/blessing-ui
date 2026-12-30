---
title: Gherkin
---

# Gherkin

Nyatakan kondisi awal, tindakan dan hasil yang diharapkan.

<Demo lang="en">
  <GherkinBasic />
  <template #code>

<<< ../../demos/GherkinBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Masukkan skenario ke `code`. Gunakan `examples` untuk membandingkan hasil dari beberapa masukan.

```ts
import { BlessGherkin, tokenizeGherkin } from "blessing-ui";
```

Lihat juga [CodeBlock](./code-block).

## API

<PropsTable name="BlessGherkin" />

<script setup>
import GherkinBasic from "../../demos/GherkinBasic.svelte?island";
</script>
