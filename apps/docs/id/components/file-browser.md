---
title: FileBrowser
---

# FileBrowser

Buka folder lalu cari berkas di dalamnya.

<Demo lang="en">
  <FileBrowserBasic />
  <template #code>

<<< ../../demos/FileBrowserBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Ikuti `path` saat berpindah folder. Bedakan navigasi lewat `onnavigate` dari membuka berkas lewat `onopen`.

```ts
import { BlessFileBrowser } from "blessing-ui";
```

Lihat juga [FileTree](./file-tree).

## API

<PropsTable name="BlessFileBrowser" />

<script setup>
import FileBrowserBasic from "../../demos/FileBrowserBasic.svelte?island";
</script>
