---
title: SplitView
---

# SplitView

<p class="bless-lead">Master / detail with a draggable divider</p>

A list on one side and what you picked on the other: mail, files, settings. On a wide view both show with a divider to drag. On a narrow one they take turns, with a Back button. For two panes that always show, use [Resizable](./resizable), which this is built on.

<Demo title="Basic">
  <SplitViewBasic />
  <template #code>

<<< ../demos/SplitViewBasic.svelte

  </template>
</Demo>

- `master` is the list and `detailPane` is the content. The master snippet gets `open()`. When the view is stacked, it shows the detail. When both panes are on screen, it does nothing. So the same click handler works at every width.
- The view looks at its own width, not the window's: under `breakpoint` (default 560 px) it stacks. Resize the window and it switches without a reload.
- Stacked, `bind:detail` says which pane shows. Opening the detail moves focus to it. **Back** returns to the list and focuses it, and calls `onback`. Nothing is left focused on a hidden element.
- `bind:size` is the master's width in % (`min` and `max` limit it, 20 to 60 by default). With `storageKey` the divider is remembered in `localStorage`. A missing, broken or out-of-range value is ignored.
- The divider itself is Resizable's: a focusable separator, arrows move it, Home and End go to the limits, Enter or a double-click resets it.

## Usage

```ts
import { BlessSplitView } from "blessing-ui";
```

## API

<PropsTable name="BlessSplitView" />

<script setup>
import SplitViewBasic from "../demos/SplitViewBasic.svelte?island";
</script>
