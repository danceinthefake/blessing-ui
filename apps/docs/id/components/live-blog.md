---
title: LiveBlog
---

# LiveBlog

Ikuti perkembangan berita dari waktu ke waktu.

<Demo lang="en">
  <LiveBlogBasic />
  <template #code>

<<< ../../demos/LiveBlogBasic.svelte

  </template>
</Demo>

## Penggunaan {#usage}

Tambahkan catatan baru ke `updates`. Matikan `live` setelah liputan berakhir agar pembaca tahu tidak ada pembaruan lanjutan.

```ts
import { BlessLiveBlog } from "blessing-ui";
```

## API

<PropsTable name="BlessLiveBlog" />

<script setup>
import LiveBlogBasic from "../../demos/LiveBlogBasic.svelte?island";
</script>
