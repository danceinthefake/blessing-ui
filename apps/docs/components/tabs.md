---
title: Tabs
---

# Tabs

<p class="bless-lead">ARIA tablist</p>

Switching between views of the same thing that do not need to be seen together: details / reviews / specs. Not for navigation between pages (that is links), and not for steps (that is [Stepper](./stepper)).

<Demo title="Basic">
  <TabsBasic />
  <template #code>

<<< ../demos/TabsBasic.svelte

  </template>
</Demo>

<Demo title="Manual">
  <TabsManual />
  <template #code>

<<< ../demos/TabsManual.svelte

  </template>
</Demo>

- One Tab stop for the tab row. Arrows move between tabs (in right-to-left pages too), Home / End jump. `activation="manual"` waits for Enter or Space before switching, for panels that are slow to show.
- Each panel is labeled by its tab. `tab` renders a tab's content yourself.

## Usage

```ts
import { BlessTabs } from "blessing-ui";
```

## API

<PropsTable name="BlessTabs" />

<script setup>
import TabsBasic from "../demos/TabsBasic.svelte?island";
import TabsManual from "../demos/TabsManual.svelte?island";
</script>
