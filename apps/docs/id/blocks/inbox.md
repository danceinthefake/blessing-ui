---
title: Kotak masuk
aside: false
---

# Kotak masuk

<p class="bless-lead">Buka pesan yang belum dibaca dan perhatikan tandanya.</p>

<BlockDemo :frame="/id/blocks/inbox-frame" />

Kamu bisa mengurungkan pengarsipan atau penghapusan. Saat membalas semua, tiap penerima tercantum sekali dan namamu sendiri dikecualikan. Di ponsel, gunakan tombol kembali untuk melihat daftar pesan.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/inbox/` atau `src/lib/features/inbox/` jika memakai SvelteKit.

```sh
npx blessing-ui add inbox
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
