---
title: Swap
---

# Swap

<p class="bless-lead">Two-face toggle (icon swap)</p>

An on/off control drawn as two icons that trade places: play and pause, like, mute. It is a checkbox underneath, so it is announced as checked or not. For a toggle with a visible text label use [Switch](./switch) or [Toggle](./toggle).

<Demo title="Basic">
  <SwapBasic />
  <template #code>

<<< ../demos/SwapBasic.svelte

  </template>
</Demo>

- `label` names the **on** state (`Playing`, `Liked`, `Muted`), because it is read with checked / not checked. "Play / pause" is read as "Play / pause, checked" and means nothing.
- `on` and `off` are hidden from screen readers. The label speaks for them.
- `effect`: `fade` (default), `rotate`, `flip`. All of them respect reduced motion.

## Usage

```ts
import { BlessSwap } from "blessing-ui";
```

## API

<PropsTable name="BlessSwap" />

<script setup>
import SwapBasic from "../demos/SwapBasic.svelte?island";
</script>
