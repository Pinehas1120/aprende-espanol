# Aprende español

Aplikasi React + Vite untuk satu pelajar bahasa Spanyol tingkat A1. Bahasa ibunya Indonesia. Struktur dan perintah dijelaskan di `README.md`.

## Aturan

- Balas dan tulis teks antarmuka dalam bahasa Indonesia. Kosakata, contoh, dan latihan dalam bahasa Spanyol dari Spanyol.
- Jangan membangun ulang dari nol. Jangan menghapus kartu, soal, atau fitur. Jelaskan perubahan struktur besar sebelum mengerjakannya.
- Flashcard dan kuis memakai satu database, `CARDS` di `src/features/vocabulary/`.
- Fitur lain mengimpor `vocabulary` hanya lewat `index.js`-nya. Tautan ke layanan luar hanya di `src/services/`.
- Kuis La Rutina: soal hanya gambar, pilihan hanya bahasa Spanyol. Kuis Números: soal angka, pilihan ejaan Spanyol. Kuis De viaje: soal arti Indonesia dan gambar, pilihan bahasa Spanyol yang sejenis.
- Kuis punya dua cara menjawab: pilihan ganda dan mengetik. Aturan pilihan di atas dan di bawah berlaku untuk pilihan ganda. Saat mengetik, soal La Rutina juga menampilkan artinya, dan salah aksen dihitung salah. Kartu dengan sinonim yang lazim diberi `alsoAccepted`; kartu seperti “coger / tomar el taxi” diberi `variants`. Kata De viaje boleh ditulis tanpa artikel.
- Jangan memperlihatkan jawaban sebelum dipilih. Selalu 4 pilihan berbeda dengan tepat satu yang benar.
- `InfoPanel` menampilkan HTML mentah. Isi hanya dengan data aplikasi, jangan teks dari pengguna atau AI.
- Di `lessons.js` dan `grammarNotes.js`, apit teks Spanyol dengan `{ }` supaya dibacakan dengan suara Spanyol. Tabel `conjugationTable` sudah otomatis.
- Progres pengguna tersimpan di browser lewat `src/services/progressStorage.js`. Jangan mengubah kunci penyimpanan, bentuk datanya (`progressRecord.js`), id kategori, atau teks Spanyol sebuah kartu tanpa memindahkan data lama, karena id kartu dibentuk dari keduanya. Uji dengan memuat ulang halaman.
- Jadwal ulangan (`reviewSchedule.js`) dihitung dari `reviews`. Berkas cadangan memakai bentuk data yang sama, jadi cadangan lama harus tetap bisa dipulihkan.
- Warna dan ukuran hanya dari `src/styles/tokens.css`. Aplikasi ini hanya punya mode terang.
- Aturan khusus ponsel ada di `src/styles/mobile.css`. Di layar 390×664 (bilah browser terlihat), semua tombol flashcard dan tombol Lanjut di kuis harus terlihat tanpa menggulir.
- Benar dan salah tidak boleh dibedakan dengan warna saja; selalu sertakan ikon atau teks.
- Beranda dan Progres hanya menampilkan angka yang benar-benar dihitung aplikasi.
- Repositori ini publik: jangan menyimpan data pribadi, kata sandi, atau kunci API.
- Push ke `main` langsung mengubah situs. Minta persetujuan dulu.

## Akurasi

Periksa ejaan, aksen, konjugasi, gender, jamak, dan ejaan angka pada setiap kartu baru. Jangan menebak terjemahan bila konteksnya tidak jelas.

## Sebelum menyatakan selesai

Jalankan `npm test` dan `npm run build`, lalu periksa di browser pada lebar sekitar 390px dan 1366px. Laporkan apa yang benar-benar diuji.
