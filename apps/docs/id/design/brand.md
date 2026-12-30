# Merek

**Told like a Story**<br>
**For Everyone**

Dalam [cerita kami](./story), seorang penulis menemukan kesalahan sesaat setelah mengirim satu bab. Dalam beberapa detik berikutnya, ia akan tahu apakah aplikasi ini bisa membantunya. Masih bisakah ia memperbaikinya? Apakah editor akan membaca versi yang salah?

## Told like a Story

Semboyan utama kami berlaku sejak awal untuk **setiap komponen, blok, dan halaman dokumentasi**. Beri pengguna alasan untuk bertindak, tunjukkan apa yang berubah, lalu perjelas pilihan berikutnya. Satu interaksi kecil bisa menyampaikan cerita yang utuh.

- **Komponen.** “Kirim untuk ditinjau” berubah menjadi “Mengirim…” Jika koneksi terputus, simpan draf dan beri tahu pengguna, “Draf tersimpan di perangkat ini. Coba kirim lagi.”
- **Blok.** Tampilkan versi yang diterima editor. Sediakan “Tarik kembali draf” selama masih memungkinkan. Setelah editor mulai membaca, jelaskan cara mengirim koreksi.
- **Dokumentasi.** Ajak pembaca mencoba menarik kembali draf. Lalu ajak mereka mencoba lagi setelah peninjauan dimulai. Perbedaan hasilnya menjelaskan kapan setiap tindakan bisa digunakan.

### Enam pertanyaan sebelum desain selesai

[Enam benang filosofis](./) membantu kita melihat satu momen dari berbagai sisi. Gunakan pertanyaan ini saat meninjau desain. Penulis cukup melihat jawaban yang ia perlukan saat itu.

| Benang | Pertanyaan tentang peninjauan |
| --- | --- |
| Seni dan cinta | Bisakah editor mengkritik sebuah bagian sambil tetap menghargai penulisnya? |
| Arketipe dan keaslian | Bisakah penulis satu bab menjadi peninjau bab lain? |
| Kemungkinan dan komitmen | Sebelum mengirim, apakah penulis tahu kapan draf tidak bisa ditarik lagi? |
| Penikmat yang menjadi pencipta | Bisakah pembaca mengubah komentar menjadi usulan suntingan yang bisa dicoba penulis? |
| Rasa memiliki dan hak bersuara | Bisakah penulis menerima atau menolak suntingan itu serta menjaga kerahasiaan catatan pribadinya? |
| Perbandingan dan harga diri | Bisakah penulis melihat kemajuan tulisannya tanpa harus masuk daftar peringkat penulis? |

## For Everyone

Semboyan kedua kami mengajak kita mencoba desain yang sama dalam keseharian orang lain. Di daftar penggajian, tempatkan koreksi jam kerja dan tenggat persetujuan agar mudah ditemukan manajer. Di kalender keluarga, tampilkan tanggal dan nama hari agar anak bisa mengetahui hari pilihan bersama meski warnanya tampak serupa.

Gunakan istilah yang akrab bagi pengguna. Pastikan mereka bisa menyelesaikan tugas dengan papan ketik dan tetap memahami setiap perubahan saat gerakan dikurangi.

## Satu identitas, empat Expression

**Expression** menentukan cara menyajikan sebuah momen. [Coba keempat Expression](../guide/expressions) pada bab yang sama. Contoh berikut menunjukkan pengaruhnya pada rancangan balasan editor. Saat Expression berganti, isi dan keputusan penulis tetap sama.

| Expression | Sumber inspirasi | Saat editor menanggapi |
| --- | --- | --- |
| Continuity | Anime | Pertahankan bab di layar saat status berubah dari “Sedang ditinjau” menjadi “Perlu revisi”. |
| Composition | Manga | Tampilkan teks asli dan usulan suntingan berdampingan. |
| Dialogue | Novel visual | Sandingkan pertanyaan editor dengan pilihan jawaban penulis. |
| Narration | Novel ringan | Awali revisi dengan satu kalimat tentang perubahan sejak draf sebelumnya. |

