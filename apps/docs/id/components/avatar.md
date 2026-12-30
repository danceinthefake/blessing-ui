---
title: Avatar
---

# Avatar

Kenali seseorang dari foto atau inisial.

<Demo lang="en">
  <AvatarBasic />
  <template #code>

<<< ../../demos/AvatarBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Isi `name` agar inisial tetap tersedia saat gambar `src` tidak bisa dimuat.

```ts
import { BlessAvatar } from "blessing-ui";
```

## API

<PropsTable name="BlessAvatar" />

<script setup>
import AvatarBasic from "../../demos/AvatarBasic.svelte?island";
</script>
