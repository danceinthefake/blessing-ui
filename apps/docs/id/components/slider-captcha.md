---
title: SliderCaptcha
---

# SliderCaptcha

Geser kepingan hingga posisinya cocok.

<Demo>
  <SliderCaptchaBasic />
  <template #code>

<<< ../../demos/SliderCaptchaBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan tanggapan `onverify` dan `onfail`. Dengan papan ketik, tekan **← →** untuk menggeser kepingan dan **Enter** untuk mengirim. **Shift** memperbesar langkah. **Home** dan **End** membawa kepingan ke kedua ujung. Setelah gagal, pegangan menampilkan ✕ sampai percobaan berikutnya. Jangan gunakan hasil di peramban sebagai satu-satunya pemeriksaan keamanan.

```ts
import { BlessSliderCaptcha } from "blessing-ui";
```

## API

<PropsTable name="BlessSliderCaptcha" />

<script setup>
import SliderCaptchaBasic from "../../demos/SliderCaptchaBasic.svelte?island";
</script>
