---
title: Penyelesaian pesanan
aside: false
---

# Penyelesaian pesanan

<p class="bless-lead">Pilih waktu pengiriman dan periksa pesanan sebelum membayar.</p>

<BlockDemo :frame="/id/blocks/checkout-frame" />

Lengkapi alamat, waktu pengiriman, lalu data kartu contoh. Tiap langkah menunjukkan isian yang masih kurang. Periksa kode diskon dan jumlah akhir di ringkasan pesanan.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/checkout/` atau `src/lib/features/checkout/` jika memakai SvelteKit.

```sh
npx blessing-ui add checkout
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
