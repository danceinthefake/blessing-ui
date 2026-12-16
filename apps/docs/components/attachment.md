---
title: Attachment
---

# Attachment

<p class="bless-lead">File / image chip</p>

A file in a conversation or a form: its name, type, size, a preview, upload progress. For picking files, [FileInput](./file-input) or [Uploader](./uploader).

<Demo title="Basic">
  <AttachmentBasic />
  <template #code>

<<< ../demos/AttachmentBasic.svelte

  </template>
</Demo>

- With `href` the name is a link that covers the whole card. The remove button and `actions` sit above it, so each stays its own control. Remove says which file. When you take the attachment away on `onremove`, move focus to its neighbor, as with [Chip](./chip).
- `state` shows `uploading` (with `progress`, or a spinner) and `error`.

## Usage

```ts
import { BlessAttachment } from "blessing-ui";
```

## API

<PropsTable name="BlessAttachment" />

<script setup>
import AttachmentBasic from "../demos/AttachmentBasic.svelte?island";
</script>
