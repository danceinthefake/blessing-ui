---
title: Coachmark
---

# Coachmark

Tunjukkan fitur baru di dekat kontrolnya.

<Demo lang="en" title="Pada tombol">
  <CoachmarkBasic />
  <template #code>

<<< ../../demos/CoachmarkBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Jelaskan kegunaan fitur lewat `text`. Gunakan `dismissOnUse` agar petunjuk hilang setelah fitur dicoba.

```ts
import { BlessCoachmark } from "blessing-ui";
```

Lihat juga [Tour](./tour), [Alert](./alert).

## API

<PropsTable name="BlessCoachmark" />

<script setup>
import CoachmarkBasic from "../../demos/CoachmarkBasic.svelte?island";
</script>
