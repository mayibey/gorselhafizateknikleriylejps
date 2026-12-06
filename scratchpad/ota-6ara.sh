#!/bin/bash
set -e
cd "D:/Mevzu/JSPS/uygulama"
export PATH="/c/Program Files/nodejs:$(cygpath "$APPDATA")/npm:$PATH"
MESAJ="Soru cogaltma 5666->9237 + 32 deneme + ekran goruntusu muafiyeti giriste yenilenir (d869893)"
npm run icerik:manifest >/dev/null
for V in 1.0.47 1.0.46; do
  node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('app.json','utf8'));j.expo.version='$V';fs.writeFileSync('app.json',JSON.stringify(j,null,2)+'\n')"
  echo "=== $V ==="
  for d in 1 2 3; do
    if EAS_NO_VCS=1 TMPDIR=D:/Mevzu/ortak/easbuild-tmp NODE_OPTIONS="--max-old-space-size=8192 --dns-result-order=ipv4first" \
      eas update --branch production --message "$MESAJ ($V)" --non-interactive > "scratchpad/ota-6ara-$V.log" 2>&1; then
      grep -E "Runtime version|Update group ID|Platform" "scratchpad/ota-6ara-$V.log" | head -6; break
    else echo "deneme $d hata:"; tail -3 "scratchpad/ota-6ara-$V.log"; fi
  done
done
git checkout -- app.json
npm run icerik:tam >/dev/null
git status --short src app.json
echo "HEPSI BITTI"
