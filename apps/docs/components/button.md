---
title: Button
---

# Button

Mark the chapter as read. Resize the button, then undo.

<ButtonLab lang="en" />

[Jump to the API](#api)

## Choose the action

Use `solid` for the main action, `outline` for an alternative and `ghost` for a quieter action. The three sizes are `sm`, `md` and `lg`. Use `block` for a full row. An `icon` button needs an accessible name such as `aria-label="Settings"`. Use the `prefix` or `suffix` snippet to keep a label next to the icon.

Keep `color="text"` for ordinary actions. Reserve `accent` for a chosen item and `danger` for destructive changes. For a choice that stays pressed, use [Toggle](./toggle). For a reversible change, offer Undo alongside the result or in a [Toaster](./toaster).

## Wait for a save

Friday’s nine hours belong in a draft. Press twice while it saves. The example simulates a delay and keeps the result only until reload.

<Demo title="Friday, 9 hours">
  <ButtonSave />
  <template #code>

<<< ../demos/ButtonSave.svelte

  </template>
</Demo>

`loading` keeps focus on the button, sets `aria-busy` and blocks a second click. Use `disabled` when the action is unavailable. Neither state forwards clicks to `onclick`. Your application owns the save and the result.

## Usage

The default `type="button"` leaves a form alone. Use `type="submit"` to submit it. For navigation, `href` renders a link through [your router](../guide/install#with-a-router) or a native anchor. A disabled link skips the Tab order and cannot navigate.

```ts
import { BlessButton } from "blessing-ui";
```

## API

<PropsTable name="BlessButton" />

[Back to the chapter](#button)

<script setup>
import ButtonSave from "../demos/ButtonSave.svelte?island";
</script>
