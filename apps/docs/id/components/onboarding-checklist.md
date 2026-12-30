---
title: OnboardingChecklist
---

# OnboardingChecklist

Periksa langkah penyiapan yang masih tersisa.

<Demo lang="en" title="Tiga langkah">
  <OnboardingChecklistBasic />
  <template #code>

<<< ../../demos/OnboardingChecklistBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun tugas di `items`. Periksa `done` setelah satu tugas selesai dan gunakan `onfinish` saat seluruh langkah terpenuhi.

```ts
import { BlessOnboardingChecklist } from "blessing-ui";
```

Lihat juga [Tour](./tour), [Stepper](./stepper), [Steps](./steps).

## API

<PropsTable name="BlessOnboardingChecklist" />

<script setup>
import OnboardingChecklistBasic from "../../demos/OnboardingChecklistBasic.svelte?island";
</script>
