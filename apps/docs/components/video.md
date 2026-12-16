---
title: Video
---

# Video

<p class="bless-lead">Responsive embed or native video</p>

An embedded video: a trailer from YouTube or Vimeo (an iframe), or your own file (`native`). `title` names the frame. It is required.

<Demo title="Basic">
  <VideoBasic />
  <template #code>

<<< ../demos/VideoBasic.svelte

  </template>
</Demo>

- With `native`, put `<track kind="captions">` (and `<source>`s) in the children snippet. Caption spoken content. It is the accessible way in for many people.
- `ratio` keeps the frame's shape before the player loads.

## Usage

```ts
import { BlessVideo } from "blessing-ui";
```

## API

<PropsTable name="BlessVideo" />

<script setup>
import VideoBasic from "../demos/VideoBasic.svelte?island";
</script>
