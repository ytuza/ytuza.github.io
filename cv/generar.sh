#!/bin/bash
# Genera los dos PDF del CV dentro de la web.
cd "$(dirname "$0")" || exit 1
for l in es en; do
  google-chrome --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --user-data-dir="$(mktemp -d)" \
    --print-to-pdf="$PWD/../cv_christian_ytuza_$l.pdf" "file://$PWD/cv.html?l=$l" 2>/dev/null
done
