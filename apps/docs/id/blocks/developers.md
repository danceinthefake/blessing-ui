---
title: Alat pengembang
aside: false
---

# Alat pengembang

<p class="bless-lead">Buat kunci API contoh lalu periksa apa yang masih terlihat setelah ditutup.</p>

<BlockDemo :frame="/id/blocks/developers-frame" />

Kunci lengkap hanya ditampilkan sekali. Webhook memerlukan alamat HTTPS publik. Kamu bisa mengirim ulang pemberitahuan yang gagal dan memeriksa catatan setiap perubahan.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/developers/` atau `src/lib/features/developers/` jika memakai SvelteKit.

```sh
npx blessing-ui add developers
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
