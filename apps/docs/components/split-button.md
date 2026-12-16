---
title: SplitButton
---

# SplitButton

<p class="bless-lead">Button with a menu half</p>

One main action with related variants a click away: Save / Save as…, Merge / Squash. If the choices are equal, use a [DropdownMenu](./dropdown-menu) or separate buttons.

<Demo title="Basic">
  <SplitButtonBasic />
  <template #code>

<<< ../demos/SplitButtonBasic.svelte

  </template>
</Demo>

- The main part fires `onclick`. The arrow opens the menu (`items`, `onselect`) and is named by `labels.menu`.
- `color`, `variant`, `size`, `disabled` and `loading` apply to both halves.

## Usage

```ts
import { BlessSplitButton } from "blessing-ui";
```

## API

<PropsTable name="BlessSplitButton" />

<script setup>
import SplitButtonBasic from "../demos/SplitButtonBasic.svelte?island";
</script>
