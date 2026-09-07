# Deploy

Jalankan proses deployment aplikasi.

## Input
- Environment target: $ARGUMENTS (default: preview)

## Langkah-langkah

1. **Pre-deploy check**
   - Pastikan semua perubahan sudah di-commit
   - Jalankan `npm run build` — pastikan tidak ada error
   - Jalankan test jika tersedia — pastikan semua pass

2. **Build**
   ```bash
   npm run build
   ```

3. **Deploy berdasarkan target**
   - **preview**: deploy ke preview/staging environment
   - **production**: deploy ke production (perlu konfirmasi user)

4. **Post-deploy**
   - Verifikasi deployment berhasil
   - Tampilkan URL hasil deploy
   - Laporkan status ke user

## Aturan
- SELALU jalankan build dan test sebelum deploy
- SELALU minta konfirmasi user sebelum deploy ke production
- Jika build gagal, perbaiki dulu sebelum deploy
- Jangan deploy jika ada uncommitted changes
