#!/bin/zsh
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
BUILD_SCRIPT="$ROOT_DIR/scripts/build_presentation.sh"
OUTPUT_PDF="$ROOT_DIR/presentation-preview.pdf"
CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PORT=4173
TOTAL_SLIDES=20
TMP_DIR="$(mktemp -d /tmp/service-planner-pdf.XXXXXX)"
PYTHONPATH="${HOME}/Library/Python/3.9/lib/python/site-packages:${PYTHONPATH:-}"

cleanup() {
  if [[ -n "${SERVER_PID:-}" ]]; then
    kill "$SERVER_PID" >/dev/null 2>&1 || true
  fi
  rm -rf "$TMP_DIR"
}

trap cleanup EXIT

"$BUILD_SCRIPT"

cd "$ROOT_DIR/dist"
python3 -m http.server "$PORT" >/tmp/service-planner-pdf-server.log 2>&1 &
SERVER_PID=$!
sleep 1

for i in $(seq 1 "$TOTAL_SLIDES"); do
  "$CHROME_BIN" \
    --headless=new \
    --disable-gpu \
    --hide-scrollbars \
    --run-all-compositor-stages-before-draw \
    --virtual-time-budget=3000 \
    --print-to-pdf="$TMP_DIR/slide-$i.pdf" \
    --no-pdf-header-footer \
    "http://127.0.0.1:$PORT/index.html?slide=$i"
done

python3 - <<PY
from pathlib import Path
from pypdf import PdfWriter

tmp_dir = Path("$TMP_DIR")
output = Path("$OUTPUT_PDF")

writer = PdfWriter()
for i in range(1, $TOTAL_SLIDES + 1):
    writer.append(str(tmp_dir / f"slide-{i}.pdf"))

with output.open("wb") as fp:
    writer.write(fp)
PY

echo "Exported PDF: $OUTPUT_PDF"
