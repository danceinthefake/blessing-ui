---
title: Scroll spy
---

# Scroll spy

Scroll from News to Story to Cast. The navigation follows the section in view. `useScrollSpy()` uses an `IntersectionObserver` to track element IDs or a selector.

<Demo title="Basic">
  <ScrollSpyBasic />
  <template #code>

<<< ../demos/ScrollSpyBasic.svelte

  </template>
</Demo>

```ts
const spy = useScrollSpy(ids, { rootMargin: "0px 0px -60% 0px" });
// ids: string[]                  element ids to observe
// selector: string               or every element that matches it
//                                either one can be a getter, which it follows
// rootMargin: string             default "0px 0px -60% 0px"
// getRoot: () => HTMLElement     a scroll container instead of the viewport
// spy.active: string | undefined
```

`active` is the id of the intersecting section whose top edge is nearest the top of the viewport. If you pass a scroll container, `active` uses the top of that container instead. The rune measures this on every change. A long section that just scrolled past does not outrank the section that arrives. With the default `rootMargin`, only the top 40% of the viewport counts. A section becomes active at the upper part of the screen, not at the bottom edge. When nothing intersects (above the first section, or in a gap), `active` keeps its last value. Before any scroll, it is the first observed id.

Pair it with the `active` prop of `BlessSidebarNav`, as above. Give sections a `scroll-margin-top` equal to whatever sticks at the top, so a click does not land under the bar. The rune creates the observer on mount, so it is safe to call in server-rendered components. Sections can render later, for example inside an `{#if}` block or after a fetch. If so, pass the ids or the selector as a getter, such as `() => sections.map((s) => s.id)`. When the value changes, the rune observes the new sections after they render.

<script setup>
import ScrollSpyBasic from "../demos/ScrollSpyBasic.svelte?island";
</script>
