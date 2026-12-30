---
title: Gestur
---

# Gestur

Seret kotak, lalu fokuskan dan tekan tombol panah. Setiap tekanan menggesernya delapan piksel. Keempat fungsi ini menerima getter elemen dan menangani mouse, sentuhan, serta pena di browser.

<Demo title="Keempatnya">
  <GesturesBasic />
  <template #code>

<<< ../../demos/GesturesBasic.svelte

  </template>
</Demo>

```svelte
<script lang="ts">
  import { usePan, useSwipe, useLongPress, useTouchRepeat } from "blessing-ui";

  let el = $state<HTMLElement>();

  usePan(() => el, ({ dx, dy, phase, event }) => {}, { pointerTypes: ["touch"] });
  // dx/dy from the press point; phase: start | move | end | cancel; pointer capture is taken
  // pointerTypes: ["touch"] to ignore mouse and pen

  const swipe = useSwipe(() => el, (dir, pan) => {}, { threshold: 40, axis: "both" });
  // fires once, on release, when the dominant-axis distance exceeds threshold, not during the drag
  // swipe.direction: "left" | "right" | "up" | "down" | undefined

  const hold = useLongPress(() => el, (event) => {}, { ms: 500, tolerance: 8 });
  // fires after ms held; cancelled if the pointer moves more than tolerance px
  // hold.pressing: boolean

  useTouchRepeat(() => el, () => {}, { delay: 400, interval: 100 });
  // fires on press, again after delay, then every interval while held: the ± stepper
</script>

<div bind:this={el} style="touch-action: none">…</div>
```

`BlessSlideItem`, `BlessTabPanels`, `BlessPullToRefresh`, `BlessInputNumber`, dan usap tepi di `BlessLayout` memakai rune ini. Getter-nya harus mengembalikan elemen DOM. `bind:this` pada komponen Bless memberikan instance komponen, bukan elemen. Bungkus komponen dengan `<span>` (seperti di demo) dan ikat elemen itu.

## `touch-action`

Browser menggulir saat disentuh kecuali Anda melarangnya, dan ia memutuskan sebelum handler Anda berjalan. Atur `touch-action` pada elemen, agar keduanya tidak berebut:

- `pan-y`: Anda mengambil gerakan mendatar, dan halaman tetap bisa digulir tegak (bilah usap, carousel)
- `pan-x`: kebalikannya (pegangan laci tegak)
- `none`: Anda mengambil semuanya (pelat yang bisa diseret, bantalan tanda tangan)

Lupa mengatur ini adalah alasan umum gestur "bisa dengan mouse tetapi tidak di ponsel".

## Jangan jadi satu-satunya cara {#never-the-only-way}
Gestur adalah jalan pintas, bukan kontrolnya. Usap-untuk-hapus juga memerlukan tombol hapus yang terlihat (`BlessSlideItem` menampilkan aksinya saat diketuk). Menu tekan-lama memerlukan tombol yang membuka menu yang sama. Nilai yang diatur dengan menggeser memerlukan isian atau tombol panah. Pengguna keyboard dan teknologi bantu tidak pernah melihat gestur.

## Berikutnya

Pembantu platform yang bukan gestur (ukuran, layar penuh, visibilitas, gulir, dan loading bar) ada di [Rune browser](/id/guide/browser).

<script setup>
import GesturesBasic from "../../demos/GesturesBasic.svelte?island";
</script>
