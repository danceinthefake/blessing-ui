---
title: Animasi saat menggulir
---

# Animasi saat menggulir

<p class="bless-lead"><code>useAnimateOnScroll()</code> mengembalikan nilai <code>visible</code> yang berubah tepat saat elemen masuk ke viewport. Transisinya Anda yang menentukan.</p>

<Demo title="Dasar">
  <AnimateOnScrollBasic />
  <template #code>

<<< ../../demos/AnimateOnScrollBasic.svelte

  </template>
</Demo>

```ts
const reveal = useAnimateOnScroll(() => el, { threshold: 0.15, once: true });
// () => el: the element to watch
// threshold: number    default 0.15 (fraction in view before it counts)
// rootMargin: string   IntersectionObserver margin, e.g. "0px 0px -10% 0px"
// once: boolean        default true; false flips back when it leaves
// reveal.visible: boolean
```

Action `animateOnScroll` melakukan hal yang sama tanpa variabel. Action ini mengatur `data-visible="true"` pada elemen.

```svelte
<section use:animateOnScroll={{ once: true }}>…</section>
```

Polanya seperti di atas. Ikat `visible` ke atribut `data-visible` (atau kelas) dan taruh transisinya di CSS. Rune ini tidak pernah menyentuh gaya. Taruh keadaan tersembunyi di dalam `@media (scripting: enabled)`, seperti di demo. Halaman hasil render server dikirim dengan `visible` bernilai false. Tanpa skrip, atau sebelum skrip dimuat, konten yang disembunyikan CSS biasa tidak akan pernah muncul. Gerakan tidak boleh menjadi satu-satunya cara untuk melihat sesuatu. Untuk sebuah daftar, panggil rune sekali per item, atau pasang action `animateOnScroll` di setiap item. Atau amati daftarnya dan beri jeda pada anak-anaknya dengan `transition-delay: calc(var(--i) * 60ms)`.

Kemunculan yang baik di sistem ini memakai opacity, `--bless-ease-out`, `--bless-duration-slower`, dan perpindahan paling banyak beberapa piksel. Kemunculan memudar. Hanya perubahan keadaan yang bergerak. Dengan `prefers-reduced-motion: reduce`, rune mengatur `visible` ke `true` saat terpasang dan tidak pernah membuat observer, sehingga konten langsung muncul. Durasi di sana sudah `0s`, jadi transisi CSS biasa tidak perlu penanganan tambahan. Tanpa `IntersectionObserver`, `visible` juga langsung `true`.

Utamakan `once` (bawaan). Dengan `once: false`, elemen tersembunyi lagi saat keluar dan memudar masuk lagi saat kembali. Pakai ini hanya jika keluar memang berarti sesuatu. Jika tidak, halaman berubah menjadi tontonan.

<script setup>
import AnimateOnScrollBasic from "../../demos/AnimateOnScrollBasic.svelte?island";
</script>
