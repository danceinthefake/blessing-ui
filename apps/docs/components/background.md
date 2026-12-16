---
title: Background
---

# Background

<p class="bless-lead">Tiled texture layer</p>

A decorative layer behind a page or a section: a tiled image, or the built-in hairline pattern. It is hidden from screen readers and never takes clicks.

<Demo title="Basic">
  <BackgroundBasic />
  <template #code>

<<< ../demos/BackgroundBasic.svelte

  </template>
</Demo>

- `mode="fixed"` pins it to the viewport (put it once, at page level). `absolute` (default) fills the nearest positioned parent.
- `offset` shifts the tile vertically, so neighboring pages can use different parts of one image.
- Keep text over it readable: lower `opacity` rather than relying on the text color.

## Usage

```ts
import { BlessBackground } from "blessing-ui";
```

## API

<PropsTable name="BlessBackground" />

<script setup>
import BackgroundBasic from "../demos/BackgroundBasic.svelte?island";
</script>
