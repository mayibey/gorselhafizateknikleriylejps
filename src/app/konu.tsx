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
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KONGRE_KARISAN, KONGRE_KARTLARI, KONGRE_SORULARI, type KonuKart } from '../assets/konu-kongreler';
import { GorselZoom } from '@/components/card-flow/gorsel-zoom';
import { SesOynatici } from '@/components/card-flow/ses-oynatici';
import { HataBildirDugmesi } from '@/components/sinav/hata-bildir';
import { KartUst, SesSeridi } from '@/components/yeni-ui/kart';
import { Bas, golge, R, Yazi } from '@/components/yeni-ui/ortak';
import { Bolum, Dugme, Kart, YeniSayfa } from '@/components/yeni-ui/parcalar';
import { YeniSoru } from '@/components/yeni-ui/test';
import { YeniTestSonuc } from '@/components/yeni-ui/test-sonuc';
import { ICERIK_TABANI } from '@/constants/config';
import { useImzaliTazele } from '@/hooks/use-imzali-tazele';
import { hafifDokun } from '@/lib/dokunus';
import { imzaliAktif, imzaliUriSync, imzaliYenidenDene } from '@/lib/imzali-cache';
import { SES_HIZLARI, sesHizDurum } from '@/lib/ses-hiz';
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
  return sira >= 0 ? <KonuKarti key={kart} liste={secili} sira={sira} testten={!!yalniz} /> : <KonuListe />;
}

function KonuListe() {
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
            accessibilityLabel={`${k.baslik}, ${k.tarih}${bitti ? ', okundu' : ''}`}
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

function KonuKarti({ liste, sira, testten }: { liste: KonuKart[]; sira: number; testten: boolean }) {
  useImzaliTazele(); // imzalı bağlantı gelince görsel yerine oturur
  const k = liste[sira];
  const uri = gorselUri(k.gorsel);
  const [hata, setHata] = useState(false);
  const [buyuk, setBuyuk] = useState(false);
  const son = sira + 1 >= liste.length;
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
  useEffect(() => {
    void okunduYaz(k.no);
  }, [k.no]);
  // Sıradaki görsel önceden istensin: "Sonraki"ye basınca beklenmesin.
  const sonrakiYol = liste[sira + 1]?.gorsel;
  const sonrakiUri = sonrakiYol ? gorselUri(sonrakiYol) : null;
  useEffect(() => {
    if (sonrakiUri) void Image.prefetch(sonrakiUri).catch(() => {});
  }, [sonrakiUri]);
  const git = (i: number) => router.setParams({ kart: String(liste[i].no) });
  return (
    <SafeAreaView style={s.ekran} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="dark" />
      <KartUst baslik={k.baslik} alt={k.tarih} yuzde={((sira + 1) / liste.length) * 100} onKapat={geriDon} onBildir={null} />
      <ScrollView style={s.esnek} contentContainerStyle={s.kartIc} showsVerticalScrollIndicator={false}>
        <Bas
          disabled={!uri}
          onPress={() => {
            if (hata) {
              setHata(false);
              imzaliYenidenDene(k.gorsel);
            } else setBuyuk(true);
          }}
          accessibilityRole="imagebutton"
          accessibilityLabel={hata ? 'Görseli yeniden yükle' : `${k.baslik} görseli, büyütmek için dokun`}
          style={s.gorselKap}>
          {uri && !hata ? (
            <Image source={{ uri }} style={s.gorsel} contentFit="contain" transition={150} onError={() => setHata(true)} />
          ) : (
            <View style={[s.gorsel, s.bekle]}>
              {hata ? <MaterialCommunityIcons name="refresh" size={30} color={R.yesilKoyu} /> : <ActivityIndicator color={R.yesil} />}
              <Yazi boyut={14} renk={R.soluk}>
                {hata ? 'Görsel yüklenemedi, yeniden denemek için dokun' : 'Görsel yükleniyor'}
              </Yazi>
            </View>
          )}
        </Bas>
        <Kart style={s.civi}>
          <View style={s.ikili}>
            <MaterialCommunityIcons name="pin" size={18} color={R.altinKoyu} />
            <Yazi boyut={14} agirlik="cokKalin" renk={R.altinKoyu}>
              Aklına çivile
            </Yazi>
          </View>
          <Yazi boyut={16} agirlik="yari" style={s.metin}>
            {k.civi}
          </Yazi>
        </Kart>
        <Kart>
          <Yazi boyut={16} style={s.metin}>
            {k.metin}
          </Yazi>
        </Kart>
      </ScrollView>
      <View style={s.gizli}>
        <SesOynatici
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
      <View style={s.serit}>
        <SesSeridi
          acik
          sesVar
          oynuyor={oynuyor}
          oran={ses.oran}
          sureSn={ses.sure}
          hiz={hiz}
          maddeAcik={false}
          onCalDur={() => calDur.current?.()}
          onSar={(x) => sar.current?.(x)}
          onHiz={() => {
            hizDegis.current?.();
            setHiz(SES_HIZLARI[sesHizDurum.idx]);
          }}
        />
      </View>
      <View style={s.alt}>
        <Dugme tur="ikinci" metin="Önceki" ikon="chevron-left" pasif={sira === 0} onPress={() => git(sira - 1)} style={s.onceki} />
        <Dugme
          metin={!son ? 'Sonraki' : testten ? 'Teste dön' : 'Testi çöz'}
          sagIkon="chevron-right"
          onPress={() => (!son ? git(sira + 1) : testten ? geriDon() : router.replace('/konu?test=1'))}
          style={s.sonraki}
        />
      </View>
      {uri ? <GorselZoom gorsel={{ uri }} gorunur={buyuk} onKapat={() => setBuyuk(false)} /> : null}
    </SafeAreaView>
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
  kartIc: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 12, paddingTop: 10, paddingBottom: 18, gap: 12 },
  gorselKap: { borderRadius: 18, overflow: 'hidden', backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  gorsel: { width: '100%', aspectRatio: 2 / 3 },
  bekle: { alignItems: 'center', justifyContent: 'center', gap: 10, padding: 20 },
  civi: { backgroundColor: R.sari, borderColor: R.sariKenar, gap: 6 },
  metin: { lineHeight: 25 },
  alt: { width: '100%', maxWidth: 560, alignSelf: 'center', flexDirection: 'row', gap: 10, paddingHorizontal: 12, paddingTop: 8, paddingBottom: 10 },
  gizli: { display: 'none' },
  serit: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingTop: 6 },
  onceki: { flex: 2 },
  sonraki: { flex: 3 },
});
