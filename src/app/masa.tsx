import { useFiligranGizle } from '@/lib/filigran-durum';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Animated, AppState, BackHandler, Easing, ImageBackground, Platform, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';
import { getAllCards } from '@/db/database';
import type { CardWithLaw } from '@/db/schema';
import { useBrans } from '@/lib/brans-context';
import { imzaliUrller } from '@/lib/imzali-url';
import { supabase } from '@/lib/supabase';
import { useUyelik } from '@/lib/uyelik-context';
import { useKisiselOzellik } from '@/lib/ozellik';
import { MASA_TEMA_JS } from '@/components/yeni-ui/masa-tema';
import { R } from '@/components/yeni-ui/ortak';
import { YuvarlakDugme } from '@/components/yeni-ui/parcalar';
import { WebCerceve, WebDurum } from '@/components/yeni-ui/web-cerceve';
import { useNewUI } from '@/lib/yeni-ui';

/**
 * HAREKÂT MERKEZİ (eski adı Harekât Masası; başkan, 29 Eyl 2026: "bunu uygulamaya ekle, sadece ben göreyim").
 * EKSİK TARAMASI: Röntgen (kanun bazlı) / Check-up (madde bazlı) → kayıtlı Altın Özet.
 * Sayfa sunucudan gelir (`icerik/tarama/masa.html`, imzalı URL) → OTA'sız güncellenir; son inen kopya
 * cihazda saklanır, bağlantı yoksa onunla açılır. Giriş Karargâh'ta `eksik-tarama` kişisel bayrağıyla açılır.
 *
 * İLERLEME (29 Eyl, başkan: "yayınladığımızda kullanıcıların ilerlemelerini kaydetmen lazım"):
 * sunucuda `merkez_ilerleme` (user_id → veri jsonb, RLS: herkes yalnız kendi satırı). Açılışta satır okunur ve
 * sayfaya `window.MERKEZ_KAYIT` ile verilir; sayfa her değişiklikte postMessage({tip:'kaydet', veri}) yollar,
 * biz upsert ederiz. Arka plana geçince sayfadan son hâli isteriz (window.merkezFlush).
 */
// Sayfa BRANŞA GÖRE (30 Eyl, başkan: "tüm branşları o şekilde yapman lazım"): tarama/masa-<brans>.html
// (müşterek + o branşın mevzuatı). Branş seçilmemişse eski tek dosya (MEBS).
// 17 Ara 2026: yeni temada sayfanın 2. sürümü (`v2/` klasörü) açılır; eski temadakiler kendi sayfasını görmeye devam eder.
const yolBul = (brans: string | null, premium: boolean, v2: boolean) =>
  `${premium ? 'tarama' : 'tarama-ucretsiz'}/${v2 ? `v2/masa-${brans ?? 'mebs'}.html` : brans ? `masa-${brans}.html` : 'masa.html'}`;
const ONBELLEK_KLASOR = FileSystem.documentDirectory ? `${FileSystem.documentDirectory}jsps/` : null;
const onbellekBul = (brans: string | null, premium: boolean, v2: boolean) =>
  ONBELLEK_KLASOR ? `${ONBELLEK_KLASOR}masa-${brans ?? 'mebs'}${premium ? '' : '-ucretsiz'}${v2 ? '-v2' : ''}.html` : null;
const ZEMIN = '#043C54';
// Yükleme ekranı (başkan, 29 Eyl: "hazırlanıyor falan yazsın, böyle çok yavan"): dağ zemini + sırayla değişen satır.
const HAZIRLIK_SATIRLARI = [
  'Kanunlar sıraya diziliyor…',
  'Soru bankası açılıyor…',
  'Röntgen cihazı ısınıyor…',
  'Altın Özet notları raftan iniyor…',
  'Eksiklerin yerini tespit edeceğiz…',
];

async function kullaniciId(): Promise<string | null> {
  if (!supabase) return null;
  for (let i = 0; i < 6; i++) {
    try {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user?.id) return data.session.user.id;
    } catch {
      /* oturum henüz yok */
    }
    await new Promise((c) => setTimeout(c, 250));
  }
  return null;
}

