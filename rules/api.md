# API Rules

Aturan yang harus diikuti saat bekerja dengan API dan data fetching.

## Konvensi API
- Base URL disimpan di environment variable, bukan hardcoded
- Gunakan RESTful naming: `/api/pesanan`, `/api/bahan-baku`
- HTTP methods sesuai fungsi:
  - `GET` — ambil data (tidak mengubah state)
  - `POST` — buat data baru
  - `PUT` — update keseluruhan
  - `PATCH` — update sebagian
  - `DELETE` — hapus data (soft delete)
- Response format konsisten:
  ```json
  {
    "success": true,
    "data": {},
    "message": "Pesanan berhasil dibuat"
  }
  ```

## Error Handling
- Selalu handle error dari API call (try-catch atau .catch)
- Tampilkan pesan error yang user-friendly dalam Bahasa Indonesia
- Log error detail ke console untuk debugging
- HTTP status codes:
  - `200` — OK
  - `201` — Created
  - `400` — Bad Request (validasi gagal)
  - `401` — Unauthorized (belum login)
  - `403` — Forbidden (tidak punya akses)
  - `404` — Not Found
  - `500` — Server Error

## Data Fetching Pattern
- Gunakan loading state saat fetch data
- Tampilkan skeleton/spinner saat loading
- Handle empty state (data kosong)
- Handle error state dengan opsi retry
- Cache data yang jarang berubah
- Debounce search/filter input (300ms)

## Validasi
- Validasi di frontend SEBELUM kirim ke API (UX)
- Validasi ulang di backend (security) — jangan percaya frontend saja
- Validasi wajib:
  - Required fields tidak boleh kosong
  - Format email, nomor HP
  - Angka positif untuk harga dan jumlah
  - Tanggal valid dan logis (tidak di masa lalu untuk deadline)

## Keamanan
- Jangan simpan API key di kode frontend
- Gunakan environment variables untuk secrets
- Sanitize semua input sebelum kirim ke server
- Jangan expose internal error detail ke user
- Rate limit untuk endpoint yang sensitif
