---
title: Menerjemahkan library
---

# Menerjemahkan library

Terjemahkan tombol Salin beserta konfirmasinya. Berikan paket label ke `provideLabels` sekali saja. Komponen di bawahnya memakai terjemahan itu, termasuk untuk pengumuman pembaca layar.

```ts
import { provideLabels } from "blessing-ui";

// in the script of your root component
provideLabels({
  BlessCopyButton: { copy: "Copiar", copied: "Copiado" },
  BlessPoll: { vote: "Votar", votes: (n) => `${n} votos` },
});
```

Untuk seluruh aplikasi, panggil di layout akar, misalnya `src/routes/+layout.svelte` di SvelteKit.

<Demo title="Ganti bahasa">
  <LabelsSwitch />
  <template #code>

<<< ../../demos/LabelsSwitch.svelte

  </template>
</Demo>

## Bahasa Indonesia

Library menyertakan satu paket lengkap: `labelsId`, dalam bahasa Indonesia. Paket ini menerjemahkan pesan bawaan komponen yang mendukung paket label.

```ts
import { labelsId, provideLabels } from "blessing-ui";

provideLabels(labelsId);
```

Untuk mengganti beberapa kata, sebarkan paketnya lalu ganti kata itu: `{ ...labelsId, BlessPoll: { ...labelsId.BlessPoll, vote: "Coblos" } }`.

Untuk menulis paket lengkap untuk bahasa lain, beri paket Anda tipe `BlessLabelsFull`. Pemeriksaan tipe lalu memberi tahu setiap kata yang belum ada, juga ketika versi baru library menambah kata.

## Cara kerjanya

Paket memetakan nama komponen ke pesan bawaannya. Lihat daftar kunci di `BlessLabelsFull` dan tabel API komponen untuk mengetahui prop yang bisa mengganti pesan tersebut. Pesan yang memuat angka atau nama adalah fungsi dari angka atau nama itu, sehingga bentuk jamak bisa mengikuti aturan bahasa Anda.

Untuk setiap kata, komponen memilih sumber pertama yang memilikinya:

1. Prop yang Anda berikan langsung ke komponen, seperti `labels` atau `ruleState`.
2. Paket label.
3. Kata bawaan dalam bahasa Inggris.

Anda bisa mencampurnya. Pakai paket untuk seluruh aplikasi, dan prop `labels` untuk satu tempat yang memerlukan kata lain.

## Ganti bahasa saat aplikasi berjalan

Berikan getter, dan kata-katanya berubah saat state yang dibacanya berubah. Demo di atas memberikan `() => packs[lang]`, dan `lang` adalah `$state`. Library i18n Anda bisa membangun paket dari file pesannya. Library tidak memuat bahasa sendiri. Selain `labelsId`, library tidak menyertakan terjemahan.

## Pratinjau dan versi 0.17.0 {#preview}

Coba tambahkan `!` pada contoh [PasswordInput](../components/password-input). Indikator berubah dari “Cukup” menjadi “Kuat”. Pada versi npm 0.17.0, indikator bawaan masih memakai bahasa Inggris. Untuk [PasswordMeter](../components/password-meter) terpisah, atur `labels`, `rules`, dan `ruleState` secara langsung.

Pratinjau memakai paket label yang juga menerjemahkan indikator, jumlah item tersembunyi di [JsonViewer](../components/json-viewer), serta ringkasan dan tombol di [Diff](../components/diff). Kode contoh bisa dijalankan dengan 0.17.0, tetapi sebagian pesan masih muncul dalam bahasa Inggris pada versi itu.

## Yang tidak dicakup paket

Berikan nilai berikut secara terpisah.

- Prop yang menamai satu hal, seperti `label`, `placeholder`, dan `emptyText`. Anda memberikannya di setiap komponen.
- Tanggal, angka, dan zona waktu. Semuanya memakai `Intl` dengan prop `locale`, atau bahasa browser.

Arah teks juga terpisah. Atur `dir` dan `lang` di `<html>`, seperti yang ditunjukkan [panduan kanan-ke-kiri](/id/guide/rtl).

<script setup>
import LabelsSwitch from "../../demos/LabelsSwitch.svelte?island";
</script>
