---
title: Carousel
---

# Carousel

<p class="bless-lead">Scroll-snap slider</p>

A row of slides that people swipe or step through: key visuals, episode stills. Only the first slide is sure to be seen, so do not put anything essential after it. For a set that people browse, a [Gallery](./gallery) grid shows everything.

<Demo title="Basic">
  <CarouselBasic />
  <template #code>

<<< ../demos/CarouselBasic.svelte

  </template>
</Demo>

<Demo title="Peek">
  <CarouselPeek />
  <template #code>

<<< ../demos/CarouselPeek.svelte

  </template>
</Demo>

- Native scroll snapping underneath, so touch swipe and trackpads work as expected, including right-to-left pages. `arrows` and `dots` step through. Each dot names its slide.

## Usage

```ts
import { BlessCarousel } from "blessing-ui";
```

## API

<PropsTable name="BlessCarousel" />

<script setup>
import CarouselBasic from "../demos/CarouselBasic.svelte?island";
import CarouselPeek from "../demos/CarouselPeek.svelte?island";
</script>
