---
title: Excerpt
---

# Excerpt

Why did the train wait? Choose **Expand full**, open the reader, then press Escape.

<Demo>
  <ExcerptChapter />
  <template #code>

<<< ../demos/ExcerptChapter.svelte

  </template>
</Demo>

The chapter stays expanded. The `open` binding controls only the passage on the page. The dialog has its own state.

## Who will call the courier?

Open the reader directly this time. Close it to find the short preview intact and `open` still set to `false`.

<Demo>
  <ExcerptHandover />
  <template #code>

<<< ../demos/ExcerptHandover.svelte

  </template>
</Demo>

## Usage

Set `maxHeight` to limit the preview. The controls normally appear when the text overflows. Both examples use `alwaysControls` to reserve their place from the start. Set `reader={false}` if expanding in place is enough.

## API

<PropsTable name="BlessExcerpt" />

<script setup>
import ExcerptChapter from "../demos/ExcerptChapter.svelte?island";
import ExcerptHandover from "../demos/ExcerptHandover.svelte?island";
</script>
