---
title: PaletteToggle
---

# PaletteToggle

<p class="bless-lead">Choose the site accent</p>

Open the current palette to see each color beside its name. A check marks the saved choice as you move between options. Press Escape to close without changing it. See [Palettes](/guide/palettes) for what changes.

<Demo title="Basic">
  <PaletteToggleBasic />
  <template #code>

<<< ../demos/PaletteToggleBasic.svelte

  </template>
</Demo>

- Each swatch is a pressed-state button named after its palette. The choice is saved and applied as `data-palette` on `<html>`. See [Dark mode](/guide/dark-mode#no-flash-on-load) for applying it before first paint.
- `showDefault` (on) includes the default palette's swatch, which clears any other. `label` names the group.

## Usage

```ts
import { BlessPaletteToggle } from "blessing-ui";
```

## API

<PropsTable name="BlessPaletteToggle" />

<script setup>
import PaletteToggleBasic from "../demos/PaletteToggleBasic.svelte?island";
</script>
