---
title: Percakapan
aside: false
---

# Percakapan

<p class="bless-lead">Kirim pesan dan ikuti balasannya di akhir percakapan.</p>

<BlockDemo :frame="/id/blocks/chat-frame" />

Tekan Enter untuk mengirim setelah selesai menyusun teks. Saat kamu masih memilih karakter dengan metode input, Enter menyelesaikan pilihan itu. Penanda mengetik muncul selagi kamu menunggu balasan.

## Pakai di aplikasi {#into-your-app}

Salin kode sumber ke `src/features/chat/` atau `src/lib/features/chat/` jika memakai SvelteKit.

```sh
npx blessing-ui add chat
```

Tampilkan `index.svelte` di halamanmu. Pesan tersimpan di `useChat.svelte.ts`. Di `api.ts`, hubungkan `history()` dan `send()` ke layanan pesanmu untuk memuat percakapan dan menerima balasan.
