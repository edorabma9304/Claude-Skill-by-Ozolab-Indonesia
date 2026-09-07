# Status

Quick health check untuk project saat ini.

## Input
$ARGUMENTS (opsional: `full` untuk detail lengkap)

## Langkah-langkah

Jalankan semua check ini dan tampilkan ringkasan:

### 1. Git Status
```bash
git status --short
git log --oneline -5
```
- Ada uncommitted changes?
- Branch saat ini?
- Commit terakhir?

### 2. Dependencies
```bash
npm ls --depth=0 2>&1 | tail -5
npm audit --json 2>/dev/null | head -20
```
- Ada missing dependencies?
- Ada vulnerability?

### 3. Build Check
```bash
npm run build 2>&1
```
- Build berhasil atau gagal?
- Ada warning?

### 4. Test (jika ada)
```bash
npm test 2>&1 || echo "No tests configured"
```
- Semua test pass?

### 5. Disk & Size
```bash
du -sh node_modules/ dist/ 2>/dev/null
```

## Output Format
```
📊 Project Status: {nama-project}
─────────────────────────
🔀 Branch: main (3 uncommitted files)
📝 Last commit: feat: tambah halaman login (2 jam lalu)
📦 Dependencies: OK (0 vulnerabilities)
🔨 Build: ✅ Success
🧪 Tests: ✅ 12/12 passed (atau ⚠️ No tests)
💾 Size: node_modules 180MB | dist 2.1MB
─────────────────────────
⚠️ Issues:
- 3 files belum di-commit
- npm audit: 1 moderate vulnerability
```

## Aturan
- Jangan fix apapun — hanya report status
- Tampilkan ringkasan singkat, detail hanya jika `full`
- Highlight masalah dengan emoji warning ⚠️
