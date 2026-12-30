---
title: Certificate
---

# Certificate

Periksa bukti penyelesaian kursus.

<Demo lang="en">
  <CertificateBasic />
  <template #code>

<<< ../../demos/CertificateBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Cocokkan `name`, `course` dan `issuer`. Sediakan `code` dan `verifyUrl` untuk memeriksa keaslian sertifikat.

```ts
import { BlessCertificate } from "blessing-ui";
```

## API

<PropsTable name="BlessCertificate" />

<script setup>
import CertificateBasic from "../../demos/CertificateBasic.svelte?island";
</script>
