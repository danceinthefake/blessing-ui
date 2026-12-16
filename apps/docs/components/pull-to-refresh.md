---
title: PullToRefresh
---

# PullToRefresh

<p class="bless-lead">Drag down to reload</p>

Pull down at the top of a list to reload it, the way phone apps do. It only works by touch, so also give a visible refresh button for everyone else.

<Demo title="Basic">
  <PullToRefreshBasic />
  <template #code>

<<< ../demos/PullToRefreshBasic.svelte

  </template>
</Demo>

- `onrefresh` gets a `done` callback. Call it when the reload is finished. "Refreshing" (`labels.refreshing`) is announced meanwhile.
- `threshold` is how far to pull. `scrollTarget` is the container whose top counts, when it is not the wrapper.

## Usage

```ts
import { BlessPullToRefresh } from "blessing-ui";
```

## API

<PropsTable name="BlessPullToRefresh" />

<script setup>
import PullToRefreshBasic from "../demos/PullToRefreshBasic.svelte?island";
</script>
