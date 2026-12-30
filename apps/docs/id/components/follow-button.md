---
title: FollowButton
---

# FollowButton

Ikuti akun lalu batalkan pilihan.

<Demo lang="en">
  <FollowButtonBasic />
  <template #code>

<<< ../../demos/FollowButtonBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa nama akun di `name`. Bandingkan `value` dan jumlah `followers` sebelum dan sesudah menekan tombol.

```ts
import { BlessFollowButton } from "blessing-ui";
```

Lihat juga [ProfileCard](./profile-card), [GroupCard](./group-card).

## API

<PropsTable name="BlessFollowButton" />

<script setup>
import FollowButtonBasic from "../../demos/FollowButtonBasic.svelte?island";
</script>
