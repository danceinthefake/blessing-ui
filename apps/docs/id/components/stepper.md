---
title: Stepper
---

# Stepper

Selesaikan tugas selangkah demi selangkah.

<Demo lang="en">
  <StepperBasic />
  <template #code>

<<< ../../demos/StepperBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `steps` menurut urutan kerja. Gunakan `linear` bila langkah tidak boleh dilewati dan `onfinish` untuk menangani akhir proses.

```ts
import { BlessStepper } from "blessing-ui";
```

## API

<PropsTable name="BlessStepper" />

<script setup>
import StepperBasic from "../../demos/StepperBasic.svelte?island";
</script>
