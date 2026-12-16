---
title: AlertDialog
---

# AlertDialog

<p class="bless-lead">Confirm dialog</p>

A question that must be answered before going on, usually before something that cannot be undone: delete, discard, leave. For information that needs no answer, use a [Toast](./toaster) or an [Alert](./alert). For a quick confirm next to the button, [ConfirmPopup](./confirm-popup). If the action can be reversed, do not ask: do it and offer **Undo** in a toast.

<Demo title="Basic">
  <AlertDialogBasic />
  <template #code>

<<< ../demos/AlertDialogBasic.svelte

  </template>
</Demo>

- It is read as an alert dialog with its title and `description`. Focus starts on Cancel, the safe choice. Esc also cancels.
- Clicking outside does not close it. `onconfirm` and `oncancel` say which way it went. `loading` holds the confirm button while you work.
- Name the action in the button (`labels={ { confirm: 'Delete' } }`), not "OK".

## Usage

```ts
import { BlessAlertDialog } from "blessing-ui";
```

## API

<PropsTable name="BlessAlertDialog" />

<script setup>
import AlertDialogBasic from "../demos/AlertDialogBasic.svelte?island";
</script>
