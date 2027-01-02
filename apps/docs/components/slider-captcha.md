---
title: SliderCaptcha
---

# SliderCaptcha

<p class="bless-lead">Slide the piece into the gap: a human check</p>

A small puzzle before a form is sent: drag the handle until the loose piece fits the gap. It filters casual bots and mistakes, and it is nice to use on a phone. Enable your submit button with `bind:verified`.

<Demo title="Basic">
  <SliderCaptchaBasic />
  <template #code>

<<< ../demos/SliderCaptchaBasic.svelte

  </template>
</Demo>

::: warning Not security
Everything runs in the browser, so a script can skip it. Treat it as a speed bump: always check the real submission on the server (rate limits, a server-side challenge, or a service built for the job). The `verify` event gives you how long the solve took (`ms`) if you want to send that along as a weak signal.
:::

::: warning Not accessible on its own
The puzzle needs sight. With a keyboard, press **← →** to move the piece and **Enter** to submit. **Shift** makes bigger steps. **Home** and **End** move the piece to the two ends.

A screen reader user cannot see the gap. Offer another way through next to the puzzle, such as an email link or a text challenge.
:::

- A miss resets the slider and moves the gap, so there is nothing to learn from a failed try. The handle shows ✕ until the next try. `tolerance` is how close counts, as a fraction of the track (default `0.03`).
- Pass `src` for a picture to cut the piece from. Without it a checker pattern is drawn from the theme colors. The widget fills its container up to 360 px.
- Once solved it stays locked until `reset()` (exposed) is called.

## Usage

```ts
import { BlessSliderCaptcha } from "blessing-ui";
```

## API

<PropsTable name="BlessSliderCaptcha" />

<script setup>
import SliderCaptchaBasic from "../demos/SliderCaptchaBasic.svelte?island";
</script>
