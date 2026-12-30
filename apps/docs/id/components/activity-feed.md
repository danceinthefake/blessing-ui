---
title: ActivityFeed
---

# ActivityFeed

Telusuri kegiatan terbaru.

<Demo lang="en">
  <ActivityFeedBasic />
  <template #code>

<<< ../../demos/ActivityFeedBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Urutkan `events` menurut waktu. Gunakan `locale` untuk menampilkan waktu kejadian sesuai bahasa pembaca.

```ts
import { BlessActivityFeed } from "blessing-ui";
```

Lihat juga [NotificationInbox](./notification-inbox), [Timeline](./timeline), [RelativeTime](./relative-time).

## API

<PropsTable name="BlessActivityFeed" />

<script setup>
import ActivityFeedBasic from "../../demos/ActivityFeedBasic.svelte?island";
</script>
