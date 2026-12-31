---
title: Catatan kesehatan
aside: false
---

# Catatan kesehatan

<p class="bless-lead">Periksa hasil pengukuran hari ini lalu tandai obat yang sudah diminum.</p>

<BlockDemo :frame="/id/blocks/health-frame" />

Bandingkan hasil pengukuran contoh dengan rentangnya, lalu lihat catatan tidur, kebiasaan mingguan, dan jadwal kunjungan. Saat mengubah jadwal, kamu bisa memilih waktu yang masih tersedia.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/health/` atau `src/lib/features/health/` jika memakai SvelteKit.

```sh
npx blessing-ui add health
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
