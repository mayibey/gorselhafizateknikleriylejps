#!/bin/bash
set -e
cd "D:/Mevzu/JSPS/uygulama"
export PATH="/c/Program Files/nodejs:$(cygpath "$APPDATA")/npm:$PATH"
MESAJ="Mulakat konusan komisyon uyesi"
SORU="src/assets/kart-sorulari.ts src/assets/kart-soru-sayilari.ts src/assets/emir-madde-kapsam.ts src/assets/genel-denemeler-brans-diger.ts"
git checkout 6dc117d -- $SORU
git checkout ee74926 -- src/assets/oyun-merkezi-html.ts
git checkout 246ceb69e0cd57be0a262c33c3394b479b46c3cf -- src/constants/yasal-metin.ts # gizlilik metni onay bekliyor
npm run icerik:manifest >/dev/null
for V in 1.0.47 1.0.46; do
  node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('app.json','utf8'));j.expo.version='$V';fs.writeFileSync('app.json',JSON.stringify(j,null,2)+'\n')"
  echo "=== $V ==="
  for d in 1 2 3; do
    if EAS_NO_VCS=1 TMPDIR=D:/Mevzu/ortak/easbuild-tmp NODE_OPTIONS="--max-old-space-size=8192 --dns-result-order=ipv4first" \
      eas update --branch production --message "$MESAJ ($V)" --non-interactive --clear-cache > "scratchpad/ota-16ara-konusan-uye-$V.log" 2>&1; then
      grep -E "Runtime version|Update group ID|Platform" "scratchpad/ota-16ara-konusan-uye-$V.log" | head -6; break
    else echo "deneme $d hata:"; tail -3 "scratchpad/ota-16ara-konusan-uye-$V.log"; fi
  done
done
git checkout -- app.json
git checkout HEAD -- $SORU src/constants/yasal-metin.ts src/assets/oyun-merkezi-html.ts
npm run icerik:tam >/dev/null
git status --short src app.json
echo "HEPSI BITTI"
