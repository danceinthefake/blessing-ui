---
title: Hotspots
---

# Hotspots

<p class="bless-lead">Numbered pins on an image or diagram, with popovers</p>

Point at parts of a picture (a product shot, a floor plan, an annotated screenshot) and say something about each. For a single anchored note, use a [Popover](./popover). For a step-by-step walk through a page, a [Tour](./tour).

<Demo title="Basic">
  <HotspotsBasic />
  <template #code>

<<< ../demos/HotspotsBasic.svelte

  </template>
</Demo>

- `bind:spots` is the list of pins: `{ id, x, y, label }`, with `x` and `y` in percent of the stage, so the pins stay put when the image scales. Numbers follow the order of the list.
- A pin is a button named by its number and its `label`, for example "1. Search". The name starts with the number on the pin, so voice control users can say it. Click it for a popover. `spot({ spot, index })` fills the popover with anything, and the `label` is the text when you leave the snippet out. One popover is open at a time. `bind:active` reads or sets which.
- Give it `src` and `alt` for an image, or fill the children snippet with a diagram, an SVG or a screenshot of your own. Pins sit on top.
- `editable` turns it into an editor. Click the stage to add a pin (it opens right away). Drag a pin to move it. To remove a pin, focus it and use the **arrows** (**Shift** for bigger steps) or **Delete**. `add` and `remove` fire with the pin.

## Usage

```ts
import { BlessHotspots } from "blessing-ui";
```

## API

<PropsTable name="BlessHotspots" />

<script setup>
import HotspotsBasic from "../demos/HotspotsBasic.svelte?island";
</script>
