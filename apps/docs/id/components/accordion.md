---
title: Accordion
---

# Accordion

Buka pertanyaan untuk membaca jawabannya.

<Demo lang="en">
  <AccordionBasic />
  <template #code>

<<< ../../demos/AccordionBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tekan Enter atau Spasi pada pertanyaan kedua dan perhatikan jawaban pertama. Gunakan `type="multiple"` untuk membandingkan beberapa jawaban sekaligus.

```ts
import { BlessAccordion, BlessAccordionItem } from "blessing-ui";
```

Lihat juga [Collapsible](./collapsible).

## API

### BlessAccordion

<PropsTable name="BlessAccordion" />

### BlessAccordionItem

<PropsTable name="BlessAccordionItem" />

<script setup>
import AccordionBasic from "../../demos/AccordionBasic.svelte?island";
</script>
