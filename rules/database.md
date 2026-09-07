# Database Rules

Aturan yang harus diikuti saat bekerja dengan database dan penyimpanan data.

## Struktur Data
- Setiap entity harus punya `id` (UUID atau auto-increment)
- Sertakan `createdAt` dan `updatedAt` timestamp
- Gunakan `deletedAt` untuk soft delete (jangan hapus permanen)
- Nama tabel/collection: snake_case plural — `bahan_baku`, `pesanan`
- Nama kolom: snake_case — `harga_beli`, `tanggal_pesan`

## localStorage (Development)
- Prefix semua key dengan nama app: `kue_mgmt_`
- Simpan data sebagai JSON yang valid
- Selalu handle kasus data kosong / corrupt
- Jangan simpan data sensitif (password, token) di localStorage
- Batasi ukuran data — localStorage punya limit ~5MB

## Supabase (Production)
- Gunakan Row Level Security (RLS) untuk setiap tabel
- Jangan expose service_role key di frontend
- Gunakan Supabase client library, bukan raw SQL di frontend
- Buat database migration untuk setiap perubahan schema
- Index kolom yang sering di-query (foreign keys, dates, status)

## Query & Data Access
- Jangan fetch semua data sekaligus — gunakan pagination
- Filter di level database, bukan di frontend
- Gunakan transactions untuk operasi yang melibatkan multiple tabel
- Handle optimistic updates untuk UX yang responsif
- Selalu handle loading, error, dan empty state

## Relasi Data
- Pesanan → Pelanggan (many-to-one)
- Pesanan → Item Pesanan (one-to-many)
- Resep → Bahan Baku (many-to-many via resep_bahan)
- Produksi → Resep (many-to-one)
- Bahan Masuk → Supplier (many-to-one)

## Backup & Recovery
- Data penting harus bisa di-export (JSON/CSV)
- Audit log untuk semua perubahan data kritis
- Jangan hapus data permanen — selalu soft delete
