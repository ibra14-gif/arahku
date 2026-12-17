# DESIGN.md: Arahku

Draft disusun 17 Desember 2026 dari CSS dan logo Arahku yang live.
Tujuan: satu berkas acuan supaya pengerjaan berikutnya konsisten tanpa
mengulang instruksi desain dari nol. Format mengikuti gagasan DESIGN.md
di awesome-design-md, isinya identitas Arahku sendiri.

## Identitas

- Produk: tes roadmap karier untuk mahasiswa dan pencari arah awal karier.
- Rasa: langit pagi periwinkle, tenang, jernih, optimistis, tetap serius
  soal dasar ilmiah dan batasan hasil.
- Logo: huruf A putih tebal di bidang membulat gradasi navy
  `#2A4A85` ke `#16294F` ke `#0B1730`, tepi terang tipis. Palang huruf A
  adalah garis rute melengkung periwinkle `#A9BEE6` ke `#D7E4F8` yang
  berakhir pada titik tujuan. Makna: arah dan roadmap, tanpa panah generik.
- Logo dipakai di favicon tab browser, navbar di samping nama Arahku,
  dan footer sebelum kredit Ibrahim.

## Warna

Token dari `:root` di styles.css, pakai nama tokennya, jangan hex baru
tanpa alasan:

| Token | Nilai | Peran |
| --- | --- | --- |
| `--paper` | `#F4F7FC` | latar halaman |
| `--surface` | `#FFFFFF` | permukaan kartu |
| `--mist` | `#E6EDF9` | isian lembut, track bar, tag |
| `--peri` | `#A9BEE6` | periwinkle utama, awal gradasi |
| `--peri-soft` | `#C9D7F2` | periwinkle lembut |
| `--ink` | `#101E3C` | teks utama |
| `--navy` | `#0B1730` | judul, tombol utama, bidang gelap |
| `--ink-soft` | `#43557A` | teks pendukung |
| `--muted` | `#7C8DB1` | teks paling redup, hanya untuk label kecil |
| `--steel` | `#5B7DB8` | tautan, aksen, fokus |
| `--line` | `#D9E3F4` | garis tepi kartu dan input |
| `--shadow` | `0 24px 55px rgba(16,30,60,.13)` | bayangan utama |

- Latar body: gradasi `#DCE8FA` ke `#F4F7FC` pada 340px pertama.
- Hero: gradasi langit 165 derajat `#8FA9DC`, `#AEC3EA`, `#D7E4F8`,
  `#F7FAFF`, ditambah cahaya radial putih dan awan blur lembut.
- Glass harus benar-benar transparan: putih alpha sekitar .34 sampai .72,
  blur 8 sampai 14px, tepi putih terang, bayangan lembut navy.
  Glass putih opak pernah ditolak, jangan diulang.
- Teks di atas hero terang memakai navy atau `rgba(16,30,60,.80)`,
  bukan putih redup. Kontras label kecil wajib dicek di latar aslinya.

## Tipografi

- Judul: Fraunces, Georgia, serif. Bobot 500, line-height 1.12,
  letter-spacing -.01em. Italic Fraunces untuk penekanan kata.
- Isi dan UI: Plus Jakarta Sans, system-ui, sans-serif. Line-height 1.65.
- Nama brand di navbar: Fraunces 30px bobot 600 warna navy.
- Judul hero: clamp 46px sampai 76px. Judul halaman: clamp 32px sampai
  48px. Judul bagian: 32px. Pertanyaan tes: Fraunces clamp 24px sampai
  32px, line-height 1.3.
- Angka besar hasil dan streak: Fraunces 40px sampai 42px.
- Input di mobile minimal 16px supaya iOS tidak zoom otomatis.

## Bentuk dan ruang

- Lebar konten maksimum 1120px, padding samping 20px.
- Radius besar dan asimetris adalah ciri Arahku: kartu 26px sampai 34px,
  satu sudut membesar 64px sampai 110px, hero 44px dengan sudut kanan
  bawah 120px. Kartu boleh miring sangat tipis, -1,1 sampai 0,8 derajat.
- Tombol radius 14px, padding 13px 26px, bobot 700, ukuran 15px.
  Tombol utama navy `#0B1730`, teks putih, bayangan
  `0 18px 38px rgba(11,23,48,.34)`. Tombol ghost glass putih transparan.
- Pilihan dan chip berbentuk pill radius 999px.
- Dropdown tidak boleh gaya bawaan browser: pill glass, chevron berputar,
  panel glass, pilihan terpilih gradasi periwinkle ke navy teks putih,
  ada tanda centang, tetap bisa keyboard dan sentuh.
- Target sentuh mobile minimal 46px sampai 52px.

## Gerak

- Muncul: fade dan naik halus, bertahap per kartu atau langkah.
- Cara kerjanya dan Roadmap: langkah masuk dari sisinya, garis tengah
  terisi mengikuti scroll, penanda membesar dan menyala.
- Bar RIASEC dan Big Five terisi dari nol saat terlihat.
- Kartu lapisan profil: gambar zoom dan kartu terangkat saat hover,
  lapisan warna menipis.
- Semua gerak menghormati prefers-reduced-motion dan tetap terbaca
  tanpa JavaScript.

## Larangan anti-slop

- Tanpa em dash, tanpa titik tengah dekoratif, tanpa garis label dekoratif,
  tanpa panah dekoratif, tanpa tombol berlebih.
- Tanpa strip statistik. Strip itu sudah dihapus atas keputusan pemilik
  dan tidak boleh kembali.
- Tanpa tombol biru elektrik. Pernah ditolak karena tidak menyatu.
- Tanpa badge atau kartu tempelan yang terasa tidak nyambung.
  Setiap komponen harus menyatu dengan palet dan kebutuhan.
- Redesain tidak boleh hanya ganti kulit: tata letak ikut berubah.
- Referensi luar diambil strukturnya saja, warna, font, logo, dan isi
  diganti identitas Arahku. Jangan meniru merek terkenal mentah-mentah.

## Isi dan kejujuran produk

- Hasil tes tidak dijanjikan pasti valid. Dasar ilmiah dan batasan
  ditampilkan terbuka.
- Riwayat jawaban tersimpan di browser pengguna sendiri, bukan server.
- Toggle ID dan EN wajib bolak-balik bersih: tidak ada teks tertinggal
  di bahasa sebelumnya, nama Arahku tidak diterjemahkan.
- Kredit footer: Dibuat oleh Ibrahim dengan emailnya. Tanpa menyebut
  Agats Studio.

## Cek sebelum kirim

- Render asli dibuka dan dilihat, bukan hanya CSS: hero, dropdown,
  footer, kartu hasil, tampilan mobile 360px sampai 430px.
- Toggle ID ke EN lalu kembali ke ID, periksa teks yang tertinggal.
- Kontras label kecil di atas hero dan glass.
- Favicon dan logo navbar terbaca pada ukuran kecil.

## Prompt untuk agen

Bangun halaman mengikuti DESIGN.md ini. Pakai token warna dan font yang
tertulis, glass transparan, radius asimetris, gerak halus yang menghormati
reduced-motion. Jangan menambah strip statistik, em dash, panah dekoratif,
atau tombol biru elektrik. Selesai membangun, buka hasil rendernya,
periksa mobile dan toggle bahasa, baru laporkan.
