---
title: Checkbox
---

# Checkbox

<p class="bless-lead">Native checkbox</p>

A real `<input type="checkbox">` under a square plate with a drawn tick, wrapped in its label so the whole row is the hit target. `bind:checked` is a boolean, or (with `value` on each box) an array of the checked values. `description` adds a second line and wires `aria-describedby`. `indeterminate` shows the dash for "some of these" (a parent of a group). It is a display state, and clicking sets it checked. A box with no visible text needs an `aria-label`, which passes through to the input.

For a message on an invalid box, put it in a [Field](./form). For a set of exclusive choices, [RadioGroup](./radio-group). For an on/off _setting_ that takes effect at once rather than a choice submitted with a form, [Switch](./switch).

<Demo title="Array">
  <CheckboxArray />
  <template #code>

<<< ../demos/CheckboxArray.svelte

  </template>
</Demo>

<Demo title="Basic">
  <CheckboxBasic />
  <template #code>

<<< ../demos/CheckboxBasic.svelte

  </template>
</Demo>

## Usage

```ts
import { BlessCheckbox } from "blessing-ui";
```

## API

<PropsTable name="BlessCheckbox" />

<script setup>
import CheckboxArray from "../demos/CheckboxArray.svelte?island";
import CheckboxBasic from "../demos/CheckboxBasic.svelte?island";
</script>
