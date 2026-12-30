---
title: Dasbor
aside: false
---

# Dasbor

<p class="bless-lead">Bandingkan tren pesanan dengan pembelian terbaru.</p>

<BlockDemo :frame="/id/blocks/dashboard-frame" />

Periksa ringkasan angka, grafik tren, dan pesanan terbaru. Di ponsel, geser bilah navigasi ke samping untuk melihat pilihan lainnya.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/dashboard/` atau `src/lib/features/dashboard/` jika memakai SvelteKit.

```sh
npx blessing-ui add dashboard
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `overview(days)` di `api.ts` ke layananmu untuk mengambil ringkasan, tren, dan pesanan terbaru sesuai rentang waktu yang dipilih.
