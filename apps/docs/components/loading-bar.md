---
title: LoadingBar
---

# LoadingBar

<p class="bless-lead">Top-of-page progress via useLoadingBar()</p>

The thin bar along the top edge that says "something is on its way" without blocking anything: for route changes and background requests. Mount `<BlessLoadingBar />` once at the app root. Drive it from anywhere with `useLoadingBar()`.

`track(promise)` is the usual call. `start()` / `stop()` count, so overlapping requests keep one bar up until the last one stops. A `start()` during the finish fade keeps it up. The bar trickles towards 90% on its own. `set(p)` shows real progress when you have it. In SvelteKit, register the navigation hooks in your root layout.

```ts
import { beforeNavigate, afterNavigate } from "$app/navigation";
import { useLoadingBar } from "blessing-ui";

const bar = useLoadingBar();
beforeNavigate(() => bar.start());
afterNavigate(() => bar.stop());
```

For a bar _inside_ content with a known length, [Progress](./progress). For "busy" on one element, [Spinner](./spinner) or [BlockUI](./block-ui).

<Demo title="Basic">
  <LoadingBarBasic />
  <template #code>

<<< ../demos/LoadingBarBasic.svelte

  </template>
</Demo>

## Usage

```ts
import { BlessLoadingBar } from "blessing-ui";
```

## API

<PropsTable name="BlessLoadingBar" />

<script setup>
import LoadingBarBasic from "../demos/LoadingBarBasic.svelte?island";
</script>
