---
title: ApiKeyField
---

# ApiKeyField

Tampilkan atau salin kunci API yang disamarkan.

<Demo lang="en">
  <ApiKeyFieldBasic />
  <template #code>

<<< ../../demos/ApiKeyFieldBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Bedakan penyalinan lewat `oncopy` dari penggantian lewat `onregenerate`. Gunakan kunci contoh saat mencoba.

```ts
import { BlessApiKeyField } from "blessing-ui";
```

Lihat juga [PasswordInput](./password-input), [ConfirmPopup](./confirm-popup).

## API

<PropsTable name="BlessApiKeyField" />

<script setup>
import ApiKeyFieldBasic from "../../demos/ApiKeyFieldBasic.svelte?island";
</script>
