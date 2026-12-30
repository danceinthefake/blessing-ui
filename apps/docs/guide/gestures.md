---
title: Gestures
---

# Gestures

Drag the plate, then focus it and press an arrow key. Each keypress moves it eight pixels. The four helpers below take an element getter and listen for mouse, touch and pen input in the browser.

<Demo title="All four">
  <GesturesBasic />
  <template #code>

<<< ../demos/GesturesBasic.svelte

  </template>
</Demo>

```svelte
<script lang="ts">
  import { usePan, useSwipe, useLongPress, useTouchRepeat } from "blessing-ui";

  let el = $state<HTMLElement>();

  usePan(() => el, ({ dx, dy, phase, event }) => {}, { pointerTypes: ["touch"] });
  // dx/dy from the press point; phase: start | move | end | cancel; pointer capture is taken
  // pointerTypes: ["touch"] to ignore mouse and pen

  const swipe = useSwipe(() => el, (dir, pan) => {}, { threshold: 40, axis: "both" });
  // fires once, on release, when the dominant-axis distance exceeds threshold, not during the drag
  // swipe.direction: "left" | "right" | "up" | "down" | undefined

  const hold = useLongPress(() => el, (event) => {}, { ms: 500, tolerance: 8 });
  // fires after ms held; cancelled if the pointer moves more than tolerance px
  // hold.pressing: boolean

  useTouchRepeat(() => el, () => {}, { delay: 400, interval: 100 });
  // fires on press, again after delay, then every interval while held: the ± stepper
</script>

<div bind:this={el} style="touch-action: none">…</div>
```

`BlessSlideItem`, `BlessTabPanels`, `BlessPullToRefresh`, `BlessInputNumber`, and the edge swipe of `BlessLayout` use these runes. The getter must return a DOM element. `bind:this` on a Bless component gives the component instance, not an element. Wrap the component in a `<span>` (as the demo does) and bind that element.

## `touch-action`

The browser scrolls on touch unless you tell it otherwise, and it decides before your handler runs. Set `touch-action` on the element, so the two do not fight:

- `pan-y`: you take horizontal movement, and the page keeps vertical scroll (a swipe strip, a carousel)
- `pan-x`: the reverse (a vertical drawer handle)
- `none`: you take everything (a draggable plate, a signature pad)

Forgetting this is the usual reason a gesture "works with the mouse but not on the phone".

## Never the only way

A gesture is a shortcut, not the control. Swipe-to-delete also needs a visible delete button (`BlessSlideItem` shows its actions on tap). A long-press menu needs a button that opens the same menu. A pan-to-adjust value needs a field or arrow keys. Keyboard and assistive-technology users never see a gesture.

## Next

The platform helpers that are not gestures (resize, fullscreen, visibility, scroll, and the loading bar) are on [Browser runes](/guide/browser).

<script setup>
import GesturesBasic from "../demos/GesturesBasic.svelte?island";
</script>
