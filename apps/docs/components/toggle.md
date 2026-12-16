---
title: Toggle
---

# Toggle

<p class="bless-lead">Pressed buttons</p>

A button that stays pressed: bold in a toolbar, a filter that is on. For a setting that applies at once, a [Switch](./switch) reads clearer. For a set of them, wrap toggles in a [ToggleGroup](#blesstogglegroup).

<Demo title="Basic">
  <ToggleBasic />
  <template #code>

<<< ../demos/ToggleBasic.svelte

  </template>
</Demo>

<Demo title="Group Basic">
  <ToggleGroupBasic />
  <template #code>

<<< ../demos/ToggleGroupBasic.svelte

  </template>
</Demo>

- It is a `<button aria-pressed>`, so it is read as "Bold, toggle button, pressed".
- An icon-only toggle needs `label`.
- In a ToggleGroup, `type="single"` allows one at a time (click the pressed one again to clear) and `type="multiple"` any number. Give the group a `label`.

## Usage

```ts
import { BlessToggle, BlessToggleGroup } from "blessing-ui";
```

## API

### BlessToggle

<PropsTable name="BlessToggle" />

### BlessToggleGroup

<PropsTable name="BlessToggleGroup" />

<script setup>
import ToggleBasic from "../demos/ToggleBasic.svelte?island";
import ToggleGroupBasic from "../demos/ToggleGroupBasic.svelte?island";
</script>
