---
title: EmailView
---

# EmailView

Periksa pengirim dan penerima sebelum membalas surel.

<Demo lang="en">
  <EmailViewBasic />
  <template #code>

<<< ../../demos/EmailViewBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `from` dengan `to` dan `cc`. Periksa `attachments` sebelum memilih tindakan balasan.

```ts
import { BlessEmailView } from "blessing-ui";
```

Lihat juga [EmailComposer](./email-composer), [Attachment](./attachment).

## API

<PropsTable name="BlessEmailView" />

<script setup>
import EmailViewBasic from "../../demos/EmailViewBasic.svelte?island";
</script>
