# Frontend Rules

Aturan yang harus diikuti saat menulis kode frontend.

## Struktur Komponen
- Satu komponen per file
- Nama file = nama komponen (PascalCase): `StokBahanBaku.jsx`
- Gunakan functional component dengan hooks, bukan class component
- Urutan dalam komponen:
  1. Imports
  2. Constants
  3. Component function
  4. Hooks (useState, useEffect, useContext, dll)
  5. Handler functions
  6. Return JSX
  7. Export default

## Styling
- Gunakan Tailwind CSS utility classes
- Jangan mix Tailwind dengan inline styles kecuali untuk dynamic values
- Gunakan `clsx` atau template literal untuk conditional classes
- Responsive: mobile-first (`sm:`, `md:`, `lg:`)
- Support dark mode: gunakan `dark:` prefix

## State Management
- Local state: `useState` untuk state yang hanya dipakai satu komponen
- Shared state: Context API (sudah ada `AuthContext` & `AppContext`)
- Jangan prop drilling lebih dari 2 level — gunakan Context
- Jangan simpan derived state — hitung langsung dari source

## Performance
- Gunakan `useMemo` hanya jika ada perhitungan berat yang terukur
- Gunakan `useCallback` hanya jika pass function ke child yang di-memo
- Jangan premature optimize — profil dulu, optimize kemudian
- Lazy load modul/halaman besar dengan `React.lazy`

## Naming
- Komponen: `PascalCase` — `KatalogProduk`
- Hook custom: `camelCase` dengan prefix `use` — `useAuth`
- Handler: prefix `handle` — `handleSubmit`, `handleDelete`
- Boolean state: prefix `is`/`has`/`can` — `isLoading`, `hasError`
- Constants: `UPPER_SNAKE_CASE` — `MAX_ITEMS_PER_PAGE`

## Bahasa
- UI text: Bahasa Indonesia
- Kode (variabel, fungsi): Bahasa Indonesia boleh untuk domain-specific (stok, pesanan), English untuk generic (isLoading, handleSubmit)
- Komentar: Bahasa Indonesia
