# PR Review

Review pull request dan berikan feedback yang konstruktif.

## Input
- Nomor PR atau URL: $ARGUMENTS

## Langkah-langkah

1. **Ambil info PR**
   ```bash
   gh pr view $PR_NUMBER
   gh pr diff $PR_NUMBER
   ```

2. **Review perubahan**
   - Baca semua file yang berubah
   - Pahami tujuan PR dari deskripsi
   - Periksa setiap perubahan:
     - Apakah kode benar dan sesuai tujuan?
     - Apakah ada bug atau edge case yang terlewat?
     - Apakah naming dan struktur konsisten?
     - Apakah ada masalah keamanan?
     - Apakah ada masalah performance?

3. **Berikan feedback** dalam format:
   ```
   ## Ringkasan PR
   (apa yang dilakukan PR ini)

   ## Status: APPROVE / REQUEST_CHANGES / COMMENT

   ## Feedback
   ### Harus diperbaiki
   - file:line — penjelasan

   ### Saran
   - file:line — penjelasan

   ### Positif
   - hal baik yang ditemukan
   ```

4. **Submit review** (jika user minta)
   ```bash
   gh pr review $PR_NUMBER --approve/--request-changes --body "..."
   ```

## Aturan
- Review kode, bukan orangnya
- Berikan alasan untuk setiap feedback
- Bedakan antara "harus diperbaiki" dan "saran"
- Akui hal-hal yang sudah baik
