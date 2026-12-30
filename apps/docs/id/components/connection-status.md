---
title: ConnectionStatus
---

# ConnectionStatus

Periksa apakah sambungan sudah pulih.

<Demo lang="en">
  <ConnectionStatusBasic />
  <template #code>

<<< ../../demos/ConnectionStatusBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Gunakan `state` untuk menunjukkan kondisi sambungan. Aktifkan `always` bila status harus tetap terlihat saat tersambung.

```ts
import { BlessConnectionStatus } from "blessing-ui";
```

Lihat juga [Alert](./alert), [Banner](./banner).

## API

<PropsTable name="BlessConnectionStatus" />

<script setup>
import ConnectionStatusBasic from "../../demos/ConnectionStatusBasic.svelte?island";
</script>
