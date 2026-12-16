---
title: Confetti
---

# Confetti

<p class="bless-lead">A burst of paper for the moment something goes right</p>

A short celebration for a finished task, a sent message, or a first sale. You fire it from code, and there is nothing on the page until you call `fire()`. Use it for one moment that the reader earned, not as decoration. For a message that has to be read, use [Toaster](./toaster) or [Alert](./alert). Confetti carries no words.

<Demo title="Fire from a button">
  <ConfettiBasic />
  <template #code>

<<< ../demos/ConfettiBasic.svelte

  </template>
</Demo>

- Put one `<BlessConfetti ref="confetti" />` in the page and call `confetti.fire(from?, angle?)`. `from` is an element to burst out of, a `{ x, y }` point in viewport pixels, or nothing for the lower middle of the window. `angle` points the cone (default 270°, straight up). Fire several times and the bursts overlap.
- It draws on one canvas over the page. The canvas lets every click through. It removes the pieces after `duration`, or when they leave the bottom of the window. `onfinish` runs when the last piece is gone.
- With `prefers-reduced-motion` nothing is drawn and `onfinish` runs at once. The canvas is hidden from screen readers, so say what happened in words too (an `aria-live` line, a toast). The burst is only the cheer.
- `colors` takes token names (`chart-2`, `warning`…) or CSS colors. `count`, `spread` (360 = all around), `power` and `gravity` shape the burst.

## Usage

```ts
import { BlessConfetti } from "blessing-ui";
```

## API

<PropsTable name="BlessConfetti" />

<script setup>
import ConfettiBasic from "../demos/ConfettiBasic.svelte?island";
</script>
