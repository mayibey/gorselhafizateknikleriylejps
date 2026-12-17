# Yerel deneme sunucusuna bağlı test APK'sı (canlıya bağlanmaz). Çıktı: android/app/build/outputs/apk/release
cd /d/Mevzu/JSPS/uygulama; export PATH="/c/Program Files/nodejs:$PATH"
export JAVA_HOME="D:/ARACLAR/jdk-21.0.13.1+2" ANDROID_HOME=D:/ARACLAR/android-sdk
mkdir -p D:/Mevzu/ortak/easbuild-tmp/test-apk; export TMPDIR=D:/Mevzu/ortak/easbuild-tmp/test-apk TEMP='D:\Mevzu\ortak\easbuild-tmp\test-apk' TMP='D:\Mevzu\ortak\easbuild-tmp\test-apk'
export NODE_OPTIONS="--max-old-space-size=8192" EXPO_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 EXPO_PUBLIC_SUPABASE_ANON_KEY=deneme EXPO_PUBLIC_ICERIK_TABANI=http://127.0.0.1:54321/icerik EXPO_PUBLIC_IMZALI_URL=0 EXPO_PUBLIC_SAHTE_TANIMA=1
npm run icerik:manifest >/dev/null
# Deneme paketi canlı güncellemeyi indirmesin (17 Ara: indirip canlı sunucuya bağlanıyordu); derleme sonunda geri açılır.
sed -i 's|updates.ENABLED" android:value="true"|updates.ENABLED" android:value="false"|' android/app/src/main/AndroidManifest.xml
./android/gradlew -p android assembleRelease -PreactNativeArchitectures=x86_64 --no-daemon > scratchpad/_testapk.log 2>&1; echo cikis $?
sed -i 's|updates.ENABLED" android:value="false"|updates.ENABLED" android:value="true"|' android/app/src/main/AndroidManifest.xml
npm run icerik:tam >/dev/null; tail -25 scratchpad/_testapk.log; ls -la android/app/build/outputs/apk/release/*.apk; git status --short src app.json
