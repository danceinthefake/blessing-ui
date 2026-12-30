---
title: Glossary
---

# Glossary

Cari arti istilah tanpa meninggalkan bacaan.

<Demo lang="en">
  <GlossaryBasic />
  <template #code>

<<< ../../demos/GlossaryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `term` dengan `definition` yang ringkas. Pilih posisi penjelasan lewat `placement`.

```ts
import { BlessGlossary } from "blessing-ui";
```

Lihat juga [Tooltip](./tooltip).

## API

<PropsTable name="BlessGlossary" />

<script setup>
import GlossaryBasic from "../../demos/GlossaryBasic.svelte?island";
</script>
