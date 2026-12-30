---
title: EmailComposer
---

# EmailComposer

Tulis surel untuk penerima yang dipilih.

<Demo lang="en">
  <EmailComposerBasic />
  <template #code>

<<< ../../demos/EmailComposerBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Periksa alamat dan isi draf di `value`. Bedakan pengiriman lewat `onsend` dari pembuangan draf lewat `ondiscard`.

```ts
import { BlessEmailComposer } from "blessing-ui";
```

Lihat juga [EmailView](./email-view), [InputTags](./input-tags).

## API

<PropsTable name="BlessEmailComposer" />

<script setup>
import EmailComposerBasic from "../../demos/EmailComposerBasic.svelte?island";
</script>
