/**
 * KONUŞAN ÜYE VİDEOSU (16 Ara 2026). Sorunun sesine göre hazırlanmış sessiz video; ses ayrıca çalar
 * (hooks/use-soru-sesi.ts). Pakette video oynatıcı yok, mağazasız güncellemeyle de gelsin diye WebView kullanılır.
 * Video inmezse ya da oynamazsa görünmez kalır, alttaki resim durur.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const sayfa = (url: string) => `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:transparent;overflow:hidden}video{width:100%;height:100%;object-fit:cover;display:block}</style></head><body><video id="v" muted playsinline webkit-playsinline preload="auto" disablepictureinpicture src="${url.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"></video><script>
var v=document.getElementById('v'),h=function(m){window.ReactNativeWebView.postMessage(m)};v.muted=true;
function basla(k){try{v.currentTime=k}catch(e){}var p=v.play();if(p&&p.catch)p.catch(function(){h('son')})}
function dur(){v.pause();h('son')}
v.addEventListener('timeupdate',function(){if(!v.paused&&v.currentTime>0)h('oynuyor')});
v.addEventListener('ended',function(){h('son')});v.addEventListener('error',function(){h('hata:'+(v.error?v.error.code:'?'))});h('hazir');
</script></body></html>`;

export function UyeVideosu({ url, oynuyor, konum }: { url: string; oynuyor: boolean; /** Sesin o anki yeri, saniye. */ konum: () => number }) {
  const web = useRef<WebView>(null);
  const [hazir, setHazir] = useState(false);
  const [gorunur] = useState(() => new Animated.Value(0));
  const kaynak = useMemo(() => ({ html: sayfa(url), baseUrl: '' }), [url]);
  const konumRef = useRef(konum);
  useEffect(() => {
    konumRef.current = konum;
  });
  useEffect(() => {
    if (!hazir) return;
    // Ses bitince video yarım saniye daha sürer ve kendiliğinden biter; yalnız ses yeniden başlayınca başa sarılır.
    if (oynuyor) web.current?.injectJavaScript(`basla(${Math.max(0, konumRef.current() || 0).toFixed(2)});true;`);
    else {
      const z = setTimeout(() => web.current?.injectJavaScript('dur();true;'), 700);
      return () => clearTimeout(z);
    }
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
          if (GUNLUK) console.warn('[uye-video]', m, url.slice(-30));
          if (m === 'hazir') setHazir(true);
          else goster(m === 'oynuyor' ? 1 : 0);
        }}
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
