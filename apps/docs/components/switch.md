---
title: Switch
---

# Switch

<p class="bless-lead">role=switch toggle</p>

A setting that takes effect the moment it is flipped: notifications on, dark mode. When the choice only applies after a Save button, use a [Checkbox](./checkbox): a switch promises it is already done.

<Demo title="Basic">
  <SwitchBasic />
  <template #code>

<<< ../demos/SwitchBasic.svelte

  </template>
</Demo>

- A native checkbox with `role="switch"`, so it is read as on / off and Space flips it.
- The snippet is its label. `labelPosition="start"` puts the label first. In a [Field](./form) it gets the field's description and error.
- In right-to-left pages the thumb travels the other way.

## Usage

```ts
import { BlessSwitch } from "blessing-ui";
```

## API

<PropsTable name="BlessSwitch" />

<script setup>
import SwitchBasic from "../demos/SwitchBasic.svelte?island";
</script>
