---
title: Chip
---

# Chip

<p class="bless-lead">Compact token: a tag, an active filter, a chosen value</p>

A small square plate that names one thing: a tag on a post, a filter that is currently applied, a person (with `image`), a value picked in a multi-select. `removable` adds a × button: a real button, so it is in the tab order and reads as "Remove megumi". Pass `label` (not just the snippet) when it is removable so that name exists. The × is a 24px target. Removing a chip removes the focused button with it, so on `onremove` move focus to a neighbor: the demo hands it to the next chip, or the previous one at the end.

A chip does not toggle. For filters that switch on and off use [Toggle](./toggle) / ToggleGroup: they carry `aria-pressed`. A chip with `color="accent"` only _looks_ selected. Keep it for a value already chosen, like the picks of a multi-select, never for a chip at rest. To type chips into a field, [InputTags](./input-tags) makes them for you.

<Demo title="Basic">
  <ChipBasic />
  <template #code>

<<< ../demos/ChipBasic.svelte

  </template>
</Demo>

## Usage

```ts
import { BlessChip } from "blessing-ui";
```

## API

<PropsTable name="BlessChip" />

<script setup>
import ChipBasic from "../demos/ChipBasic.svelte?island";
</script>
