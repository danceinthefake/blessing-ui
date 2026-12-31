---
title: PasswordInput
---

# PasswordInput

<p class="bless-lead">Password with reveal toggle and meter</p>

A password field with a reveal button. Add `meter` where someone is **making** a password (sign-up, change password): the field then asks password managers for a new one.

<Demo title="Basic">
  <PasswordInputBasic />
  <template #code>

<<< ../demos/PasswordInputBasic.svelte

  </template>
</Demo>

- `autocomplete` is `current-password`, or `new-password` with `meter`. Pass your own to override.
- The reveal button keeps one name (`labels.show`) and says whether it is on by its pressed state.
- Label it with a [Field](./form) like any input.

## Usage

Append `!` to the sample to meet all four rules. The nested [PasswordMeter](./password-meter) follows the preview’s label pack. [Version 0.17.0](../guide/translating#preview) uses English for this feedback.

```ts
import { BlessPasswordInput } from "blessing-ui";
```

## API

<PropsTable name="BlessPasswordInput" />

<script setup>
import PasswordInputBasic from "../demos/PasswordInputBasic.svelte?island";
</script>
