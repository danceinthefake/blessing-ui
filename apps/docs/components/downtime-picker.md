---
title: Downtime picker
---

# Downtime picker

<p class="bless-lead">The reason for a stop, with big touch buttons</p>

Asks the operator why a machine stopped, on the tablet at the station. Downtime is the time a machine does not run. The reasons feed the [OEE gauge](./oee-gauge) and the reports of the line.

<Demo title="Basic">
  <DowntimePickerBasic />
  <template #code>

<<< ../demos/DowntimePickerBasic.svelte

  </template>
</Demo>

- `reasons` is a list. Each reason has an `id`, a `label`, an optional `icon`, and `planned`.
- Unplanned stops, such as a jam, come first. Planned stops, such as a break, come under them, in dashed tiles.
- The tiles are big, for gloves. Each tile is a native radio button, so the arrow keys move inside a group and screen readers hear the choice.
- `bind:value` is the id of the chosen reason. The chosen tile is filled.
- `machine` names the machine in the question, such as "Why did Press 2 stop?".
- "Save the reason" calls `onsave` with the reason and the note. It is off until a reason is chosen.
- Change the words with `labels` or a [label pack](../guide/translating): `unplanned`, `planned`, `note`, `save`, and `title` (a function).

## Usage

```ts
import { BlessDowntimePicker } from "blessing-ui";
```

## API

<PropsTable name="BlessDowntimePicker" />

<script setup>
import DowntimePickerBasic from "../demos/DowntimePickerBasic.svelte?island";
</script>
