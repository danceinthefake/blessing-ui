---
title: Browser
---

# Browser

Small wrappers over platform APIs. All are SSR-safe (they attach on mount) and tear down on unmount.

<Demo title="Live — resize the box, scroll the page, switch tabs">
  <BrowserBasic />
  <template #code>

<<< ../demos/BrowserBasic.svelte

  </template>
</Demo>

```svelte
<script lang="ts">
  import {
    useResizeObserver,
    useFullscreen,
    useVisibility,
    useScroll,
    useLoadingBar,
    useMedia,
    useHash,
    reducedMotion,
    scrollBehavior,
  } from "blessing-ui";

  let el = $state<HTMLElement>();

  const box = useResizeObserver(() => el); // box.width, box.height: the element's box, live
  const full = useFullscreen(() => el); // full.active, full.enter(), full.exit(), full.toggle(); the document if no getter
  const page = useVisibility(); // page.visible: document.visibilityState === "visible"
  const scroll = useScroll(() => el); // scroll.x, scroll.y, scroll.direction: "up" | "down" | null; the window if no getter
  const bar = useLoadingBar(); // bar.start(), bar.stop(), bar.set(), bar.track(promise): drives BlessLoadingBar
  const wide = useMedia("(min-width: 800px)"); // wide.matches: boolean
  const hash = useHash(); // hash.value: location.hash, two-way; BlessModal `hash` uses it
  reducedMotion(); // boolean, read now: did the person ask for less motion?
  el?.scrollTo({ top: 0, behavior: scrollBehavior() }); // "smooth", or "auto" under reduced motion
</script>

<div bind:this={el}>…</div>
```

`useLoadingBar` counts calls. Each `start()` needs a `stop()`. When the count reaches zero, the bar hides. `track(promise)` wraps both calls. `BlessLayout` uses the `direction` value of `useScroll` to hide and show its header.

`useFullscreen().enter()` works only from a user action, for example a click or a key press. Browsers refuse fullscreen that a mount or a timer requests.

`reducedMotion()` reads the preference at the time of the call. Use it for a one-off decision before you scroll or start an animation. For a value that updates live, use `useMedia("(prefers-reduced-motion: reduce)")`, as the demo does. Both motion helpers help your own scripted motion keep the [care rules](/guide/conventions#care).

<script setup>
import BrowserBasic from "../demos/BrowserBasic.svelte?island";
</script>
