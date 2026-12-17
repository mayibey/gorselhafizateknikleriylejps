#!/bin/bash
set -e
# 1.0.47 ve 1.0.46 paketlerine güncelleme (App Store 1.0.48 onaylanana kadar başkanın iPhone'u 1.0.47). Yeni sorular hariç (eski kararla aynı).
cd "D:/Mevzu/JSPS/uygulama"
export PATH="/c/Program Files/nodejs:$(cygpath "$APPDATA")/npm:$PATH"
MESAJ="Mulakat devam + temiz soru bankasi"
SORU="src/assets/kart-sorulari.ts src/assets/kart-soru-sayilari.ts src/assets/emir-madde-kapsam.ts src/assets/genel-denemeler-brans-diger.ts"
# 17 Ara dersi: "git checkout <kayit> -- dosya" dosyayı kayda hazır işaretliyordu; o sırada alınan başka bir kayda karıştı.
# git show yalnız çalışma kopyasını değiştirir.
for f in $SORU; do git show 6dc117d:$f > $f; done
git show ee74926:src/assets/oyun-merkezi-html.ts > src/assets/oyun-merkezi-html.ts
npm run icerik:manifest >/dev/null
for V in 1.0.47 1.0.46; do
  node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('app.json','utf8'));j.expo.version='$V';fs.writeFileSync('app.json',JSON.stringify(j,null,2)+'\n')"
  echo "=== $V ==="
  for d in 1 2 3; do
    if EAS_NO_VCS=1 TMPDIR=D:/Mevzu/ortak/easbuild-tmp NODE_OPTIONS="--max-old-space-size=8192 --dns-result-order=ipv4first" \
      eas update --branch production --message "$MESAJ ($V)" --non-interactive --clear-cache > "scratchpad/ota-17ara-eski-$V.log" 2>&1; then
      grep -E "Runtime version|Update group ID|Platform" "scratchpad/ota-17ara-eski-$V.log" | head -6; break
    else echo "deneme $d hata:"; tail -3 "scratchpad/ota-17ara-eski-$V.log"; fi
  done
done
git checkout -- app.json
git checkout HEAD -- $SORU src/assets/oyun-merkezi-html.ts
npm run icerik:tam >/dev/null
git status --short src app.json
echo "HEPSI BITTI"
