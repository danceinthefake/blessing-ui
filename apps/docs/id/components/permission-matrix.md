---
title: PermissionMatrix
---

# PermissionMatrix

Bandingkan hak akses tiap peran.

<Demo lang="en">
  <PermissionMatrixBasic />
  <template #code>

<<< ../../demos/PermissionMatrixBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Susun `roles` dan `permissions` sebagai dua sumbu. Periksa perubahan lewat `onchange` dan tetap verifikasi izin di server.

```ts
import { BlessPermissionMatrix } from "blessing-ui";
```

Lihat juga [NotificationPrefs](./notification-prefs).

## API

<PropsTable name="BlessPermissionMatrix" />

<script setup>
import PermissionMatrixBasic from "../../demos/PermissionMatrixBasic.svelte?island";
</script>
