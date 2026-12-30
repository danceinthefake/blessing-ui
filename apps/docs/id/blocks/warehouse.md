---
title: Gudang
aside: false
---

# Gudang

<p class="bless-lead">Bandingkan jumlah stok dengan batas pemesanan ulang.</p>

<BlockDemo :frame="/id/blocks/warehouse-frame" />

Siapkan barang untuk pesanan yang sudah dibayar dan catat barang masuk dengan kode batang. Stok berkurang saat pesanan dikirim. Barang yang menipis digabungkan dalam satu pesanan ke pemasok.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/warehouse/` atau `src/lib/features/warehouse/` jika memakai SvelteKit.

```sh
npx blessing-ui add warehouse
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
