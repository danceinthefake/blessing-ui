---
title: Mini player
---

# Mini player

<p class="bless-lead">A small player that stays on the screen, with the track and the controls</p>

Keeps the sound going while the listener moves through an app. It shows the state and sends the actions. Your app plays the sound, for example with the [audio player](./audio-player) or an `audio` element.

<Demo title="Basic">
  <MiniPlayerBasic />
  <template #code>

<<< ../demos/MiniPlayerBasic.svelte

  </template>
</Demo>

- `title`, `artist`, and `image` describe the track. `duration` is its length in seconds.
- `bind:playing` is true while it plays. The round button says "Play" or "Pause".
- `bind:position` is the place in seconds. A thin native slider across the top shows it and moves it. Screen readers hear the time, such as "12:34 of 44:00".
- The ⏮ and ⏭ buttons calls `onprevious` and `next`. A click on the track calls `onopen`, for a full player.
- With `docked`, the player sticks to the bottom of the screen.
- On narrow screens, the time hides and the controls move to their own row. The slider still says the time.
- Change the words with `labels` or a [label pack](../guide/translating): `title`, `play`, `pause`, `previous`, `next`, `open`, `position`, and `time` (a function).

## Usage

```ts
import { BlessMiniPlayer } from "blessing-ui";
```

## API

<PropsTable name="BlessMiniPlayer" />

<script setup>
import MiniPlayerBasic from "../demos/MiniPlayerBasic.svelte?island";
</script>
