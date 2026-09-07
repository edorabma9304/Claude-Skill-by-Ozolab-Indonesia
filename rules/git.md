# Git Rules

## Commit Message
Format: `<type>: <deskripsi singkat>`

Types:
- `feat` — fitur baru
- `fix` — perbaikan bug
- `refactor` — refactor tanpa ubah behavior
- `style` — formatting, CSS, tanpa ubah logic
- `docs` — dokumentasi
- `test` — tambah/perbaiki test
- `chore` — konfigurasi, dependencies, build

Contoh:
```
feat: tambah halaman login Google OAuth
fix: harga HPP tidak terhitung saat bahan kosong
refactor: pisah komponen tabel pesanan dari Pesanan.jsx
```

## Branching
- `main` — production-ready, selalu stabil
- `dev` — development, tempat merge fitur
- `feat/<nama>` — fitur baru: `feat/google-login`
- `fix/<nama>` — perbaikan bug: `fix/hpp-calculation`

## Aturan
- Jangan commit langsung ke `main`
- Satu commit = satu perubahan logis (jangan campur fitur + bugfix)
- Jangan commit file: `.env`, `node_modules/`, `.DS_Store`, `dist/`
- Jangan force push ke branch yang dipakai orang lain
- Tulis commit message dalam Bahasa Indonesia boleh, English boleh, yang penting konsisten per-project
