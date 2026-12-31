---
title: Lembar waktu
aside: false
---

# Lembar waktu

<p class="bless-lead">Periksa jam kerja lalu kirim catatan mingguan kepada Bayu untuk meminta persetujuan.</p>

<BlockDemo :frame="/id/blocks/timesheet-frame" />

Contoh ini memisahkan jam kerja biasa dan lembur serta menampilkan upah sementara. Setelah dikirim, catatan minggu itu terkunci. Bayu masih perlu meninjaunya sebelum menyetujui.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/timesheet/` atau `src/lib/features/timesheet/` jika memakai SvelteKit.

```sh
npx blessing-ui add timesheet
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
