---
title: Gallery
---

# Gallery

<p class="bless-lead">Thumb grid + lightbox</p>

A grid of thumbnails that open one large image at a time: stills, key visuals, a photo set. For a single strip people swipe through in place, use a [Carousel](./carousel).

<Demo title="Basic">
  <GalleryBasic />
  <template #code>

<<< ../demos/GalleryBasic.svelte

  </template>
</Demo>

- Give every item `alt` text. Without it, thumbs and the viewer fall back to the caption or "Image 2 of 8".
- The viewer is a [lightbox](./lightbox) in a [modal](./modal): ← / → (and the buttons) step through, a swipe to the side steps too, and the zoom button or a double click enlarges the image. The count is announced, Esc closes, and focus returns to the thumb. `loop` wraps at the ends.

## Usage

```ts
import { BlessGallery } from "blessing-ui";
```

## API

<PropsTable name="BlessGallery" />

<script setup>
import GalleryBasic from "../demos/GalleryBasic.svelte?island";
</script>
