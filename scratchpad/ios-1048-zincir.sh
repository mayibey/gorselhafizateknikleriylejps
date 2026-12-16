# 77: derlemeyi bekler, Apple'a yükler, yükleme kaydındaki hatayı okur, hazırsa sürümü KURU hazırlar (incelemeye yollamaz).
cd /d/Mevzu/JSPS/uygulama; export PATH="/c/Program Files/nodejs:$(cygpath "$APPDATA")/npm:$PATH"
ID=5d497af5-6d90-42e9-b015-43f7d72424fc
for i in $(seq 1 90); do
  S=$(eas build:view $ID --json 2>/dev/null | python -c "import json,sys;print(json.load(sys.stdin)['status'])" 2>/dev/null)
  case "$S" in FINISHED) break;; ERRORED|CANCELED) echo "DERLEME $S"; exit 1;; esac; sleep 60
done
[ "$S" = FINISHED ] || { echo "derleme süresi doldu: $S"; exit 1; }
echo "derleme bitti"
EAS_NO_VCS=1 eas submit -p ios --id $ID --profile production --non-interactive > scratchpad/ios-1048-submit.log 2>&1 || { echo "YUKLEME HATASI"; tail -15 scratchpad/ios-1048-submit.log; exit 1; }
echo "apple'a yüklendi"
cd scratchpad
for i in $(seq 1 60); do
  D=$(node -e "import('./asc.mjs').then(async({api,APPID})=>{const r=await api('apps/'+APPID+'/buildUploads?limit=5&sort=-uploadedDate');const x=r.body.data.find(y=>y.attributes.cfBundleVersion==='77');console.log(x?x.attributes.state.state+' '+JSON.stringify(x.attributes.state.errors):'YOK')})")
  case "$D" in FAILED*) echo "APPLE REDDETTI: $D"; exit 1;; esac
  node asc-1048-gonder.mjs > asc-1048-kuru.log 2>&1; C=$?
  [ $C -ne 2 ] && { echo "kuru çıkış $C"; cat asc-1048-kuru.log; exit $C; }
  sleep 60
done
echo "Apple işleme süresi doldu: $D"; exit 1
