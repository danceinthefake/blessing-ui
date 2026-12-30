---
title: JournalEntry
---

# JournalEntry

Seimbangkan jumlah debit dan kredit.

<Demo lang="en">
  <JournalEntryBasic />
  <template #code>

<<< ../../demos/JournalEntryBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pilih akun dari `accounts` untuk setiap baris `lines`. Cocokkan jumlah kedua sisi sebelum menangani pencatatan lewat `onpost`.

```ts
import { BlessJournalEntry } from "blessing-ui";
```

## API

<PropsTable name="BlessJournalEntry" />

<script setup>
import JournalEntryBasic from "../../demos/JournalEntryBasic.svelte?island";
</script>
