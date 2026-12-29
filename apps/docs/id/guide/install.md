# Instalasi

Jalankan perintah ini di folder proyek Svelte 5.25 atau versi yang lebih baru.

::: code-group

```sh [pnpm]
pnpm add blessing-ui
```

```sh [npm]
npm install blessing-ui
```

```sh [yarn]
yarn add blessing-ui
```

```sh [bun]
bun add blessing-ui
```

:::

<InstallExample lang="id" />

Coba tandai bab ini sebagai sudah dibaca, lalu urungkan. Statusnya kembali seperti semula saat halaman dimuat ulang.

## Tombol pertama Anda {#first-button}

Salin ke `src/App.svelte` atau halaman baru SvelteKit (`+page.svelte`). Saat tombol ditekan, `onclick` mengubah `read`. Svelte memperbarui status dan teks tombol.

<<< ../../demos/FirstButtonId.svelte

[Lihat variasi dan properti Button (bahasa Inggris)](../../components/button)

## Gaya dan ukuran paket {#styles}

Impor bernama seperti `BlessButton` sudah memuat gaya komponen dan token `--bless-*`. Bundler yang mendukung `sideEffects` hanya menyertakan komponen yang Anda impor. Lihat [ukuran bundle](./sizes) untuk rincian tiap komponen.

Untuk Vue, instal `blessing-ui@^0.14`. Mulai versi 0.15, paket ini hanya mendukung Svelte 5.

Jika ingin memuat semua gaya sekaligus, impor stylesheet lengkap satu kali.

```ts
import "blessing-ui/style.css";
```

## Satu file per komponen

Setiap komponen juga punya entri sendiri. Impor komponen dari `blessing-ui/components/<Name>`. Bundler lalu hanya membaca file itu dan gayanya sendiri, dan token dimuat sekali.

```svelte
<script lang="ts">
  import BlessButton from "blessing-ui/components/BlessButton";
</script>
```

Rune juga punya entri sendiri, seperti `blessing-ui/runes/useTheme`. Impor fungsi, key, dan tipe, seperti `provideLabels` dan `provideLink`, dari `blessing-ui` seperti biasa.

## Hanya token

Jika Anda hanya ingin token desain (tanpa komponen), ikuti [bahasa desain](../design/) yang sama: tinta saat diam, kemiringan saat diperhatikan, aksen hanya pada yang terpilih.

```css
@import "blessing-ui/tokens.css";
.tab {
  color: var(--bless-color-text);
  transform: skewX(var(--bless-skew));
}
.tab:hover,
.tab:focus-visible {
  --bless-skew: var(--bless-lean);
}
.tab[aria-selected="true"] {
  background: var(--bless-color-accent);
  color: var(--bless-color-on-accent);
}
```

## Kebutuhan

- Svelte `^5.25`.
- `marked` `^18` adalah peer **opsional**. Hanya `BlessMarkdown` yang memakainya, dan Anda memberikan `lexer`-nya ke komponen, sehingga library tidak pernah memuatnya. Jika Anda tidak memakai Markdown, abaikan peringatan peer.
- `@tiptap/core` `^3` adalah peer **opsional**. Hanya `BlessEditor` yang memakainya. Jika Anda memakai editor, instal paket itu. Jika tidak, abaikan peringatan peer.
- `@unovis/svelte` `^1.8` adalah peer **opsional**. Hanya `BlessChart` yang memakainya. Jika Anda memakai bingkai chart, instal paket itu. Jika tidak, abaikan peringatan peer.
- Browser evergreen. Kebutuhan wajib: Popover API, `<dialog>`, `color-mix()`, CSS nesting. Tidak ada polyfill yang disertakan.
- Fitur progresif menurun dengan tenang jika browser tidak mendukungnya:
  - `field-sizing`: `autogrow` pada Textarea tetap setinggi semula.
  - `appearance: base-select`: `BlessSelect` memberi gaya pada dropdown-nya di Chrome 135 ke atas. Browser lain menampilkan pemilih bawaan, tanpa gaya.
  - `@property`: kemiringan melompat, tidak beranimasi.
  - `:has()`: label checkbox atau switch tidak miring selama input-nya fokus.
- Font tidak disertakan. Lihat [Font](./fonts).

## Dengan router {#with-a-router}

Semua komponen yang merender tautan secara bawaan merender `<a>` biasa. Komponen ini termasuk `BlessSidebarNav`, `BlessButton href`, kartu, item daftar, breadcrumb, paginasi, menu, tab, dan tree. SvelteKit menangani `<a>` biasa sendiri, sehingga di SvelteKit Anda mendapat navigasi di sisi klien dan preload tanpa langkah tambahan.

Untuk memakai komponen tautan Anda sendiri, berikan komponen itu sekali di sebuah layout. Semua komponen di bawah layout itu lalu memakainya untuk path di dalam aplikasi:

```svelte
<!-- +layout.svelte -->
<script lang="ts">
  import { provideLink } from "blessing-ui";
  import AppLink from "$lib/AppLink.svelte";

  let { children } = $props();
  provideLink(AppLink);
</script>

{@render children()}
```

Komponen tautan menerima path sebagai `to`, atribut lain apa adanya, dan isinya sebagai snippet `children`.

Aturannya: `href` yang diawali `/` atau berupa path relatif biasa diteruskan ke komponen tautan sebagai `to`. Selain itu tetap `<a>` bawaan: skema (`https:`, `mailto:`), `//` tanpa protokol, `#hash`, atau `external: true`. Library tidak mengimpor apa pun dari router mana pun.

## Berikutnya

[Mode gelap](./dark-mode) langsung mengikuti sistem operasi. [Palet](./palettes) memilih aksen yang dipakai seluruh library. [Bahasa desain](../design/) menjelaskan mengapa library terlihat dan berperilaku seperti ini.
