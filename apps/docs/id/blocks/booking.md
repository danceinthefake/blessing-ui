---
title: Pemesanan jadwal
aside: false
---

# Pemesanan jadwal

<p class="bless-lead">Pilih layanan lalu cari waktu kunjungan yang tersedia.</p>

<BlockDemo :frame="/id/blocks/booking-frame" />

Pilih hari dan jam sebelum mengisi data diri. Hari libur tidak bisa dipilih. Jika orang lain lebih dulu mengambil jadwalmu, kamu akan melihat alasannya dan bisa memilih jam lain.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/booking/` atau `src/lib/features/booking/` jika memakai SvelteKit.

```sh
npx blessing-ui add booking
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
