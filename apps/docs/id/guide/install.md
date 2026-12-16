# Instalasi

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

```svelte
<script lang="ts">
  import { BlessButton, BlessSection } from "blessing-ui";
</script>

<BlessSection title="News">
  <BlessButton>More</BlessButton>
</BlessSection>
```

Itu saja. Setiap komponen adalah export ESM bernama dengan stylesheet-nya sendiri, sehingga bundler hanya mengambil yang Anda impor. Satu tombol saja sekitar 1,5 KB JS dan 1 KB CSS setelah gzip, ditambah sekitar 2 KB token sekali saja. [Ukuran bundle](./sizes) menunjukkan biaya setiap komponen. Entri paket mengimpor `tokens.css`, sehingga custom property `--bless-*` sudah ada begitu Anda mengimpor apa pun dari library. Bundler mematuhi field `sideEffects` dari paket. Semua bundler saat ini mematuhinya.

Jika Anda memakai Vue, instal `blessing-ui@^0.14`. Mulai 0.15, paket ini hanya untuk Svelte 5.

Untuk memuat semua gaya di awal, misalnya tanpa bundler atau lewat CDN, impor stylesheet lengkap sekali:

```ts
import "blessing-ui/style.css"; // tokens + every component's styles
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
