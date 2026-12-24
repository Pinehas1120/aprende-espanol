# Aprende español

Aplikasi flashcard dan kuis bahasa Spanyol (Spanyol Eropa) untuk penutur bahasa Indonesia, dibuat dengan React dan Vite.

**Buka aplikasinya: https://pinehas1120.github.io/aprende-espanol/**

- **La Rutina**: 46 kartu rutinitas harian
- **Números**: 83 kartu angka, dari 0 sampai jutaan
- **Verbos**: 108 kartu kata kerja kala kini (-ar, -er, -ir, tak beraturan, refleksif)
- **Ser y estar**: 46 kartu konjugasi dan pemakaian ser / estar
- **Penjelasan AI** dan **Conversación**: membuka Claude di tab baru dengan pertanyaan yang sudah terisi

Status "sudah hafal" belum disimpan permanen dan hilang saat halaman dimuat ulang.

## Instalasi

Perlu [Node.js](https://nodejs.org) 20.19+, atau 22.12 ke atas.

```bash
npm install
```

## Menjalankan

| Perintah          | Kegunaan                                                     |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Menjalankan aplikasi di komputer sendiri selama pengembangan |
| `npm test`        | Memeriksa jumlah kartu, kelengkapan data, dan pilihan kuis   |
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
public/                 favicon dan robots.txt
src/
  components/           elemen UI yang dipakai ulang
  features/
    vocabulary/         database kartu, konjugasi, materi (data/ berisi kosakatanya)
    flashcards/         tumpukan kartu, filter, status hafal
    quiz/               alur kuis, pembuatan soal dan pengecoh
    ai-tutor/           tombol dan prompt penjelasan AI
    conversation/       situasi dan prompt percakapan
  hooks/                hook React yang dipakai bersama
  pages/                halaman aplikasi
  services/             tautan ke Claude
  styles/               warna, gaya dasar, komponen, fitur, tampilan laptop
  utils/                fungsi bantu murni
  main.jsx, App.jsx     titik masuk dan komponen utama
tests/                  uji data kartu dan soal kuis
```

`src/assets/` belum ada karena aplikasi ini hanya memakai emoji. Buat folder itu saat gambar atau font pertama ditambahkan.

## Menambah kartu

1. Tambahkan kata di `src/features/vocabulary/data/`. Kartu otomatis muncul di flashcard dan kuis.
2. Kata kerja tak beraturan harus didaftarkan di `src/features/vocabulary/conjugation.js`.
3. Naikkan `EXPECTED_CARDS` di `tests/cards.test.js` dan jumlah kartu di README ini, lalu jalankan `npm test`.
