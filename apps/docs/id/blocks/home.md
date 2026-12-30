---
title: Rumah pintar
aside: false
---

# Rumah pintar

<p class="bless-lead">Pilih suasana untuk melihat perangkat mana yang berubah bersamaan.</p>

<BlockDemo :frame="/id/blocks/home-frame" />

Buka ruangan dari denah untuk memeriksa perangkat, suhu, dan baterai. Posisi sakelar tiap perangkat mengikuti suasana yang kamu pilih.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/home/` atau `src/lib/features/home/` jika memakai SvelteKit.

```sh
npx blessing-ui add home
```

Tampilkan `index.svelte` di halamanmu. Hubungkan `api.ts` ke layananmu untuk mengganti data contoh.
