---
title: Treemap
---

# Treemap

<p class="bless-lead">Part-to-whole as nested rectangles, with drill-down</p>

One rectangle per item, sized by its value, grouped into the things that contain them: disk use, a budget, traffic by section, a bundle. It answers "what takes up the space?" at a glance. For a few parts of one total, a [MeterGroup](./meter-group) is clearer. For a trend, [Sparkline](./sparkline). For exact numbers, a [DataTable](./data-table).

<Demo title="Repository size">
  <TreemapBasic />
  <template #code>

<<< ../demos/TreemapBasic.svelte

  </template>
</Demo>

- `data` is a tree of `{ id, label, value?, children?, color? }`. A leaf's size is its `value`. A group's is the sum of what it holds. Items with no size are left out. Tiles are squarified so they stay near square and readable.
- Click or press **Enter** on a group to open it. The path above (`bind:path`, ids from the top) shows where you are. Any step of it goes back, and **Backspace** goes up one level. A leaf only calls `onselect`.
- Keyboard: one tile is in the tab order. **arrow keys** move to the nearest tile that way, **Home** / **End** jump. Every tile is named with its label, size, share of the level and whether it holds more: readable even when the tile is too small to print its text.
- Each top-level node gets one chart color and everything inside it keeps it. Set `color` on a node (a token name or any CSS color) to choose. Tiles are tinted, never solid, so their text keeps its contrast.
- It fills the width and is `height` px tall. It re-lays out as the width changes. `format` puts units on sizes.

## Usage

```ts
import { BlessTreemap } from "blessing-ui";
```

## API

<PropsTable name="BlessTreemap" />

<script setup>
import TreemapBasic from "../demos/TreemapBasic.svelte?island";
</script>
