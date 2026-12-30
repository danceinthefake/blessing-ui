# Suasana & mode gelap

Coba Senja di menu Tampilan lalu beralih ke Malam. Saat pertama kali dibuka, situs ini memakai Siang. Aplikasi Anda mengikuti sistem sampai Anda memilih suasana.

Atur `data-theme` di `<html>` untuk mengganti pilihan `prefers-color-scheme`.

```html
<html data-theme="golden"></html>
<html data-theme="dark"></html>
```

`data-theme="light"` memaksa Daylight bahkan di sistem operasi gelap. Library juga mengatur `color-scheme`, sehingga kontrol bawaan, scrollbar, dan isian formulir mengikuti suasana.

Blessing UI memiliki tiga suasana waktu: **Daylight** (kertas porselen hangat `#F6F1EE`, permukaan `#FFFEFD`, dan tinta `#231F25`), **Senja** (`data-theme="golden"`, kertas amber hangat `#F6E7D4` dan permukaan `#FFF9F1`), dan **Night** (`data-theme="dark"`, langit kobalt berbintang `#111525`, permukaan indigo `#1C2136`, dengan tepi atas tipis di permukaan terangkat). Di Night, isian warna aksen tetap sama sementara warna teksnya (juga danger dan info) menjadi lebih terang agar kontras terjaga, dan `--bless-font-weight-thin` berubah dari 100 menjadi 300. Daftar lengkap perubahannya ada di [Token → Yang dibalik](/id/guide/tokens#what-flips-what-swaps).

<Demo title="Kontrolnya">
  <ThemeToggleBasic />
  <template #code>

<<< ../../demos/ThemeToggleBasic.svelte

  </template>
</Demo>

`BlessThemeToggle` adalah kontrol yang siap pakai. Di situs ini, buka **Tampilan** lalu pilih **Suasana**. Secara bawaan ia satu tombol matahari/bulan. Pakai `mode="group"` untuk pilihan Terang, Sistem, Senja, dan Gelap.

## `useTheme()`

```ts
import { useTheme } from "blessing-ui";
const mood = useTheme(); // mood.theme, mood.isDark, mood.set(), mood.toggle()
// theme: "light" | "dark" | "golden" | "system" — persisted in localStorage("bless-theme")
```

`toggle()` berpindah ke kebalikan dari yang sedang _tampil_. Dari `system` di sistem operasi yang gelap, ia pindah ke `light`, sehingga klik pertama selalu mengubah sesuatu. `set("golden")` memilih Senja, dan `set("system")` mengembalikan kendali ke sistem operasi.

## Tanpa kedipan saat dimuat {#no-flash-on-load}
`useTheme()` menerapkan pilihan yang tersimpan setelah aplikasi terpasang (setelah hidrasi, agar markup dari server tetap cocok). Atur atributnya sebelum halaman digambar dengan skrip inline di `<head>`:

```html
<script>
  try {
    const t = localStorage.getItem("bless-theme");
    if (t === "dark" || t === "light" || t === "golden") document.documentElement.dataset.theme = t;
    const p = localStorage.getItem("bless-palette");
    if (p) document.documentElement.dataset.palette = p;
  } catch {}
</script>
```

SvelteKit: taruh skrip itu di `<head>` pada `src/app.html`. Tidak perlu yang lain. Anda tidak perlu membungkus komponen dengan `BlessClientOnly` untuk tema. Hanya atribut `aria-pressed` pada tombol tema yang menunggu klien, sehingga library mengaturnya setelah hidrasi.

## Mengganti palet gelap

Definisikan ulang token di kedua selector yang dipakai `tokens.css`: yang dipaksa dan yang mengikuti sistem operasi. Muat penggantinya **setelah** `tokens.css`:

```css
:root[data-theme="dark"] {
  --bless-color-surface: #1c1e22;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bless-color-surface: #1c1e22;
  }
}
```

<script setup>
import ThemeToggleBasic from "../../demos/ThemeToggleBasic.svelte?island";
</script>
