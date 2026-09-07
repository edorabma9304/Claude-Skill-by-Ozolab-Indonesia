#!/bin/bash

# Lint on save hook
# Jalankan linting otomatis saat file disimpan

set -e

FILE="$1"

# Skip jika bukan file JS/JSX/TS/TSX
if [[ ! "$FILE" =~ \.(js|jsx|ts|tsx)$ ]]; then
  exit 0
fi

echo "🔍 Linting: $FILE"

# Gunakan ESLint jika tersedia
if command -v npx &>/dev/null && [ -f "node_modules/.bin/eslint" ]; then
  npx eslint "$FILE" --fix --quiet 2>/dev/null || {
    echo "⚠️  Lint errors ditemukan di $FILE"
    npx eslint "$FILE" 2>/dev/null
    exit 1
  }
  echo "✅ Lint passed: $FILE"

# Gunakan Prettier jika tersedia (sebagai fallback)
elif command -v npx &>/dev/null && [ -f "node_modules/.bin/prettier" ]; then
  npx prettier "$FILE" --write --log-level silent 2>/dev/null
  echo "✅ Formatted: $FILE"

else
  echo "ℹ️  ESLint/Prettier tidak ditemukan. Skip linting."
fi
