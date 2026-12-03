#!/bin/bash
# TCK kartlarını 3 Ara 2026 öncesi hâline döndürür. Uygulama kökünden: bash scratchpad/tck-yayin/geri-don.sh
# Yedek: D:/Mevzu/JSPS/yedek/tck-kartlar-2026-12-03-oncesi (54 webp) + git etiketi tck-kart-yedek-2026-12-03
set -e
git checkout tck-kart-yedek-2026-12-03 -- assets/kartlar/tck
npm run icerik:manifest
FORCE=1 KANUN=tck node scripts/icerik-yukle.mjs
node scratchpad/tck-yayin/bayat-tck.mjs "$(date +%Y-%m-%d)-tck-geri"
node scratchpad/tck-yayin/onizleme-yukle.mjs --kapat  # baskan da eskiye donsun
