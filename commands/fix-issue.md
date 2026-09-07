# Fix Issue

Perbaiki issue atau bug berdasarkan deskripsi yang diberikan.

## Input
- Deskripsi issue / bug report dari user
- Nomor issue (jika ada): $ARGUMENTS

## Langkah-langkah

1. **Pahami masalah** — baca deskripsi issue dengan teliti
2. **Cari lokasi** — grep dan baca file yang relevan
3. **Analisis root cause** — jangan cuma perbaiki gejala
4. **Buat fix** — tulis perbaikan yang minimal dan tepat
5. **Test** — jalankan test terkait jika ada
6. **Commit** — buat commit dengan format: `fix: deskripsi singkat (#nomor-issue)`

## Aturan
- Jangan ubah kode yang tidak terkait dengan issue
- Jika fix memerlukan perubahan besar, jelaskan dulu ke user sebelum mulai
- Pastikan tidak ada regression dari fix yang dibuat
- Jika issue tidak jelas, tanya user untuk klarifikasi
