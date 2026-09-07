# Testing Rules

## Prinsip
- Test behavior, bukan implementation detail
- Setiap bug fix harus disertai test yang membuktikan bug sudah fixed
- Test harus bisa jalan independen, tidak bergantung urutan

## Struktur
- File test: `NamaKomponen.test.jsx` atau `namaFungsi.test.js`
- Letakkan di folder yang sama dengan file yang di-test
- Atau di folder `__tests__/` dalam modul yang sama

## Prioritas Testing
1. **Wajib test**: fungsi kalkulasi (HPP, total pesanan, konversi satuan, formatRp)
2. **Sebaiknya test**: alur bisnis (buat pesanan, catat produksi, kurangi stok)
3. **Opsional**: komponen UI murni

## Naming
```js
describe('hitungHPP', () => {
  it('menghitung HPP berdasarkan harga bahan terbaru', () => {})
  it('return 0 jika resep tidak ada bahan', () => {})
  it('skip bahan yang tidak ditemukan di database', () => {})
})
```

## Aturan
- Jangan mock localStorage langsung — gunakan storage helper
- Jangan test third-party library (Recharts, jsPDF)
- Satu `describe` per fungsi/komponen
- Arrange-Act-Assert pattern
