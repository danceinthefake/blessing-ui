---
title: Masuk
aside: false
---

# Masuk

<p class="bless-lead">Kirim formulir yang belum lengkap untuk melihat kolom yang perlu diisi.</p>

<BlockDemo :frame="/id/blocks/signin-frame" />

Peramban memeriksa alamat email dan kata sandi. Kamu juga bisa memilih agar akun diingat, membuka tautan pemulihan kata sandi, atau masuk lewat OAuth.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/signin/` atau `src/lib/features/signin/` jika memakai SvelteKit.

```sh
npx blessing-ui add signin
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
