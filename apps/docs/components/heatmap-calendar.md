---
title: HeatmapCalendar
---

# HeatmapCalendar

<p class="bless-lead">Contribution-style grid, one square per day</p>

A year of activity at a glance: commits, workouts, check-ins. One column per week, one square per day. The darker the square, the more happened. For picking a date to enter, use [Calendar](./calendar) or [DatePicker](./date-picker).

To inspect a specific day, enter its date below the grid. The grid scrolls to that day and keeps its count visible after you move away.

<Demo title="Basic">
  <HeatmapCalendarBasic />
  <template #code>

<<< ../demos/HeatmapCalendarBasic.svelte

  </template>
</Demo>

- Pass `data` as `{ "2026-09-27": 4 }`. Days left out count as 0. Intensity is ink, not accent: the accent only marks the day you picked.
- The darkest step is the largest value in `data`. Set `max` to fix the scale across several grids. `levels` sets how many steps there are above zero (default 4).
- `end` is the last day shown (default today), `weeks` how many columns (default 53), `weekStart` the first row (`1` Monday, `0` Sunday). Month and weekday labels follow `locale`.
- Every day is a button with a full label ("3 commits on Thu, Oct 1, 2026"). The grid has one tab stop. **↑ ↓** move by day, **← →** by week (mirrored under RTL), **Home** / **End** jump to the first and last day. Click or press Enter to pick a day, again to clear it.
- The line under the grid shows the hovered or focused day, then returns to the selected day or the total if no day is selected.
- The words come from `labels` or from the label pack (`provideLabels`): `less`, `more`, `count(n, unit)`, `total(count, weeks)`, and `day(count, date)`. The English `count` adds "s" to `unit` for any number but 1. The Indonesian pack (`labelsId`) adds no ending, because Indonesian has no plural ending.

## Usage

```ts
import { BlessHeatmapCalendar } from "blessing-ui";
```

## API

<PropsTable name="BlessHeatmapCalendar" />

<script setup>
import HeatmapCalendarBasic from "../demos/HeatmapCalendarBasic.svelte?island";
</script>
