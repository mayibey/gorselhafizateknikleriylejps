/**
 * GENEL KÜLTÜR KONULARI (16 Ara 2026, başkan: "uygulamaya ekle bakalım"). Tek rota, dört görünüm:
 * `/konu?grup=...` dersin konuları, `/konu?konu=any1` kart listesi, `&kart=3` kart, `&test=1` test.
 * `konu` verilmezse ilk örnek konu (Kongreler ve Misak-ı Millî) açılır.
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

import { KONGRE_KARISAN, KONGRE_KARTLARI, KONGRE_SORULARI } from '../assets/konu-kongreler';
import { KONU_SESLERI } from '../assets/konu-sesleri';
import { GENEL_KONU_LISTESI } from '../assets/konular';
import type { KartSoru } from '../assets/kart-sorulari';
import { GorselZoom } from '@/components/card-flow/gorsel-zoom';
import { SesOynatici } from '@/components/card-flow/ses-oynatici';
import { TtsBar } from '@/components/card-flow/tts-bar';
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

/** İki kaynağın ortak biçimi: Kongreler (özet + ses) ve yazılı konular (anlatım metni). */
type KonuKart = { no: number; baslik: string; tarih: string; bolumler: { ad: string; liste: string[]; duz?: boolean }[]; gorsel: string | null; ses: string | null };
type Konu = { kod: string; ad: string; grup: string; kartlar: KonuKart[]; karisan: [string, string, string][]; sorular: (KartSoru & { kart: number })[] };

const HAM_KONULAR: Konu[] = [
  {
    kod: 'kongreler',
    ad: 'Kongreler ve Misak-ı Millî',
    grup: 'Atatürk İlkeleri ve İnkılap Tarihi',
    kartlar: KONGRE_KARTLARI.map((k) => ({
      ...k,
      bolumler: [
        { ad: 'Bilmen gereken ayrıntılar', liste: k.ayrinti },
        { ad: 'Sınavda nasıl sorulur?', liste: k.sinav },
        { ad: 'Aklına çivile', liste: [k.civi] },
      ],
    })),
    karisan: KONGRE_KARISAN,
    sorular: KONGRE_SORULARI,
  },
  ...GENEL_KONU_LISTESI.map((x) => ({
    ...x,
    kartlar: x.kartlar.map((k) => ({
      ...k,
      // 17 Ara: anlatımın kendisi seslendirildi (kanun kartlarıyla aynı ses); kaydı olmayan kartı telefon okur.
      ses: KONU_SESLERI.has(`${x.kod}_${k.no}`) ? `tck/gk/ses/${x.kod}_${k.no}.mp3` : null,
      bolumler: [
        { ad: 'Anlatım', liste: k.metin.split('\n'), duz: true },
        { ad: 'Aklına çivile', liste: [k.civi] },
      ],
    })),
  })),
];

/** Kongreler, zaman sırasına göre Birinci Dünya Savaşı konusundan sonra gelir. */
const KONULAR: Konu[] = [...HAM_KONULAR.filter((x) => x.kod === 'ata1'), ...HAM_KONULAR.filter((x) => x.kod !== 'ata1')];

const okunanAnahtar = (kod: string) => `jsps.konu.${kod}.okunan`;

