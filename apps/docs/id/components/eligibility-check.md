---
title: EligibilityCheck
---

# EligibilityCheck

Periksa apakah persyaratan terpenuhi.

<Demo lang="en">
  <EligibilityCheckBasic />
  <template #code>

<<< ../../demos/EligibilityCheckBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun pertanyaan di `questions` dan kemungkinan hasil di `outcomes`. Coba jawaban berbeda lalu bandingkan hasil dari `onresult`.

```ts
import { BlessEligibilityCheck } from "blessing-ui";
```

## API

<PropsTable name="BlessEligibilityCheck" />

<script setup>
import EligibilityCheckBasic from "../../demos/EligibilityCheckBasic.svelte?island";
</script>
