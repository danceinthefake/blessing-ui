---
title: Tree
---

# Tree

<p class="bless-lead">Nested details tree, role=tree</p>

A hierarchy people expand and browse: files, a category tree, a table of contents. For a small chart of who reports to whom, [OrgChart](./org-chart). To pick one value from a hierarchy, [TreeSelect](./tree-select).

<Demo title="Basic">
  <TreeBasic />
  <template #code>

<<< ../demos/TreeBasic.svelte

  </template>
</Demo>

- One Tab stop. ↑ / ↓ move through the visible rows. → opens a branch or enters it. ← closes it or goes to the parent. Home / End jump. Enter picks the row (a branch too: Space opens and closes it). Branches say whether they are open.
- Branches are native `<details>`, so they work before scripts run. `href` makes a leaf a link. `bind:selected` holds the picked id.

## Usage

```ts
import { BlessTree } from "blessing-ui";
```

## API

### BlessTree

<PropsTable name="BlessTree" />

<script setup>
import TreeBasic from "../demos/TreeBasic.svelte?island";
</script>
