---
title: Pengaturan
aside: false
---

# Pengaturan

<p class="bless-lead">Ubah profil lalu batalkan perubahan untuk memulihkan isian awal.</p>

<BlockDemo :frame="/id/blocks/settings-frame" />

Profil, notifikasi, dan tindakan berisiko berada di panel terpisah dalam satu formulir. Bilah simpan tetap terlihat. Tekan Enter untuk menyimpan atau pilih **Buang** untuk kembali ke data terakhir yang tersimpan.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/settings/` atau `src/lib/features/settings/` jika memakai SvelteKit.

```sh
npx blessing-ui add settings
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `load()` dan `save()` di `api.ts` ke layananmu untuk memuat profil ke `saved` dan menyimpan perubahan dari `form`. Saat perubahan dibatalkan, isian kembali ke nilai dalam `saved`.
