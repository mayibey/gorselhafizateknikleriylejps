/**
 * KONUŞAN ÜYE VİDEOSU (16 Ara 2026). Sorunun sesine göre hazırlanmış sessiz video; ses ayrıca çalar
 * (hooks/use-soru-sesi.ts). Pakette video oynatıcı yok, mağazasız güncellemeyle de gelsin diye WebView kullanılır.
 * Video inmezse ya da oynamazsa görünmez kalır, alttaki resim durur.
 *
 * DUDAK EŞLEMESİ (18 Ara, başkan: "ses ve video hiç uyumlu değil"): video internetten sesten geç geliyor, sesin gerisinden
 * oynuyordu; başladıktan sonra da ikisini bağlayan bir şey yoktu. Artık:
 * 1) Ses, video oynamaya hazır olunca (en çok 1,5 sn beklenir) başlar (use-soru-sesi.ts).
 * 2) Ses çalarken saniyede dört kez sesin yeri videoya gönderilir; video 0,25 sn'den fazla saparsa o yere atlar,
 *    küçük sapmayı hızını biraz değiştirerek kapatır. Ses ve video aynı kayıttan kesildi, sıfırda hizalı.
 * 3) (18 Ara, Kemalettin gerçek Android: "bir soruda kadın, öbüründe erkek resim olarak kalıyor") Yavaş ağda video
 *    yüklenirken play() reddedilince video bir daha denenmiyor, resim kalıyordu. Artık ses çaldıkça, video
 *    durmuşsa ve oynayacak kadar indiyse yeniden başlatılır.
 * 4) (18 Ara, başkan iPhone: "görüntü dondu, ses devam etti") Video artık telefona önden iner ve sayfaya veri olarak
 *    verilir (lib/mulakat-ses.ts videoGetir); ağ yoktur, donmaz. Akış yedeğinde video ilerlemez görünürse
 *    (0,75 sn aynı karede) sesin yerine atlayıp yeniden başlatılır.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const sayfa = (url: string, gunluk: boolean) => `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:transparent;overflow:hidden}video{width:100%;height:100%;object-fit:cover;display:block}</style></head><body><video id="v" muted playsinline webkit-playsinline preload="auto" disablepictureinpicture></video><script>
var v=document.getElementById('v'),h=function(m){window.ReactNativeWebView.postMessage(m)},yk=false,ist=false,son=-1,ayni=0;v.muted=true;
var K=${JSON.stringify(url)},Y='',n=K.indexOf('\\n');if(n>=0){Y=K.slice(n+1);K=K.slice(0,n)}
function yedege(){if(!Y)return;h('yedege');var y=Y;Y='';v.src=y;try{v.load()}catch(e){}}
if(K.indexOf('data:')===0){try{var b=atob(K.slice(K.indexOf(',')+1)),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);b=null;v.src=URL.createObjectURL(new Blob([a],{type:'video/mp4'}));h('yerel')}catch(e){h('yerel-hata');Y=Y||K;yedege()}}else v.src=K;K=null;
function yuklendi(){if(!yk&&v.readyState>=3){yk=true;h('yuklendi')}}
function hedef(k,t){return k+Math.max(0,Date.now()-t)/1000}
function oyna(){var p=v.play();if(p&&p.catch)p.catch(function(e){h('red:'+(e&&e.name)+' rs'+v.readyState+' ns'+v.networkState)})}
function basla(k,t){ist=true;v.playbackRate=1;try{v.currentTime=hedef(k,t)}catch(e){}oyna()}
function es(k,t){if(!ist||v.ended)return;if(v.paused){if(v.readyState>=2){try{v.currentTime=hedef(k,t)}catch(e){}oyna()}return}
if(v.currentTime===son){if(++ayni>=3){ayni=0;h('takildi rs'+v.readyState);try{v.currentTime=hedef(k,t)}catch(e){}oyna()}}else{ayni=0;son=v.currentTime}
var f=hedef(k,t)-v.currentTime;${gunluk ? "h('fark:'+f.toFixed(3));" : ''}if(Math.abs(f)>0.25){try{v.currentTime=hedef(k,t)}catch(e){}v.playbackRate=1}else if(Math.abs(f)>0.04){v.playbackRate=f>0?1.12:0.9}else v.playbackRate=1}
function dur(){ist=false;v.pause();v.playbackRate=1;h('son')}
v.addEventListener('timeupdate',function(){if(!v.paused&&v.currentTime>0)h('oynuyor')});
v.addEventListener('canplay',yuklendi);v.addEventListener('canplaythrough',yuklendi);v.addEventListener('loadeddata',yuklendi);
v.addEventListener('ended',function(){h('son')});v.addEventListener('error',function(){h('hata:'+(v.error?v.error.code:'?'));yedege()});
try{v.load()}catch(e){}h('hazir');setTimeout(function(){h('hazir')},300);yuklendi();
</script></body></html>`;

export function UyeVideosu({ url, oynuyor, konum, onYuklendi, onOlay }: { /** Tanı için sayfa olayları. */ onOlay?: (m: string) => void; url: string; oynuyor: boolean; /** Sesin o anki yeri, saniye. */ konum: () => number; /** Video oynamaya hazır (ses bunu bekler). */ onYuklendi?: () => void }) {
  const web = useRef<WebView>(null);
  const [hazir, setHazir] = useState(false);
  const [gorunur] = useState(() => new Animated.Value(0));
  const kaynak = useMemo(() => ({ html: sayfa(url, GUNLUK), baseUrl: '' }), [url]);
  const konumRef = useRef(konum);
  const yukRef = useRef(onYuklendi);
  const onOlayRef = useRef(onOlay);
  const ilkOynuyor = useRef(false);
  useEffect(() => {
    konumRef.current = konum;
    yukRef.current = onYuklendi;
    onOlayRef.current = onOlay;
  });
  const yer = () => `${Math.max(0, konumRef.current() || 0).toFixed(3)},${Date.now()}`;
  useEffect(() => {
    if (!hazir) return;
    if (oynuyor) {
      web.current?.injectJavaScript(`basla(${yer()});true;`);
      // Sesin yeri saniyede dört kez gönderilir, video ona uyar.
      const es = setInterval(() => web.current?.injectJavaScript(`es(${yer()});true;`), 250);
      return () => clearInterval(es);
    }
    // Ses bitince video yarım saniye daha sürer ve kendiliğinden biter; yalnız ses yeniden başlayınca başa sarılır.
    const z = setTimeout(() => web.current?.injectJavaScript('dur();true;'), 700);
    return () => clearTimeout(z);
  }, [oynuyor, hazir]);
  const goster = (v: number) => Animated.timing(gorunur, { toValue: v, duration: v ? 80 : 220, useNativeDriver: true }).start();
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: gorunur }]} pointerEvents="none" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <WebView
        ref={web}
        source={kaynak}
        originWhitelist={['*']}
        onMessage={(e) => {
          const m = e.nativeEvent.data;
          if (GUNLUK) console.warn('[uye-video]', m, url.startsWith('data:') ? `yerel ${url.length}` : url.slice(-30));
          if (m !== 'oynuyor' && !m.startsWith('fark:')) onOlayRef.current?.(m);
          // Sayfadan gelen her haber sayfanın çalıştığını gösterir; ilk "hazir" haberi bazen köprü kurulmadan gidip kayboluyor (18 Ara emülatör).
          setHazir(true);
          if (m === 'yuklendi') yukRef.current?.();
          else if (m === 'hazir' || m === 'yerel' || m === 'yedege' || m.startsWith('fark:') || m.startsWith('takildi')) return;
          else {
            if (m === 'oynuyor' && !ilkOynuyor.current) {
              ilkOynuyor.current = true;
              onOlayRef.current?.('ilk-oynuyor');
            }
            goster(m === 'oynuyor' ? 1 : 0);
          }
        }}
        onError={(e) => {
          onOlayRef.current?.(`webview-hata ${e.nativeEvent.description ?? ''}`.slice(0, 120));
          yukRef.current?.();
        }}
        onRenderProcessGone={() => onOlayRef.current?.('render-sureci-oldu')}
        onContentProcessDidTerminate={() => onOlayRef.current?.('icerik-sureci-oldu')}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
        mixedContentMode="compatibility"
        androidLayerType="hardware"
        webviewDebuggingEnabled={GUNLUK}
        style={s.web}
      />
    </Animated.View>
  );
}

// Deneme paketinde (emülatör) video olayları günlüğe yazılır; mağaza paketinde kapalı.
const GUNLUK = process.env.EXPO_PUBLIC_SAHTE_TANIMA === '1';

const s = StyleSheet.create({ web: { flex: 1, backgroundColor: 'transparent' } });
