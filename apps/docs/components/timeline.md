---
title: Timeline
---

# Timeline

<p class="bless-lead">Vertical rail of dated events</p>

A history read top to bottom: release notes, an order's progress, a production diary. For steps the user is going through right now, use [Steps](./steps) or [Stepper](./stepper).

<Demo title="Basic">
  <TimelineBasic />
  <template #code>

<<< ../demos/TimelineBasic.svelte

  </template>
</Demo>

- `time` is shown as written. Add `datetime` (`2015-01`) so the `<time>` element carries a machine-readable date.
- A dot's `color` is decoration only, and ink by default. Keep `accent` for the entry that is chosen or current. If it means something (failed, shipped), say so in the title too.
- The children snippet replaces the body of every item and gets `{ item, index }`. `dot` draws inside the dot.

## Usage

```ts
import { BlessTimeline } from "blessing-ui";
```

## API

<PropsTable name="BlessTimeline" />

<script setup>
import TimelineBasic from "../demos/TimelineBasic.svelte?island";
</script>
