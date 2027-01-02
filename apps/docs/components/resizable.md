---
title: Resizable
---

# Resizable

<p class="bless-lead">Two-pane split</p>

Two panes with a divider people drag: an editor and its preview, a list and its detail. Keep a sensible default size. Many people never move it.

<Demo title="Basic">
  <ResizableBasic />
  <template #code>

<<< ../demos/ResizableBasic.svelte

  </template>
</Demo>

- The divider is a focusable separator: arrows move it by `step`, Home/End go to `min`/`max`, Enter or a double-click resets to half. The middle of the divider has a full touch target.
- `label` names the divider. Without it, the name comes from the [label pack](../guide/translating).
- `bind:value` is the first pane's size in %. `direction="vertical"` stacks the panes. In right-to-left pages the first pane is on the right and dragging follows the pointer.

## Usage

```ts
import { BlessResizable } from "blessing-ui";
```

## API

<PropsTable name="BlessResizable" />

<script setup>
import ResizableBasic from "../demos/ResizableBasic.svelte?island";
</script>
