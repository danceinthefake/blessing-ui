---
title: BlockUI
---

# BlockUI

<p class="bless-lead">Overlay that blocks its content</p>

For an area that is mid-operation and must stay visible but untouchable: a report re-running, a form saving, a table refreshing. The content is made `inert` (unreachable by mouse, keyboard and screen reader) under a 60% scrim with a spinner. If focus was inside, it parks on the overlay and returns when `blocked` goes false. Focus elsewhere on the page is left alone. A hidden status region says `label` ("Busy") while blocked, so screen readers hear it either way. Content that is not there _yet_ is [Skeleton](./skeleton)'s job. A page-level, non-blocking signal is [LoadingBar](./loading-bar).

`indicator` replaces the spinner (a message, a progress bar). `fullscreen` fixes the overlay over the whole viewport: the page, not an open `<dialog>`, which lives in the top layer above it. To block a dialog, put the `BlessBlockUI` inside it. Only the snippet goes inert, so for `fullscreen` wrap the app root, otherwise the page under the overlay is still reachable with Tab.

<Demo title="Basic">
  <BlockUIBasic />
  <template #code>

<<< ../demos/BlockUIBasic.svelte

  </template>
</Demo>

## Usage

```ts
import { BlessBlockUI } from "blessing-ui";
```

## API

<PropsTable name="BlessBlockUI" />

<script setup>
import BlockUIBasic from "../demos/BlockUIBasic.svelte?island";
</script>
