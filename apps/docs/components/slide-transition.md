---
title: SlideTransition
---

# SlideTransition

<p class="bless-lead">Height transition for an if block</p>

Wrap one element that appears and disappears (an expanding row, a detail panel, an inline message). It slides open from 0 to its natural height and back, without a fixed `max-height`. A disclosure with its own button does not need it, because [Collapsible](./collapsible) already does this.

<Demo title="Basic">
  <SlideTransitionBasic />
  <template #code>

<<< ../demos/SlideTransitionBasic.svelte

  </template>
</Demo>

- `duration` in ms (300 by default). Under reduced motion, or with `duration` 0, the element shows and hides at once.
- The snippet needs a single root element. Its padding stays visible at height 0, so put the padding on an inner wrapper to close fully.

## Usage

```ts
import { BlessSlideTransition } from "blessing-ui";
```

## API

<PropsTable name="BlessSlideTransition" />

<script setup>
import SlideTransitionBasic from "../demos/SlideTransitionBasic.svelte?island";
</script>
