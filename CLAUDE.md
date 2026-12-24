# Aprende español

Aplikasi React + Vite untuk satu pelajar bahasa Spanyol tingkat A1. Bahasa ibunya Indonesia. Struktur dan perintah dijelaskan di `README.md`.

## Aturan

- Balas dan tulis teks antarmuka dalam bahasa Indonesia. Kosakata, contoh, dan latihan dalam bahasa Spanyol dari Spanyol.
- Jangan membangun ulang dari nol. Jangan menghapus kartu, soal, atau fitur. Jelaskan perubahan struktur besar sebelum mengerjakannya.
- Flashcard dan kuis memakai satu database, `CARDS` di `src/features/vocabulary/`.
- Fitur lain mengimpor `vocabulary` hanya lewat `index.js`-nya. Tautan ke layanan luar hanya di `src/services/`.
- Kuis La Rutina: soal hanya gambar, pilihan hanya bahasa Spanyol. Kuis Números: soal angka, pilihan ejaan Spanyol.
- Jangan memperlihatkan jawaban sebelum dipilih. Selalu 4 pilihan berbeda dengan tepat satu yang benar.
- `InfoPanel` menampilkan HTML mentah. Isi hanya dengan data aplikasi, jangan teks dari pengguna atau AI.
- Jangan menyatakan progres tersimpan permanen sebelum penyimpanannya dibuat dan diuji dengan memuat ulang halaman.
- Repositori ini publik: jangan menyimpan data pribadi, kata sandi, atau kunci API.
- Push ke `main` langsung mengubah situs. Minta persetujuan dulu.

## Akurasi

Periksa ejaan, aksen, konjugasi, gender, jamak, dan ejaan angka pada setiap kartu baru. Jangan menebak terjemahan bila konteksnya tidak jelas.

## Sebelum menyatakan selesai

Jalankan `npm test` dan `npm run build`, lalu periksa di browser pada lebar sekitar 390px dan 1366px. Laporkan apa yang benar-benar diuji.
