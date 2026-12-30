---
title: SliderCaptcha
---

# SliderCaptcha

Geser kepingan hingga posisinya cocok.

<Demo lang="en">
  <SliderCaptchaBasic />
  <template #code>

<<< ../../demos/SliderCaptchaBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bandingkan tanggapan `onverify` dan `onfail`. Jangan gunakan hasil di peramban sebagai satu-satunya pemeriksaan keamanan.

```ts
import { BlessSliderCaptcha } from "blessing-ui";
```

## API

<PropsTable name="BlessSliderCaptcha" />

<script setup>
import SliderCaptchaBasic from "../../demos/SliderCaptchaBasic.svelte?island";
</script>
