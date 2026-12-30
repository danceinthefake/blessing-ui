---
title: NotificationPrefs
---

# NotificationPrefs

Pilih cara menerima pemberitahuan untuk tiap kejadian.

<Demo lang="en">
  <NotificationPrefsBasic />
  <template #code>

<<< ../../demos/NotificationPrefsBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasangkan `events` dengan `channels`. Simpan perubahan `prefs` agar pilihan tetap berlaku saat pengguna kembali.

```ts
import { BlessNotificationPrefs } from "blessing-ui";
```

Lihat juga [NotificationInbox](./notification-inbox).

## API

<PropsTable name="BlessNotificationPrefs" />

<script setup>
import NotificationPrefsBasic from "../../demos/NotificationPrefsBasic.svelte?island";
</script>
