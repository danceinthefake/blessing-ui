---
title: Popover
---

# Popover

<p class="bless-lead">Popover API panel</p>

Extra content next to the thing that opens it: a small form, details, a color picker. For a one-line hint use a [Tooltip](./tooltip). For commands, a [DropdownMenu](./dropdown-menu).

<Demo title="Basic">
  <PopoverBasic />
  <template #code>

<<< ../demos/PopoverBasic.svelte

  </template>
</Demo>

<Demo title="Manual">
  <PopoverManual />
  <template #code>

<<< ../demos/PopoverManual.svelte

  </template>
</Demo>

<Demo title="Arrow">
  <PopoverArrow />
  <template #code>

<<< ../demos/PopoverArrow.svelte

  </template>
</Demo>

::: warning Not inside `<p>`
The floating panel is a `<div>`. HTML closes a `<p>` at a `<div>`. For this reason, a trigger placed inside a paragraph renders differently on the server and the client. Wrap it in a `<span>` or `<div>` instead.
:::

- A click on the trigger opens it. The trigger is told what it opens and whether it is open. Esc or a click outside closes it, and focus goes back to the trigger if it was inside.
- `modal` turns off the click-outside close (Esc and your own control still close it). `trigger="hover"` opens on hover and focus, for previews only. See [HoverCard](./hover-card).
- `title` names it. `arrow` points its accent edge at the trigger.
- A `class` or another attribute on `BlessPopover` goes on the panel, so you can style the panel from the parent.

## Usage

```ts
import { BlessPopover } from "blessing-ui";
```

## API

<PropsTable name="BlessPopover" />

<script setup>
import PopoverBasic from "../demos/PopoverBasic.svelte?island";
import PopoverManual from "../demos/PopoverManual.svelte?island";
import PopoverArrow from "../demos/PopoverArrow.svelte?island";
</script>
