---
title: "Instalasi"
description: Tambahkan paket Svelte dan render satu komponen.
---

Tambahkan paket Svelte. Lalu render satu komponen.

## Paket

```sh
pnpm add blessing-ui
```

Paket ini butuh Svelte 5.25 atau yang lebih baru.

Jika kamu memakai Vue, pasang `blessing-ui@^0.14`. Mulai 0.15, paket ini hanya untuk Svelte.

## Komponen pertama

```svelte
<script lang="ts">
  import { BlessButton, BlessSection } from "blessing-ui";
</script>

<BlessSection title="News">
  <BlessButton>More</BlessButton>
</BlessSection>
```

Setiap komponen adalah export bernama. Bundler memuat stylesheet komponen itu, dan memuat token satu kali.

Satu tombol berukuran sekitar 1,5 KB JS dan 1 KB CSS setelah gzip. Token menambah sekitar 2 KB satu kali. Halaman [ukuran bundle](/id/guide/sizes/) memuat daftar setiap komponen.

Anda dapat memuat semua stylesheet dalam satu langkah.

```ts
import "blessing-ui/style.css";
```

## Peer

`marked` adalah peer opsional. Hanya BlessMarkdown yang memakainya. `@tiptap/core` adalah peer opsional. Hanya BlessEditor yang memakainya. `@unovis/svelte` adalah peer opsional. Hanya BlessChart yang memakainya. Instal sebuah peer hanya jika Anda memakai komponen itu.

## Browser

Library ini butuh browser evergreen. Library ini memakai Popover API, dialog, color-mix(), dan CSS nesting. Library ini tidak menyertakan polyfill.

## Tautan router

Tautan merender elemen `a`. SvelteKit menangani tautan itu. Panggil `provideLink` jika Anda ingin memakai komponen tautan sendiri.

```svelte
<script lang="ts">
  import { provideLink } from "blessing-ui";
  import CustomLink from "./CustomLink.svelte";

  provideLink(CustomLink);
</script>
```

Href yang diawali / atau berupa path relatif biasa masuk ke komponen itu sebagai `to`. Href lain tetap menjadi elemen `a` biasa.

## Hanya token

Jika Anda ingin token tanpa komponen, impor stylesheet token.

```css
@import "blessing-ui/tokens.css";
```

## Berikutnya

[Mode gelap](/id/guide/dark-mode/) mengikuti sistem. [Palet](/id/guide/palettes/) mengatur aksen. [Bahasa desain](/id/design/) menjelaskan tampilannya.
