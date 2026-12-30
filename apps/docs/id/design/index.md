---
title: Bahasa desain
---

# Bahasa desain

Seorang penulis menyimpan draf, tetapi balasannya kepada editor gagal terkirim. Apa yang perlu terlihat?

> **Draf tersimpan. Balasan gagal terkirim.**<br>
> Kirim ulang balasan

[Pelajari interaksinya](#cara-kami-merancang-interaksi) atau [coba aturannya](#aturan).

## Jelajahi desain {#isi-lain-volume-ini}

<ChapterCards :items="[
  { title: 'Merek', text: 'Logo, wordmark, dan unsur yang dipakai setiap bagian.', link: '/id/design/brand' },
  { title: 'Cerita', text: 'Dari mana tampilan ini berasal, dan apa yang kami tambahkan.', link: '/id/design/story' },
  { title: 'Jenis situs', text: '18 jenis situs, dan bagian yang melayani tiap jenis.', link: '/id/design/site-types' },
  { title: 'Kredit', text: 'Sumber, standar, dan alat yang kami pakai.', link: '/id/design/credits' },
]" />

## Cara kami merancang interaksi

Blessing UI memiliki satu bahasa desain. Untuk setiap komponen, blok, dan contoh dokumentasi, kami mengajukan tiga pertanyaan.

- **Manuscript** menanyakan apa yang perlu dipahami pengguna. Drafnya sudah aman.
- **Threshold** menanyakan apa yang bisa diputuskan pengguna. “Kirim ulang balasan” hanya mengirim balasan.
- **Exchange** menanyakan tanggapan apa yang dibutuhkan pengguna. Penulis perlu tahu apakah editor sudah menerima keputusannya.

Tujuan interaksi menentukan prinsip yang diutamakan. Threshold memimpin saat dialog meminta izin. Exchange memimpin saat dialog melaporkan kegagalan. Manuscript menjaga agar karya tetap terlihat sepanjang proses.

Kami mengajukan pertanyaan yang sama untuk Continuity, Composition, Dialogue, dan Narration. Setiap [Expression](/id/design/brand) bisa menyajikan momen itu dengan cara berbeda. Pilihan dan akibatnya tetap sama. Tim pustaka menentukan penekanan saat merancang interaksi. Pengembang aplikasi tidak perlu menambahkan pengaturan khusus.

## Enam benang

Blessing UI berangkat dari enam benang yang kami temukan dalam _Saenai Heroine no Sodatekata_ (_Saekano_). Masing-masing hadir dalam kehidupan beberapa tokoh. Keenamnya berlaku untuk semua tema dan palet warna. [Cerita](/id/design/story) menelusuri asalnya. [Merek](/id/design/brand) menunjukkan wujud visualnya.

### 1. Seni dan cinta

Kita bisa jatuh cinta pada sebuah karya sebelum mengenal penciptanya. Meski dihargai sebagai seniman, kita mungkin masih bertanya apakah kita dicintai sebagai pribadi. Terkadang panggilan yang mendekatkan kita justru meminta salah satu dari kita pergi.

### 2. Arketipe dan keaslian

Kadang kita mengenali sosok tokoh utama sebelum mengenal gadis di depan kita. Ia bisa menolak peran itu, menulisnya ulang, atau sangat menginginkannya. Untuk benar-benar mengenalnya, kita perlu membiarkan jawabannya mengubah cara kita memahami cerita itu.

### 3. Kemungkinan dan komitmen

Selama semua akhir masih mungkin, kita masing-masing bisa membayangkan tempat di adegan terakhir. Memilih satu masa depan berarti melepaskan yang lain, termasuk yang pernah kita bayangkan bersama. Sesudahnya muncul pertanyaan yang lebih lirih. Masih bisakah kita hadir dalam hidup satu sama lain, dan sebagai apa?

### 4. Penikmat yang menjadi pencipta

Ada cerita yang terus tinggal dalam benak sampai kita ingin menjawabnya dengan cerita sendiri. Kita mulai mengasah keterampilan saat membayangkan pengalaman pembaca atau pemain berikutnya. Berkarya menjadi tanggung jawab bersama ketika orang lain mengandalkan kita agar bisa mengerjakan bagiannya.

