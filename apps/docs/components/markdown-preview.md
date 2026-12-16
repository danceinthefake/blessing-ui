---
title: Markdown Preview
---

# Markdown Preview

<p class="bless-lead">Read and edit Markdown</p>

Use one draft for reading, editing, and sharing. Select a layout below. Edit the text in Studio, then return to Editorial to read your changes.

<Demo title="One draft, three layouts">
  <MarkdownPreviewBasic />
  <template #code>

<<< ../demos/MarkdownPreviewBasic.svelte

  </template>
</Demo>

## Choose a layout

- **Editorial** is the default. The text column is at most 65 characters wide. The outline appears when the document has at least two headings. Set `toc` or `progress` to `false` to hide it or the reading indicator. Set `editable` to show Edit and Done.
- **Studio** shows the source and preview side by side. On narrow screens, the preview moves below the editor. Bind `view` to select `write`, `split` (default), or `preview`. The reading time uses 230 words per minute.
- **Story** starts a card at each `##` heading. Text before the first chapter forms an introduction. Copy link gives the reader a direct link to the card.

## Usage

Install [marked](https://marked.js.org/) in your app. Pass its lexer and bind the source to keep edits when you switch layouts.

```svelte
<script lang="ts">
  import { BlessMarkdownPreview } from "blessing-ui";
  import { lexer } from "marked";

  let source = $state("# Field notes");
</script>

<BlessMarkdownPreview bind:source {lexer} editable />
```

Use a distinct `idPrefix` for each preview on a page. Set `codeCopy` or `lightbox` to `false` to turn off the code copy button or image viewer. Custom `code` and `image` snippets take precedence. See [Markdown](./markdown) for their arguments and the rules for links and raw HTML.

## Check the result

Select Studio and add a second heading. Return to Editorial and follow the new outline link. Select Story to check the chapter boundaries.

## API

<PropsTable name="BlessMarkdownPreview" />

<script setup>
import MarkdownPreviewBasic from "../demos/MarkdownPreviewBasic.svelte?island";
</script>
