---
title: Excerpt
---

# Excerpt

Why did the train wait? Choose **Expand full**, open the reader, then press Escape.

<ExcerptLab passage="chapter" />

The chapter stays expanded. The `open` binding controls only the passage on the page. The dialog has its own state.

## Who will call the courier?

Open the reader directly this time. Close it to find the short preview intact and `open` still set to `false`.

<ExcerptLab passage="handover" />

Choose **Customize** and turn off **Focused reader**. Expand the note in place, then choose **Show code** to see how it starts expanded. Use **Copy link** to return to this version.

In **Customize**, choose **Build a Svelte app** to use either passage in your own reading list.

## Usage

Set `maxHeight` to limit the preview. The controls normally appear when the text overflows. Both examples use `alwaysControls` to reserve their place from the start. Set `reader={false}` if expanding in place is enough.

## API

<PropsTable name="BlessExcerpt" />
