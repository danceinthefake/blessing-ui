---
title: Chart
---

# Chart

<p class="bless-lead">Themed frame for any [Unovis](https://unovis.dev) chart</p>

The frame around a chart from your charting library (title, description, legend, footer) in the system's type and series colors. The plot itself is yours.

<Demo title="Basic">
  <ChartBasic />
  <template #code>

<<< ../demos/ChartBasic.svelte

  </template>
</Demo>

<Demo title="Bars">
  <ChartBars />
  <template #code>

<<< ../demos/ChartBars.svelte

  </template>
</Demo>

<Demo title="Sankey">
  <ChartSankey />
  <template #code>

<<< ../demos/ChartSankey.svelte

  </template>
</Demo>

- It is a `figure` captioned by `title` and `description`. Say the chart's point in the description ("Views doubled after episode 3"), and give the numbers somewhere as text or a [Table](./table): a picture of data cannot be read aloud.
- `legend` lists series in `--bless-color-chart-1..5` order. Those colors are at least 3:1 on the background in both themes.

## Usage

```ts
import { BlessChart } from "blessing-ui";
```

## API

<PropsTable name="BlessChart" />

<script setup>
import ChartBars from "../demos/ChartBars.svelte?island";
import ChartBasic from "../demos/ChartBasic.svelte?island";
import ChartSankey from "../demos/ChartSankey.svelte?island";
</script>
