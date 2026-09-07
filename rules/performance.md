# Performance Rules

Aturan optimasi performa yang harus diikuti.

## React Performance
- Gunakan `React.lazy()` + `Suspense` untuk code splitting per route
- Jangan re-render komponen yang tidak berubah — gunakan `React.memo` hanya jika terukur lambat
- `useMemo` / `useCallback` hanya untuk kalkulasi berat atau props ke memo-ed child — jangan overuse
- Hindari anonymous function di JSX yang menyebabkan re-render: `onClick={() => fn(id)}` — acceptable untuk list kecil, extract handler untuk list besar (>50 item)
- Gunakan `key` yang stabil (ID), bukan index, untuk list yang bisa berubah urutan

## Bundle Size
- Import spesifik, bukan seluruh library:
  ```javascript
  // SALAH
  import { format } from 'date-fns'

  // BENAR
  import format from 'date-fns/format'
  ```
- Cek bundle size: `npx vite-bundle-visualizer`
- Target: < 200KB initial JS (gzipped)
- Lazy load modul berat (Recharts, jsPDF, xlsx) — jangan load di halaman login

## Images
- Format: WebP/AVIF untuk foto, SVG untuk ikon/logo
- Lazy load: `loading="lazy"` pada `<img>` di bawah fold
- Set `width` & `height` pada `<img>` — cegah CLS
- Compress: < 100KB untuk thumbnail, < 500KB untuk hero image
- Responsive: `srcset` untuk ukuran berbeda

## Data & Network
- Pagination untuk list besar — jangan fetch semua data sekaligus
- Debounce search input (300ms)
- Cache data yang jarang berubah (pengaturan, kategori)
- Loading skeleton saat fetch — bukan blank page
- Abort fetch saat komponen unmount:
  ```javascript
  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
    return () => controller.abort()
  }, [])
  ```

## CSS / Tailwind
- Purge unused CSS (otomatis di Tailwind production build)
- Prefer CSS transitions over JS animations
- Hindari layout thrashing — batch DOM reads dan writes
- `will-change` hanya pada elemen yang benar-benar akan animate

## Storage
- localStorage limit ~5MB — jangan simpan data besar
- Compress data besar sebelum simpan jika perlu
- Bersihkan data expired / tidak terpakai secara berkala

## Monitoring
- Cek Lighthouse score secara berkala (target: semua > 90)
- Core Web Vitals: LCP < 2.5s, INP < 200ms, CLS < 0.1
- Monitor bundle size di CI — alert jika naik > 10%
