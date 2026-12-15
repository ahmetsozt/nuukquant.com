#!/usr/bin/env bash
# Serve the static NUUK AI page (public/ai/) as the home page: / in English, /tr/ in Turkish.
# Next's route data for / and /tr/ is removed, so in-site links to the home page do a full
# page load instead of rendering the old React home from that data.
set -euo pipefail
cd "$(dirname "$0")/.."
cp out/ai/index.html out/index.html
cp out/ai/tr/index.html out/tr/index.html
rm -f out/index.txt out/__next.*.txt out/tr/index.txt out/tr/__next.*.txt
