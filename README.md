# La Rutina – Aprende español

Aplikasi flashcard dan kuis bahasa Spanyol (Spanyol Eropa) untuk penutur bahasa Indonesia, dibuat dengan React dan Vite.

**Buka aplikasinya: https://pinehas1120.github.io/aprende-espanol/**

- **La Rutina**: 46 kartu rutinitas harian
- **Números**: 83 kartu angka, dari 0 sampai jutaan
- **Verbos**: 108 kartu kata kerja kala kini (-ar, -er, -ir, tak beraturan, refleksif)
- **Ser y estar**: 46 kartu konjugasi dan pemakaian ser / estar
- **De viaje**: 110 kartu perjalanan (restoran, transportasi, hotel, bertanya arah)
- **Kuis**: pilihan ganda atau mengetik jawaban sendiri, dengan aksen yang ikut dinilai
- **Penjelasan AI** dan **Conversación**: membuka Claude di tab baru dengan pertanyaan yang sudah terisi

Halamannya: Beranda, Materi, Flashcard, Kuis, Conversación, dan Progres. Tampilannya hanya mode terang dan menyesuaikan diri dari ponsel 320px sampai layar 1920px.

Tombol dengar di flashcard (dan setelah menjawab kuis) memakai suara Spanyol dari browser atau perangkat, dengan aksen Spanyol (`es-ES`) didahulukan. Suaranya berbeda-beda di tiap perangkat. Bila tidak ada suara bahasa Spanyol, aplikasi memberi tahu dan tidak memakai suara bahasa lain.

Materi dan catatan tata bahasa punya tombol **Dengarkan penjelasan**: penjelasannya dibacakan dengan suara Indonesia dan contohnya dengan suara Spanyol, juga dari browser atau perangkat (gratis, bukan suara Claude). Keduanya harus tersedia; Edge dan Chrome di komputer biasanya punya, sebagian lewat internet.

Status "sudah hafal", jawaban kuis, dan riwayat belajar disimpan otomatis di browser (`localStorage`). Tidak ada data yang dikirim ke server, jadi progres ikut hilang bila data browser dihapus.

- **Ulangan terjadwal**: kartu yang salah diulang hari itu juga. Setiap kali benar pada waktunya, jaraknya menjadi 1, 3, 7, 14, 30, lalu 60 hari.
- **Cadangkan dan pulihkan** (halaman Progres): progres diunduh sebagai berkas JSON dan digabungkan di perangkat lain. Hitungan jawaban diambil yang terbesar, bukan dijumlahkan, supaya cadangan yang sama tidak terhitung dua kali.

## Instalasi

Perlu [Node.js](https://nodejs.org) 20.19+, atau 22.12 ke atas.

```bash
npm install
```

## Menjalankan

| Perintah          | Kegunaan                                                     |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Menjalankan aplikasi di komputer sendiri selama pengembangan |
| `npm test`        | Memeriksa jumlah kartu, kelengkapan data, pilihan kuis, progres |
| `npm run build`   | Membuat hasil siap pasang di folder `dist/`                  |
| `npm run preview` | Melihat hasil build sebelum dipasang                         |

`index.html` tidak bisa lagi dibuka langsung dengan klik dua kali. Pakai `npm run dev`.

## Konfigurasi

Tidak ada variabel lingkungan atau kunci API yang diperlukan. Situs ini publik, jadi jangan pernah menaruh kunci API di dalam kodenya.

## Pemasangan ke GitHub Pages

`.github/workflows/deploy.yml` menguji, membangun, dan memasang aplikasi setiap kali ada push ke `main`.

Pengaturan sekali saja, **sebelum** kode ini masuk ke `main`: di GitHub, buka **Settings → Pages → Build and deployment**, lalu ubah **Source** menjadi **GitHub Actions**. Tanpa langkah ini, halaman yang tampil akan kosong.

## Struktur

```
public/                 favicon, ikon dan manifest untuk layar utama ponsel, robots.txt
src/
  assets/               font (Inter, Plus Jakarta Sans; lisensi OFL) dan pola azulejo
  components/           elemen UI yang dipakai ulang, termasuk kerangka navigasi (AppShell)
  features/
    vocabulary/         database kartu, konjugasi, materi (data/ berisi kosakatanya)
    flashcards/         tumpukan kartu, filter, status hafal
    quiz/               alur kuis, pembuatan soal, pengecoh, penilaian jawaban yang diketik
    pronunciation/      tombol dengar, pembacaan materi, dan pemilihan suara
    progress/           progres tersimpan, akurasi, riwayat, bab lemah, jadwal ulangan, cadangan
    ai-tutor/           tombol dan prompt penjelasan AI
    conversation/       situasi dan prompt percakapan
  hooks/                hook React bersama; useLearningSession memegang keadaan semua halaman
  pages/                satu berkas untuk tiap halaman, didaftarkan di App.jsx
  services/             tautan ke Claude, penyimpanan progres, unduhan berkas, dan suara di browser
  styles/               token desain, font, gaya dasar, komponen, tata letak, halaman, fitur
  utils/                fungsi bantu murni
  main.jsx, App.jsx     titik masuk dan komponen utama
tests/                  uji data kartu, soal kuis, catatan progres, pemilihan suara, dan pembacaan materi
```

## Design system

Semua warna, ukuran huruf, spasi, sudut, dan bayangan ada di `src/styles/tokens.css`. Berkas CSS lain memakai `var(--…)`, bukan nilai warna langsung. Aturan khusus ponsel ada di `src/styles/mobile.css`. Titik henti: 768px (kolom ikon), 1024px (sidebar), 1280px (sidebar lebar).

## Menambah kartu

1. Tambahkan kata di `src/features/vocabulary/data/`. Kartu otomatis muncul di flashcard dan kuis.
2. Kata kerja tak beraturan harus didaftarkan di `src/features/vocabulary/conjugation.js`.
3. Kartu di `data/travel.js` dikelompokkan menurut jenis (kata, kalimat, pertanyaan). Isi `similarTo` bila artinya terlalu dekat dengan kartu lain.
4. Naikkan `EXPECTED_CARDS` di `tests/cards.test.js` dan jumlah kartu di README ini, lalu jalankan `npm test`.
