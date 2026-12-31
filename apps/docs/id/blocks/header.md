---
title: Kepala situs
aside: false
---

# Kepala situs

<p class="bless-lead">Coba menu navigasi di layar komputer dan ponsel.</p>

<BlockDemo :frame="/id/blocks/header-frame" />

Di layar lebar, tautan dan menu tarik turun berada di samping nama situs, pengalih tema, dan tombol masuk. Di ponsel, buka tombol menu untuk melihat tautannya.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/header/` atau `src/lib/features/header/` jika memakai SvelteKit.

```sh
npx blessing-ui add header
```

Letakkan `index.svelte` dalam cuplikan `header` di [Layout](/id/components/layout) atau di bagian atas aplikasi. Isi larik `links` dan tandai halaman saat ini dengan `active`. Di bawah 720 px, tautan berpindah ke panel yang bisa dibuka lewat tombol menu.
