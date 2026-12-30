---
title: NewsletterSignup
---

# NewsletterSignup

Daftarkan alamat surel untuk menerima kabar terbaru.

<Demo lang="en">
  <NewsletterSignupBasic />
  <template #code>

<<< ../../demos/NewsletterSignupBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tautkan kebijakan melalui `privacyHref`. Setelah `onsubscribe`, sesuaikan `status` dengan hasil dan tampilkan `error` jika perlu mencoba lagi.

```ts
import { BlessNewsletterSignup } from "blessing-ui";
```

Lihat juga [Form](./form).

## API

<PropsTable name="BlessNewsletterSignup" />

<script setup>
import NewsletterSignupBasic from "../../demos/NewsletterSignupBasic.svelte?island";
</script>
