---
title: Tiket pertunjukan
aside: false
---

# Tiket pertunjukan

<p class="bless-lead">Pilih dua kursi berdampingan di peta atau cari pasangan kursi terbaik.</p>

<BlockDemo :frame="/id/blocks/tickets-frame" />

Jika kursi lebih dulu dipesan orang lain, kursi itu dihapus dari pesananmu disertai penjelasan. Setelah pembayaran contoh, setiap kursi mendapat tiket dengan kode.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/tickets/` atau `src/lib/features/tickets/` jika memakai SvelteKit.

```sh
npx blessing-ui add tickets
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
