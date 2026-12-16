/**
 * GENEL KÜLTÜR KONUSU (16 Ara 2026, başkan: "uygulamaya ekle bakalım") — örnek konu Kongreler ve
 * Misak-ı Millî. Tek rota, üç görünüm: `/konu` kart listesi, `/konu?kart=3` kart, `/konu?test=1` test.
 * Yalnız yeni temada. Kanun veritabanına GİRMEZ: kart sayısı, ilerleme, tekrar ve puan etkilenmez.
 * Ses kart açılınca başlar (kanun kartlarıyla aynı oynatıcı ve aynı başlatma tercihi).
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { Redirect, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KONGRE_KARISAN, KONGRE_KARTLARI, KONGRE_SORULARI, type KonuKart } from '../assets/konu-kongreler';
import { GorselZoom } from '@/components/card-flow/gorsel-zoom';
import { SesOynatici } from '@/components/card-flow/ses-oynatici';
import { HataBildirDugmesi } from '@/components/sinav/hata-bildir';
import { KararDugmeleri, KartUst, SesSeridi } from '@/components/yeni-ui/kart';
import { Bas, golge, R, Yazi } from '@/components/yeni-ui/ortak';
import { Bolum, Dugme, Kart, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { YeniSoru } from '@/components/yeni-ui/test';
import { YeniTestSonuc } from '@/components/yeni-ui/test-sonuc';
import { ICERIK_TABANI } from '@/constants/config';
import { CardFlowMaxWidth } from '@/constants/theme';
import { useImzaliTazele } from '@/hooks/use-imzali-tazele';
import { hafifDokun } from '@/lib/dokunus';
import { imzaliAktif, imzaliUriSync, imzaliYenidenDene } from '@/lib/imzali-cache';
import { SES_HIZLARI, sesHizDurum } from '@/lib/ses-hiz';
import { useFiligranGizle } from '@/lib/filigran-durum';
import { useYatayEkran } from '@/lib/yatay';
import { useNewUI } from '@/lib/yeni-ui';

const BASLIK = 'Kongreler ve Misak-ı Millî';
const OKUNAN = 'jsps.konu.kongreler.okunan';

async function okunanlar(): Promise<number[]> {
  try {
    const x: unknown = JSON.parse((await AsyncStorage.getItem(OKUNAN)) ?? '[]');
    return Array.isArray(x) ? x.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

async function okunduYaz(no: number): Promise<void> {
  const eski = await okunanlar();
  if (!eski.includes(no)) await AsyncStorage.setItem(OKUNAN, JSON.stringify([...eski, no])).catch(() => {});
}

const gorselUri = (yol: string): string | null => (imzaliAktif() ? imzaliUriSync(yol) : `${ICERIK_TABANI}/${yol}`);

const geriDon = () => (router.canGoBack() ? router.back() : router.replace('/mevzuat'));

export default function KonuEkrani() {
  const yeniUI = useNewUI();
  const { kart, test, yalniz } = useLocalSearchParams<{ kart?: string; test?: string; yalniz?: string }>();
  if (!yeniUI) return <Redirect href="/mevzuat" />;
  if (test) return <KonuTest />;
  // `yalniz=3,4`: testten gelindi, yalnız yanlış yapılan kartlar gezilir.
  const secili = yalniz ? KONGRE_KARTLARI.filter((k) => yalniz.split(',').includes(String(k.no))) : KONGRE_KARTLARI;
  const sira = secili.findIndex((k) => String(k.no) === kart);
  return sira >= 0 ? <KonuKarti key={`${kart}-${yalniz ?? ''}`} liste={secili} ilk={sira} testten={!!yalniz} /> : <KonuListe />;
}

function KonuListe() {
  useFiligranGizle(true);
  const [okunan, setOkunan] = useState<number[]>([]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void okunanlar().then((x) => {
        if (!iptal) setOkunan(x);
      });
      return () => {
        iptal = true;
      };
    }, []),
  );
  return (
    <YeniSayfa
      baslik={BASLIK}
      alt="Atatürk İlkeleri ve İnkılap Tarihi"
      onGeri={geriDon}
      altSabit={<Dugme metin={`Testi çöz, ${KONGRE_SORULARI.length} soru`} ikon="pencil-outline" onPress={() => router.push('/konu?test=1')} />}>
      {KONGRE_KARTLARI.map((k) => {
        const bitti = okunan.includes(k.no);
        return (
          <Bas
            key={k.no}
            onPress={() => {
              hafifDokun();
              router.push({ pathname: '/konu', params: { kart: String(k.no) } });
            }}
            accessibilityRole="button"
            accessibilityLabel={`${k.baslik}, ${k.tarih}${bitti ? ', öğrenildi' : ''}`}
            style={s.satir}>
            <View style={s.no}>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
                {k.no}
              </Yazi>
            </View>
            <View style={s.satirOrta}>
              <Yazi boyut={16} agirlik="kalin">
                {k.baslik}
              </Yazi>
              <Yazi boyut={13} renk={R.soluk}>
                {k.tarih}
              </Yazi>
            </View>
            <MaterialCommunityIcons name={bitti ? 'check-circle' : 'chevron-right'} size={24} color={bitti ? R.yesil : R.altinKoyu} />
          </Bas>
        );
      })}
      <Bolum ad="Karıştırılanlar" />
      <Kart style={s.karisan}>
        {KONGRE_KARISAN.map(([konu, dogru, yanlis], i) => (
          <View key={konu} style={[s.karisanSatir, i > 0 && s.ustCizgi]}>
            <Yazi boyut={14.5}>{konu}</Yazi>
            <View style={s.ikili}>
              <MaterialCommunityIcons name="check-circle" size={17} color={R.yesil} />
              <Yazi boyut={14} agirlik="kalin" renk={R.yesil}>
                {dogru}
              </Yazi>
            </View>
            <View style={s.ikili}>
              <MaterialCommunityIcons name="close-circle" size={17} color={R.kirmiziKoyu} />
              <Yazi boyut={13.5} renk={R.kirmiziKoyu}>
                {yanlis} değil
              </Yazi>
            </View>
          </View>
        ))}
      </Kart>
    </YeniSayfa>
  );
}

const SWIPE_ESIK = 45;

/**
 * KART (16 Ara, başkan: "normal kart ekranının birebir aynısı olsun, madde metni yerine özet metin").
 * Ölçüler app/akis.tsx ile aynı. Kanun tekrarına (SRS) girmez: "Öğrendim" yalnız bu konuda işaretler,
 * "Tekrar göster" kartı bu turun sonuna ekler.
 */