### 5. Rasa memiliki dan hak bersuara

Pengalaman pahit saat orang lain melihat diri kita mengajari kita apa yang perlu disembunyikan. Menjadi bagian dari kelompok berarti punya ruang untuk menjaga hal pribadi dan ikut menentukan urusan bersama. Bahkan ketika orang lain turun tangan membantu, bagian hidup kita yang mereka pegang tetap milik kita.

### 6. Perbandingan dan harga diri

Bakat orang lain bisa membuka mata kita terhadap berbagai kemungkinan sekaligus membuat kita bertanya apa yang masih bisa kita sumbangkan. Kita bisa iri pada orang yang ingin kita jadikan guru. Kadang kita menemukan kemampuan kita sendiri saat membantu orang itu melangkah lebih jauh.

## Aturan

Kontrol terangkat lembut saat penunjuk berada di atasnya. Warna menandai pilihan. Label nama pembicara memakai kemiringan −10°, dan kelompok berbagi satu bingkai.

| Benang                         | Aturan                          | Di dalam library                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------ | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seni dan cinta                 | **Kepedulian di atas tontonan** | Setiap gerakan bisa disela. Gerakan dikurangi berarti instan. Aksi yang merusak lebih memilih urungkan daripada dialog konfirmasi. Kontras mengalahkan tampilan. Orang lebih merasakan aturan ini daripada melihatnya, tetapi ini tetap sebuah aturan.                                                                                                                                                                                                         |
| Arketipe dan keaslian          | **Miring saat diperhatikan**    | Kontrol pil berdiri tegak saat diam dan merespons dengan geser nada aman-AA serta angkat lembut (`--bless-hover-lift`) saat di-hover tanpa memiringkan bentuk pilnya. Kemiringan khas −10° (`--bless-lean`, dicerminkan di RTL) khusus dipakai pada label aplikasi persegi, eyecatch, pelat nama pembicara, dan pelat berkelompok agar tetap terbaca dan khas. Cincin fokus tetap ada, sehingga gerak tidak pernah menjadi satu-satunya tanda. |
| Kemungkinan dan komitmen       | **Warna berarti terpilih**      | Hal yang diam berupa tinta dan garis tepi. Hal yang terpilih (dipilih, aktif, terbuka, ditekan, atau selesai) terisi aksen. Hover tidak pernah menambah warna. Cincin fokus dan tautan tetap memakai aksen, sehingga tetap mudah ditemukan. Letak warna di layar memberi tahu apa yang diputuskan orang itu.                                                                                                                                                   |
| Penikmat yang menjadi pencipta | **Menulis di halaman**          | Isian adalah garis tempat Anda menulis, bukan kotak untuk diisi. Garis aksen tumbuh di bawahnya saat Anda menulis. Membaca berubah menjadi menulis di tempat, jadi pakai [Inplace](/id/components/inplace), bukan formulir edit terpisah.                                                                                                                                                                                                                         |
| Rasa memiliki dan hak bersuara | **Menyatu saat berkelompok**    | Hal yang satu kelompok berbagi satu pelat. ButtonGroup adalah satu garis tepi dan miring sebagai satu. InputGroup adalah satu isian. ToggleGroup juga satu pelat. Rentang tanggal yang terpilih adalah satu pita. Setiap bagian yang sendirian tetap punya tepinya sendiri.                                                                                                                                                                                    |
| Perbandingan dan harga diri    | **Meluap, sekali saja**         | Pertumbuhan tampil sebagai sesuatu yang melampaui bingkainya. Watermark dan judul menggantung melewati bagiannya, dan bilah Progress yang selesai melewati jalurnya. Paling banyak satu hal meluap per layar. Jika lebih banyak yang meluap, tidak ada yang berarti lagi.                                                                                                                                                                                      |

<Demo title="Coba sendiri: hover, tekan, pilih, tulis, selesaikan">
  <DesignRules />
  <template #code>

