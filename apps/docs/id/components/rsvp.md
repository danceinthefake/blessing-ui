---
title: Rsvp
---

# Rsvp

Jawab undangan dan periksa jumlah peserta.

<Demo lang="en">
  <RsvpBasic />
  <template #code>

<<< ../../demos/RsvpBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `answer` untuk jawaban pribadi dan `counts` untuk rekap. Simpan perubahan lewat `onchange`.

```ts
import { BlessRsvp } from "blessing-ui";
```

Lihat juga [Poll](./poll), [AvatarGroup](./avatar-group).

## API

<PropsTable name="BlessRsvp" />

<script setup>
import RsvpBasic from "../../demos/RsvpBasic.svelte?island";
</script>
