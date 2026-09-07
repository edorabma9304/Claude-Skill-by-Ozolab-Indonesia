# Scaffold

Generate modul atau komponen baru dengan struktur yang konsisten.

## Input
- Jenis & nama: $ARGUMENTS (contoh: `module pesanan-online` atau `component SearchBar`)

## Scaffold Module
Jika argument diawali `module`:
1. Buat folder `src/modules/<nama>/`
2. Buat file komponen utama `<NamaModul>.jsx` dengan template:
   - Import hooks & helpers yang umum dipakai
   - State dasar (data, loading, modal)
   - Fetch data dari storage
   - Layout: header + action button + tabel/list
   - Modal tambah/edit
   - CRUD operations
3. Daftarkan route di `App.jsx`
4. Tambahkan menu di `Sidebar.jsx`
5. Tambahkan akses role di `helpers.js` → `canAccess`

## Scaffold Component
Jika argument diawali `component`:
1. Buat file `src/components/<NamaKomponen>.jsx` dengan template:
   - Functional component
   - Props dengan destructuring
   - Tailwind styling + dark mode support
   - Export default

## Aturan
- Ikuti konvensi naming yang sudah ada di project
- Gunakan Tailwind, bukan inline styles
- Support dark mode dari awal
- Bahasa Indonesia untuk UI text