async function okunanlar(kod: string): Promise<number[]> {
  try {
    const x: unknown = JSON.parse((await AsyncStorage.getItem(okunanAnahtar(kod))) ?? '[]');
    return Array.isArray(x) ? x.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

async function okunduYaz(kod: string, no: number): Promise<void> {
  const eski = await okunanlar(kod);
  if (!eski.includes(no)) await AsyncStorage.setItem(okunanAnahtar(kod), JSON.stringify([...eski, no])).catch(() => {});
}

const gorselUri = (yol: string): string | null => (imzaliAktif() ? imzaliUriSync(yol) : `${ICERIK_TABANI}/${yol}`);

const geriDon = () => (router.canGoBack() ? router.back() : router.replace('/mevzuat'));

export default function KonuEkrani() {
  const yeniUI = useNewUI();
  const { konu: kod, grup, kart, test, yalniz } = useLocalSearchParams<{ konu?: string; grup?: string; kart?: string; test?: string; yalniz?: string }>();
  if (!yeniUI) return <Redirect href="/mevzuat" />;
  if (grup) return <DersListe grup={grup} />;
  const konu = KONULAR.find((x) => x.kod === (kod ?? 'kongreler'));
  if (!konu) return <Redirect href="/mevzuat" />;
  if (test) return <KonuTest key={konu.kod} konu={konu} />;
  // `yalniz=3,4`: testten gelindi, yalnız yanlış yapılan kartlar gezilir.
  const secili = yalniz ? konu.kartlar.filter((k) => yalniz.split(',').includes(String(k.no))) : konu.kartlar;
  const sira = secili.findIndex((k) => String(k.no) === kart);
  return sira >= 0 ? <KonuKarti key={`${konu.kod}-${kart}-${yalniz ?? ''}`} konu={konu} liste={secili} ilk={sira} testten={!!yalniz} /> : <KonuListe konu={konu} />;
}

/** Dersin konuları (ör. Anayasa: 5 konu). */
function DersListe({ grup }: { grup: string }) {
  useFiligranGizle(true);
  const konular = KONULAR.filter((x) => x.grup === grup);
  const [okunan, setOkunan] = useState<Record<string, number>>({});
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void Promise.all(KONULAR.filter((x) => x.grup === grup).map(async (x) => [x.kod, (await okunanlar(x.kod)).length] as const)).then((x) => {
        if (!iptal) setOkunan(Object.fromEntries(x));
      });
      return () => {
        iptal = true;
      };
    }, [grup]),
  );
  if (!konular.length) return <Redirect href="/mevzuat" />;
  return (
    <YeniSayfa baslik={grup.replace('Türkiye Cumhuriyeti ', 'T.C. ').replace(' ve İnkılap Tarihi', '')} onGeri={geriDon}>
      {konular.map((x, i) => {
        const biten = Math.min(okunan[x.kod] ?? 0, x.kartlar.length);
        const bitti = biten === x.kartlar.length;
        return (
          <Bas
            key={x.kod}
            onPress={() => {
              hafifDokun();
              router.push({ pathname: '/konu', params: { konu: x.kod } });
            }}
            accessibilityRole="button"
            accessibilityLabel={`${x.ad}, ${x.kartlar.length} kart, ${x.sorular.length} soru${bitti ? ', tamamlandı' : biten ? `, ${biten} kart öğrenildi` : ''}`}
            style={s.satir}>
            <View style={s.no}>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
                {i + 1}
              </Yazi>
            </View>
            <View style={s.satirOrta}>
              <Yazi boyut={16} agirlik="kalin">
                {x.ad}
              </Yazi>
              <Yazi boyut={13} renk={R.soluk}>
                {biten && !bitti ? `${biten}/${x.kartlar.length} kart öğrenildi` : `${x.kartlar.length} kart, ${x.sorular.length} soru`}
              </Yazi>
            </View>
            <MaterialCommunityIcons name={bitti ? 'check-circle' : 'chevron-right'} size={24} color={bitti ? R.yesil : R.altinKoyu} />
          </Bas>
        );
      })}
    </YeniSayfa>
  );
}

