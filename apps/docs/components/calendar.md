---
title: Calendar
---

# Calendar

<p class="bless-lead">Month grid</p>

An inline month you can pick a day (or a `range`) from. The model is an ISO date string (`"2019-09-25"`), or `[start, end]` in range mode. The second click closes the range and hovering previews it. `locale` drives the month name and weekday initials through `Intl`. `weekStart` is `1` (Monday) by default, `0` for Sunday. `min`, `max` and `disabledDates(iso)` strike out what cannot be picked. `month` (`YYYY-MM`) sets the month shown before anything is selected.

Keyboard: the arrow keys move a day or a week (← / → follow the reading direction in RTL). Home and End go to the ends of the week. PageUp and PageDown change the month. Enter or Space picks. One cell is in the tab order at a time (the focused day), so the grid is a single stop. The month heading is polite-live, so paging is announced.

For a date _field_ (this in a popover, or the native picker on touch) use [DatePicker](./date-picker).

<Demo title="Basic">
  <CalendarBasic />
  <template #code>

<<< ../demos/CalendarBasic.svelte

  </template>
</Demo>

## Usage

```ts
import { BlessCalendar } from "blessing-ui";
```

## API

<PropsTable name="BlessCalendar" />

<script setup>
import CalendarBasic from "../demos/CalendarBasic.svelte?island";
</script>
