---
title: Rekening bank
aside: false
---

# Rekening bank

<p class="bless-lead">Periksa saldo lalu coba transfer dengan data contoh.</p>

<BlockDemo :frame="/id/blocks/bank-frame" />

Bandingkan anggaran bulanan dengan transaksi terbaru. Formulir transfer memeriksa jumlahnya sebelum meminta PIN untuk menyelesaikan simulasi.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/bank/` atau `src/lib/features/bank/` jika memakai SvelteKit.

```sh
npx blessing-ui add bank
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
