---
title: CameraCapture
---

# CameraCapture

Ambil foto dengan kamera.

<Demo lang="en">
  <CameraCaptureBasic />
  <template #code>

<<< ../../demos/CameraCaptureBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih kamera lewat `facing`. Gunakan `oncapture` untuk menampilkan hasil sebelum menyimpan dan tangani `onerror` jika akses ditolak.

```ts
import { BlessCameraCapture } from "blessing-ui";
```

Lihat juga [FileInput](./file-input), [Cropper](./cropper).

## API

<PropsTable name="BlessCameraCapture" />

<script setup>
import CameraCaptureBasic from "../../demos/CameraCaptureBasic.svelte?island";
</script>