<<< ../../demos/DesignRules.svelte

  </template>
</Demo>

## Bobot

Setiap aturan memiliki prioritas berbeda. Saat aturan bertentangan, kepentingan pengguna diutamakan.

| Tingkat                     | Aturan                                            | Peran                                                                                                                                                                   |
| --------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mengalahkan semuanya        | Kepedulian di atas tontonan                       | Saat aturan bertentangan, kepedulian yang menang. Kemiringan berhenti beranimasi saat gerakan dikurangi, kontras mengalahkan tampilan, dan urungkan mengalahkan dialog. |
| Ciri khas (setiap komponen) | Miring saat diperhatikan · Warna berarti terpilih | Dua aturan ini membuat library mudah dikenali, bahkan sebagai satu tombol di dalam tata letak orang lain.                                                               |
| Permukaan inti              | Menulis di halaman                                | Setiap input. Orang yang memakai library UI sendiri sedang membuat sesuatu.                                                                                             |
| Dipakai secukupnya          | Menyatu saat berkelompok · Meluap, sekali saja    | Pakai hanya di tempat yang strukturnya memintanya. Jika tidak, keduanya menjadi tontonan dan melanggar kepedulian di atas tontonan.                                     |

## Tombol

Warna berarti terpilih juga berlaku untuk tombol utama. Tombol utama yang diam adalah pilihan yang ditawarkan halaman. Ia bukan pilihan yang dibuat orang itu. Jika Anda mewarnainya, Anda memilih untuk orang itu.

| Tombol | Saat diam                | Hover (≥ 4.5:1 AA)          | Fokus         | Ditekan      |
| ------ | ------------------------ | --------------------------- | ------------- | ------------ |
| Utama  | pil tinta penuh, tebal   | geser nada + naik pegas     | cincin aksen  | terisi aksen |
| Kedua  | pil permukaan bergaris   | isian lembut + naik pegas   | cincin aksen  | terisi aksen |

Tombol utama menonjol lewat bobotnya (penuh lawan garis tepi), bukan lewat warna. Hover tidak lagi memudarkan kontras dengan `opacity: 0.6`.

## Bentuk, suasana, dan cahaya {#shape}

Kartu dan panel memakai sudut lembut (`--bless-radius: 14px`) dengan elevasi `surface` tanpa garis tepi ("Cahaya, bukan garis"). Tombol, switch, chip, dan lencana sapuan lembut berbentuk pil bulat tanpa miring (`--bless-radius-pill`), dan isian adalah garis bawah naskah datar `0px` ("Menulis di halaman"). Kemiringan −10° (`--bless-lean`) khusus untuk label aplikasi persegi, eyecatch, dan pelat nama `BlessNovelBox`. Tiga suasana—**Daylight** porselen hangat, **Senja** keemasan, dan **Night** kobalt berbintang—mengatur kertas dan cahaya, dipadukan dengan tiga suara tipografi (sans UI, `--bless-font-serif`, dan monospace tabular) sementara enam palet memberi warna aksen. Bentuk tetes ada di [logo](/id/design/brand#mark). [Konvensi](/id/guide/conventions#shape) menunjukkan tokennya dalam praktik.

## Gerak {#motion}

Gerak mengikuti serinya dalam tiga lapis. Sebagian besar adegan seri ini tenang, jadi lapis dasar adalah naik yang lembut saat sebuah bagian muncul. Gim dalam cerita berbicara lewat kotak teks, jadi bagian yang berbicara kepada orang (dialog, toast, tooltip) datang dengan hentakan, seperti kotak teks. Adegan komedi adalah jeda singkat, jadi lapis flair (meletup, bergoyang) hanya menyala dengan `data-flair`. Kepedulian di atas tontonan menetapkan batasnya. Gerak tenang hanya memudar, dan gerakan dikurangi di sistem mematikan semua gerak. [Panduan gerak](/id/guide/motion) menunjukkan token dan kelasnya.

<script setup>
import DesignRules from "../../demos/DesignRules.svelte?island";
</script>
