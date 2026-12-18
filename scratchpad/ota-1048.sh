#!/bin/bash
# 1.0.48 + (App Store 1.0.48 onaylanana kadar) 1.0.47 ve 1.0.46 paketlerine güncelleme. Kullanım: bash scratchpad/ota-1048.sh "mesaj"
# 17 Ara dersi: yalnız 1.0.48'e gönderilince başkanın iPhone'u (1.0.47) eski ekranı gösterdi.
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
# 18 Ara: mesajda "/" olunca sed bozuluyordu, eski sürümlere gitmiyordu.
MSG="${1//|/-}"; sed -i "s|^MESAJ=.*|MESAJ=\"$MSG\"|" scratchpad/ota-eski-runtime.sh
bash scratchpad/ota-eski-runtime.sh | grep -E "===|group ID"
echo BITTI
