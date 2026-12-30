---
title: WebhookLog
---

# WebhookLog

Periksa hasil pengiriman webhook.

<Demo lang="en">
  <WebhookLogBasic />
  <template #code>

<<< ../../demos/WebhookLogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Buka catatan di `deliveries`. Sebelum mencoba lagi lewat `onretry`, periksa apakah penerima sudah memproses kiriman sebelumnya.

```ts
import { BlessWebhookLog } from "blessing-ui";
```

Lihat juga [LogViewer](./log-viewer).

## API

<PropsTable name="BlessWebhookLog" />

<script setup>
import WebhookLogBasic from "../../demos/WebhookLogBasic.svelte?island";
</script>
