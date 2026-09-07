# Auth & Role Rules

Aturan autentikasi dan otorisasi yang harus diikuti di seluruh aplikasi.

## Login
- Login **WAJIB** menggunakan Google OAuth 2.0 (Google Sign-In)
- Tidak boleh ada login manual (email + password)
- Setelah login Google, sistem cek email → tentukan role → simpan session

## Role System

| Role | Akses |
|------|-------|
| **Superadmin** | Semua fitur + kelola user & role |
| **Admin** | Semua operasional + pengaturan |
| **Finance** | Pesanan, pelanggan, pengeluaran, laporan, audit |
| **Produksi** | Stok bahan, resep, produksi, katalog |
| **Sales** | Pesanan, pelanggan, katalog |

## Default Superadmin
Daftar email yang **otomatis** menjadi Superadmin saat pertama kali login
disimpan di environment variable, bukan di kode atau dokumen ini:

```
SUPERADMIN_EMAILS=email1@contoh.com,email2@contoh.com
```

Email dalam daftar ini tidak bisa dihapus atau di-downgrade oleh siapapun.

## Alur Login
1. User klik "Masuk dengan Google"
2. Google OAuth popup → user pilih akun Google
3. Sistem terima email & profil dari Google
4. Cek apakah email sudah terdaftar di database:
   - **Sudah terdaftar** → login dengan role yang tersimpan
   - **Belum terdaftar & email adalah default superadmin** → otomatis daftar sebagai Superadmin
   - **Belum terdaftar & email biasa** → tolak akses / tampilkan "Hubungi admin untuk mendapat akses"
5. Simpan session (user info + role)

## Aturan Akses
- Hanya **Superadmin** yang bisa menambah user baru dan mengubah role
- Superadmin bisa assign role: Admin, Finance, Produksi, Sales
- User tanpa role yang di-assign tidak bisa masuk ke sistem
- Session expired → redirect ke halaman login
