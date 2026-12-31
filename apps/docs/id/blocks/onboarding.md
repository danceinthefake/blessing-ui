---
title: Penyiapan awal
aside: false
---

# Penyiapan awal

<p class="bless-lead">Beri nama ruang kerja, undang rekan, lalu pilih palet.</p>

<BlockDemo :frame="/id/blocks/onboarding-frame" />

Penanda langkah menunjukkan bagian yang sedang kamu isi. Setelah langkah ketiga, layar terakhir menandai bahwa penyiapan selesai.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/onboarding/` atau `src/lib/features/onboarding/` jika memakai SvelteKit.

```sh
npx blessing-ui add onboarding
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `create()` di `api.ts` ke layananmu. Saat `onfinish` mengirim `form`, tunggu sampai ruang kerja berhasil dibuat sebelum mengarahkan pengguna ke sana.