function KonuListe({ konu }: { konu: Konu }) {
  useFiligranGizle(true);
  const [okunan, setOkunan] = useState<number[]>([]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void okunanlar(konu.kod).then((x) => {
        if (!iptal) setOkunan(x);
      });
      return () => {
        iptal = true;
      };
    }, [konu.kod]),
  );
  return (
    <YeniSayfa
      baslik={konu.ad}
      alt={konu.grup}
      onGeri={geriDon}
      altSabit={<Dugme metin={`Testi çöz, ${konu.sorular.length} soru`} ikon="pencil-outline" onPress={() => router.push({ pathname: '/konu', params: { konu: konu.kod, test: '1' } })} />}>
      {konu.kartlar.map((k) => {
        const bitti = okunan.includes(k.no);
        return (
          <Bas
            key={k.no}
            onPress={() => {
              hafifDokun();
              router.push({ pathname: '/konu', params: { konu: konu.kod, kart: String(k.no) } });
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
        {konu.karisan.map(([ad, dogru, yanlis], i) => (
          <View key={ad} style={[s.karisanSatir, i > 0 && s.ustCizgi]}>
            <Yazi boyut={14.5}>{ad}</Yazi>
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
function KonuKarti({ konu, liste, ilk, testten }: { konu: Konu; liste: KonuKart[]; ilk: number; testten: boolean }) {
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
  const uri = k.gorsel ? gorselUri(k.gorsel) : null;
  // Görseli henüz çizilmemiş kart yazıyla açılır; düğmeler görsel beklemez.
  const yazili = !k.gorsel;
  const hazir = gorundu || yazili;
  // Kaydı olmayan kartı telefonun kendi sesi okur (kanun kartlarındaki yedekle aynı).
  const okunacak = k.ses ? null : (k.bolumler.find((b) => b.duz)?.liste.join(' ') ?? null);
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
      if (!hazir && !hata) return; // görsel görünene kadar kaydırma kilitli (yüklenemezse açık)
      if (e.translationX <= -SWIPE_ESIK && sira + 1 < kuyruk.length) git(sira + 1);
      else if (e.translationX >= SWIPE_ESIK && sira > 0) git(sira - 1);
    });
  const bildir = () =>
    router.push({ pathname: '/geri-bildirim', params: { baslik: k.baslik, kanun: `Genel Kültür, ${konu.ad}`, madde_no: k.tarih } });

  if (bitti)
    return (
      <YeniSayfa
        baslik={konu.ad}
        onGeri={geriDon}
        geriIkon="close"
        altSabit={
          <View style={s.ikiDugme}>
            <Dugme tur="ikinci" metin={testten ? 'Kartlara dön' : 'Konuya dön'} onPress={() => (testten ? router.replace({ pathname: '/konu', params: { konu: konu.kod } }) : geriDon())} style={s.esnek} />
            <Dugme metin={testten ? 'Teste dön' : 'Testi çöz'} onPress={() => (testten ? geriDon() : router.replace({ pathname: '/konu', params: { konu: konu.kod, test: '1' } }))} style={s.esnek} />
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
          {yazili ? (
            <ScrollView key={`${sira}-${k.no}`} style={s.yaziKart} contentContainerStyle={s.yaziKartIc}>
              {k.bolumler.map((b) => (
                <OzetBolum key={b.ad} {...b} />
              ))}
            </ScrollView>
          ) : (
          <GestureDetector gesture={kaydir}>
            <View style={[s.gorselSar, { width: en, height: en * 1.5 }]} collapsable={false}>
              <Pressable
                disabled={!uri && !hata}
                onPress={() => {
                  if (hata) {
                    setHata(false);
                    if (k.gorsel) imzaliYenidenDene(k.gorsel);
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
          )}
          {ozet ? (
            <>
              <Pressable style={s.panelArka} onPress={() => setOzet(false)} accessibilityLabel="Özet metni kapat" />
              <View style={[s.panel, yatay && s.panelYatay]}>
                <View style={s.panelUst}>
                  <Yazi boyut={14} agirlik="kalin" renk={R.altinKoyu} style={s.esnek}>
                    {k.bolumler.some((b) => b.duz) ? 'Anlatım' : 'Özet metin'}
                  </Yazi>
                  <Bas onPress={() => setOzet(false)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Özet metni kapat" style={s.panelKapat}>
                    <MaterialCommunityIcons name="close" size={22} color={R.yesilKoyu} />
                  </Bas>
                </View>
                <ScrollView key={k.no} style={s.esnek} contentContainerStyle={s.panelIc} showsVerticalScrollIndicator>
                  {k.bolumler.map((b) => (
                    <OzetBolum key={b.ad} {...b} />
                  ))}
                </ScrollView>
              </View>
            </>
          ) : null}
        </View>
        <View style={yatay ? s.yan : null}>
          {hazir && k.ses ? (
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
          ) : hazir && okunacak ? (
            <View style={s.gizli}>
              <TtsBar
                key={`${sira}-${k.no}`}
                gorselYolu={null}
                duzMetin={okunacak}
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
            acik={hazir}
            sesVar={!!k.ses || !!okunacak}
            oynuyor={oynuyor}
            oran={ses.oran}
            sureSn={ses.sure}
            hiz={hiz}
            maddeAcik={ozet}
            metinAdi={k.bolumler.some((b) => b.duz) ? 'Anlatım' : 'Özet metin'}
            onMadde={yazili ? undefined : () => setOzet((x) => !x)}
            onCalDur={() => calDur.current?.()}
            onSar={(x) => sar.current?.(x)}
            onHiz={() => {
              hizDegis.current?.();
              setHiz(SES_HIZLARI[sesHizDurum.idx]);
            }}
          />
          <KararDugmeleri
            acik={hazir || hata}
            hata={false}
            onOgrendim={() => {
              void okunduYaz(konu.kod, k.no);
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

function OzetBolum({ ad, liste, duz }: { ad: string; liste: string[]; /** Madde işareti yok: düz anlatım. */ duz?: boolean }) {
  return (
    <View style={s.ozetBolum}>
      <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
        {ad}
      </Yazi>
      {liste.map((x) => (
        <View key={x} style={s.ozetSatir}>
          {duz ? null : <View style={s.ozetNokta} />}
          <Yazi boyut={16} style={[s.esnek, s.metin]}>
            {x}
          </Yazi>
        </View>
      ))}
    </View>
  );
}

function KonuTest({ konu }: { konu: Konu }) {
  const sorular = konu.sorular;
  const [secimler, setSecimler] = useState<(number | null)[]>(() => sorular.map(() => null));
  const [index, setIndex] = useState(0);
  const [bitti, setBitti] = useState(false);
  const kilit = useRef(false); // çift dokunuş iki soru atlatmasın
  useEffect(() => {
    kilit.current = false;
  }, [index]);
  const soru = sorular[index];
  const kartaGit = (no: number) => router.push({ pathname: '/konu', params: { konu: konu.kod, kart: String(no), yalniz: String(no) } });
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
        baslik={`${konu.ad} testi`}
        alt={bitti ? 'Sonuç' : `Soru ${index + 1}/${sorular.length}`}
        yuzde={null}
        onKapat={geriDon}
        onBildir={null}
        sag={
          bitti ? undefined : (
            <HataBildirDugmesi
              yeni
              soru={{ soruId: soru.id, soruMetni: soru.soru, siklar: soru.siklar, dogru: soru.dogru, kaynak: soru.kaynak, nerede: `Genel Kültür, ${konu.ad} testi` }}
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
            router.push({ pathname: '/konu', params: { konu: konu.kod, kart: String(nolar[0]), yalniz: nolar.join(',') } });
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
  yaziKart: { flex: 1, alignSelf: 'stretch', marginHorizontal: 12, borderRadius: 22, borderWidth: 1.5, borderColor: R.altin, backgroundColor: R.kart },
  yaziKartIc: { gap: 20, padding: 18 },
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
