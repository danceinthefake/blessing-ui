---
title: Annotator
---

# Annotator

Tandai satu daerah pada gambar.

<Demo lang="en" title="Tanda tinjauan">
  <AnnotatorBasic />
  <template #code>

<<< ../../demos/AnnotatorBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih `tool` dan buat tanda saat `editable` aktif. Periksa `selected` lalu simpan perubahan `value` lewat `onchange`.

```ts
import { BlessAnnotator } from "blessing-ui";
```

Lihat juga [Hotspots](./hotspots), [Cropper](./cropper).

## API

<PropsTable name="BlessAnnotator" />

<script setup>
import AnnotatorBasic from "../../demos/AnnotatorBasic.svelte?island";
</script>
