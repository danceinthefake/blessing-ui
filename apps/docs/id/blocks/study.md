---
title: Kartu belajar
aside: false
---

# Kartu belajar

<p class="bless-lead">Buka jawaban lalu tentukan kapan kartu perlu diulang.</p>

<BlockDemo :frame="/id/blocks/study-frame" />

Dalam sistem Leitner, jawaban benar pada percobaan pertama memindahkan kartu ke kotak berikutnya agar jeda belajar lebih panjang. Jawaban salah mengembalikan kartu ke kotak pertama.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/study/` atau `src/lib/features/study/` jika memakai SvelteKit.

```sh
npx blessing-ui add study
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
