#!/bin/bash

# Pre-commit hook
# Jalankan pengecekan sebelum commit untuk memastikan kualitas kode

set -e

echo "🔍 Menjalankan pre-commit checks..."

# 1. Cek apakah ada console.log yang tertinggal (kecuali di file test)
echo "  Checking for console.log..."
CONSOLE_LOGS=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(js|jsx|ts|tsx)$' | xargs grep -l 'console\.log' 2>/dev/null | grep -v '\.test\.' | grep -v '\.spec\.' || true)
if [ -n "$CONSOLE_LOGS" ]; then
  echo "⚠️  console.log ditemukan di file berikut:"
  echo "$CONSOLE_LOGS"
  echo "  Hapus console.log sebelum commit, atau gunakan --no-verify jika memang diperlukan."
  exit 1
fi

# 2. Cek apakah ada file .env yang akan di-commit
echo "  Checking for sensitive files..."
SENSITIVE_FILES=$(git diff --cached --name-only | grep -E '\.env|credentials|secret|\.key$' || true)
if [ -n "$SENSITIVE_FILES" ]; then
  echo "🚫 File sensitif terdeteksi akan di-commit:"
  echo "$SENSITIVE_FILES"
  echo "  Jangan commit file yang berisi credentials!"
  exit 1
fi

# 3. Cek syntax error dengan build (jika tersedia)
if [ -f "package.json" ] && grep -q '"build"' package.json; then
  echo "  Running build check..."
  npm run build --silent 2>/dev/null || {
    echo "❌ Build gagal. Perbaiki error sebelum commit."
    exit 1
  }
fi

echo "✅ Pre-commit checks passed!"
