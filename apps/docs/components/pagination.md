---
title: Pagination
---

# Pagination

<p class="bless-lead">Page list</p>

Moving between pages of results. For a feed people read to the end, [InfiniteScroll](./infinite-scroll) or a Load more button fits better. Pages suit results people come back to or share.

<Demo title="Basic">
  <PaginationBasic />
  <template #code>

<<< ../demos/PaginationBasic.svelte

  </template>
</Demo>

- With `href`, pages are links (through your router when provided), so each page has a URL. Without it they are buttons and `bind:value` holds the page.
- `siblings` sets how many pages show either side of the current one. The rest collapse to `…`.
- The current page has `aria-current="page"`. `labels.prev` / `labels.next` name the arrows.
- After a click on a page number, focus goes to that page. Previous and Next keep focus until the row ends. The list wraps on a narrow screen.

## Usage

```ts
import { BlessPagination } from "blessing-ui";
```

## API

<PropsTable name="BlessPagination" />

<script setup>
import PaginationBasic from "../demos/PaginationBasic.svelte?island";
</script>
