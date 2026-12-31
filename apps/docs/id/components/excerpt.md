---
title: Excerpt
---

# Excerpt

Mengapa kereta itu menunggu? Pilih **Baca semua**, buka **Mode baca**, lalu tekan Escape.

<ExcerptLab passage="chapter" />

Bab ini tetap terbuka. Nilai `open` hanya mengatur teks di halaman. Dialog memiliki status sendiri.

## Siapa yang akan menelepon kurir?

Langsung buka **Mode baca**. Setelah ditutup, ringkasan tetap pendek dan `open` tetap bernilai `false`.

<ExcerptLab passage="handover" />

Pilih **Sesuaikan** dan nonaktifkan **Mode baca**. Perluas catatan di halaman, lalu pilih **Lihat kode** untuk melihat cara menampilkan teks lengkap sejak awal. Gunakan **Salin tautan** untuk kembali ke versi ini.

Di **Sesuaikan**, pilih **Buat aplikasi Svelte** untuk memasukkan salah satu teks ke daftar bacaan Anda.

## Penggunaan {#usage}

Gunakan `maxHeight` untuk membatasi tinggi ringkasan. Secara bawaan, tombol muncul jika teks terlalu panjang. Kedua contoh memakai `alwaysControls` agar tombol langsung terlihat. Gunakan `reader={false}` jika pembaca cukup memperluas teks di halaman.

## API

<PropsTable name="BlessExcerpt" />
