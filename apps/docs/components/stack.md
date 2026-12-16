---
title: Stack
---

# Stack

<p class="bless-lead">Flex row / column with token gap</p>

Spacing children in a row or column with token gaps, so layouts do not need one-off margins. For a page grid use CSS grid. Stack is for small groups.

<Demo title="Basic">
  <StackBasic />
  <template #code>

<<< ../demos/StackBasic.svelte

  </template>
</Demo>

- `direction` (column by default), `gap` (a space token: 1–16), `align`, `justify`, `wrap`.
- `as` sets the element. Use `ul` with `li` children when it is really a list.

## Usage

```ts
import { BlessStack } from "blessing-ui";
```

## API

<PropsTable name="BlessStack" />

<script setup>
import StackBasic from "../demos/StackBasic.svelte?island";
</script>
