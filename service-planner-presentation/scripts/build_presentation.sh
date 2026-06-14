#!/bin/zsh
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"
npm run build
echo "Built React presentation: $ROOT_DIR/dist/index.html"
