---
title: Sheet
---

# Sheet

<p class="bless-lead">Side panel</p>

A panel from the edge of the screen that keeps the page's context: a cart, filters, a detail pane, navigation on phones. From the bottom on phones, see [Drawer](./drawer).

<Demo title="Basic">
  <SheetBasic />
  <template #code>

<<< ../demos/SheetBasic.svelte

  </template>
</Demo>

- A native `<dialog>` like [Modal](./modal): inert page, Tab trapped, Esc closes, focus returns. `title` or the `titleSlot` snippet names it.
- `dismissible` (default) lets Esc, the backdrop and (with `handle`) a swipe down close it. Off, only your own control does.
- `side` picks the edge. `size` its width or height.

## Usage

```ts
import { BlessSheet } from "blessing-ui";
```

## API

<PropsTable name="BlessSheet" />

<script setup>
import SheetBasic from "../demos/SheetBasic.svelte?island";
</script>
