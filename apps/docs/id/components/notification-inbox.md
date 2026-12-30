---
title: NotificationInbox
---

# NotificationInbox

Temukan pemberitahuan yang belum dibaca.

<Demo lang="en">
  <NotificationInboxBasic />
  <template #code>

<<< ../../demos/NotificationInboxBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Buka satu pesan dan periksa jumlah yang tersisa. Bedakan `onread` untuk satu pesan dari `onreadAll` untuk seluruh kotak masuk.

```ts
import { BlessNotificationInbox } from "blessing-ui";
```

Lihat juga [Toaster](./toaster), [Popover](./popover).

## API

<PropsTable name="BlessNotificationInbox" />

<script setup>
import NotificationInboxBasic from "../../demos/NotificationInboxBasic.svelte?island";
</script>
