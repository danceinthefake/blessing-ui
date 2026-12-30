---
title: Switch
---

# Switch

Aktifkan atau matikan pengaturan.

<Demo lang="en">
  <SwitchBasic />
  <template #code>

<<< ../../demos/SwitchBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Hubungkan `bind:checked` ke pengaturan yang langsung berlaku. Pertahankan nama yang sama untuk kedua keadaan.

```ts
import { BlessSwitch } from "blessing-ui";
```

Lihat juga [Checkbox](./checkbox), [Form](./form).

## API

<PropsTable name="BlessSwitch" />

<script setup>
import SwitchBasic from "../../demos/SwitchBasic.svelte?island";
</script>
