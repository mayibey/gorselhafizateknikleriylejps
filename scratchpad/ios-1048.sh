# 1.0.48 iPhone paketi (EAS bulut). İçerik manifest moduna alınır, gönderim bitince geri konur.
cd /d/Mevzu/JSPS/uygulama; export PATH="/c/Program Files/nodejs:$(cygpath "$APPDATA")/npm:$PATH"
export TMPDIR='D:\Mevzu\ortak\easbuild-tmp' TEMP='D:\Mevzu\ortak\easbuild-tmp' TMP='D:\Mevzu\ortak\easbuild-tmp' EAS_NO_VCS=1 NODE_OPTIONS="--max-old-space-size=8192 --dns-result-order=ipv4first"
npm run -s icerik:manifest >/dev/null; echo "gomulu resim: $(grep -c 'require(' src/assets/kart-gorselleri.ts)"
eas build -p ios --profile production --non-interactive --no-wait > scratchpad/ios-1048.log 2>&1; echo "cikis $?"
npm run -s icerik:tam >/dev/null; tail -8 scratchpad/ios-1048.log | cut -c1-300; git status --short app.json eas.json src
