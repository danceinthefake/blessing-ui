---
title: OrgChart
---

# OrgChart

<p class="bless-lead">Node tree with connectors</p>

Who reports to whom, drawn top-down: a team, a cast and crew, a small hierarchy that fits on screen. For a deep or wide hierarchy people browse and expand, use [Tree](./tree).

<Demo title="Basic">
  <OrgChartBasic />
  <template #code>

<<< ../demos/OrgChartBasic.svelte

  </template>
</Demo>

- Nested lists of buttons: the nesting carries the hierarchy, each person is one Tab stop, and the picked one is pressed (`bind:selected`).
- The `renderNode` snippet renders a node yourself with `{ node, selected }`.

## Usage

```ts
import { BlessOrgChart } from "blessing-ui";
```

## API

### BlessOrgChart

<PropsTable name="BlessOrgChart" />

<script setup>
import OrgChartBasic from "../demos/OrgChartBasic.svelte?island";
</script>
