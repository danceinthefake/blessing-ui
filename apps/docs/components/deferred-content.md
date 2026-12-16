---
title: DeferredContent
---

# DeferredContent

<p class="bless-lead">Render when scrolled into view</p>

Content rendered only when it scrolls near the viewport: a heavy chart, an embed, comments at the end of a long page. Do not defer what people search the page for: until it renders, find-in-page and screen readers cannot see it.

<Demo title="Basic">
  <DeferredContentBasic />
  <template #code>

<<< ../demos/DeferredContentBasic.svelte

  </template>
</Demo>

- `rootMargin` starts it before it is visible (200px ahead by default). `minHeight` holds space so the page does not jump.
- `placeholder` shows until then. `onload` fires once, including where IntersectionObserver is missing and it renders at once.

## Usage

```ts
import { BlessDeferredContent } from "blessing-ui";
```

## API

<PropsTable name="BlessDeferredContent" />

<script setup>
import DeferredContentBasic from "../demos/DeferredContentBasic.svelte?island";
</script>
