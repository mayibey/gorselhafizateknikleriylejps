# 1.0.48 Play paketi. İmza şifresi credentials/ içinden okunur, hiçbir yere yazılmaz.
cd /d/Mevzu/JSPS/uygulama; export PATH="/c/Program Files/nodejs:$PATH"
export JAVA_HOME="D:/ARACLAR/jdk-21.0.13.1+2" ANDROID_HOME=D:/ARACLAR/android-sdk
mkdir -p D:/Mevzu/ortak/easbuild-tmp/aab; export TMPDIR=D:/Mevzu/ortak/easbuild-tmp/aab TEMP='D:\Mevzu\ortak\easbuild-tmp\aab' TMP='D:\Mevzu\ortak\easbuild-tmp\aab'
al() { grep -m1 "^$1" credentials/KEYSTORE_BILGI.txt | sed -E 's/^[^:]*:[[:space:]]*//' | tr -d '\r' | awk '{print $1}'; }
SIFRE=$(al Sifre); TAKMA=$(al Alias)
JT="$JAVA_HOME/bin/keytool"
"$JT" -list -keystore credentials/upload-keystore.jks -storepass "$SIFRE" -alias "$TAKMA" >/dev/null 2>&1 && echo "imza anahtari acildi" || { echo "IMZA ACILMADI"; exit 1; }
export ORG_GRADLE_PROJECT_MEVZU_UPLOAD_STORE_FILE="D:/Mevzu/JSPS/uygulama/credentials/upload-keystore.jks"
export ORG_GRADLE_PROJECT_MEVZU_UPLOAD_STORE_PASSWORD="$SIFRE" ORG_GRADLE_PROJECT_MEVZU_UPLOAD_KEY_PASSWORD="$SIFRE" ORG_GRADLE_PROJECT_MEVZU_UPLOAD_KEY_ALIAS="$TAKMA"
bash scripts/build-aab.sh > scratchpad/aab-1048.log 2>&1; echo "cikis $?"; grep -E "BUILD|HAZIR|error:|FAILURE|went wrong" scratchpad/aab-1048.log | tail -6
A=android/app/build/outputs/bundle/release/app-release.aab
if [ -f $A ]; then cp $A ../yayin-build/buildler/mevzu-1048-vc75.aab; ls -la ../yayin-build/buildler/mevzu-1048-vc75.aab
 "$JT" -printcert -jarfile $A | grep -E "SHA1|Owner"; "$JT" -list -v -keystore credentials/upload-keystore.jks -storepass "$SIFRE" | grep SHA1; fi
git status --short src app.json
