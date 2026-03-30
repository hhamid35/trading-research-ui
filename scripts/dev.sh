#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
cd "$PROJECT_DIR"

echo "==> Installing dependencies..."
npm install --silent

if [ ! -f ".env" ] && [ -f ".env.example" ]; then
  echo "==> Copying .env.example to .env..."
  cp .env.example .env
fi

echo "==> Starting UI dev server on http://localhost:5176 ..."
npm run dev
