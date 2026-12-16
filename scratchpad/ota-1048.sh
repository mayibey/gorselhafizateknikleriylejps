#!/bin/bash
# Yalnız 1.0.48 paketlerine güncelleme. Kullanım: bash scratchpad/ota-1048.sh "mesaj"
set -e
cd "D:/Mevzu/JSPS/uygulama"
export PATH="/c/Program Files/nodejs:$(cygpath "$APPDATA")/npm:$PATH"
npm run -s bayrak:denetle | tail -1
npm run -s denetim | tail -3; [ ${PIPESTATUS[0]} -eq 0 ] || { echo 'DENETIM HATA VERDI, YAYIN DURDU'; exit 1; }
npm run icerik:manifest >/dev/null
EAS_NO_VCS=1 TMPDIR=D:/Mevzu/ortak/easbuild-tmp NODE_OPTIONS="--max-old-space-size=8192 --dns-result-order=ipv4first" \
  eas update --branch production --message "$1" --non-interactive --clear-cache > scratchpad/ota-1048.log 2>&1 || { tail -5 scratchpad/ota-1048.log; }
grep -E "Runtime version|Update group ID|Platform" scratchpad/ota-1048.log | head -6
npm run icerik:tam >/dev/null
echo BITTI
