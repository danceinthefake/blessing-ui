---
title: Kalender
aside: false
---

# Kalender

<p class="bless-lead">Ubah zona waktu lalu periksa jadwal acara berulang.</p>

<BlockDemo :frame="/id/blocks/calendar-frame" />

Setiap acara menyimpan zona waktu asalnya. Bandingkan waktu yang ditampilkan di dua zona. Saat menambah acara, kamu bisa melihat jadwal lain yang bertabrakan.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/calendar/` atau `src/lib/features/calendar/` jika memakai SvelteKit.

```sh
npx blessing-ui add calendar
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
