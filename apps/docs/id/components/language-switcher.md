---
title: LanguageSwitcher
---

# LanguageSwitcher

Pilih bahasa antarmuka.

<Demo lang="en">
  <LanguageSwitcherBasic />
  <template #code>

<<< ../../demos/LanguageSwitcherBasic.svelte

  </template>
</Demo>

<Demo lang="en" title="Tautan">
  <LanguageSwitcherLinks />
  <template #code>

<<< ../../demos/LanguageSwitcherLinks.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pilihan dalam `languages`. Pastikan tujuan `href` mengarah ke halaman yang sama dalam bahasa pilihan.

```ts
import { BlessLanguageSwitcher } from "blessing-ui";
```

## API

<PropsTable name="BlessLanguageSwitcher" />

<script setup>
import LanguageSwitcherBasic from "../../demos/LanguageSwitcherBasic.svelte?island";
import LanguageSwitcherLinks from "../../demos/LanguageSwitcherLinks.svelte?island";
</script>
