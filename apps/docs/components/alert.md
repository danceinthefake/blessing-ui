---
title: Alert
---

# Alert

<p class="bless-lead">Inline notice</p>

A message that lives in the page, next to what it is about: a form that failed, a box that is on sale, a caveat above a table. It stays until dismissed or the state changes. For a message that reacts to an action and goes away by itself, use [Toaster](./toaster). For one that must be answered before anything else, [AlertDialog](./alert-dialog).

`live` sets the ARIA role. `status` (default) is polite: read when the screen reader gets to it, right for anything already on the page. `alert` is assertive: announced the moment it appears, interrupting. Use it only for an alert you _insert_ after something happens, like the payment failure in this example, never for one in the initial markup. `none` for purely decorative notices.

`color` sets the edge: `text` (default) for a plain notice, `danger`, `warning`, `success` and `info` for status. `accent` is only for a notice about something already chosen: color means chosen, so a sale or an announcement stays ink.

`dismissible` adds a close button. Bind `bind:open` to bring the alert back later. Without it, a dismissed alert stays gone until it is re-created. Either way `ondismiss` runs. The alert takes keyboard focus with it when it goes, so handle `ondismiss` and move focus to what comes next: the demo hands it to "show again".

<Demo title="Basic">
  <AlertBasic />
  <template #code>

<<< ../demos/AlertBasic.svelte

  </template>
</Demo>

## Usage

```ts
import { BlessAlert } from "blessing-ui";
```

## API

<PropsTable name="BlessAlert" />

<script setup>
import AlertBasic from "../demos/AlertBasic.svelte?island";
</script>
