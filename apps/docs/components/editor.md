---
title: Editor
---

# Editor

<p class="bless-lead">Rich text: a token-styled toolbar around a Tiptap editor</p>

A rich-text surface for the cases a `BlessTextarea` cannot cover: headings, lists, code, quotes. The library ships the frame: a toolbar in the system's style and content typography from tokens. The engine is [Tiptap](https://tiptap.dev), which you install and configure yourself. Create an `Editor` in `onMount`, pass it as `editor`, and bind its host element inside the component.

Reach for it only when users must produce formatted text. For comments, notes and messages a textarea is lighter and easier to store.

`tools` is the toolbar, in order, with `"|"` as a separator. The `toolbar` snippet (`{ editor }`) replaces it entirely for custom buttons. The toolbar is a single tab stop (← / → move between tools, Home / End jump) and each tool reports `aria-pressed`. An applied format fills with the accent, like a pressed Toggle. Inside the writing area, Tiptap's own shortcuts apply (⌘B, ⌘I, …). `minHeight` sets the writing area. Its typography reads the `--bless-*` tokens.

<Demo title="Basic">
  <EditorBasic />
  <template #code>

<<< ../demos/EditorBasic.svelte

  </template>
</Demo>

## Install

Tiptap is an optional peer: the library only types against it and never imports it.

```sh
pnpm add @tiptap/core @tiptap/starter-kit @tiptap/pm
```

## Usage

```ts
import { BlessEditor } from "blessing-ui";
```

## API

<PropsTable name="BlessEditor" />

<script setup>
import EditorBasic from "../demos/EditorBasic.svelte?island";
</script>
