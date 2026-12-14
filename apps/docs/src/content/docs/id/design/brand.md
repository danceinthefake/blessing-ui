---
title: "Merek"
---

Identitas Blessing UI adalah sistem desain itu sendiri. Logonya tidak memerlukan apa pun yang belum dipakai sebuah komponen. [Cerita](/id/design/story/) menjelaskan dari mana sistem ini berasal.

<div style="display:flex;align-items:center;gap:24px;margin:16px 0 8px">
  <img src="/logo.svg" width="96" height="96" alt="">
  <img src="/logo.svg" width="48" height="48" alt="">
  <img src="/logo.svg" width="24" height="24" alt="">
  <img src="/logo.svg" width="16" height="16" alt="">
</div>

## Enam unsur

| Unsur    | Nilai                                                                                                                                                                                                                                                                              | Tempat Anda melihatnya                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Nama     | **Blessing**. Nama ini mengacu pada sebuah lingkaran perangkat lunak fiksi (lihat [cerita](/id/design/story/))                                                                                                                                                                     | wordmark, nama paket                                                             |
| Suasana  | tiga waktu dalam sehari: **Daylight** (porselen hangat `#F6F1EE`, tinta `#241F26`), **Senja** (`data-theme="golden"`, `#F6E7D4`), dan **Night** (`data-theme="dark"`, biru kobalt berbintang `#111525`). Satu aksen dari enam [palet](/id/guide/palettes/)                         | kertas halaman, lembar terangkat, seni pita langit hero, hal terpilih, dan fokus |
| Geometri | sudut lembut tenang (`--bless-radius: 14px` untuk kartu, pil bulat `999px` tanpa miring untuk tombol, switch, chip, dan lencana, serta garis bawah datar `0px` untuk isian). Kemiringan −10° (`--bless-lean`) khusus untuk label merek persegi, eyecatch, dan pelat nama pembicara | setiap kartu, tombol, isian, label, dan setiap kelopak logo                      |
| Huruf    | tiga suara: sans UI (`Plus Jakarta Sans` / `Inter`), serif editorial (`--bless-font-serif`, `Newsreader` / `Georgia`) untuk judul hero, `BlessNovelBox`, dan bacaan panjang, serta monospace tabular (`--bless-font-mono`). Huruf kalimat di mana-mana                             | teks isi, label, judul, dialog, stempel waktu, watermark miring halus            |
| Elevasi  | "Cahaya, bukan garis": kartu `surface` terangkat tanpa garis tepi dengan bayangan hangat (`--bless-shadow-sm`, `--bless-shadow-plate`, `--bless-shadow-art`) dan tepi atas terang (`--bless-edge`). Aksen khusus untuk pilihan dan fokus                                           | popover, menu, tooltip, toast, modal, sheet, kartu, dan rak sampul               |
| Suara    | bingkai hero dua mode (media penuh saat ada sampul; pita langit _Fine_ dengan kelopak netral bertakik dan chip peran bergaris tipis bila tanpa foto) serta `BlessNovelBox` berkaca buram dengan medalion potret/logo opsional dan ikon bawaan (`BlessIcon`)                        | hero halaman depan, halaman pembuka, kotak dialog, dan kontrol                   |

<a id="mark"></a>

## Logo

Bunga yang miring. Lingkaran fiksi yang memberi nama Blessing memakai bunga lima kelopak sebagai logonya, satu kelopak untuk setiap anggota (lihat [cerita](/id/design/story/)). Logo kami menggambarnya ulang dengan bahasa sistem. Ada lima kelopak berbentuk tetes di sekitar bagian tengah yang kosong. Kelopaknya tajam di tengah dan lembut di luar. Setiap kelopak punya kemiringan khas −10°. Bunganya berputar seolah baru tertiup angin. Lima kelopak itu adalah lima dari enam [palet](/id/guide/palettes/). Yang keenam, Tomoya, adalah pendiri lingkaran itu. Tomoya berada di tengah yang dibiarkan kosong oleh logo.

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

Wordmark-nya adalah `Blessing` dalam **Plus Jakarta Sans** tebal (`--bless-font-weight-bold`). `UI` (atau nama aplikasi seperti `ID`, `listen`, `watch`, `read`) mengikutinya dalam label persegi miring −10° berwarna tinta (`--bless-color-text` / `--bless-color-on-text`), agar warna aksen tetap khusus menandai pilihan aktif. Wordmark dibangun dari token—tidak dikirim sebagai gambar. Navigasi situs memakai `siteTitle` dan CSS dengan resep yang sama.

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
