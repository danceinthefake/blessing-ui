---
title: Toolbar
---

# Toolbar

<p class="bless-lead">Start / center / end bar</p>

A row of related controls (formatting buttons, view switches, a filter bar) with start, center and end snippets. It is one Tab stop: arrow keys move between its controls, which keeps a long row from swallowing the Tab key.

<Demo title="Basic">
  <ToolbarBasic />
  <template #code>

<<< ../demos/ToolbarBasic.svelte

  </template>
</Demo>

- ← / → move between controls, Home / End jump, and right-to-left pages reverse the arrows. Give it a `label` so the group has a name.
- For a single row of buttons that belong together visually but are not a tool set, [ButtonGroup](./button-group).

## Usage

```ts
import { BlessToolbar } from "blessing-ui";
```

## API

<PropsTable name="BlessToolbar" />

<script setup>
import ToolbarBasic from "../demos/ToolbarBasic.svelte?island";
</script>
