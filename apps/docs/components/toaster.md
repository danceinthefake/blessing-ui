---
title: Toaster
---

# Toaster

<p class="bless-lead">Notifications</p>

Short confirmations that come and go: saved, copied, sent. Nothing that exists only in a toast can be needed later. Errors that people must act on belong in the page or in an [Alert](./alert).

<Demo title="Basic">
  <ToasterBasic />
  <template #code>

<<< ../demos/ToasterBasic.svelte

  </template>
</Demo>

Undo over confirm: if an action can be reversed, do it and offer the way back.

<Demo title="Undo">
  <ToasterUndo />
  <template #code>

<<< ../demos/ToasterUndo.svelte

  </template>
</Demo>

- Mount one BlessToaster. Call `useToast()` anywhere. Toasts are announced politely. `danger` ones interrupt.
- Timers pause while the pointer or keyboard focus is in the toaster, so an action button does not vanish mid-reach. `duration: 0` keeps one until dismissed.
- `action` adds one button. `position` picks the corner. `label` names the region.

## Usage

```ts
import { BlessToaster } from "blessing-ui";
```

## API

<PropsTable name="BlessToaster" />

<script setup>
import ToasterBasic from "../demos/ToasterBasic.svelte?island";
import ToasterUndo from "../demos/ToasterUndo.svelte?island";
</script>
