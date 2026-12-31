---
title: Tagihan
aside: false
---

# Tagihan

<p class="bless-lead">Cari tagihan yang lewat jatuh tempo dan periksa metode pembayaran.</p>

<BlockDemo :frame="/id/blocks/billing-frame" />

Tagihan yang terlambat muncul di bagian atas bersama pilihan pembayaran. Jika paket baru terlalu kecil, kamu akan melihat berapa pengguna atau berkas yang perlu dikurangi.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/billing/` atau `src/lib/features/billing/` jika memakai SvelteKit.

```sh
npx blessing-ui add billing
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
