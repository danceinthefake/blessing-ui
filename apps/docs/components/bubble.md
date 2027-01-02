---
title: Bubble
---

# Bubble

<p class="bless-lead">Message bubble</p>

One message in a conversation: chat, comments, an assistant's reply. Put bubbles in a [Message](./message) for the avatar, name and time around them.

<Demo title="Basic">
  <BubbleBasic />
  <template #code>

<<< ../demos/BubbleBasic.svelte

  </template>
</Demo>

- `align="end"` for the viewer's own messages: `variant="outline"` sets them apart without color. `accent` is for a message that is chosen (a pinned or selected one). `collapsible` clamps a long message to `lines` with a Show more toggle that says whether it is open. When the message folds, the toggle stays on screen.
- `reactions` are pressed-state buttons (`onreact`).

## Usage

```ts
import { BlessBubble } from "blessing-ui";
```

## API

<PropsTable name="BlessBubble" />

<script setup>
import BubbleBasic from "../demos/BubbleBasic.svelte?island";
</script>
