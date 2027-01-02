---
title: Layout
---

# Layout

Buka panel samping lalu ubah lebar aplikasi.

[Buka contoh Layout di tab baru ↗](/id/layout-example){target="_blank"}

<<< ../../demos/LayoutFull.svelte

## Penggunaan {#usage}

Perkecil jendela melewati `breakpoint`. Panel yang tadinya di samping kini menutupi halaman. Selama panel terbuka, header, halaman, dan footer tidak bisa difokuskan. Panel menyisakan ruang untuk mengetuk latar. Tekan Escape untuk mengembalikan fokus ke pemicu.

```ts
import { BlessLayout } from "blessing-ui";
```

Lihat juga [Stage](./stage).

## API

<PropsTable name="BlessLayout" />
