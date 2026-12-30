---
title: Pesanan
aside: false
---

# Pesanan

<p class="bless-lead">Buka pesanan untuk memeriksa status dan pilihan pembatalan.</p>

<BlockDemo :frame="/id/blocks/orders-frame" />

Pesanan bisa dibatalkan sebelum dikirim. Dalam contoh ini, barang bisa dikembalikan hingga 30 hari setelah diterima. Pilih beli lagi untuk memasukkan barang yang sama ke keranjang.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/orders/` atau `src/lib/features/orders/` jika memakai SvelteKit.

```sh
npx blessing-ui add orders
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