function KonuKarti({ liste, ilk, testten }: { liste: KonuKart[]; ilk: number; testten: boolean }) {
  useImzaliTazele(); // imzalı bağlantı gelince görsel yerine oturur
  const yatay = useYatayEkran();
  const [kuyruk, setKuyruk] = useState(liste);
  const [sira, setSira] = useState(ilk);
  const [hata, setHata] = useState(false);
  const [gorundu, setGorundu] = useState(false);
  const [buyuk, setBuyuk] = useState(false);
  const [ozet, setOzet] = useState(false);
  const [alan, setAlan] = useState({ w: 0, h: 0 });
  const [ses, setSes] = useState<{ oran: number; sure: number | null }>({ oran: 0, sure: null });
  const [oynuyor, setOynuyor] = useState(false);
  const [hiz, setHiz] = useState<number>(SES_HIZLARI[sesHizDurum.idx]);
  const sar = useRef<((oran: number) => void) | null>(null);
  const calDur = useRef<(() => void) | null>(null);
  const hizDegis = useRef<(() => void) | null>(null);
  const ilerleme = useCallback((oran: number, _kalan: number | null, sure?: number | null) => setSes({ oran, sure: sure ?? null }), []);
  const sarAl = useCallback((f: ((oran: number) => void) | null) => void (sar.current = f), []);
  const calDurAl = useCallback((f: (() => void) | null) => void (calDur.current = f), []);
  const hizAl = useCallback((f: (() => void) | null) => void (hizDegis.current = f), []);
  const bitti = sira >= kuyruk.length;
  useFiligranGizle(bitti);
  const k = kuyruk[Math.min(sira, kuyruk.length - 1)];
  const uri = gorselUri(k.gorsel);
  // Sıradaki görsel önceden istensin, beklenmesin.
  const sonrakiYol = kuyruk[sira + 1]?.gorsel;
  const sonrakiUri = sonrakiYol ? gorselUri(sonrakiYol) : null;
  useEffect(() => {
    if (sonrakiUri) void Image.prefetch(sonrakiUri).catch(() => {});
  }, [sonrakiUri]);
  useEffect(() => {
    if (!ozet) return;
    const abone = BackHandler.addEventListener('hardwareBackPress', () => {
      setOzet(false);
      return true;
    });
    return () => abone.remove();
  }, [ozet]);

  const git = (i: number) => {
    setSira(i);
    setOzet(false);
    setHata(false);
    setGorundu(false);
    setSes({ oran: 0, sure: null });
  };
  const kaydir = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetX([-20, 20])
    .failOffsetY([-15, 15])
    .onEnd((e) => {
      if (!gorundu && !hata) return; // görsel görünene kadar kaydırma kilitli (yüklenemezse açık)
      if (e.translationX <= -SWIPE_ESIK && sira + 1 < kuyruk.length) git(sira + 1);
      else if (e.translationX >= SWIPE_ESIK && sira > 0) git(sira - 1);
    });
  const bildir = () =>
    router.push({ pathname: '/geri-bildirim', params: { baslik: k.baslik, kanun: `Genel Kültür, ${BASLIK}`, madde_no: k.tarih } });

  if (bitti)
    return (
      <YeniSayfa
        baslik={BASLIK}
        onGeri={geriDon}
        geriIkon="close"
        altSabit={
          <View style={s.ikiDugme}>
            <Dugme tur="ikinci" metin={testten ? 'Kartlara dön' : 'Konuya dön'} onPress={() => (testten ? router.replace('/konu') : geriDon())} style={s.esnek} />
            <Dugme metin={testten ? 'Teste dön' : 'Testi çöz'} onPress={() => (testten ? geriDon() : router.replace('/konu?test=1'))} style={s.esnek} />
          </View>
        }>
        <Kart style={s.bitti}>
          <MaterialCommunityIcons name="check-decagram" size={54} color={R.yesil} />
          <Yazi boyut={20} agirlik="serif" renk={R.yesilKoyu}>
            Bu turu tamamladın
          </Yazi>
          <Yazi boyut={15} renk={R.soluk} style={s.orta}>
            Şimdi testi çöz, kartlardan aklında ne kaldığını gör.
          </Yazi>
        </Kart>
      </YeniSayfa>
    );

  // Kutu görselin oranında (2:3) ve kalan alana sığar; kenara, çizgiye ve ses şeridine değmez.
  const en = Math.max(0, Math.min(alan.w - 12, ((alan.h - 14) * 2) / 3));
  return (
    <SafeAreaView style={s.ekran} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="dark" />
      <KartUst baslik={k.baslik} alt={`${k.tarih}, kart ${sira + 1}/${kuyruk.length}`} yuzde={(sira / kuyruk.length) * 100} onKapat={geriDon} onBildir={bildir} />
      <View style={[s.kolon, yatay && s.kolonYatay]}>
        <View style={s.gorselAlan} onLayout={(e) => setAlan({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
          <GestureDetector gesture={kaydir}>
            <View style={[s.gorselSar, { width: en, height: en * 1.5 }]} collapsable={false}>
              <Pressable
                disabled={!uri && !hata}
                onPress={() => {
                  if (hata) {
                    setHata(false);
                    imzaliYenidenDene(k.gorsel);
                  } else setBuyuk(true);
                }}
                accessibilityRole="imagebutton"
                accessibilityLabel={hata ? 'Görseli yeniden yükle' : `${k.baslik} görseli, büyütmek için dokun`}
                style={s.esnek}>
                {uri && !hata ? (
                  <Image key={`${sira}-${k.no}`} source={{ uri }} style={s.esnek} contentFit="contain" transition={150} onLoad={() => setGorundu(true)} onError={() => setHata(true)} />
                ) : (
                  <View style={[s.esnek, s.bekle]}>
                    {hata ? <MaterialCommunityIcons name="refresh" size={30} color={R.yesilKoyu} /> : <ActivityIndicator color={R.yesil} />}
                    <Yazi boyut={14} renk={R.soluk}>
                      {hata ? 'Görsel yüklenemedi, yeniden denemek için dokun' : 'Görsel yükleniyor'}
                    </Yazi>
                  </View>
                )}
              </Pressable>
            </View>
          </GestureDetector>
          {ozet ? (
            <>
              <Pressable style={s.panelArka} onPress={() => setOzet(false)} accessibilityLabel="Özet metni kapat" />
              <View style={[s.panel, yatay && s.panelYatay]}>
                <View style={s.panelUst}>
                  <Yazi boyut={14} agirlik="kalin" renk={R.altinKoyu} style={s.esnek}>
                    Özet metin
                  </Yazi>
                  <Bas onPress={() => setOzet(false)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Özet metni kapat" style={s.panelKapat}>
                    <MaterialCommunityIcons name="close" size={22} color={R.yesilKoyu} />
                  </Bas>
                </View>
                <ScrollView key={k.no} style={s.esnek} contentContainerStyle={s.panelIc} showsVerticalScrollIndicator>
                  <OzetBolum ad="Bilmen gereken ayrıntılar" liste={k.ayrinti} />
                  <OzetBolum ad="Sınavda nasıl sorulur?" liste={k.sinav} />
                  <OzetBolum ad="Aklına çivile" liste={[k.civi]} />
                </ScrollView>
              </View>
            </>
          ) : null}
        </View>
        <View style={yatay ? s.yan : null}>
          {gorundu ? (
            <View style={s.gizli}>
              <SesOynatici
                key={`${sira}-${k.no}`}
                sesYolu={null}
                kovaYolu={k.ses}
                otomatikSor
                onIlerleme={ilerleme}
                onSarHazir={sarAl}
                onCalDurHazir={calDurAl}
                onHizHazir={hizAl}
                onOynuyor={setOynuyor}
              />
            </View>
          ) : null}
          <SesSeridi
            acik={gorundu}
            sesVar
            oynuyor={oynuyor}
            oran={ses.oran}
            sureSn={ses.sure}
            hiz={hiz}
            maddeAcik={ozet}
            metinAdi="Özet metin"
            onMadde={() => setOzet((x) => !x)}
            onCalDur={() => calDur.current?.()}
            onSar={(x) => sar.current?.(x)}
            onHiz={() => {
              hizDegis.current?.();
              setHiz(SES_HIZLARI[sesHizDurum.idx]);
            }}
          />
          <KararDugmeleri
            acik={gorundu || hata}
            hata={false}
            onOgrendim={() => {
              void okunduYaz(k.no);
              git(sira + 1);
            }}
            onTekrar={() => {
              setKuyruk((l) => [...l, k]);
              git(sira + 1);
            }}
          />
        </View>
      </View>
      {uri ? <GorselZoom gorsel={{ uri }} gorunur={buyuk} onKapat={() => setBuyuk(false)} /> : null}
    </SafeAreaView>
  );
}

function OzetBolum({ ad, liste }: { ad: string; liste: string[] }) {
  return (
    <View style={s.ozetBolum}>
      <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
        {ad}
      </Yazi>
      {liste.map((x) => (
        <View key={x} style={s.ozetSatir}>
          <View style={s.ozetNokta} />
          <Yazi boyut={16} style={[s.esnek, s.metin]}>
            {x}
          </Yazi>
        </View>
      ))}
    </View>
  );
}

function KonuTest() {
  const sorular = KONGRE_SORULARI;
  const [secimler, setSecimler] = useState<(number | null)[]>(() => sorular.map(() => null));
  const [index, setIndex] = useState(0);
  const [bitti, setBitti] = useState(false);
  const kilit = useRef(false); // çift dokunuş iki soru atlatmasın
  useEffect(() => {
    kilit.current = false;
  }, [index]);
  const soru = sorular[index];
  const kartaGit = (no: number) => router.push({ pathname: '/konu', params: { kart: String(no), yalniz: String(no) } });
  const dogru = sorular.filter((q, i) => secimler[i] === q.dogru).length;
  const yanlislar = sorular.flatMap((q, i) =>
    secimler[i] === q.dogru
      ? []
      : [{ no: i + 1, kaynak: q.kaynak, soru: q.soru, benim: secimler[i] ?? -1, dogru: q.dogru, siklar: q.siklar, aciklama: q.aciklama, eylem: 'İlgili kartı çalış', onEylem: () => kartaGit(q.kart) }],
  );
  const yuzde = Math.round((dogru / sorular.length) * 100);
  return (
    <SafeAreaView style={s.ekran} edges={bitti ? ['top', 'left', 'right', 'bottom'] : ['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <KartUst
        baslik="Kongreler testi"
        alt={bitti ? 'Sonuç' : `Soru ${index + 1}/${sorular.length}`}
        yuzde={null}
        onKapat={geriDon}
        onBildir={null}
        sag={
          bitti ? undefined : (
            <HataBildirDugmesi
              yeni
              soru={{ soruId: soru.id, soruMetni: soru.soru, siklar: soru.siklar, dogru: soru.dogru, kaynak: soru.kaynak, nerede: 'Genel Kültür, Kongreler testi' }}
            />
          )
        }
      />
      {bitti ? (
        <YeniTestSonuc
          dogru={dogru}
          toplam={sorular.length}
          yuzde={yuzde}
          puan={yuzde}
          toplamPuan={100}
          bos={0}
          yanlislar={yanlislar}
          tamNot={yanlislar.length === 0 ? 'Bütün soruları doğru çözdün.' : null}
          sonraki={null}
          onSonraki={() => {}}
          onZayif={() => {
            const nolar = [...new Set(yanlislar.map((y) => sorular[y.no - 1].kart))].sort((a, b) => a - b);
            router.push({ pathname: '/konu', params: { kart: String(nolar[0]), yalniz: nolar.join(',') } });
          }}
          onTekrar={() => {
            setSecimler(sorular.map(() => null));
            setIndex(0);
            setBitti(false);
          }}
          onBitir={geriDon}
        />
      ) : (
        <YeniSoru
          sorular={sorular}
          secimler={secimler}
          index={index}
          kartEtiketi="İlgili kartı çalış"
          onSec={(i) => setSecimler((x) => (x[index] === null ? x.map((v, n) => (n === index ? i : v)) : x))}
          onKart={() => kartaGit(soru.kart)}
          onGeri={() => setIndex((i) => Math.max(0, i - 1))}
          onIleri={() => {
            if (kilit.current) return;
            if (index + 1 >= sorular.length) setBitti(true);
            else {
              kilit.current = true;
              setIndex(index + 1);
            }
          }}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: R.krem },
  esnek: { flex: 1 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68, paddingHorizontal: 12, paddingVertical: 11, backgroundColor: R.kart, borderColor: R.kenar, borderWidth: 1, borderRadius: 18, ...golge },
  no: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altinZemin },
  satirOrta: { flex: 1, gap: 2 },
  karisan: { paddingVertical: 4, gap: 0 },
  karisanSatir: { paddingVertical: 11, gap: 4 },
  ustCizgi: { borderTopWidth: 1, borderTopColor: R.kenar },
  ikili: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  // Ölçüler app/akis.tsx ile aynı
  kolon: { flex: 1, width: '100%', maxWidth: CardFlowMaxWidth, alignSelf: 'center' },
  kolonYatay: { maxWidth: 1100, flexDirection: 'row' },
  yan: { width: '46%', maxWidth: 440, justifyContent: 'center' },
  gorselAlan: { flex: 1, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', paddingVertical: 8 },
  gorselSar: { borderRadius: 22, borderWidth: 1.5, borderColor: R.altin, backgroundColor: R.kart, overflow: 'hidden' },
  bekle: { alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20 },
  panelArka: { ...StyleSheet.absoluteFillObject, zIndex: 4 },
  panel: { position: 'absolute', left: 8, right: 8, bottom: 8, height: '46%', zIndex: 5, borderRadius: 18, borderWidth: 1, borderColor: R.altin, backgroundColor: R.kart, paddingHorizontal: 16, paddingTop: 10, ...golge, elevation: 8 },
  panelYatay: { top: 8, height: 'auto' },
  panelUst: { flexDirection: 'row', alignItems: 'center', minHeight: 32 },
  panelKapat: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  panelIc: { gap: 18, paddingTop: 4, paddingBottom: 18 },
  ozetBolum: { gap: 8 },
  ozetSatir: { flexDirection: 'row', gap: 9 },
  ozetNokta: { width: 6, height: 6, borderRadius: 3, marginTop: 10, backgroundColor: R.altin },
  metin: { lineHeight: 25 },
  gizli: { display: 'none' },
  ikiDugme: { flexDirection: 'row', gap: 10 },
  bitti: { alignItems: 'center', gap: 10, paddingVertical: 28 },
  orta: { textAlign: 'center' },
});
