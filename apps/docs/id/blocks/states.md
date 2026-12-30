---
title: Status halaman
aside: false
---

# Status halaman

<p class="bless-lead">Pilih Muat ulang proyek untuk melihat daftar setelah waktu tunggu habis.</p>

<BlockDemo :frame="/id/blocks/states-frame" />

## Saat permintaan diulang {#interrupt-a-retry}

Pilih **Gagal**, muat ulang proyek, lalu segera pilih **Kosong**. Tampilan kosong tetap terlihat meski permintaan sebelumnya selesai. Ini berarti permintaan berhasil tanpa menemukan proyek. Pilih **Memuat** untuk mengamati tampilan selama menunggu atau **Siap** untuk melihat tiga proyek contoh.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/states/` atau `src/lib/features/states/` jika memakai SvelteKit.

```sh
npx blessing-ui add states
```

Tampilkan `index.svelte` dengan `locale="id"` untuk memakai Bahasa Indonesia seperti pada contoh. Bahasa bawaannya adalah bahasa Inggris.

Ganti tombol pratinjau, proyek contoh, dan pengatur waktu 900 ms dengan permintaan datamu. Tampilkan pesan kosong hanya jika permintaan berhasil dan tidak ada proyek. Batalkan permintaan lama atau abaikan hasilnya. Jika pengguna sudah memindahkan fokus papan ketik saat menunggu, biarkan fokus di tempat yang dipilih.
