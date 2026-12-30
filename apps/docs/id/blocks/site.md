---
title: Situs lengkap
aside: false
---

# Situs lengkap

<p class="bless-lead">Jelajahi enam bagian, lalu perkecil jendela untuk mencoba menu.</p>

Blok ini memakai `BlessStage` yang memenuhi jendela. Buka di halaman terpisah. Jika lebar jendela kurang dari 800 px, gunakan tombol menu untuk membuka navigasi samping.

<BlockDemo :full-page="withBase('/id/blocks/site-full')" />

## Pakai di aplikasi {#into-your-app}

Salin situs beserta enam blok yang diimpornya dengan satu perintah.

```sh
npx blessing-ui add site
```

Keenam foldernya adalah `news/`, `onair/`, `character/`, `staff/`, `release/`, dan `story/`. Letakkan ilustrasi utama di cuplikan `background`. Hubungkan `api.ts` di `news/` dan `character/` ke sistem pengelolaan kontenmu. Di empat bagian lainnya, ganti larik data di awal `index.svelte`.
