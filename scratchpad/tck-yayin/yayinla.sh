#!/bin/bash
# YALNIZ başkanın "yay" onayından sonra çalıştır. Uygulama kökünden: bash scratchpad/tck-yayin/yayinla.sh
set -e
cp scratchpad/tck-yayin/webp/*.webp assets/kartlar/tck/
npm run icerik:manifest
FORCE=1 KANUN=tck node scripts/icerik-yukle.mjs
node scratchpad/tck-yayin/bayat-tck.mjs "$(date +%Y-%m-%d)-tck-yeni"
node scratchpad/tck-yayin/onizleme-yukle.mjs --kapat  # herkese acildi, ozel kanal bosalsin
