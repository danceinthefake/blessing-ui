---
title: PageNav
---

# PageNav

<p class="bless-lead">Previous and next page links</p>

Places previous and next document links at the bottom of a guide or chapter. For a numbered list of pages, use [Pagination](./pagination). For a hierarchy trail, use [Breadcrumb](./breadcrumb).

<Demo title="Basic">
  <PageNavBasic />
  <template #code>

<<< ../demos/PageNavBasic.svelte

  </template>
</Demo>

- Pass `prev`, `next`, or both as `{ label, href, kicker?, code? }` items. If neither item is provided, the component renders nothing.
- If only `next` is provided, a spacer keeps the next card aligned on the right.
- `code` displays an optional chapter or index pill beside the kicker label.
- Links go through your router when one is provided ([Install](/guide/install#with-a-router)).
- Pass `labels` to translate `nav`, `previous`, and `next`.

## Usage

```ts
import { BlessPageNav } from "blessing-ui";
```

## API

<PropsTable name="BlessPageNav" />

<script setup>
import PageNavBasic from "../demos/PageNavBasic.svelte?island";
</script>
