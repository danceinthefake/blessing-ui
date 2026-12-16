---
title: ConfirmPopup
---

# ConfirmPopup

<p class="bless-lead">Confirm inside a popover</p>

A quick "are you sure?" next to the button that asked, for a small step that cannot be taken back: delete a draft, revoke a share link. If you can take the step back, do not ask. Do it and offer Undo from a [Toaster](./toaster). For something serious, where the whole page must stop, use an [AlertDialog](./alert-dialog).

<Demo title="Basic">
  <ConfirmPopupBasic />
  <template #code>

<<< ../demos/ConfirmPopupBasic.svelte

  </template>
</Demo>

::: warning Not inside `<p>`
The floating panel is a `<div>`. HTML closes a `<p>` at a `<div>`. For this reason, a trigger placed inside a paragraph renders differently on the server and the client. Wrap it in a `<span>` or `<div>` instead.
:::

- Opening moves focus to Cancel, the safe choice. Confirming or canceling returns it to the trigger.
- `onconfirm` / `oncancel`. Name the action in `labels.confirm` ("Remove", not "OK").

## Usage

```ts
import { BlessConfirmPopup } from "blessing-ui";
```

## API

<PropsTable name="BlessConfirmPopup" />

<script setup>
import ConfirmPopupBasic from "../demos/ConfirmPopupBasic.svelte?island";
</script>
