---
title: Button
---

# Button

Tandai bab ini sudah dibaca. Ubah ukuran tombol, lalu urungkan.

<ButtonLab lang="id" />

[Langsung ke API](#api)

## Pilih tindakan

Gunakan `solid` untuk tindakan utama, `outline` untuk alternatif, dan `ghost` untuk tindakan tambahan. Pilih ukuran `sm`, `md`, atau `lg`. Gunakan `block` untuk memenuhi lebar baris. Tombol `icon` perlu nama seperti `aria-label="Pengaturan"`. Gunakan snippet `prefix` atau `suffix` untuk menempatkan ikon di samping teks.

Gunakan `color="text"` untuk tindakan biasa, `accent` untuk pilihan aktif, dan `danger` untuk tindakan seperti menghapus data. Untuk pilihan yang tetap aktif, gunakan [Toggle](../../components/toggle). Jika perubahan bisa dibatalkan, tampilkan tombol Urungkan di dekat hasil atau di [Toaster](../../components/toaster).

## Tunggu hingga tersimpan

Simpan sembilan jam kerja hari Jumat sebagai draf. Coba tekan dua kali saat proses berjalan. Contoh ini menyimulasikan jeda dan menyimpan hasil hingga halaman dimuat ulang.

<Demo title="Jumat, 9 jam">
  <ButtonSaveId />
  <template #code>

<<< ../../demos/ButtonSaveId.svelte

  </template>
</Demo>

`loading` menjaga fokus pada tombol, menetapkan `aria-busy`, dan mencegah klik kedua. Gunakan `disabled` jika tindakan belum tersedia. Keduanya memblokir `onclick`. Aplikasi Anda menangani penyimpanan dan hasilnya.

## Penggunaan {#usage}

Secara bawaan, `type="button"` membiarkan formulir tetap terbuka. Gunakan `type="submit"` untuk mengirimnya. Untuk navigasi, `href` membuat tautan lewat [router](../guide/install) atau elemen `<a>`. Tautan yang dinonaktifkan dilewati saat menekan Tab dan tidak bisa dibuka.

```ts
import { BlessButton } from "blessing-ui";
```

## API

<PropsTable name="BlessButton" />

[Kembali ke bab](#button)

<script setup>
import ButtonSaveId from "../../demos/ButtonSaveId.svelte?island";
</script>