Setiap Expression membawa kedua semboyan dan keenam benang. Warna dipilih secara terpisah. **Merah muda Megumi adalah warna bawaan.** Enam [palet](../guide/palettes) kami adalah Megumi, Utaha, Izumi, Michiru, Eriri, dan Tomoya.

## Enam unsur

| Unsur      | Nilai                                                                                                                                                                                                                    | Tempat Anda melihatnya                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| Nama       | **Blessing**. Nama ini mengacu pada sebuah lingkaran perangkat lunak fiksi (lihat [cerita](./story))                                                                                                                     | wordmark, nama paket                                                                                |
| Suasana    | tiga waktu dalam sehari: **Daylight** (porselen hangat `#F6F1EE`, tinta `#241F26`), **Senja** (`data-theme="golden"`, `#F6E7D4`), dan **Night** (`data-theme="dark"`, biru kobalt berbintang `#111525`). Satu aksen dari enam [palet](../guide/palettes) | kertas halaman, lembar terangkat, seni pita langit hero, hal terpilih, dan fokus |
| Geometri   | sudut lembut tenang (`--bless-radius: 14px` untuk kartu, pil bulat `999px` tanpa miring untuk tombol, switch, chip, dan lencana, serta garis bawah datar `0px` untuk isian). Kemiringan −10° (`--bless-lean`) khusus untuk label merek persegi, eyecatch, dan pelat nama pembicara | setiap kartu, tombol, isian, label, dan setiap kelopak logo |
| Huruf      | tiga suara: sans UI (`Plus Jakarta Sans` / `Inter`), serif editorial (`--bless-font-serif`, `Newsreader` / `Georgia`) untuk judul hero, `BlessNovelBox`, dan bacaan panjang, serta monospace tabular (`--bless-font-mono`). Huruf kalimat di mana-mana | teks isi, label, judul, dialog, stempel waktu, watermark miring halus |
| Elevasi    | "Cahaya, bukan garis": kartu `surface` terangkat tanpa garis tepi dengan bayangan hangat (`--bless-shadow-sm`, `--bless-shadow-plate`, `--bless-shadow-art`) dan tepi atas terang (`--bless-edge`). Aksen khusus untuk pilihan dan fokus | popover, menu, tooltip, toast, modal, sheet, kartu, dan rak sampul |
| Suara      | bingkai hero dua mode (media penuh saat ada sampul; pita langit *Fine* dengan kelopak netral bertakik dan chip peran bergaris tipis bila tanpa foto) serta `BlessNovelBox` berkaca buram dengan medalion potret/logo opsional dan ikon bawaan (`BlessIcon`) | hero halaman depan, halaman pembuka, kotak dialog, dan kontrol |

## Logo {#mark}

Lima kelopak berbentuk tetes mengelilingi ruang kosong di tengah. Ujung runcingnya mengarah ke dalam. Setiap kelopak miring −10° dan memakai satu warna palet. Warna keenam, nila Tomoya, mewakili pendiri kelompok yang [mengilhami nama kami](./story). Tempatnya di tengah kami biarkan kosong.

<div style="display:flex;align-items:center;gap:24px;margin:16px 0 8px">
  <img src="/logo.svg" width="96" height="96" alt="">
  <img src="/logo.svg" width="48" height="48" alt="">
  <img src="/logo.svg" width="24" height="24" alt="">
  <img src="/logo.svg" width="16" height="16" alt="">
</div>

| File                              | Pemakaian                                                                                                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`logo.svg`](/logo.svg)           | latar apa pun: kelima warnanya terbaca di latar terang dan gelap                                                                                  |
| [`logo-mono.svg`](/logo-mono.svg) | satu warna untuk footer dan cetak. Jika Anda menyisipkannya di halaman yang memakai token, kelopak atasnya mengambil aksen (tinta, satu terpilih) |
| [`favicon.svg`](/favicon.svg)     | ikon tab                                                                                                                                          |
| [`og.png`](/og.png)               | kartu media sosial 1200×630, disusun dari sistem (di bawah). Buat ulang dengan `pnpm docs:shots`                                                  |