export default function MasaEkrani() {
  const sadeAdlar = useKisiselOzellik('sade-adlar');
  const yeniUI = useNewUI();
  const yeniAd = sadeAdlar || yeniUI;
  const alt = useSafeAreaInsets().bottom;
  const router = useRouter();
  const { brans, yukleniyor: bransYukleniyor } = useBrans();
  // PREMİUM KAPISI (başkan, 30 Eyl): "kilit soru çözümünden hemen önce; içeride gezebilsin ama Altın Özet'i göremesin."
  // Üye değilse sayfanın ÜCRETSİZ sürümü yüklenir (tarama-ucretsiz/…: soru metni ve özet notu YOK, yalnız sayılar);
  // sayfa "Röntgen çek / Check-up / Altın Özet" basılınca {tip:'paywall'} yollar → ödeme ekranı.
  const { premium, yukleniyor: uyelikYukleniyor } = useUyelik();
  const web = useRef<WebView>(null);
  const [html, setHtml] = useState<string | null>(null);
  const [kayit, setKayit] = useState<string | null>(null); // JSON (sunucudaki ilerleme) — '{}' = yok
  const [hata, setHata] = useState(false);
  const [deneme, setDeneme] = useState(0); // "Tekrar dene" sayacı
  // Filigran yalnız telifli içerik ekrandayken (soru, Altın Özet, yanlış listesi). Giriş ve liste sayfalarında gizli (başkan, 17 Ara).
  const [icerikVar, setIcerikVar] = useState(false);
  useFiligranGizle(hata || !icerikVar);
  const [satir, setSatir] = useState(0);
  // Açılış sahnesi en az 5 sn dursun (başkan: "logo gibi olsun, yazılar okunsun").
  const [minSure, setMinSure] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMinSure(true), 5000);
    return () => clearTimeout(t);
  }, []);
  // RÖNTGEN TARAMA EFEKTİ (başkan): ışık çizgisi yukarıdan aşağı süpürür.
  const [alanBoyu, setAlanBoyu] = useState(0);
  const tarama = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const d = Animated.loop(Animated.timing(tarama, { toValue: 1, duration: 2200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }));
    d.start();
    return () => d.stop();
  }, [tarama]);
  const uid = useRef<string | null>(null);
  useEffect(() => {
    const t = setInterval(() => setSatir((i) => (i + 1) % HAZIRLIK_SATIRLARI.length), 1250);
    return () => clearInterval(t);
  }, []);
  const derinlik = useRef(0); // sayfanın kendi ekran yığını (giriş=0)
  // Geri: sayfa içinde bir önceki ekran varsa oraya, yoksa Karargâh'a.
  const geri = () => {
    if (derinlik.current > 0) web.current?.injectJavaScript('window.merkezGeri && window.merkezGeri(); true;');
    else router.back();
  };

  useEffect(() => {
    if (bransYukleniyor || uyelikYukleniyor) return; // branş ve üyelik bilinmeden hangi sayfa? bekle
    let yasiyor = true;
    setHtml(null);
    const YOL = yolBul(brans, premium, yeniUI);
    const ONBELLEK = onbellekBul(brans, premium, yeniUI);
    void (async () => {
      // 1) sunucudaki ilerleme (sayfadan ÖNCE hazır olmalı: açılışta gömülür)
      try {
        uid.current = await kullaniciId();
        if (uid.current && supabase) {
          const { data } = await supabase.from('merkez_ilerleme').select('veri').eq('user_id', uid.current).maybeSingle();
          if (yasiyor) setKayit(JSON.stringify((data as { veri?: unknown } | null)?.veri ?? {}));
        } else if (yasiyor) setKayit('{}');
      } catch {
        if (yasiyor) setKayit('{}');
      }
      // 2) sayfa
      let yerel: string | null = null;
      try {
        if (ONBELLEK && (await FileSystem.getInfoAsync(ONBELLEK)).exists) yerel = await FileSystem.readAsStringAsync(ONBELLEK);
      } catch {
        /* önbellek yok */
      }
      try {
        const url = (await imzaliUrller([YOL])).get(YOL);
        if (!url) throw new Error('url yok');
        const cevap = await fetch(url);
        if (!cevap.ok) throw new Error(String(cevap.status));
        const metin = await cevap.text();
        if (metin.length < 100_000 || !metin.includes('Harekât')) throw new Error('bozuk');
        if (yasiyor) setHtml(metin);
        if (ONBELLEK && ONBELLEK_KLASOR) {
          await FileSystem.makeDirectoryAsync(ONBELLEK_KLASOR, { intermediates: true }).catch(() => {});
          await FileSystem.writeAsStringAsync(ONBELLEK, metin).catch(() => {});
        }
      } catch {
        if (!yasiyor) return;
        if (yerel) setHtml(yerel);
        else setHata(true);
      }
    })();
    // arka plana geçerken sayfadaki son hâli iste
    const abone = AppState.addEventListener('change', (d) => {
      if (d !== 'active') web.current?.injectJavaScript('window.merkezFlush && window.merkezFlush(); true;');
    });
    const donanim = Platform.OS === 'android' ? BackHandler.addEventListener('hardwareBackPress', () => { geri(); return true; }) : null;
    return () => {
      yasiyor = false;
      abone.remove();
      donanim?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bransYukleniyor, uyelikYukleniyor, premium, deneme, yeniUI]);

  // "Karta git" (başkan, 30 Eyl): check-up analizindeki eksik maddeden uygulamadaki konu kartına. Karargâh'taki
  // maddeKartinaGit ile aynı seçim: o kanun + o madde numaralı kartlar, özet/ayırt görseli olmayan önce.
  const kartlar = useRef<CardWithLaw[] | null>(null);
  async function kartaGit(kanun: number, maddeNo: string) {
    if (!kanun) return;
    const hedef = /(\d+)/.exec(maddeNo)?.[1] ?? maddeNo;
    if (!kartlar.current) kartlar.current = await getAllCards();
    // madde_no "6284 Ailenin Korunması m.5" biçiminde olabilir → İLK sayı değil, " m." SONRASI sayı alınır
    // (30 Eyl denetimi: etiketi rakamlı 5 kanunda ilk-sayı kuralı hiç eşleşmiyordu).
    const kartNo = (c: CardWithLaw) => / m\.(?:Ek )?(\d+)/.exec(c.madde_no ?? '')?.[1] ?? '';
    const havuz = kartlar.current.filter((c) => c.law_id === kanun && kartNo(c) === hedef);
    const kart = havuz.find((c) => !(c.gorsel_yolu && /_(ayirt|ozet)(_|$)/i.test(c.gorsel_yolu))) ?? havuz[0];
    if (kart) router.push({ pathname: '/akis', params: { lawId: String(kanun), kart: String(kart.id) } });
    else router.push({ pathname: '/patika', params: { lawId: String(kanun) } });
  }

  // KULLANIM OLAYLARI (başkan, 30 Eyl: "kim açmış, kaçı kilide takılmış göreyim"): merkez_olay tablosu.
  // acti = ekran hazır; kilit = üye olmayan kilitli düğmeye bastı; rontgen/checkup/devam/ozet = üye başlattı.
  const olayYaz = (olay: string, ayrinti?: unknown) => {
    if (!olay || !uid.current || !supabase) return;
    void supabase
      .from('merkez_olay')
      .insert({ user_id: uid.current, olay, ayrinti: ayrinti && typeof ayrinti === 'object' ? ayrinti : {}, premium, brans })
      .then(() => {});
  };
  const actiYazildi = useRef(false);

  const mesaj = (e: WebViewMessageEvent) => {
    try {
      const m = JSON.parse(e.nativeEvent.data) as { tip?: string; veri?: unknown; n?: number; kanun?: number; madde?: string };
      if (m.tip === 'geri') { geri(); return; }
      if (m.tip === 'derinlik') { derinlik.current = Number(m.n) || 0; return; }
      if (m.tip === 'icerik') { setIcerikVar(!!(m as { v?: boolean }).v); return; }
      if (m.tip === 'kart') { void kartaGit(Number(m.kanun), String(m.madde ?? '')); return; }
      if (m.tip === 'paywall') { router.push('/paywall'); return; }
      if (m.tip === 'olay') { olayYaz(String((m as { olay?: string }).olay ?? ''), (m as { ayrinti?: unknown }).ayrinti); return; }
      if (m.tip !== 'kaydet' || !m.veri || !uid.current || !supabase) return;
      void supabase
        .from('merkez_ilerleme')
        .upsert({ user_id: uid.current, veri: m.veri, guncelleme: new Date().toISOString() }, { onConflict: 'user_id' })
        .then(() => {});
    } catch {
      /* bozuk mesaj */
    }
  };

  const hazir = html && kayit !== null && minSure;
  useEffect(() => {
    if (hazir && !actiYazildi.current) { actiYazildi.current = true; olayYaz('acti'); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hazir]);
  if (yeniUI)
    return (
      <WebCerceve
        baslik={yeniAd ? 'Eksik Taraması' : 'Harekât Merkezi'}
        onGeri={geri}
        sag={
          <YuvarlakDugme
            ikon="flag-outline"
            ad="Hata ya da öneri bildir"
            onPress={() =>
              router.push({ pathname: '/geri-bildirim', params: { baslik: yeniAd ? 'Eksik Taraması' : 'Harekât Merkezi', kanun: 'Eksik Taraması' } })
            }
          />
        }>
        {hazir ? (
          <>
            <WebView
              ref={web}
              style={[styles.web, { backgroundColor: R.krem }]}
              source={{ html: html!, baseUrl: 'https://mevzujsps.com/masa' }}
              originWhitelist={['*']}
              domStorageEnabled
              javaScriptEnabled
              setSupportMultipleWindows={false}
              allowsBackForwardNavigationGestures={false}
              injectedJavaScriptBeforeContentLoaded={`window.MERKEZ_KAYIT = ${kayit}; window.MERKEZ_UID = ${JSON.stringify(uid.current ?? '')}; window.MERKEZ_PREMIUM = ${premium ? 'true' : 'false'}; ${MASA_TEMA_JS}`}
              // Android'de ilk ekleme kaçarsa: sayfa yüklenince bir kez daha (ikinci kez çalışmaz).
              injectedJavaScript={MASA_TEMA_JS + KENAR_JS + ICERIK_JS}
              onMessage={mesaj}
            />
            <View style={{ height: alt, backgroundColor: R.krem }} />
          </>
        ) : (
          <WebDurum
            baslik={yeniAd ? 'Eksik Taraması hazırlanıyor' : 'Harekât Merkezi hazırlanıyor'}
            satir={HAZIRLIK_SATIRLARI[satir]}
            hata={hata}
            hataBaslik="Sayfa yüklenemedi"
            hataMetin="İnternet bağlantını kontrol edip tekrar dene."
            dugme={{
              metin: 'Tekrar dene',
              onPress: () => {
                setHata(false);
                setDeneme((n) => n + 1);
              },
            }}
          />
        )}
      </WebCerceve>
    );
  return (
    <SafeAreaView style={styles.kap} edges={hazir ? ['top', 'bottom'] : ['top']}>
      <StatusBar style="light" />
      <View style={styles.ust}>
        <Pressable onPress={geri} hitSlop={12} accessibilityRole="button" accessibilityLabel="Geri">
          <MaterialCommunityIcons name="arrow-left" size={24} color="#ECE6D8" />
        </Pressable>
        <AppText variant="govde" bold style={styles.baslik}>
          {yeniAd ? 'Eksik Taraması' : 'Harekât Merkezi'}
        </AppText>
      </View>
      {hazir ? (
        <WebView
          ref={web}
          style={styles.web}
          source={{ html: html!, baseUrl: 'https://mevzujsps.com/masa' }}
          originWhitelist={['*']}
          domStorageEnabled
          javaScriptEnabled
          setSupportMultipleWindows={false}
          // Yerel geri hareketi KAPALI (pushState ile birlikte WKWebView ekranı donduruyordu); kenar kaydırmasını sayfa kendi algılar.
          allowsBackForwardNavigationGestures={false}
          injectedJavaScriptBeforeContentLoaded={`window.MERKEZ_KAYIT = ${kayit}; window.MERKEZ_UID = ${JSON.stringify(uid.current ?? '')}; window.MERKEZ_PREMIUM = ${premium ? 'true' : 'false'}; true;`}
          injectedJavaScript={ICERIK_JS}
          onMessage={mesaj}
        />
      ) : (
        <ImageBackground
          source={require('../../assets/images/oyun-yukleme.webp')}
          style={styles.orta}
          resizeMode="cover"
          onLayout={(e) => setAlanBoyu(e.nativeEvent.layout.height)}>
          <View style={styles.yuklemePerde} />
          {!hata && alanBoyu > 0 ? (
            <Animated.View
              pointerEvents="none"
              style={[styles.taramaKusagi, { transform: [{ translateY: tarama.interpolate({ inputRange: [0, 1], outputRange: [-160, alanBoyu + 20] }) }] }]}>
              <LinearGradient colors={['rgba(67,203,218,0)', 'rgba(67,203,218,0.28)', 'rgba(143,227,245,0.95)']} style={styles.taramaIz} />
              <View style={styles.taramaCizgi} />
            </Animated.View>
          ) : null}
          {hata ? (
            <AppText variant="kucuk" style={styles.hata}>
              Merkez yüklenemedi. İnternet bağlantını kontrol edip tekrar dene.
            </AppText>
          ) : (
            <View style={styles.yuklemeKutu}>
              <View style={styles.yuklemeHalka}>
                <MaterialCommunityIcons name="radar" size={46} color="#F8D57A" />
              </View>
              <AppText variant="baslik" style={styles.yuklemeBaslik}>
                {yeniAd ? 'Eksik Taraması hazırlanıyor' : 'Harekât Merkezi hazırlanıyor'}
              </AppText>
              <AppText variant="govde" bold style={styles.yuklemeSatir}>
                {HAZIRLIK_SATIRLARI[satir]}
              </AppText>
              <ActivityIndicator color="#F3C24A" style={styles.yuklemeSpinner} />
            </View>
          )}
        </ImageBackground>
      )}
    </SafeAreaView>
  );
}

/** Sayfada telifli içerik (soru, şık, Altın Özet maddesi, yanlış soru listesi, konu notu) var mı? Değiştikçe uygulamaya bildirir. */
const ICERIK_JS = `(function(){if(window.__icerik)return;window.__icerik=1;var son=null;
var SEC='.kart.soru,.siklar,.ySoru,.yoSoru,.yoKart,.mBlok,.not,.yanlisListe';
function bak(){var v=!!document.querySelector(SEC);if(v!==son){son=v;try{window.ReactNativeWebView.postMessage(JSON.stringify({tip:'icerik',v:v}));}catch(e){}}}
new MutationObserver(function(){clearTimeout(window.__icZ);window.__icZ=setTimeout(bak,80);}).observe(document.body,{childList:true,subtree:true});bak();})(); true;`;

/** iPhone: sol kenardan kaydırınca geri düğmesinin işi yapılır (sayfa kendi geçmişinde bir adım döner). */
const KENAR_JS =
  Platform.OS === 'ios'
    ? `(function(){if(window.__kenar)return;window.__kenar=1;var b=null;
document.addEventListener('touchstart',function(e){var t=e.touches[0];b=e.touches.length===1&&t.clientX<32?t:null;},{passive:true});
document.addEventListener('touchend',function(e){if(!b)return;var t=e.changedTouches[0],x=t.clientX-b.clientX,y=Math.abs(t.clientY-b.clientY);b=null;
if(x>60&&x>y*2)window.ReactNativeWebView.postMessage(JSON.stringify({tip:'geri'}));},{passive:true});})(); true;`
    : '';

const styles = StyleSheet.create({
  kap: { flex: 1, backgroundColor: ZEMIN },
  ust: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingHorizontal: Spacing.four, paddingVertical: Spacing.two },
  baslik: { color: '#ECE6D8' },
  web: { flex: 1, backgroundColor: ZEMIN },
  orta: { flex: 1, alignSelf: 'stretch', width: '100%', alignItems: 'center', justifyContent: 'center', padding: Spacing.four, overflow: 'hidden' },
  hata: { color: '#93A7B6', textAlign: 'center' },
  yuklemePerde: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(2,18,30,0.55)' },
  yuklemeKutu: { alignItems: 'center', gap: Spacing.two, paddingHorizontal: Spacing.four },
  yuklemeHalka: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 1.5,
    borderColor: 'rgba(243,194,74,0.7)',
    backgroundColor: 'rgba(3,40,60,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  yuklemeBaslik: { color: '#FFFFFF', textAlign: 'center', fontSize: 30, lineHeight: 36, textShadowColor: 'rgba(0,15,25,0.9)', textShadowRadius: 12 },
  yuklemeSatir: { color: '#F8D57A', textAlign: 'center', minHeight: 26, fontSize: 18, lineHeight: 24, fontWeight: '700', textShadowColor: 'rgba(0,15,25,0.9)', textShadowRadius: 8 },
  yuklemeSpinner: { marginTop: Spacing.two },
  taramaKusagi: { position: 'absolute', left: 0, right: 0, top: 0, height: 160 },
  taramaIz: { flex: 1 },
  taramaCizgi: {
    height: 3,
    backgroundColor: '#B8F3FF',
    shadowColor: '#43CBDA',
    shadowOpacity: 0.9,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
});
