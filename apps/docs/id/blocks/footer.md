---
title: Kaki situs
aside: false
---

# Kaki situs

<p class="bless-lead">Coba berlangganan buletin dengan alamat email yang belum lengkap.</p>

<BlockDemo :frame="/id/blocks/footer-frame" />

Formulir buletin berada di samping nama situs dan tiga kolom tautan. Saat layar menyempit, jumlah kolom berkurang menjadi dua lalu satu. Pilihan bahasa ada di bagian paling bawah.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/footer/` atau `src/lib/features/footer/` jika memakai SvelteKit.

```sh
npx blessing-ui add footer
```

Letakkan `index.svelte` dalam cuplikan `footer` di [Layout](/id/components/layout) atau di bagian bawah aplikasi. Ganti tautan di awal `index.svelte` dan kirim permintaan POST dari `api.ts` ke layanan buletinmu.
