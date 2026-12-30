---
title: Status layanan
aside: false
---

# Status layanan

<p class="bless-lead">Telusuri gangguan layanan melalui riwayat insiden.</p>

<BlockDemo :frame="/id/blocks/status-frame" />

Periksa ketersediaan setiap bagian layanan selama 30 hari. Insiden yang belum selesai menentukan status bagian yang terdampak. Pembaca bisa berlangganan kabar terbaru lewat email.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/status/` atau `src/lib/features/status/` jika memakai SvelteKit.

```sh
npx blessing-ui add status
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
