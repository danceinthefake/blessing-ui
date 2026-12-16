---
title: PickList
---

# PickList

<p class="bless-lead">Two listboxes with transfer buttons</p>

Choosing a subset from a long list where both sides matter: the columns to show, the members of a group. For picking several from a short list, a multiple [Listbox](./listbox) or checkboxes are simpler. To reorder a single list, [OrderList](./order-list).

<Demo title="Basic">
  <PickListBasic />
  <template #code>

<<< ../demos/PickListBasic.svelte

  </template>
</Demo>

- Select in either list (Space, or click), then move with the buttons between them. Buttons are named after the list they move to. After a move, focus goes to that list and the move is announced.
- `bind:source` and `bind:target` both update. `labels.source` / `labels.target` name the lists.

## Usage

```ts
import { BlessPickList } from "blessing-ui";
```

## API

<PropsTable name="BlessPickList" />

<script setup>
import PickListBasic from "../demos/PickListBasic.svelte?island";
</script>
