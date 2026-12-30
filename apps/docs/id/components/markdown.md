---
title: Markdown
---

# Markdown

Baca dokumen Markdown yang sudah diformat.

<Demo lang="en">
  <MarkdownBasic />
  <template #code>

<<< ../../demos/MarkdownBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Pasang [marked](https://marked.js.org/). Berikan teks ke `source` dan pengurai ke `lexer`. HTML mentah tetap tampil sebagai teks. Pakai `idPrefix` yang unik agar tautan judul menuju bagian yang tepat.

```ts
import { BlessMarkdown } from "blessing-ui";
import { lexer } from "marked";
```

Lihat juga [CodeBlock](./code-block), [Editor](./editor), [MarkdownPreview](./markdown-preview).

## API

<PropsTable name="BlessMarkdown" />

<script setup>
import MarkdownBasic from "../../demos/MarkdownBasic.svelte?island";
</script>
