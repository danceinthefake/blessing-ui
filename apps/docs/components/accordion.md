---
title: Accordion
---

# Accordion

<p class="bless-lead">Collapsibles, one open at a time</p>

A set of [Collapsible](./collapsible)s where opening one closes the others: an FAQ, a settings list. Use it when only one answer matters at a time. If people compare several, let them stay open (`type="multiple"`).

<Demo title="Basic">
  <AccordionBasic />
  <template #code>

<<< ../demos/AccordionBasic.svelte

  </template>
</Demo>

- Built on native `<details name>`, so the browser closes the others and find-in-page opens a match. Enter or Space toggles an item.
- Each `BlessAccordionItem` takes a `title` (a string or a snippet), `bind:open` and `disabled`.

## Usage

```ts
import { BlessAccordion, BlessAccordionItem } from "blessing-ui";
```

## API

### BlessAccordion

<PropsTable name="BlessAccordion" />

### BlessAccordionItem

<PropsTable name="BlessAccordionItem" />

<script setup>
import AccordionBasic from "../demos/AccordionBasic.svelte?island";
</script>
