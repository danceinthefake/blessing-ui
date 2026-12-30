---
title: Blok
---

# Blok

Pilih satu layar untuk dicoba dengan data contoh. Kamu bisa memeriksa berkasnya dan menyalin kode sumber ke proyekmu.

<BlockCatalog />

## Sesuaikan blok dengan kebutuhanmu

[Pasang Blessing UI](/id/guide/install) terlebih dahulu. Misalnya, untuk mengirim catatan jam kerja mingguan agar diperiksa, coba [Lembar waktu](/id/blocks/timesheet). Salin blok itu dengan perintah berikut.

```sh
npx blessing-ui add timesheet
```

Buka `src/features/timesheet/` atau `src/lib/features/timesheet/` jika kamu memakai SvelteKit. Tampilkan `index.svelte` di halamanmu. Ikuti perubahan data di `useTimesheet.svelte.ts` dan perhitungan jam kerja di `domain.ts`. Saat siap memakai data sendiri, hubungkan `api.ts` ke layananmu.

Blok kecil menyimpan data langsung di tampilan. Blok yang lebih besar bisa membagi tampilan ke dalam `parts/`. [Situs lengkap](/id/blocks/site) menggabungkan enam bagian. Perintahnya juga menyalin folder keenam bagian itu.

Lihat [jenis situs](/id/design/site-types) untuk cara lain memadukan komponen.
