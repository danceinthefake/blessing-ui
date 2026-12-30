---
title: Browser
---

# Browser

Ubah ukuran kotak dan lihat angkanya berubah. Fungsi ini mengakses API browser saat komponen terpasang dan melepasnya saat komponen dilepas, sehingga aman untuk SSR.

<Demo title="Langsung: ubah ukuran kotak, gulir halaman, ganti tab">
  <BrowserBasic />
  <template #code>

<<< ../../demos/BrowserBasic.svelte

  </template>
</Demo>

```svelte
<script lang="ts">
  import {
    useResizeObserver,
    useFullscreen,
    useVisibility,
    useScroll,
    useLoadingBar,
    useMedia,
    useHash,
    reducedMotion,
    scrollBehavior,
  } from "blessing-ui";

  let el = $state<HTMLElement>();

  const box = useResizeObserver(() => el); // box.width, box.height: the element's box, live
  const full = useFullscreen(() => el); // full.active, full.enter(), full.exit(), full.toggle(); the document if no getter
  const page = useVisibility(); // page.visible: document.visibilityState === "visible"
  const scroll = useScroll(() => el); // scroll.x, scroll.y, scroll.direction: "up" | "down" | null; the window if no getter
  const bar = useLoadingBar(); // bar.start(), bar.stop(), bar.set(), bar.track(promise): drives BlessLoadingBar
  const wide = useMedia("(min-width: 800px)"); // wide.matches: boolean
  const hash = useHash(); // hash.value: location.hash, two-way; BlessModal `hash` uses it
  reducedMotion(); // boolean, read now: did the person ask for less motion?
  el?.scrollTo({ top: 0, behavior: scrollBehavior() }); // "smooth", or "auto" under reduced motion
</script>

<div bind:this={el}>…</div>
```

`useLoadingBar` menghitung panggilan. Setiap `start()` memerlukan `stop()`. Saat hitungan mencapai nol, bilahnya tersembunyi. `track(promise)` membungkus kedua panggilan itu. `BlessLayout` memakai nilai `direction` dari `useScroll` untuk menyembunyikan dan menampilkan header-nya.

`useFullscreen().enter()` hanya bekerja dari aksi pengguna, misalnya klik atau tekanan tombol. Browser menolak layar penuh yang diminta saat komponen terpasang atau oleh timer.

`reducedMotion()` membaca preferensi pada saat dipanggil. Pakai untuk keputusan sekali saja sebelum Anda menggulir atau memulai animasi. Untuk nilai yang selalu diperbarui, pakai `useMedia("(prefers-reduced-motion: reduce)")`, seperti di demo. Kedua pembantu gerak ini membantu gerakan yang Anda tulis sendiri tetap memegang [aturan kepedulian](/id/guide/conventions#care).

<script setup>
import BrowserBasic from "../../demos/BrowserBasic.svelte?island";
</script>
