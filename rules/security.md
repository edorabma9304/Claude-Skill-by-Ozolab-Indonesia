# Security Rules

Aturan keamanan yang wajib diikuti di seluruh kode.

## Input Validation
- Validasi semua input dari user SEBELUM proses
- Whitelist, bukan blacklist — terima yang diizinkan, tolak sisanya
- Validasi tipe data, panjang, format, dan range
- Sanitize HTML input — cegah XSS
- Jangan percaya data dari frontend — validasi ulang di backend

## XSS Prevention
- Jangan pakai `dangerouslySetInnerHTML` kecuali benar-benar perlu
- Jika harus render HTML, sanitize dengan DOMPurify:
  ```javascript
  import DOMPurify from 'dompurify'
  const clean = DOMPurify.sanitize(dirtyHTML)
  ```
- Escape semua user input yang ditampilkan di UI
- Content Security Policy (CSP) header di production

## Authentication & Authorization
- Token/session jangan disimpan di localStorage untuk data sensitif — pakai httpOnly cookie
- Cek role/permission di SETIAP protected route (frontend DAN backend)
- Session timeout — auto logout setelah idle
- Jangan expose user ID atau internal IDs di URL jika tidak perlu

## Secrets & Credentials
- JANGAN hardcode API keys, passwords, tokens di kode
- Gunakan environment variables (`.env.local`)
- JANGAN commit file `.env.local`, `.env.production`, atau file berisi secrets
- `.gitignore` harus include: `.env.local`, `*.key`, `*.pem`, `credentials.*`
- Rotate secrets secara berkala

## SQL Injection
- Gunakan parameterized queries / prepared statements
- Jangan concat string untuk query:
  ```javascript
  // SALAH
  supabase.from('users').select('*').filter('email', 'eq', userInput)

  // BENAR — Supabase SDK sudah parameterized by default
  supabase.from('users').select('*').eq('email', userInput)
  ```

## File Upload
- Validasi file type (MIME type + extension)
- Batasi file size (max 5MB untuk gambar, 10MB untuk dokumen)
- Generate random filename — jangan pakai nama asli dari user
- Simpan di storage terpisah (Supabase Storage), bukan di server filesystem
- Scan file jika memungkinkan

## CORS & Headers
- Set CORS origin spesifik, jangan wildcard `*` di production
- Security headers:
  ```
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  ```

## Dependencies
- `npm audit` secara berkala — fix vulnerability
- Jangan install package yang tidak dikenal / unmaintained
- Pin major version di package.json
- Review changelog sebelum upgrade major version

## Error Handling
- Jangan expose stack trace atau internal error ke user
- Log error detail di server, tampilkan pesan generic ke user
- Jangan return database error message ke frontend
