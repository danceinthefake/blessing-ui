---
title: Combobox
---

# Combobox

<p class="bless-lead">Searchable select</p>

A text field that searches a list as you type. It is the right control if a `BlessSelect` has more options than a person can scan. `multiple` turns picks into removable chips. `creatable` lets the user add an option that is not there yet and calls `oncreate`, so you can persist it.

For a handful of options use `BlessSelect` (native, no JS). For commands rather than values, use `BlessCommand`.

Filtering is client-side over `options`. For server-side search, listen to `search` (the query as typed) and bind `options` to what comes back: the list re-renders, nothing else changes. Keyboard: ↑ / ↓ move, Enter picks (or creates), Esc closes, and in `multiple` mode Backspace on an empty query removes the last chip. To clear a single choice, empty the text and leave the field, or press Esc. The value then becomes `undefined`. Inside a `BlessField` the field's label names the input. `label` is for a combobox with no visible label.

<Demo title="Basic">
  <ComboboxBasic />
  <template #code>

<<< ../demos/ComboboxBasic.svelte

  </template>
</Demo>

::: warning Not inside `<p>`
The floating panel is a `<div>`. HTML closes a `<p>` at a `<div>`. For this reason, a trigger placed inside a paragraph renders differently on the server and the client. Wrap it in a `<span>` or `<div>` instead.
:::

## Usage

```ts
import { BlessCombobox } from "blessing-ui";
```

## API

<PropsTable name="BlessCombobox" />

<script setup>
import ComboboxBasic from "../demos/ComboboxBasic.svelte?island";
</script>
