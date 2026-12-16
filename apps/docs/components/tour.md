---
title: Tour
---

# Tour

<p class="bless-lead">Step-by-step spotlight walkthrough</p>

A few-step walkthrough of a new or changed screen, pointing at the parts that matter. Keep it short, let people skip it, and do not hide anything essential in it.

Three to five stops is plenty. Bind `bind:open` to "has not seen this yet" and `bind:step` to resume where they left off. A step without a target sits centerd, which makes a good opening and closing frame.

<Demo title="Basic">
  <TourBasic />
  <template #code>

<<< ../demos/TourBasic.svelte

  </template>
</Demo>

- Each step points at `target` (a selector) with a spotlight. Without a target it sits in the middle. The step panel takes focus. Esc skips. Focus returns to where it was when the tour ends.
- It scrolls the target into view, without animation under reduced motion. `onfinish` / `onskip` say how it ended.

## Usage

```ts
import { BlessTour } from "blessing-ui";
```

## API

<PropsTable name="BlessTour" />

<script setup>
import TourBasic from "../demos/TourBasic.svelte?island";
</script>