<img src="/og.png" alt="Kartu OG: logo, wordmark, tagline, tangkapan layar berbingkai browser di atas pelat, watermark di belakangnya" style="border: var(--bless-border-width) solid var(--bless-color-border); margin: 8px 0 24px">

### Jangan

<div class="brand-dont">
  <figure><img src="/logo.svg" alt="" style="transform: skewX(10deg)"><figcaption>mengubah kemiringan</figcaption></figure>
  <figure><img src="/logo.svg" alt="" style="filter: hue-rotate(150deg)"><figcaption>mewarnai ulang</figcaption></figure>
  <figure><img src="/logo.svg" alt="" style="transform: rotate(36deg)"><figcaption>memutar</figcaption></figure>
  <figure><span class="brand-dont__centre"><img src="/logo.svg" alt=""><i></i></span><figcaption>menambah pusat</figcaption></figure>
</div>

## Wordmark

Tulis `Blessing` dengan huruf sans yang tipis untuk tampilan besar. Tambahkan label `UI` berwarna tinta dengan kemiringan −10°. Huruf di dalam label tetap tegak.

<p class="brand-wordmark">Blessing <span class="brand-wordmark__ui"><span>UI</span></span></p>

## Aturan

- Pertahankan kemiringan dan kelimanya. Jangan meluruskan, memberi garis tepi, atau mengubah jarak kelopak. Jangan mengganti bentuk tetes dengan lingkaran atau pelat. Jangan mengisi bagian tengah.
- Pakai satu aksen di UI. Logo adalah satu-satunya tempat kelima warna palet berada bersama. Jangan pernah mewarnai ulang sebuah kelopak.
- Ruang kosong = setengah panjang kelopak di semua sisi.
- Ukuran minimal 16px.
- Tulis wordmark hanya dengan ketebalan 100 atau 300. Jangan beri jarak antarhuruf.

<style>
.brand-wordmark {
  margin: 16px 0;
  font-family: var(--bless-font-sans);
  font-size: 56px;
  font-weight: var(--bless-font-weight-thin);
  letter-spacing: var(--bless-tracking-tight);
  line-height: var(--bless-leading-none);
}
.brand-wordmark__ui {
  display: inline-block;
  position: relative;
  top: -0.15em;
  padding: var(--bless-space-2) var(--bless-space-3);
  border-radius: var(--bless-radius-plate);
  background: var(--bless-color-text);
  color: var(--bless-color-on-text);
  font-size: 18px;
  font-weight: var(--bless-font-weight-bold);
  letter-spacing: var(--bless-tracking-wider);
  vertical-align: middle;
  transform: skewX(var(--bless-lean));
}
.brand-wordmark__ui > span {
  display: inline-block;
  transform: skewX(calc(-1 * var(--bless-lean)));
}
.brand-dont {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  margin: 8px 0 24px;
}
.brand-dont figure {
  margin: 0;
  text-align: center;
  position: relative;
}
.brand-dont img {
  width: 64px;
  height: 64px;
  display: block;
  margin: 0 auto 6px;
}
.brand-dont figure::before {
  content: "";
  position: absolute;
  left: 4px;
  right: 4px;
  top: 32px;
  height: 2px;
  background: var(--bless-color-danger);
  transform: rotate(-30deg);
}
.brand-dont figcaption {
  font-size: var(--bless-text-xs);
  color: var(--bless-color-text-muted);
}
.brand-dont__centre {
  position: relative;
  display: block;
}
.brand-dont__centre i {
  position: absolute;
  left: 50%;
  top: 32px;
  width: 10px;
  height: 7px;
  margin: -3px 0 0 -5px;
  background: #5870f8;
  transform: skewX(var(--bless-lean));
}
</style>
