<div class="expression-guide">

# Ekspresi

Tandai bab ini sudah dibaca. Ubah ekspresinya, lalu urungkan.

**Pratinjau.** Pengaturan ini belum tersedia di blessing-ui 0.16.0.

<ExpressionLab lang="id" />

## Ikuti pilihan sebelumnya

Pilih Composition untuk bagian ini, lalu Dialogue untuk tombol saja.

Aplikasi mengikuti menu **Tampilan**. Bab ini mengikuti pilihan aplikasi sampai Anda memilih ekspresi untuk bagian ini. Tombol mengikuti pilihan bab. Pilih **Ikuti** untuk kembali mengikuti pengaturan sebelumnya. Alamat halaman menyimpan pilihan khusus Anda. Mengatur ulang tampilan tidak mengubah status baca.

- **Continuity** menandai tindakan dengan titik yang bergerak. Ini pilihan bawaan.
- **Composition** membingkai hasil dari dua sisi.
- **Dialogue** memberi tanda di satu sisi, lalu membalasnya di sisi lain.
- **Narration** menarik garis di bawah teks.

Coba ubah palet atau suasana di menu Tampilan. Ekspresi yang dipilih tetap berlaku.

## Atur satu bagian

Di API pratinjau, panggil `provideExpression` saat menginisialisasi komponen Svelte di tingkat aplikasi atau bagian. Gunakan fungsi untuk membaca pengaturan yang reaktif. Panggil `useExpression()`, lalu jalankan fungsi yang dikembalikannya di markup atau nilai turunan. Prop `expression` pada komponen hanya berlaku untuk komponen itu.

Pilih **Nonaktif** untuk gerak bagian dan **Aktif** untuk gerak tombol, lalu pindahkan fokus ke tombol. Pengaturan `expressionMotion` diwariskan secara terpisah. Kosongkan salah satu opsi agar mengikuti induknya. Jika sistem mengurangi gerak, animasi tetap dinonaktifkan. Hasilnya selalu langsung terlihat.

Coba [tombol versi 0.16.0](/id/components/button) tanpa pengaturan ini.

[Pelajari pengaturan gerak](/id/guide/motion)

</div>
