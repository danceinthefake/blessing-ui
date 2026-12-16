---
title: Marker
---

# Marker

<p class="bless-lead">Inline status / note / separator / row</p>

A line between messages that is not a message: a date, "New", "Megumi joined", a system note. It is a note, not a heading.

<Demo title="Basic">
  <MarkerBasic />
  <template #code>

<<< ../demos/MarkerBasic.svelte

  </template>
</Demo>

- `variant`: `status` (centerd tag), `note` (muted line), `separator` (labeled rule), `border` (boxed row). `shimmer` for pending or streaming states.

## Usage

```ts
import { BlessMarker } from "blessing-ui";
```

## API

<PropsTable name="BlessMarker" />

<script setup>
import MarkerBasic from "../demos/MarkerBasic.svelte?island";
</script>
