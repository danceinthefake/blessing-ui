---
title: ContactForm
---

# ContactForm

Tulis pesan kepada tim.

<Demo lang="en">
  <ContactFormBasic />
  <template #code>

<<< ../../demos/ContactFormBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih topik dari `topics`. Kirim isi melalui `onsubmit` lalu perbarui `state` sesuai hasil pengiriman.

```ts
import { BlessContactForm } from "blessing-ui";
```

## API

<PropsTable name="BlessContactForm" />

<script setup>
import ContactFormBasic from "../../demos/ContactFormBasic.svelte?island";
</script>
