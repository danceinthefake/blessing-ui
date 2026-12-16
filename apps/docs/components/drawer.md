---
title: Drawer
---

# Drawer

<p class="bless-lead">Bottom sheet with swipe-to-close</p>

A panel that slides up from the bottom on phones: filters, a share sheet, details for a map pin. On wide screens a [Sheet](./sheet) from the side or a [Modal](./modal) usually fits better.

<Demo title="Basic">
  <DrawerBasic />
  <template #code>

<<< ../demos/DrawerBasic.svelte

  </template>
</Demo>

- A [Sheet](./sheet) from the bottom with a drag handle. Esc, the backdrop and the handle close it. `dismissible={false}` keeps it open until your own button closes it.
- `title` (or the `titleSlot` snippet) names it.

## Usage

```ts
import { BlessDrawer } from "blessing-ui";
```

## API

<PropsTable name="BlessDrawer" />

<script setup>
import DrawerBasic from "../demos/DrawerBasic.svelte?island";
</script>
