/**
 * MÜLAKAT HAZIRLIK (16 Ara 2026, başkan). Bayrak: `mulakat`.
 * İlk açılışta hangi mülakat + branş sorulur; puan formu, kartlar ve örnekler ona göre gelir.
 * Tek rota: `/mulakat` ana ekran, `?sec=1` seçim, `?nasil=1` mülakat nasıl geçer, `?konu=atasozu` konu,
 * `?hepsi=1` bütün sorular, `?kart=id` tek soru, `?zarf=1` zarf çekme (`&konu=` ile tek konudan), `?prova=1` prova.
 * İçerik: src/assets/mulakat.ts + mulakat-sohbet.ts. Değerlendirme: lib/mulakat-puan.ts + lib/ses-olcumu.ts (cihazda, ücretsiz).
 * Kişi kendini PUANLAMAZ (başkan reddetti). Premium olmayan soruları ve cevapları yıldızlı görür.
 * Soruyu konuşan bir komisyon üyesi sesli sorar (components/mulakat/konusan-uye.tsx, hooks/use-soru-sesi.ts).
 * 1.0.48'den itibaren konuşma yazıya çevrilip değerlendirilir (hooks/use-konusma-kaydi.ts); eski sürümde sesten
 * süre ve duraklama ölçülür, sözler klavyenin mikrofonuyla yazılırsa içerik de değerlendirilir.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { type Href, Redirect, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Animated, BackHandler, Easing, StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { GECISLER, MULAKAT_GUNU, OLCUTLER, TURLER, type Gecis } from '../assets/mulakat';
import { butunSorular, GIRIS_SORUSU, GIRIS_TAKIP, girisSorusu, KONULAR, ozelTanitim, ZARF_DAVETI, ZARFTAN_CIKMAZ, type Konu, type MulakatSorusu } from '../assets/mulakat-sohbet';
import { KonusanUye } from '@/components/mulakat/konusan-uye';
import { GelisimCizelgesi, KonusmaKarnesiKart, PremiumMulakatPenceresi, PremiumSonucKarti } from '@/components/mulakat/premium-parcalar';
import { TanitimFormu } from '@/components/mulakat/tanitim-formu';
import { Bas, golge, R, Yazi } from '@/components/yeni-ui/ortak';
import { Bolum, Dugme, Girdi, Kart, Pencere, YeniSayfa, YuvarlakDugme } from '@/components/yeni-ui/parcalar';

/** Mülakat ekranları: sayfa ekrana sığmıyorsa altta "Devamı aşağıda" işareti çıkar (18 Ara, başkan). */
function MSayfa(p: React.ComponentProps<typeof YeniSayfa>) {
  return <YeniSayfa devam="Devamı aşağıda" {...p} />;
}
import { SecimIzgara, SecimKarti } from '@/components/yeni-ui/secim';
import { SEED_BRANCHES } from '@/db/seed';
import { useDinletmeIzni } from '@/hooks/use-dinletme-izni';
import { useEkranAcikTut } from '@/hooks/use-ekran-acik-tut';
import { KAYIT_VAR, mikrofonIzniIste, useSesKaydi, type SesKaydi } from '@/hooks/use-ses-kaydi';
import { TANIMA_VAR } from '@/hooks/use-konusma-kaydi';
import { useSoruSesi } from '@/hooks/use-soru-sesi';
import { useBrans } from '@/lib/brans-context';
import { hafifDokun } from '@/lib/dokunus';
import { cevapVerildi, mulakatBasladi, premiumaGit, soruAcildi, useMulakatIstatistigi } from '@/lib/mulakat-istatistik';
import { calisildiYaz, calisilanOku, denemeKullan, denemeSayisiOku, provalarOku, provaYaz, secimOku, secimYaz, tanitimOku, UCRETSIZ_PROVA, type Prova, type Secim } from '@/lib/mulakat-kayit';
import { cevabiDinlet, type Dinleme } from '@/lib/mulakat-dinle';
import * as FileSystem from 'expo-file-system/legacy';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { ORNEK_CEVAP_SESLERI } from '../assets/mulakat-cevap-sesleri';
import { karneTopla, konusmaKarnesi } from '@/lib/mulakat-karne';
import { bilmiyorMu, cevabiPuanla, kelimeSay, type CevapPuani, type Nokta } from '@/lib/mulakat-puan';
import { ikiUyeHazirla, soruDosyasi, soruSesiGetir, sorulariHazirla, uyeAta, uyeGetir, uyeleriSil, zorKomisyon, type Uye } from '@/lib/mulakat-ses';
import { useMesgul } from '@/lib/mesgul';
import { useKisiselOzellik } from '@/lib/ozellik';
import { useUyelik } from '@/lib/uyelik-context';
import { useRutbe } from '@/lib/rutbe-context';
import { o } from '@/lib/ekran-olcek';
import { bugunISO } from '@/lib/srs';
import { useYatayEkran } from '@/lib/yatay';

// Yönetmelik süreyi yazmıyor; bunlar bizim alıştırma sürelerimiz.
// Zor komisyonda (premium) süreler kısalır: düşünme 30, uzun anlatım 90, kısa anlatım 45 saniye.
const DUSUN_SN = () => (zorKomisyon.acik() ? 30 : 60);
const ANLAT_SN = () => (zorKomisyon.acik() ? 90 : 120);
const KISA_SN = () => (zorKomisyon.acik() ? 45 : 60);

/** Zor komisyonun baskı soruları (kadın üyenin sesiyle kayıtlı). Cevaba göre seçilir. */
const BASKI = {
  kisa: 'Bu kadar mı? Biraz daha açar mısın?',
  ornek: 'Somut bir örnek ver. Sen ne yaptın?',
  uzun: 'Kısa kes. Bir cümleyle özetle.',
  emin: 'Emin misin? Bir daha düşün.',
  ters: 'Peki, tersini savunan birine ne dersin?',
};
/**
 * Açılıştan sonraki ek soru, söylenene göre seçilir (17 Ara, başkan: "işimde gücümdeyim dedim, anlattığın o işte payın neydi diye sordu").
 * Kısa cevapta zor komisyon açmasını ister; kişi yaptığı bir işi anlatmadıysa o iş sorulmaz, yılını söylediyse yılı sorulmaz.
 */
function girisEkSec(soz: string, zor: boolean): string | undefined {
  const m = soz.toLocaleLowerCase('tr');
  if (zor && soz && gercekKelimeler(soz).length < 15) return BASKI.kisa;
  if (/projesi|operasyon|görev aldım|yürüttüm|kurdum|hazırladım|sorumluluğunu|ekibi yönet|düzenledim|geliştirdim/.test(m)) return GIRIS_TAKIP[1];
  if (!soz || /yıl|sene/.test(m)) return GIRIS_TAKIP[2];
  return GIRIS_TAKIP[0];
}

function baskiSec(k: MulakatSorusu, x: CevapPuani | null): string | undefined {
  if (!x || x.toplam === null || x.eksik.some((e) => e.startsWith('Cevabın kısa kaldı'))) return BASKI.kisa;
  if (x.eksik.some((e) => e.startsWith('Cevabın uzadı'))) return BASKI.uzun;
  if (k.noktalar.length > 0) return x.toplam < 70 ? BASKI.emin : (k.takip[0] ?? BASKI.emin);
  if (x.ekle.some((e) => e.startsWith('Yaşadığın bir olayı'))) return BASKI.ornek;
  return k.takip[0]; // uygun ek soru yoksa zorla soru sorulmaz
}

const KOMISYON = require('../../assets/images/mulakat-heyet.webp') as number;

const geriDon = () => (router.canGoBack() ? router.back() : router.replace('/'));
const anaya = () => (router.canGoBack() ? router.back() : router.replace('/mulakat'));
const bransAdi = (slug: string) => SEED_BRANCHES.find((b) => b.slug === slug)?.ad ?? slug;
const sorular = (x: Secim) => butunSorular(x.gecis, x.brans, bransAdi(x.brans));
const konuOf = (k: Konu) => KONULAR.find((x) => x.k === k) ?? KONULAR[0];
const gecisOf = (k: Gecis) => GECISLER.find((g) => g.k === k) ?? GECISLER[0];

export default function MulakatEkrani() {
  useMulakatIstatistigi();
  const acik = useKisiselOzellik('mulakat');
  useKisiselOzellik('mulakat-flow'); // Flow videoları bayrağı ses ve yüz seçiminden önce çözülsün
  useKisiselOzellik('video-tani'); // ekip: video tanı kaydı (bellekte çözülmezse hiç yazılmıyordu)
  const { premium, yukleniyor } = useUyelik();
  const p = useLocalSearchParams<{ sec?: string; nasil?: string; tanitim?: string; hepsi?: string; kart?: string; prova?: string; zarf?: string; konu?: string; deneme?: string; zor?: string; giris?: string; calis?: string; konular?: string; gelisim?: string }>();
  const [secim, setSecim] = useState<Secim | null | undefined>(undefined);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      // 18 Ara deneme: öneri/hata formundan dönünce aynı seçim yeni nesne geliyordu; zarf destesi yeniden karılıyor,
      // sorular değişiyor, ücretsiz hak yeniden düşüyordu. İçerik aynıysa eski nesne korunur.
      void secimOku().then((x) => {
        if (!iptal) setSecim((o) => (o && x && JSON.stringify(o) === JSON.stringify(x) ? o : x));
      });
      return () => {
        iptal = true;
      };
    }, []),
  );
  if (!acik) return <Redirect href="/" />;
  // PREMIUM'A ÖZEL (başkan, 16 Ara 2026): zarf ve prova ödeme ekranına gider. Soru listeleri herkese açılır
  // ama premium olmayan soruyu ve cevabı yıldızlı görür. Bağlantıyla doğrudan gelen de buradan geçer.
  const kilitli = !premium;
  // 17 Ara: premium olmayan UCRETSIZ_PROVA kez "deneme" ile girer (hak ana ekranda düşülür).
  const deneme = kilitli && !!p.deneme;
  if (kilitli && !yukleniyor && (p.prova || p.zarf) && !deneme) return <Redirect href="/paywall" />;
  if (secim === undefined || (kilitli && yukleniyor && (p.prova || p.kart || p.zarf || p.konu || p.hepsi)))
    return (
      <MSayfa baslik="Mülakat Hazırlık" onGeri={geriDon}>
        <ActivityIndicator color={R.yesil} />
      </MSayfa>
    );
  if (secim === null || p.sec)
    return (
      <SecimEkrani
        eski={secim}
        onBitti={(x) => {
          setSecim(x);
          if (p.sec) anaya();
        }}
      />
    );
  if (p.giris) return <GirisSecimi />;
  if (p.konular) return <KonularEkrani secim={secim} />;
  if (p.gelisim) return <GelisimEkrani secim={secim} />;
  if (p.nasil) return <NasilGecer secim={secim} />;
  if (p.tanitim) return kilitli ? <Redirect href="/paywall" /> : <TanitimFormu gecis={secim.gecis} bransAd={bransAdi(secim.brans)} brans={secim.brans} />;
  // Zor komisyon yalnız premiumda; ücretsiz deneme normal komisyonla açılır.
  if (p.prova) return <KomisyonAkisi secim={secim} deneme={deneme} zor={!!p.zor && !kilitli} />; // eski bağlantı: prova artık tek tip mülakat
  if (p.kart) return <TekKart key={p.kart + (p.calis ?? '')} secim={secim} id={p.kart} calis={!!p.calis} kilitli={kilitli && !ucretsizIdler(secim).has(p.kart)} />;
  const konu = KONULAR.find((x) => x.k === p.konu);
  if (p.zarf) return konu ? <ZarfEkrani secim={secim} konu={konu.k} deneme={deneme} /> : <KomisyonAkisi secim={secim} deneme={deneme} zor={!!p.zor && !kilitli} />;
  if (konu) return <KonuEkrani secim={secim} konu={konu.k} kilitli={kilitli} />;
  if (p.hepsi) return <HepsiEkrani secim={secim} kilitli={kilitli} />;
  return <AnaEkran secim={secim} />;
}

function SecimEkrani({ eski, onBitti }: { eski: Secim | null; onBitti: (s: Secim) => void }) {
  const { rutbe } = useRutbe();
  const { brans: kayitliBrans } = useBrans();
  // Astsubayın iki yolu var, o yüzden yalnız tek yolu olanlarda hazır işaretlenir.
  const tahmin: Gecis | null = rutbe === 'sb' ? 'muv-sb' : rutbe === 'uzmerb' || rutbe === 'uzmj' ? 'uzman-asb' : null;
  const [gecisSec, setGecis] = useState<Gecis | null>(null);
  const [bransSec, setBrans] = useState<string | null>(null);
  const gecis = gecisSec ?? eski?.gecis ?? tahmin;
  const brans = bransSec ?? eski?.brans ?? kayitliBrans;
  return (
    <MSayfa
      baslik="Mülakat Hazırlık"
      alt="İçerik seçimine göre hazırlanır"
      onGeri={geriDon}
      altSabit={
        <Dugme
          metin={!gecis ? 'Önce mülakatını seç' : !brans ? 'Branşını seç' : 'Hazırlığa başla'}
          pasif={!gecis || !brans}
          onPress={() => {
            if (!gecis || !brans) return;
            const x = { gecis, brans };
            void secimYaz(x).then(() => onBitti(x));
          }}
        />
      }>
      <SecimKarti baslik="Hangi mülakata gireceksin?">
        {GECISLER.map((g) => {
          const secili = g.k === gecis;
          return (
            <Bas
              key={g.k}
              onPress={() => {
                hafifDokun();
                setGecis(g.k);
              }}
              accessibilityRole="radio"
              accessibilityLabel={g.ad}
              accessibilityState={{ selected: secili, checked: secili }}
              style={[s.gecis, secili && s.gecisSecili]}>
              <MaterialCommunityIcons name={secili ? 'check-circle' : 'circle-outline'} size={24} color={secili ? R.yesil : R.soluk} />
              <View style={s.esnek}>
                <Yazi boyut={16} agirlik="cokKalin" renk={secili ? R.yesilKoyu : R.metin}>
                  {g.kisa}
                </Yazi>
                <Yazi boyut={13} renk={R.soluk}>
                  {g.ad}
                </Yazi>
              </View>
            </Bas>
          );
        })}
      </SecimKarti>
      <SecimKarti baslik="Branşın">
        <SecimIzgara secenekler={SEED_BRANCHES.map((b) => ({ k: b.slug, ad: b.ad }))} secili={brans} onSec={setBrans} />
      </SecimKarti>
    </MSayfa>
  );
}

/** Ana ekrandaki bir menü satırı (17 Ara, başkan: "menü gibi, başlık başlık olsun"). */
function MenuSatiri({ one, no, ikon, baslik, alt, sag, onPress }: { one?: boolean; no?: number; ikon: React.ComponentProps<typeof MaterialCommunityIcons>['name']; baslik: string; alt: string; sag?: string; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={`${no ? `${no}. adım, ` : ''}${baslik}. ${alt}`}
      style={[s.menuSatir, one && s.menuSatirOne]}>
      <View style={s.menuIkon}>
        <MaterialCommunityIcons name={ikon} size={one ? 32 : 24} color={R.altinKoyu} />
        {no ? (
          <View style={s.menuNo}>
            <Yazi boyut={11} agirlik="cokKalin" renk={R.beyaz}>
              {no}
            </Yazi>
          </View>
        ) : null}
      </View>
      <View style={s.esnek}>
        <Yazi boyut={one ? 18 : 16} agirlik="cokKalin">
          {baslik}
        </Yazi>
        <Yazi boyut={13} renk={R.soluk}>
          {alt}
        </Yazi>
      </View>
      {sag ? (
        <Yazi boyut={13.5} agirlik="kalin" renk={R.altinKoyu}>
          {sag}
        </Yazi>
      ) : null}
      <MaterialCommunityIcons name="chevron-right" size={24} color={R.altinKoyu} />
    </Bas>
  );
}

/**
 * İLK SES BEKLEMESİN (18 Ara, başkan: "mülakata gir dediğinde adam birkaç saniye bekliyor, şak diye başlasın"):
 * açılış sorusu ve zarf daveti, normal ve zor komisyon için ana ekranda iner. Flow bayrağı geç çözülürse yeniden.
 */
function ilkSesleriHazirla(secim: Secim) {
  const l = [GIRIS_SORUSU, girisSorusu(secim.gecis, secim.brans, bransAdi(secim.brans)).soru, ZARF_DAVETI];
  sorulariHazirla(l);
  const once = zorKomisyon.acik();
  zorKomisyon.ayarla(true);
  sorulariHazirla(l);
  zorKomisyon.ayarla(once);
}

function AnaEkran({ secim }: { secim: Secim }) {
  const g = gecisOf(secim.gecis);
  const flow = useKisiselOzellik('mulakat-flow');
  useEffect(() => ilkSesleriHazirla(secim), [secim, flow]);
  const { premium, yukleniyor } = useUyelik();
  const kilitli = !premium && !yukleniyor;
  const liste = useMemo(() => sorular(secim), [secim]);
  const [calisilan, setCalisilan] = useState<string[]>([]);
  const [provalar, setProvalar] = useState<Prova[]>([]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      ilkSesleriHazirla(secim); // "Mülakata gir"e basınca ilk ses beklemesin
      void Promise.all([calisilanOku(), provalarOku()]).then(([c, pr]) => {
        if (iptal) return;
        setCalisilan(c);
        setProvalar(pr.filter((x) => x.gecis === secim.gecis));
      });
      return () => {
        iptal = true;
      };
    }, [secim.gecis]),
  );
  const son = provalar[0] ?? null; // en yeni başta
  const biten = liste.filter((k) => calisilan.includes(k.id)).length;
  // MENÜ (17 Ara, başkan): açılışta pencere yok; üstte Mülakata gir, altında başlık başlık menü.
  // Sorular, gelişim, tanıtım metni ve "nasıl geçer" kendi ekranlarında açılır; ana ekran tek bakışta sığar.
  return (
    <MSayfa
      baslik="Mülakat Hazırlık"
      onGeri={geriDon}>
      <Bas
        onPress={() => {
          hafifDokun();
          router.push('/mulakat?sec=1');
        }}
        accessibilityRole="button"
        accessibilityLabel={`${g.kisa}, ${bransAdi(secim.brans)}. Değiştir`}
        style={s.secimSerit}>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
          {g.kisa}, {bransAdi(secim.brans)}
        </Yazi>
        <Yazi boyut={14} agirlik="kalin" renk={R.yesil}>
          Değiştir
        </Yazi>
      </Bas>

      {/* 18 Ara (başkan): küçük, kibar, dokununca öneri/hata yazma açılır. Metin başkanın seçtiği 3. seçenek, aynen. */}
      <Bas
        onPress={() => {
          hafifDokun();
          bildir('Mülakat bölümü', 'Genel');
        }}
        accessibilityRole="button"
        accessibilityLabel="Desteğiniz için teşekkür ederiz. Öneri ya da hata bildirmek için açın."
        style={s.gelisiyor}>
        <MaterialCommunityIcons name="message-text-outline" size={22} color={R.altinKoyu} />
        <View style={s.esnek}>
          <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
            Desteğiniz için teşekkür ederiz
          </Yazi>
          <Yazi boyut={12.5} renk={R.soluk}>
            Bu bölüm yeni ve sürekli gelişiyor. Önerilerinizi ve gördüğünüz hataları paylaşırsanız uygulamayı birlikte daha iyi hâle getirebiliriz.
          </Yazi>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color={R.altinKoyu} />
      </Bas>

      {/* MÜLAKATA GİR üstte (17 Ara, başkan: "altta sönük kalmış, üstteki boşluğa dikkat çekecek şekilde koy") */}
      <Bas
        onPress={() => {
          hafifDokun();
          router.push('/mulakat?giris=1');
        }}
        accessibilityRole="button"
        accessibilityLabel="Mülakata gir"
        style={s.girKart}>
        <Image source={KOMISYON} style={s.girResim} contentFit="cover" contentPosition="top" accessible={false} />
        <View style={s.girIc}>
          <Yazi boyut={19} agirlik="cokKalin" renk={R.yesilKoyu}>
            Komisyon seni bekliyor
          </Yazi>
          <Yazi boyut={14} renk={R.soluk}>
            Soru sesli sorulur, sen konuşarak cevap verirsin.
          </Yazi>
          <View pointerEvents="none">
            <Dugme metin="Mülakata gir" ikon="play" onPress={() => {}} />
          </View>
        </View>
      </Bas>

      <Bolum ad="Hazırlık sırası" />
      <View style={s.menu}>
        <MenuSatiri
          no={1}
          ikon="clipboard-check-outline"
          baslik="Mülakatta neye puan verilir?"
          alt={`Puan formu, geçme notu (${g.gecme}) ve komisyonun dikkat ettiği şeyler`}
          onPress={() => router.push('/mulakat?nasil=1')}
        />
        <MenuSatiri
          no={2}
          ikon={kilitli ? 'lock' : 'card-account-details-outline'}
          baslik="Kendini tanıtma metnin"
          alt="Bilgilerini yaz, komisyona kendini nasıl tanıtacağını öğren"
          onPress={() => (kilitli ? premiumaGit('tanitim') : router.push('/mulakat?tanitim=1'))}
        />
      </View>
      {/* 3 ve 4 ayrı kutularda, sorular en belirgini (17 Ara, başkan) */}
      <View style={[s.menu, s.menuOne]}>
        <MenuSatiri
          one
          no={3}
          ikon="format-list-bulleted"
          baslik="Sorular ve örnek cevaplar"
          alt="Komisyonun sorabileceği sorular ve her birine örnek cevap"
          sag={kilitli ? `${liste.length} soru` : `${biten}/${liste.length}`}
          onPress={() => router.push('/mulakat?konular=1')}
        />
      </View>
      <View style={s.menu}>
        <MenuSatiri
          no={4}
          ikon="chart-line"
          baslik="Gelişimin"
          alt={son ? 'Mülakat puanların, konuşma hızın ve zayıf olduğun konular' : 'İlk mülakatını yapınca puanların burada görünür'}
          sag={son && son.puan != null ? `Son ${son.puan}` : undefined}
          onPress={() => router.push('/mulakat?gelisim=1')}
        />
      </View>
      <Dugme tur="sade" kucuk ikon="message-alert-outline" metin="Hata ya da öneri bildir" onPress={() => bildir('Mülakat bölümü', 'Genel')} />
    </MSayfa>
  );
}

/** SORULAR VE ÖRNEK CEVAPLAR: konu kutuları (eski ana ekrandaki ızgara). */
function KonularEkrani({ secim }: { secim: Secim }) {
  const { premium, yukleniyor } = useUyelik();
  const kilitli = !premium && !yukleniyor;
  const liste = useMemo(() => sorular(secim), [secim]);
  const calisilan = useCalisilan();
  return (
    <MSayfa baslik="Sorular ve örnek cevaplar" alt="Bir konu seç" onGeri={anaya}>
      <Yazi boyut={14} renk={R.soluk} style={s.metin}>
        Bir soruya dokununca örnek cevabını görürsün. İstersen o soruyu komisyonun karşısında da çalışabilirsin.
      </Yazi>
      <View style={s.izgara}>
        {KONULAR.map((x) => {
          const bu = liste.filter((k) => k.konu === x.k);
          const biten = bu.filter((k) => calisilan.includes(k.id)).length;
          return (
            <Bas
              key={x.k}
              onPress={() => {
                hafifDokun();
                router.push({ pathname: '/mulakat', params: { konu: x.k } });
              }}
              accessibilityRole="button"
              accessibilityLabel={kilitli ? `${x.uzun}, ${bu.length} soru` : `${x.uzun}, ${bu.length} soru, ${biten} tamam`}
              style={s.kutu}>
              <MaterialCommunityIcons name={x.ikon} size={22} color={R.altinKoyu} />
              <View style={s.esnek}>
                <Yazi boyut={13.5} agirlik="kalin" numberOfLines={2} style={s.kutuAd}>
                  {x.uzun}
                </Yazi>
                {biten === bu.length && !kilitli ? (
                  <Yazi boyut={12} agirlik="yari" renk={R.yesil}>Tamam</Yazi>
                ) : (
                  <Yazi boyut={12} agirlik="yari" renk={R.soluk}>
                    {kilitli ? `${bu.length} soru` : `${biten}/${bu.length}`}
                  </Yazi>
                )}
              </View>
            </Bas>
          );
        })}
      </View>
      <Dugme tur="ikinci" ikon="magnify" metin="Bütün soruları listele ve ara" onPress={() => router.push('/mulakat?hepsi=1')} />
    </MSayfa>
  );
}

function GelisimEkrani({ secim }: { secim: Secim }) {
  const { premium, yukleniyor } = useUyelik();
  const kilitli = !premium && !yukleniyor;
  const [provalar, setProvalar] = useState<Prova[]>([]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void provalarOku().then((pr) => !iptal && setProvalar(pr.filter((x) => x.gecis === secim.gecis)));
      return () => {
        iptal = true;
      };
    }, [secim.gecis]),
  );
  return (
    <MSayfa baslik="Gelişimin" onGeri={anaya} ortala={provalar.length === 0}>
      {provalar.length === 0 ? (
        // 18 Ara (Kemalettin): hiç mülakat yokken sayfa bomboş görünüyordu.
        <>
          <MaterialCommunityIcons name="chart-line" size={48} color={R.altinKoyu} style={s.ortaIkon} />
          <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
            Henüz bir mülakat bitirmedin
          </Yazi>
          <Yazi boyut={14.5} renk={R.soluk} style={[s.orta, s.metin]}>
            İlk mülakatını bitirdiğinde puanların, hangi konuda güçlü olduğun ve zamanla nasıl ilerlediğin burada görünür.
          </Yazi>
          <Dugme metin="Mülakata gir" ikon="play" onPress={() => router.push('/mulakat?giris=1')} />
        </>
      ) : (
        <GelisimCizelgesi provalar={provalar} kilitli={kilitli} />
      )}
    </MSayfa>
  );
}

/** MÜLAKATA GİR (17 Ara, başkan): seçenekler ana ekranda değil burada. Normal = antrenman, zor = gerçeği gibi. */
function GirisSecimi() {
  const { premium, yukleniyor } = useUyelik();
  const kilitli = !premium && !yukleniyor;
  const [kullanilan, setKullanilan] = useState(UCRETSIZ_PROVA);
  const kalan = Math.max(0, UCRETSIZ_PROVA - kullanilan);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void denemeSayisiOku().then((d) => {
        if (!iptal) setKullanilan(d);
      });
      return () => {
        iptal = true;
      };
    }, []),
  );
  const [tanit, setTanit] = useState(false);
  const dinleAcik = useKisiselOzellik('mulakat-dinle');
  const [izin, setIzin] = useDinletmeIzni();
  const [izinSor, setIzinSor] = useState(false);
  // YAPAY ZEKÂ İZNİ BİR KEZ (18 Ara, başkan: "her cevapta sorma, girişte bir kere al"): ilk girişte sorulur, sonra mülakat başlar.
  const [bekleyen, setBekleyen] = useState<Href | null>(null);
  // MİKROFON İZNİ ÖNCEDEN (18 Ara, Kemalettin): izin penceresi ilk cevapta açılınca süreden 15-20 sn gidiyordu.
  // Mülakat başlamadan, "Mülakata gir"de istenir; telefon daha önce sorduysa pencere çıkmaz.
  const gir = async (h: Href) => {
    await mikrofonIzniIste();
    if (dinleAcik && !kilitli && izin === null) {
      setBekleyen(h);
      setIzinSor(true);
      return;
    }
    router.replace(h);
  };
  const normal = () => {
    hafifDokun();
    if (!kilitli) return void gir('/mulakat?zarf=1' as Href);
    if (kalan === 0) return premiumaGit('deneme-bitti');
    // Hak, zarf seçilince ya da mülakat başlayınca düşer; ekranı açıp çıkan hak kaybetmez.
    void gir('/mulakat?zarf=1&deneme=1' as Href);
  };
  const zor = () => {
    hafifDokun();
    if (kilitli) return premiumaGit('zor-komisyon');
    void gir('/mulakat?zarf=1&zor=1' as Href);
  };
  return (
    <MSayfa baslik="Mülakata gir" alt="Nasıl bir komisyon istersin?" onGeri={anaya}>
      <PremiumMulakatPenceresi acik={tanit} onKapat={() => setTanit(false)} />
      <Bas onPress={normal} accessibilityRole="button" accessibilityLabel="Normal mülakat, antrenman" style={s.secenek}>
        <View style={s.secenekUst}>
          <MaterialCommunityIcons name="account-tie-voice-outline" size={28} color={R.yesil} />
          <View style={s.esnek}>
            <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu}>
              Normal mülakat
            </Yazi>
            <Yazi boyut={13} agirlik="kalin" renk={R.yesil}>
              Antrenman
            </Yazi>
          </View>
          <MaterialCommunityIcons name={kilitli && kalan === 0 ? 'lock' : 'chevron-right'} size={24} color={R.altinKoyu} />
        </View>
        <Yazi boyut={14} style={s.metin}>
          {kilitli
            ? 'Açılış sorusu, sonra seçtiğin zarftaki sorular. Her cevabından sonra puanını ve eksiklerini görürsün.'
            : 'Açılış sorusu, sonra seçtiğin zarftaki sorular. Her cevabından sonra puanını ve örnek cevabı görürsün. İstersen aynı soruyu yeniden cevaplarsın.'}
        </Yazi>
        {kilitli ? (
          <Yazi boyut={13} agirlik="yari" renk={R.altinKoyu}>
            {kalan > 0 ? `Ücretsiz mülakat hakkın: ${kalan}` : 'Ücretsiz mülakat hakların bitti.'}
          </Yazi>
        ) : null}
      </Bas>
      <Bas onPress={zor} accessibilityRole="button" accessibilityLabel={kilitli ? 'Zor komisyon, premium üyelere açık' : 'Zor komisyon, gerçeği gibi'} style={[s.secenek, s.secenekZor]}>
        <View style={s.secenekUst}>
          <MaterialCommunityIcons name="fire" size={28} color={R.kirmizi} />
          <View style={s.esnek}>
            <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu}>
              Zor komisyon
            </Yazi>
            <Yazi boyut={13} agirlik="kalin" renk={R.kirmizi}>
              Gerçeği gibi
            </Yazi>
          </View>
          <MaterialCommunityIcons name={kilitli ? 'lock' : 'chevron-right'} size={24} color={R.altinKoyu} />
        </View>
        <Yazi boyut={14} style={s.metin}>
          Düşünmeni beklemez, uzatırsan lafını keser, zayıf cevabın arkasından sıkıştırır. Puanını en sonda topluca görürsün.
        </Yazi>
        {kilitli ? (
          <Yazi boyut={13} agirlik="yari" renk={R.altinKoyu}>
            Premium üyelere açık.
          </Yazi>
        ) : null}
      </Bas>
      {dinleAcik && !kilitli ? (
        <View style={s.dinleAyar}>
          <MaterialCommunityIcons name="robot-outline" size={24} color={R.altinKoyu} />
          <View style={s.esnek}>
            <Yazi boyut={15} agirlik="cokKalin">
              Yapay zekâ değerlendirmesi
            </Yazi>
            <Yazi boyut={13} renk={R.soluk}>
              {izin
                ? 'Açık. Cevaplarını Google yapay zekâsı dinler, eksiklerini ayrıntılı yazar.'
                : izin === false
                  ? 'Kapalı. Puanını telefon hesaplar, değerlendirme daha kısa olur.'
                  : 'Mülakata girerken sorulacak.'}
            </Yazi>
          </View>
          <Bas onPress={() => setIzinSor(true)} accessibilityRole="button" accessibilityLabel="Yapay zekâ değerlendirmesini değiştir" hitSlop={10}>
            <Yazi boyut={14} agirlik="kalin" renk={R.yesil}>
              {izin ? 'Kapat' : 'Aç'}
            </Yazi>
          </Bas>
        </View>
      ) : null}
      <IzinPenceresi
        acik={izinSor}
        onKapat={() => {
          setIzinSor(false);
          setBekleyen(null);
        }}
        onSec={(v) => {
          setIzinSor(false);
          setIzin(v);
          if (bekleyen) {
            const h = bekleyen;
            setBekleyen(null);
            setTimeout(() => router.replace(h), 250);
          }
        }}
      />
      {kilitli ? <Dugme tur="sade" kucuk ikon="star-circle-outline" metin="Premium mülakatta neler var?" onPress={() => setTanit(true)} /> : null}
    </MSayfa>
  );
}

function NasilGecer({ secim }: { secim: Secim }) {
  // 17 Ara, başkan: "nasıl geçer değil; nelere puan verilir, neler değerlendirilir belli olsun, ilk bunu görsün".
  const g = gecisOf(secim.gecis);
  return (
    <MSayfa baslik="Mülakatta neye puan verilir?" alt={g.kisa} onGeri={anaya}>
      <Yazi boyut={14.5} renk={R.soluk} style={s.metin}>
        Komisyon seni aşağıdaki başlıklardan puanlar. Toplam 100 puan üzerinden en az {g.gecme} alman gerekir. Her başlığın altında komisyonun neye baktığı yazıyor.
      </Yazi>
      <Bolum ad="Puan formu" />
      <Kart style={s.listeKart}>
        {OLCUTLER[g.form].map((o, i) => (
          <View key={o.k} style={[s.olcut, i > 0 && s.ustCizgi]}>
            <View style={s.puanSatirIc}>
              <Yazi boyut={15.5} agirlik="kalin" style={s.esnek}>
                {o.ad}
              </Yazi>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.altinKoyu}>
                {o.puan} puan
              </Yazi>
            </View>
            <Yazi boyut={13.5} renk={R.soluk}>
              {o.sor}
            </Yazi>
          </View>
        ))}
        <View style={[s.puanSatir, s.ustCizgi]}>
          <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
            Toplam 100 puan. Geçmek için en az {g.gecme} puan gerekir.
          </Yazi>
        </View>
      </Kart>
      <Yazi boyut={14} renk={R.soluk}>
        {g.agirlik}
      </Yazi>
      <Bolum ad="Mülakat nasıl ilerler?" />
      <Kart style={s.aralikli}>
        {g.usul.map((x) => (
          <Madde key={x} metin={x} />
        ))}
      </Kart>
      <Bolum ad="Mülakat günü nelere dikkat etmelisin?" />
      <Kart style={s.aralikli}>
        {MULAKAT_GUNU.map((x) => (
          <Madde key={x} metin={x} />
        ))}
      </Kart>
      <Yazi boyut={12.5} renk={R.soluk}>
        Dayanak: {g.dayanak}. Oranlar değişebilir, kendi sınav kılavuzunu da kontrol et.
      </Yazi>
    </MSayfa>
  );
}

function Madde({ metin, no }: { metin: string; no?: number }) {
  return (
    <View style={s.madde}>
      {no ? (
        <Yazi boyut={15} agirlik="cokKalin" renk={R.altinKoyu} style={s.maddeNo}>
          {no}
        </Yazi>
      ) : (
        <View style={s.nokta} />
      )}
      <Yazi boyut={15} style={[s.esnek, s.metin]}>
        {metin}
      </Yazi>
    </View>
  );
}

function useCalisilan(): string[] {
  const [calisilan, setCalisilan] = useState<string[]>([]);
  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      void calisilanOku().then((x) => {
        if (!iptal) setCalisilan(x);
      });
      return () => {
        iptal = true;
      };
    }, []),
  );
  return calisilan;
}

/** Premium olmayana kilitli soru ve cevap: her kelimenin ilk harfi görünür, gerisi yıldız (17 Ara, başkan). */
// Soru işareti yanındaki yıldızlar yazı tipinde aşağı kaydığı için nokta ve virgül dışındaki imler atılır.
const yildizla = (m: string) =>
  m.replace(/[;:?!"“”'’()]/g, '').replace(/\S+/g, (w) => w[0] + w.slice(1).replace(/[^.,]/g, '*'));

/** Premium olmayana her konunun ilk iki sorusu açık (17 Ara, başkan). */
const ACIK_SORU = 2;
function ucretsizIdler(secim: Secim): Set<string> {
  const l = sorular(secim);
  return new Set(KONULAR.flatMap((x) => l.filter((k) => k.konu === x.k).slice(0, ACIK_SORU).map((k) => k.id)));
}

function SoruListesi({ secim, liste, calisilan, kilitli: tumuKilitli }: { secim: Secim; liste: MulakatSorusu[]; calisilan: string[]; kilitli: boolean }) {
  const acik = useMemo(() => ucretsizIdler(secim), [secim]);
  return (
    <Kart style={s.listeKart}>
      {liste.map((k, i) => {
        const kilitli = tumuKilitli && !acik.has(k.id);
        const tamam = !kilitli && calisilan.includes(k.id);
        return (
          <Bas
            key={k.id}
            onPress={() => {
              hafifDokun();
              router.push({ pathname: '/mulakat', params: { kart: k.id } });
            }}
            accessibilityRole="button"
            accessibilityLabel={kilitli ? `${i + 1}. soru, premium üyelere açık` : `${k.soru}${tamam ? ', çalışıldı' : ''}. Örnek cevabı görmek için dokun`}
            style={[s.satir, i > 0 && s.ustCizgi]}>
            <View style={s.esnek}>
              {k.gecenYil ? (
                // 19 Ara (başkan): adayların geçen yılın mülakatında sorulduğunu bildirdiği sorular.
                <View style={s.gecenYil}>
                  <MaterialCommunityIcons name="history" size={13} color={R.altinKoyu} />
                  <Yazi boyut={11.5} agirlik="cokKalin" renk={R.altinKoyu}>
                    Geçen yıl soruldu
                  </Yazi>
                </View>
              ) : null}
              <Yazi boyut={15} agirlik="yari" renk={kilitli ? R.soluk : R.metin}>
                {kilitli ? yildizla(parcasiz(k.soru)) : parcasiz(k.soru)}
              </Yazi>
              <Yazi boyut={12.5} agirlik="kalin" renk={kilitli ? R.altinKoyu : R.yesil}>
                {kilitli ? 'Örnek cevap premium üyelere açık' : 'Örnek cevabı görmek için dokun'}
              </Yazi>
            </View>
            <MaterialCommunityIcons name={kilitli ? 'lock' : tamam ? 'check-circle' : 'chevron-right'} size={kilitli ? 19 : 22} color={kilitli ? R.altinKoyu : tamam ? R.yesil : R.soluk} />
          </Bas>
        );
      })}
    </Kart>
  );
}

const BIZIM_NOT = 'Soruları ve örnek cevapları biz yazdık. Mülakatta aynısı çıkacak diye bir kural yok.';

const PREMIUM_DUGME = <Dugme metin="Premium'a geç" ikon="lock-open-variant" onPress={() => premiumaGit('kilitli-soru')} />;

function KilitNotu() {
  return (
    <View style={s.kilitNot}>
      <MaterialCommunityIcons name="lock" size={20} color={R.altinKoyu} />
      <Yazi boyut={14} style={[s.esnek, s.karneNeden]}>
        Her konunun ilk iki sorusu ve cevabı açık. Premium üyeler bütün soruları ve cevapları görür.
      </Yazi>
    </View>
  );
}

function KonuEkrani({ secim, konu, kilitli }: { secim: Secim; konu: Konu; kilitli: boolean }) {
  const b = konuOf(konu);
  const liste = useMemo(() => sorular(secim).filter((k) => k.konu === konu), [secim, konu]);
  const calisilan = useCalisilan();
  const hata = konu === 'kisi' || konu === 'liderlik' || konu === 'ozet' || konu === 'guncel' ? TURLER.find((t) => t.k === b.tur)?.hata : undefined;
  return (
    <MSayfa
      baslik={b.ad}
      alt={b.alt}
      onGeri={anaya}
      altSabit={kilitli ? PREMIUM_DUGME : konu === 'ozet' ? undefined : <Dugme metin="Zarf çek, soruyu cevapla" ikon="email-open-outline" onPress={() => router.push({ pathname: '/mulakat', params: { zarf: '1', konu } })} />}>
      {kilitli ? <KilitNotu /> : <Kart style={s.aralikli}>
        <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
          Cevabını şu sırayla kur
        </Yazi>
        {b.adimlar.map((x, i) => (
          <Madde key={x} no={i + 1} metin={x} />
        ))}
        {hata ? (
          <View style={s.hata}>
            <Yazi boyut={14} agirlik="cokKalin" renk={R.kirmiziKoyu}>
              En sık yapılan hata
            </Yazi>
            <Yazi boyut={14.5} style={s.metin}>
              {hata}
            </Yazi>
          </View>
        ) : null}
      </Kart>}
      <Bolum ad={`Sorular (${liste.length})`} />
      <SoruListesi secim={secim} liste={liste} calisilan={calisilan} kilitli={kilitli} />
      <Yazi boyut={12.5} renk={R.soluk}>
        {BIZIM_NOT}
      </Yazi>
    </MSayfa>
  );
}

function HepsiEkrani({ secim, kilitli }: { secim: Secim; kilitli: boolean }) {
  const hepsi = useMemo(() => sorular(secim), [secim]);
  const calisilan = useCalisilan();
  const [ara, setAra] = useState('');
  const q = ara.trim().toLocaleLowerCase('tr');
  const liste = q ? hepsi.filter((k) => `${k.soru} ${k.ornek}`.toLocaleLowerCase('tr').includes(q)) : hepsi;
  return (
    <MSayfa
      baslik="Bütün sorular"
      alt={gecisOf(secim.gecis).kisa}
      onGeri={anaya}
      altSabit={kilitli ? PREMIUM_DUGME : undefined}
      sabitUst={kilitli ? undefined : <Girdi ikon="magnify" placeholder="Soruda ya da cevapta ara" value={ara} onChangeText={setAra} autoCorrect={false} returnKeyType="search" />}>
      {kilitli ? <KilitNotu /> : null}
      {KONULAR.map((b) => {
        const bu = liste.filter((k) => k.konu === b.k);
        return bu.length === 0 ? null : (
          <View key={b.k} style={s.aralikli}>
            <Bolum ad={b.ad} />
            <SoruListesi secim={secim} liste={bu} calisilan={calisilan} kilitli={kilitli} />
          </View>
        );
      })}
      <Yazi boyut={13} renk={R.soluk} style={s.orta}>
        {liste.length === 0 ? 'Bu kelimeyle soru bulunamadı. Başka bir kelime dene.' : BIZIM_NOT}
      </Yazi>
    </MSayfa>
  );
}

/** Dört kapalı zarf: önce hiç çalışılmamış sorular, bitince hepsi yeniden karışır. Parçalı sorular zarfa girmez. */
async function zarfDagit(secim: Secim, konu: Konu | null, haric: string | null, adet = 4): Promise<MulakatSorusu[]> {
  const calisilan = await calisilanOku();
  const havuz = sorular(secim).filter((k) => !k.parca && !ZARFTAN_CIKMAZ.has(k.id) && (!konu || k.konu === konu) && k.id !== haric);
  const karis = (l: MulakatSorusu[]) => l.map((k) => ({ k, r: Math.random() })).sort((a, b) => a.r - b.r).map((x) => x.k);
  return [...karis(havuz.filter((k) => !calisilan.includes(k.id))), ...karis(havuz.filter((k) => calisilan.includes(k.id)))].slice(0, adet);
}

/**
 * KOMİSYONUN KARŞISINA ÇIK (17 Ara, başkan): gerçek mülakat sırası. Önce komisyon "kendini tanıt" der,
 * sonra "zarf çek" der, zarftaki soruyu sorar. Hak (ücretsiz deneme) giriş sorusunda düşer.
 */
/**
 * TEK ZARF (18 Ara, başkan: "her seferinde zarf ekrana gelmesi saçma; bir zarfta 5 soru çıksın").
 * Kişi üç zarftan birini KENDİSİ seçer (komisyon onun yerine çekmez); zarftaki sorular arka arkaya gelir.
 */
const ZARF_SECENEK = 3;
/** "Bilmiyorum" diyene mülakatta bir kez söylenen rahatlatıcı söz. Kaydı (Flow videosu) gelince kendiliğinden devreye girer. */
const DUSUN_SOZU = 'Acele etme, biraz düşün istersen. Bildiğin bir şeyle bağlantı kurmaya çalış.';
const zarfSoruSayisi = (araya: boolean) => (araya ? 5 : 3);
/** Zarfa konan soru sayısı: ücretsizde ek soru çıkmazsa onun yerine zarftan bir soru daha gelir, mülakat 6 soruyu bulur. */
const ZARF_KAPASITE = 5;
/** Ücretsiz mülakatta komisyonun araya girdiği ek soru sayısı. */
const UCRETSIZ_EK = 2;

/** Ek sorudaki parantez içi ipucu seslendirilmez, örnek cevap olarak gösterilir. */
const ekTemiz = (t: string) => t.replace(/\s*\([^)]*\)\s*$/, '');
/** Listede ek sorunun sonundaki "(1937)" ipucu soru gibi değil, kısa cevap olarak yazılır. */
const takipYaz = (t: string) => {
  const m = /\s*\(([^)]*)\)\s*$/.exec(t);
  return m ? `${ekTemiz(t)} Kısa cevap: ${m[1]}.` : t;
};
/**
 * Bilgi ek sorusunun "(19 Mayıs 1919, Samsun’a çıkış)" ipucundan beklenen noktalar çıkar.
 * Yoksa "Nutuk hangi olayla başlar?" kişisel soru gibi puanlanıyor, "yaşadığın bir olayı anlat" deniyordu (18 Ara emülatör denemesi).
 */
const IPUCU_DOLGU = new Set(['ve', 'ile', 'bir', 'da', 'de']);
const ipucuNoktalari = (ipucu: string): Nokta[] =>
  ipucu
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
    .map((ad) => {
      const kok = ad
        .toLocaleLowerCase('tr')
        .replace(/[’'`]/g, '')
        .split(/[^a-zçğıöşüâîû0-9]+/)
        .filter((w) => w && !IPUCU_DOLGU.has(w) && (/^\d+$/.test(w) ? w.length >= 2 : w.length >= 3))
        .map((w) => (/^\d+$/.test(w) ? w : w.slice(0, 5)));
      return { ad, kok: kok.join('|') };
    })
    .filter((x) => x.kok);
function ekKart(k: MulakatSorusu, t: string): MulakatSorusu {
  const ipucu = t.match(/\(([^)]*)\)\s*$/)?.[1];
  return {
    id: `ek-${k.id}`,
    konu: k.konu,
    tur: k.tur,
    soru: ekTemiz(t),
    ornek: ipucu ? `Beklenen bilgi: ${ipucu}.` : '',
    adimlar: ['Kısa ve doğrudan cevap ver.', 'Önceki cevabını tamamla, onunla çelişme.', 'Bilmediğin bir şeyi uydurma; bilmiyorsan bunu dürüstçe söyle.'],
    takip: [],
    // İpucusuz ek soru ana sorudan farklı şey sorar (25 tanesi tek tek okundu); ana sorunun noktaları VERİLMEZ, konu bağı ölçülür.
    noktalar: ipucu ? ipucuNoktalari(ipucu) : [],
  };
}

/**
 * TEK TİP MÜLAKAT (17 Ara). Açılış, tek zarf (içinde 5 soru, ücretsizde 3), kapanış; sonunda karne.
 * EK SORU (premium, 17 Ara, başkan): her cevaptan sonra komisyon araya girip bir ek soru sorar, gerçek mülakattaki gibi.
 */
/**
 * X İLE ÇIKIŞ ONAYI (18 Ara, başkan kararı): mülakatın ortasında X'e basan aday cevaplarını sorulmadan kaybediyordu.
 */
function KomisyonAkisi(p: { secim: Secim; deneme?: boolean; zor?: boolean }) {
  const [sor, setSor] = useState(false);
  // Mülakat bitince (sonuç ekranı) geri tuşu onaysız çıkar; sürerken onay sorulur (30 deneme: Android geri tuşu onayı atlıyordu).
  const bitti = useRef(false);
  useFocusEffect(
    useCallback(() => {
      const a = BackHandler.addEventListener('hardwareBackPress', () => {
        if (bitti.current) return false;
        setSor(true);
        return true;
      });
      return () => a.remove();
    }, []),
  );
  return (
    <>
      <KomisyonIc {...p} cik={() => setSor(true)} onBitti={() => (bitti.current = true)} />
      <Pencere acik={sor} onKapat={() => setSor(false)} orta baslik="Mülakattan çıkmak istiyor musun?">
        <Yazi boyut={15} renk={R.metin} style={s.metin}>
          Çıkarsan bu mülakatta verdiğin cevaplar ve puanın kaybolur.
        </Yazi>
        <View style={s.ikili}>
          <Dugme tur="ikinci" metin="Çık" onPress={() => {
            setSor(false);
            anaya();
          }} style={s.esnek} />
          <Dugme metin="Devam et" onPress={() => setSor(false)} style={s.esnek} />
        </View>
      </Pencere>
    </>
  );
}

function KomisyonIc({ secim, deneme, zor, cik, onBitti }: { secim: Secim; deneme?: boolean; zor?: boolean; cik: () => void; onBitti: () => void }) {
  const { premium } = useUyelik();
  // Zor komisyon: ses, yüz ve süreler ilk çizimden önce ayarlanır; akıştan çıkınca normale döner.
  useState(() => zorKomisyon.ayarla(!!zor));
  useMesgul(true, 'mulakat-komisyon'); // telefon çalıp dönünce anlık güncelleme mülakatı sıfırlamasın
  useEffect(() => {
    zorKomisyon.ayarla(!!zor);
    if (zor) sorulariHazirla(Object.values(BASKI));
    return () => zorKomisyon.ayarla(false);
  }, [zor]);
  useEffect(() => void mulakatBasladi(!!zor), [zor]);
  const araya = (premium && !deneme) || !!zor;
  // ÜCRETSİZ (18 Ara, başkan: "5-6 soru görebilsinler, bir şeye benzesin"): komisyon 2 kez araya girer; açılış + zarftaki 3 soru + 2 ek = 6 soru.
  const ucretsizEk = useRef(araya ? 0 : UCRETSIZ_EK);
  const dusunDendi = useRef(false);
  // CANLI SOHBET (başkan, 17 Ara): zor komisyonda tek dokunuşla başlar; soru biter bitmez dinler, susunca sıradakine geçer.
  // Puan ve örnek cevaplar en sonda topluca gösterilir; ek soru, verilen cevaba göre o an seçilir.
  const canli = !!zor && KAYIT_VAR;
  const gecler = useRef<(Promise<CevapPuani | null> | undefined)[]>([]);
  const [degerlendiriyor, setDegerlendiriyor] = useState(false);
  const [adim, setAdim] = useState<'giris' | 'zarf' | 'sorular' | 'kapanis'>('giris');
  const N = zarfSoruSayisi(araya);
  const [zarfNo, setZarfNo] = useState(0);
  const [sira, setSira] = useState(0);
  // UYGUNSUZ CEVAP (18 Ara, başkan: "seks yapmayı öğrendim dedim, teşekkür ederim dedi"): komisyon mülakatı bitirir.
  const [sonlandi, setSonlandi] = useState(false);
  const [deste, setDeste] = useState<MulakatSorusu[] | null>(null);
  const kayit = useRef<{ k: MulakatSorusu[]; p: (CevapPuani | null)[] }>({ k: [], p: [] });
  const [, setSayi] = useState(0);
  const [bitti, setBitti] = useState(false);
  const [ek, setEk] = useState<{ kart: MulakatSorusu; onceki: string; sonra: (lp: (CevapPuani | null)[]) => void; alt?: string } | null>(null);
  // UYGUNSUZ CEVAP (18 Ara, başkan kararı): ilk seferde komisyon uyarır, aynı soru yeniden sorulur; ikincisinde mülakat biter.
  const uyarildi = useRef(false);
  const uygunsuzsa = (x: CevapPuani | null, k: MulakatSorusu, onceki: string, devam: (lp: (CevapPuani | null)[]) => void): boolean => {
    if (x?.durum !== 'uygunsuz') return false;
    if (uyarildi.current) {
      setSonlandi(true);
      return true;
    }
    uyarildi.current = true;
    // Komisyon uyarı sözünü söyler (kayıtlı ses), ekranda aynı soru durur.
    uyeAta(UYARI_SOZU, uyeGetir(k.soru));
    setEk({ kart: { ...k, id: `uyari-${k.id}` }, onceki: '', sonra: devam, alt: 'Uyarı: ciddi bir cevap bekleniyor' });
    return true;
  };
  const kaydet = (k: MulakatSorusu, x: CevapPuani | null, gec?: Promise<CevapPuani | null>) => {
    kayit.current = { k: [...kayit.current.k, k], p: [...kayit.current.p, x] };
    gecler.current = [...gecler.current, gec];
    setSayi(kayit.current.k.length);
    if (x) void cevapVerildi();
    return kayit.current.p;
  };
  const [ozel, setOzel] = useState<string | null>(null);
  useEffect(() => {
    if (premium) void tanitimOku().then((t) => t && t.ad.trim() && t.yer.trim() && setOzel(ozelTanitim(t, secim.gecis, bransAdi(secim.brans), secim.brans)));
  }, [premium, secim]);
  const giris = useMemo(() => {
    const g = girisSorusu(secim.gecis, secim.brans, bransAdi(secim.brans));
    return ozel ? { ...g, ornek: ozel } : g;
  }, [secim, ozel]);
  // İKİ ÜYE SIRAYLA SORAR (18 Ara, başkan): açılışı ve zarf davetini komisyon başkanı (normalde albay, zorda yarbay) yapar;
  // zarf soruları ikisi arasında sırayla gider, ek soruyu hep öteki üye sorar.
  const bas: Uye = zor ? 'yarbay' : 'albay';
  const obur = (u: Uye): Uye => (u === 'albay' ? 'yarbay' : 'albay');
  useState(() => uyeleriSil());
  const desteUyeleri = (x: MulakatSorusu[]) =>
    x.forEach((k, i) => {
      const u = (i % ZARF_KAPASITE) % 2 === 0 ? obur(bas) : bas;
      uyeAta(k.soru, u);
      if (k.takip[0]) uyeAta(ekTemiz(k.takip[0]), obur(u));
    });
  uyeAta(giris.soru, bas);
  uyeAta(ZARF_DAVETI, bas);
  uyeAta(zor ? 'Tamam. Teşekkürler, çıkabilirsin.' : 'Teşekkür ederiz, mülakatımız bitti. Başarılar, çıkabilirsin.', bas);
  uyeAta(SONLANDI_SOZU, bas);
  GIRIS_TAKIP.forEach((t) => uyeAta(t, obur(bas)));
  if (deste) desteUyeleri(deste);
  // "Komisyona sormak istediğin bir şey var mı?" sorusu kalktı (başkan, 17 Ara); mülakat kapanış sözüyle biter.
  const kapanis = null as MulakatSorusu | null;
  const hakDustu = useRef(false);
  useEffect(() => {
    if (deneme && !hakDustu.current) {
      hakDustu.current = true;
      void denemeKullan();
    }
    // GEÇ SES (başkan): bütün zarflar ve sesleri en başta hazırlanır; kişi kendini tanıtırken iner.
    sorulariHazirla([giris.soru, ZARF_DAVETI, ...GIRIS_TAKIP, ...(kapanis ? [kapanis.soru] : [])]);
    // Komisyon sözleri (kapanış, uyarı, bitirme, düşün, "Bu kadar mı?") iki üyenin kaydıyla da önden iner.
    ikiUyeHazirla([KAPANIS_SOZU.normal, KAPANIS_SOZU.zor, UYARI_SOZU, SONLANDI_SOZU, DUSUN_SOZU, BASKI.kisa]);
    let iptal = false;
    void zarfDagit(secim, null, null, ZARF_SECENEK * ZARF_KAPASITE).then((x) => {
      if (iptal) return;
      desteUyeleri(x);
      setDeste(x);
      sorulariHazirla(x.flatMap((k) => [k.soru, ...k.takip.slice(0, 1).map(ekTemiz)]));
    });
    return () => {
      iptal = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deneme, secim, giris, kapanis]);
  /** Ek soru varsa onu sor, yoksa doğrudan devam et. */
  const ekSorVeyaDevam = (k: MulakatSorusu, x: CevapPuani | null, devam: (lp: (CevapPuani | null)[]) => void, gec?: Promise<CevapPuani | null>, kesti?: boolean, soz?: string) => {
    const lp = kaydet(k, x, gec);
    if (uygunsuzsa(x, k, '', devam)) return;
    // "Bilmiyorum" diyene "Bu kadar mı?" sorulmaz (18 Ara, başkan). Mülakatta bir kez, kaydı varsa komisyon rahatlatır:
    // "Acele etme, biraz düşün istersen." Kişi yine bilmiyorsa sıradaki soruya geçilir.
    if (x?.durum === 'bilmiyor') {
      if (!dusunDendi.current && (araya || ucretsizEk.current > 0) && !k.id.startsWith('ek-') && soruDosyasi(DUSUN_SOZU)) {
        dusunDendi.current = true;
        if (!araya) ucretsizEk.current -= 1;
        uyeAta(DUSUN_SOZU, uyeGetir(k.soru));
        return setEk({ kart: { ...ekKart(k, DUSUN_SOZU), ornek: k.ornek, noktalar: k.noktalar }, onceki: k.soru.replace('Parçayı oku. ', ''), sonra: devam });
      }
      return devam(lp);
    }
    // "Bilmiyorum ama ..." deyip bir şey eklemeye çalışana: "Bu kadar mı? Biraz daha açar mısın?" (yarbay sorar).
    if (x?.durum === 'deniyor' && !k.id.startsWith('ek-') && !kayit.current.k.some((q) => q.soru === BASKI.kisa) && (araya || (ucretsizEk.current > 0 && !(adim === 'sorular' && sira >= N)))) {
      if (!araya) ucretsizEk.current -= 1;
      uyeAta(BASKI.kisa, obur(uyeGetir(k.soru))); // 18 Ara: albay için de kaydedildi
      return setEk({ kart: { ...ekKart(k, BASKI.kisa), ornek: k.ornek, noktalar: k.noktalar }, onceki: k.soru.replace('Parçayı oku. ', ''), sonra: devam });
    }
    // Hiç cevap yoksa ek soru sorulmaz ("Bu kadar mı?" boşluğa soruluyordu, başkan 17 Ara).
    if (!x) return devam(lp); // yazılı yolda da (Fırat 17 Ara: boş geçince "Bu kadar mı?" geliyordu)
    // Zor komisyon lafını kestiyse: "Kısa kes. Bir cümleyle özetle."
    if (canli && kesti) return setEk({ kart: { ...ekKart(k, BASKI.uzun), ornek: k.ornek, noktalar: k.noktalar }, onceki: k.soru.replace('Parçayı oku. ', ''), sonra: devam });
    // Aynı mülakatta sorulmuş bir soru ek soru olarak yeniden gelmesin (17 Ara denetimi: "Kazanamazsan ne yaparsın?").
    const sorulan = new Set(kayit.current.k.map((q) => ekTemiz(q.soru)));
    const takip = k.takip.find((x) => !sorulan.has(ekTemiz(x)));
    const t0 = k.id === giris.id ? girisEkSec(soz ?? '', !!zor) : zor ? baskiSec({ ...k, takip: takip ? [takip] : [] }, x) : takip;
    // Aynı baskı sözü bir mülakatta bir kez sorulur (30 deneme: "Bu kadar mı?" üst üste geliyordu).
    const t = t0 && sorulan.has(ekTemiz(t0)) ? undefined : t0;
    // Baskı sorusunda örnek ve beklenen noktalar ilk sorununkidir: kişi cevabını toparlayıp yeniden anlatır.
    const baski = zor && Object.values(BASKI).includes(t ?? '');
    // Ücretsizde ek sorunun yerine gelen fazladan zarf sorusundan sonra ek soru sorulmaz (toplam 6 soruyu geçmesin).
    const ekVar = !!t && (araya || (ucretsizEk.current > 0 && !(adim === 'sorular' && sira >= N)));
    if (ekVar && !araya) ucretsizEk.current -= 1;
    if (ekVar && t) uyeAta(ekTemiz(t), obur(uyeGetir(k.soru)));
    if (ekVar && t) setEk({ kart: baski ? { ...ekKart(k, t), ornek: k.ornek, noktalar: k.noktalar } : ekKart(k, t), onceki: k.soru.replace('Parçayı oku. ', ''), sonra: devam });
    else devam(lp);
  };
  /** Canlıda yapay zekâ değerlendirmeleri arkada sürer; mülakat bitince hepsi beklenir, telefonun puanı yerine onlar yazılır. */
  const bitir = (lp0: (CevapPuani | null)[]) => {
    const bekleyen = gecler.current.some(Boolean);
    if (!bekleyen) return bitir2(lp0);
    setDegerlendiriyor(true);
    void Promise.all(gecler.current.map((g, i) => (g ? g.catch(() => lp0[i] ?? null) : Promise.resolve(lp0[i] ?? null)))).then((son) => {
      kayit.current = { ...kayit.current, p: son };
      bitir2(son);
    });
  };
  const bitir2 = (lp: (CevapPuani | null)[]) => {
    const p = ortalama(lp);
    const ks = kayit.current.k;
    const konular: Record<string, number[]> = {};
    lp.forEach((x, i) => {
      const k = ks[i];
      if (k && x && x.toplam !== null) (konular[k.konu] ??= []).push(x.toplam);
    });
    const kt = karneTopla(lp.map((x) => x?.karne));
    if (p !== null)
      void provaYaz({
        tarih: bugunISO(),
        gecis: secim.gecis,
        puan: p,
        konular: Object.fromEntries(Object.entries(konular).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)])),
        hiz: kt?.hiz ?? null,
        dolgu: kt?.dolguToplam ?? 0,
        zor: !!zor,
      });
    setBitti(true);
    setDegerlendiriyor(false);
  };
  if (bitti || sonlandi) onBitti();
  if (degerlendiriyor) return <DegerlendirmeBekle />;
  if (sonlandi && !bitti) return <MulakatSonlandi zor={!!zor} onSonuc={() => bitir(kayit.current.p)} />;
  if (bitti) return <ProvaSonucu secim={secim} deste={kayit.current.k} cevaplar={kayit.current.p} zor={!!zor} />;
  if (ek && canli)
    return (
      <CanliKart
        key={ek.kart.id}
        kart={ek.kart}
        baslik="Zor komisyon"
        alt={ek.alt ?? 'Ek soru'}
        onceki={ek.onceki || undefined}
        onKapat={cik}
        sert
        onBitti={(x, gec) => {
          const lp = kaydet(ek.kart, x, gec);
          const f = ek.sonra;
          setEk(null);
          if (uygunsuzsa(x, ek.kart, ek.onceki, f)) return;
          f(lp);
        }}
      />
    );
  if (adim === 'giris' && canli)
    return <CanliKart key="giris" kart={giris} baslik="Zor komisyon" alt="Açılış sorusu" ilk onKapat={cik} sert onBitti={(x, gec, kesti, soz) => ekSorVeyaDevam(giris, x, () => setAdim('zarf'), gec, kesti, soz)} />;
  if (adim === 'kapanis' && !kapanis) return <KapanisSozu zor={!!zor} onBitti={() => bitir(kayit.current.p)} />;
  if (adim === 'kapanis' && kapanis && canli)
    return <CanliKart key="kapanis" kart={kapanis} baslik="Zor komisyon" alt="Son soru" onKapat={cik} onBitti={(x, gec) => bitir(kaydet(kapanis, x, gec))} />;
  if (ek)
    return (
      <KartAkisi mulakatta ornekKisa={!premium}
        key={ek.kart.id}
        kart={ek.kart}
        baslik={zor ? 'Zor komisyon' : 'Komisyon'}
        alt={ek.alt ?? 'Ek soru'}
        onKapat={cik}
        sonMetin="Devam"
        onBitti={(x) => {
          const lp = kaydet(ek.kart, x);
          const f = ek.sonra;
          setEk(null);
          if (uygunsuzsa(x, ek.kart, ek.onceki, f)) return;
          f(lp);
        }}
      />
    );
  if (adim === 'giris')
    return (
      <KartAkisi mulakatta ornekKisa={!premium}
        key="giris"
        kart={giris}
        baslik={zor ? 'Zor komisyon' : 'Komisyon'}
        alt="Açılış sorusu"
        onKapat={cik}
        sonMetin="Devam"
        onBitti={(x, soz) => ekSorVeyaDevam(giris, x, () => setAdim('zarf'), undefined, undefined, soz)}
      />
    );
  if (adim === 'kapanis' && kapanis)
    return (
      <KartAkisi mulakatta ornekKisa={!premium}
        key="kapanis"
        kart={kapanis}
        baslik={zor ? 'Zor komisyon' : 'Komisyon'}
        alt="Son soru"
        onKapat={cik}
        sonMetin="Mülakatı bitir"
        onBitti={(x) => bitir(kaydet(kapanis, x))}
      />
    );
  if (!deste)
    return (
      <MSayfa baslik={zor ? 'Zor komisyon' : 'Komisyon'} alt="Zarflar hazırlanıyor" onGeri={anaya} geriIkon="close" ortala>
        <ActivityIndicator color={R.yesil} size="large" />
      </MSayfa>
    );
  if (adim === 'zarf')
    return (
      <ZarfEkrani
        key="zarf"
        secim={secim}
        konu={null}
        sayilmis
        hazir={Array.from({ length: ZARF_SECENEK }, (_, i) => deste[i * ZARF_KAPASITE]).filter(Boolean)}
        baslikAlt={araya ? `Her zarfta ${N} soru var` : 'Bütün konulardan karışık'}
        davet
        canli={canli}
        soruSayisi={araya ? N : undefined}
        onSec={(i) => {
          setZarfNo(i);
          setSira(0);
          setAdim('sorular');
        }}
      />
    );
  const zarfSorulari = deste.slice(zarfNo * ZARF_KAPASITE, zarfNo * ZARF_KAPASITE + ZARF_KAPASITE);
  // Ücretsizde kullanılmayan ek soru hakkı kadar zarftan soru eklenir (ek soru her soruda çıkmıyor).
  const hedef = () => Math.min(zarfSorulari.length, araya ? N : N + ucretsizEk.current);
  const q = zarfSorulari[sira];
  if (!q) return <KapanisSozu zor={!!zor} onBitti={() => bitir(kayit.current.p)} />;
  const sonra = (x: CevapPuani | null, gec?: Promise<CevapPuani | null>, kesti?: boolean) =>
    ekSorVeyaDevam(q, x, () => (sira + 1 < hedef() ? setSira(sira + 1) : setAdim('kapanis')), gec, kesti);
  const altYazi = `${zarfNo + 1}. zarf, soru ${sira + 1}/${Math.max(sira + 1, hedef())}`;
  if (canli) return <CanliKart key={q.id} kart={q} baslik="Zor komisyon" alt={altYazi} sert onKapat={cik} onBitti={(x, gec, kesti) => sonra(x, gec, kesti)} />;
  return <KartAkisi mulakatta ornekKisa={!premium} key={q.id} kart={q} baslik="Komisyon" alt={altYazi} onKapat={cik} sonMetin="Devam" onBitti={(x) => sonra(x)} />;
}

/** Uygunsuz cevaptan sonra: komisyon mülakatı bitirir (18 Ara, başkan: "kötüye kullanımı anlayan bir sistem"). */
/** Komisyonun sözleri (18 Ara, Flow ile iki üyeye de kaydedildi). */
const SONLANDI_SOZU = 'Bu cevap mülakatın ciddiyetine uymuyor. Mülakatı burada bitiriyoruz, çıkabilirsin.';
const UYARI_SOZU = 'Bu cevap mülakatın ciddiyetine uymuyor. Soruyu bir kez daha soruyorum, ciddi cevap ver.';
function MulakatSonlandi({ zor, onSonuc }: { zor: boolean; onSonuc: () => void }) {
  const ses = useSoruSesi(SONLANDI_SOZU);
  return (
    <MSayfa baslik={zor ? 'Zor komisyon' : 'Komisyon'} alt="Mülakat sona erdi" onGeri={anaya} geriIkon="close" ortala altSabit={<Dugme metin="Sonucumu gör" sagIkon="chevron-right" onPress={() => { ses.sus(); onSonuc(); }} />}>
      <KonusanUye yedek={false} video={ses.video} konum={ses.konum} onVideoHazir={ses.videoHazir} yarbay={ses.yarbay} konusuyor={ses.konusuyor} kucuk />
      <MaterialCommunityIcons name="alert-octagon-outline" size={56} color={R.kirmizi} style={s.ortaIkon} />
      <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
        Komisyon mülakatı bitirdi
      </Yazi>
      <Yazi boyut={15} style={[s.orta, s.metin]}>
        Son cevabın mülakatın ciddiyetine uymadı. Gerçek mülakatta uygunsuz ya da şaka yollu bir cevap, adayı o an eler. Bir sonraki denemende her soruya ciddi ve saygılı cevap ver.
      </Yazi>
    </MSayfa>
  );
}

/** Komisyon üyesi "şimdi zarf çek" der (kayıtlı ses, aynı üye). */
/** Zarf ekranının üstü: komisyon üyesi "şimdi zarf çek" der (kayıtlı ses). Ayrı ekran ve "Zarflara geç" düğmesi yok (başkan, 17 Ara). */
function ZarfDaveti() {
  const ses = useSoruSesi(ZARF_DAVETI);
  return (
    <>
      <KonusanUye yedek={false} video={ses.video} konum={ses.konum} onVideoHazir={ses.videoHazir} yarbay={ses.yarbay} konusuyor={ses.konusuyor} kucuk />
      <Kart style={s.soruKart}>
        <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} style={s.soru}>
          {ZARF_DAVETI}
        </Yazi>
      </Kart>
    </>
  );
}

function ZarfEkrani({ secim, konu, deneme, sayilmis, hazir, baslikAlt, onCevap, sonMetin, davet, canli, onSec, soruSayisi }: { secim: Secim; konu: Konu | null; deneme?: boolean; sayilmis?: boolean; hazir?: MulakatSorusu[]; baslikAlt?: string; onCevap?: (k: MulakatSorusu, x: CevapPuani | null, gec?: Promise<CevapPuani | null>, kesti?: boolean) => void; sonMetin?: string; davet?: boolean; canli?: boolean; /** Mülakatta: seçilen zarfın sırası bildirilir, sorular dışarıda akar. */ onSec?: (i: number) => void; soruSayisi?: number }) {
  const [zarflar, setZarflar] = useState<MulakatSorusu[]>(hazir ?? []);
  const [secili, setSecili] = useState<number | null>(null);
  const [acik, setAcik] = useState<MulakatSorusu | null>(null);
  const [son, setSon] = useState<string | null>(null);
  useEffect(() => {
    if (hazir && hazir.length && son === null) {
      setZarflar(hazir);
      return;
    }
    let iptal = false;
    void zarfDagit(secim, konu, son).then((x) => {
      if (iptal) return;
      setZarflar(x);
      sorulariHazirla(x.map((k) => k.soru)); // soru gelince ses beklemesin
    });
    return () => {
      iptal = true;
    };
  }, [secim, konu, son, hazir]);
  // Seçilen zarf kısa bir an açık görünür, sonra soru gelir.
  useEffect(() => {
    if (secili === null) return;
    const z = setTimeout(() => (onSec ? onSec(secili) : setAcik(zarflar[secili] ?? null)), 450);
    return () => clearTimeout(z);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secili, zarflar]);
  // Komisyon zarfı kişinin yerine ÇEKMEZ (18 Ara, başkan: "bırak adam seçsin").

  if (acik && canli)
    return <CanliKart key={acik.id} kart={acik} baslik="Zor komisyon" alt={baslikAlt ?? konuOf(acik.konu).ad} sert onKapat={anaya} onBitti={(x, gec, kesti) => onCevap?.(acik, x, gec, kesti)} />;
  if (acik)
    return (
      <KartAkisi
        key={acik.id}
        kart={acik}
        baslik="Zarf çek"
        alt={konuOf(acik.konu).ad}
        onKapat={anaya}
        sonMetin={sonMetin ?? (deneme ? 'Bitir' : 'Yeni zarf çek')}
        onBitti={(x) => {
          if (onCevap) return onCevap(acik, x);
          if (deneme) return anaya(); // ücretsiz hak tek zarf
          setSon(acik.id);
          setSecili(null);
          setAcik(null);
        }}
      />
    );
  return (
    <MSayfa baslik="Zarf çek" alt={baslikAlt ?? (konu ? konuOf(konu).ad : 'Bütün konulardan karışık')} onGeri={anaya} geriIkon="close" ortala={!davet}>
      {davet ? <ZarfDaveti /> : null}
      <Yazi boyut={20} agirlik="serif" renk={R.yesilKoyu} style={s.orta}>
        Bir zarf seç
      </Yazi>
      <View style={s.zarflar}>
        {zarflar.map((k, i) => (
          <Bas
            key={k.id}
            disabled={secili !== null}
            onPress={() => {
              hafifDokun();
              if (deneme && !sayilmis) void denemeKullan();
              setSecili(i);
            }}
            accessibilityRole="button"
            accessibilityLabel={`${i + 1}. zarf`}
            style={[s.zarf, secili !== null && secili !== i && s.zarfSonuk]}>
            <MaterialCommunityIcons name={secili === i ? 'email-open' : 'email'} size={64} color={R.altinKoyu} />
            <Yazi boyut={18} agirlik="cokKalin" renk={R.altinKoyu}>
              {i + 1}
            </Yazi>
          </Bas>
        ))}
      </View>
      <Yazi boyut={14} renk={R.soluk} style={[s.orta, s.metin]}>
        {soruSayisi
          ? canli
            ? `Zarfta ${soruSayisi} soru var. Komisyon üyesi soruları sırayla okur, her soru biter bitmez seni dinler. Puanın ve örnek cevaplar mülakatın sonunda.`
            : `Zarfta ${soruSayisi} soru var. Komisyon üyesi soruları sırayla okur. Gerçek mülakattaki gibi konuşarak cevap ver.`
          : 'Zarftaki soruyu komisyon üyesi sana okur. Gerçek mülakattaki gibi konuşarak cevap ver. Cevabın bitince neyi iyi anlattığını ve neyi eksik bıraktığını görürsün.'}
      </Yazi>
    </MSayfa>
  );
}

type Asama = 'dusun' | 'anlat' | 'kontrol';

/** Geri sayım: bitiş saatinden hesaplanır, uygulama arkada kalsa da doğru gösterir. */
function useSayac(sn: number, calisiyor: boolean): number {
  const [kalan, setKalan] = useState(sn);
  // Durdurulup yeniden başlayınca kaldığı yerden devam eder (izin penceresi açıkken süre akmasın, 18 Ara).
  const kalanRef = useRef(sn);
  kalanRef.current = kalan;
  useEffect(() => {
    if (!calisiyor) return;
    const bitis = Date.now() + kalanRef.current * 1000;
    const tik = () => setKalan(Math.max(0, Math.ceil((bitis - Date.now()) / 1000)));
    tik();
    const z = setInterval(tik, 250);
    return () => clearInterval(z);
  }, [sn, calisiyor]);
  return kalan;
}

/** Büyük halka: düşünme süresi ekranın ortasında durur. */
function BuyukSayac({ sn, calisiyor }: { sn: number; calisiyor: boolean }) {
  const kalan = useSayac(sn, calisiyor);
  const r = 88;
  const cevre = 2 * Math.PI * r;
  return (
    <View style={s.halka} accessible accessibilityRole="timer" accessibilityLabel={`Düşünme süresi, ${kalan} saniye kaldı`}>
      <Svg width={o(200)} height={o(200)} viewBox="0 0 200 200">
        <Circle cx={100} cy={100} r={r} stroke={R.iz} strokeWidth={12} fill={R.kart} />
        <Circle cx={100} cy={100} r={r} stroke={R.altin} strokeWidth={kalan === 0 ? 0 : 12} fill="none" strokeLinecap="round" strokeDasharray={`${(cevre * kalan) / sn} ${cevre}`} transform="rotate(-90 100 100)" />
      </Svg>
      <View style={s.halkaIc} pointerEvents="none">
        <Yazi boyut={46} agirlik="cokKalin" renk={R.yesilKoyu} style={s.rakam}>
          {kalan}
        </Yazi>
        <Yazi boyut={13.5} renk={R.soluk}>
          {kalan === 0 ? 'Süre doldu' : 'saniye düşün'}
        </Yazi>
      </View>
    </View>
  );
}

function Sayac({ sn, ad, calisiyor, konusuyor }: { sn: number; ad: string; calisiyor: boolean; /** Kişi konuşuyor mu; susan kişiye "cümleni tamamla" denmez. */ konusuyor?: boolean }) {
  const kalan = useSayac(sn, calisiyor);
  const bitti = kalan === 0;
  useEffect(() => {
    if (kalan === 10) hafifDokun(); // son 10 saniye: kısa titreşim
  }, [kalan]);
  return (
    <View style={s.sayac} accessibilityLabel={`${ad}, ${kalan} saniye kaldı`}>
      <Yazi boyut={14} agirlik="kalin" renk={R.soluk} style={s.esnek}>
        {bitti ? (konusuyor ? 'Süre doldu, cümleni tamamla' : 'Süre doldu') : ad}
      </Yazi>
      <Yazi boyut={26} agirlik="cokKalin" renk={kalan <= 10 ? R.kirmiziKoyu : R.yesilKoyu} style={s.rakam}>
        {Math.floor(kalan / 60)}:{String(kalan % 60).padStart(2, '0')}
      </Yazi>
    </View>
  );
}

/** Başkan: "sistemin konuşmaları puanlayacağını da söyleyelim". Eski sürümde konuşma yazıya klavyeyle dökülür. */
const SINIR_NOTU = 'Değerlendirmeyi telefonun yapar: sözlerine, sürene ve duraklamalarına bakar. Kişisel sorularda anlatışına ve soruya cevap verip vermediğine bakar. Beden dilini göremez, komisyonun puanı yerine geçmez.';
const DINLENDI_NOTU = 'Kaydını Google yapay zekâsı dinledi, bazen yanılabilir. Beden dilini göremez, komisyonun puanı yerine geçmez.';
/** Kayıttan önce gösterilir: sistem neye bakıyorsa kişi onu baştan bilir. */
const BAKILAN = ['İlk cümlede soruya doğrudan cevap ver.', 'Neden öyle düşündüğünü söyle, bir örnekle destekle.', '"Iıı", "şey", "yani" deme. Takılırsan kısa bir nefes al.', 'Uzun uzun susma, "galiba" ve "sanırım" gibi kararsız sözler kullanma.'];

const sure = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

function IzinPenceresi({ acik, onKapat, onSec, kapanmaz }: { acik: boolean; onKapat: () => void; onSec: (v: boolean) => void; kapanmaz?: boolean }) {
  return (
    <Pencere acik={acik} onKapat={onKapat} kapanmaz={kapanmaz} baslik="Cevabını yapay zekâ da değerlendirsin mi?">
      <Yazi boyut={15} style={s.karneNeden}>
        Konuştuğun cevabı Google’ın yapay zekâsı dinler. Neyi iyi anlattığını, neyi eksik bıraktığını ve nasıl düzelteceğini yazar. Ses kaydın bizde saklanmaz.{'\n\n'}İstemezsen de mülakat yaparsın. O zaman puanını telefon kendisi hesaplar, değerlendirme daha kısa olur. Bu seçim bir kez sorulur; sonra Mülakata gir ekranından değiştirebilirsin.
      </Yazi>
      <Dugme metin="Evet, değerlendirsin" onPress={() => onSec(true)} />
      <Dugme tur="sade" kucuk metin="Hayır, gerek yok" onPress={() => onSec(false)} />
    </Pencere>
  );
}

/** `izin`: yapay zekâ dinlesin mi; null = henüz sorulmadı, ilk kayıtta bir kez sorulur. */
function KayitKarti({ kayit, dinleAcik, izin, onIzin, onBasla }: { kayit: SesKaydi; dinleAcik: boolean; izin: boolean | null | undefined; onIzin: (v: boolean) => void; onBasla: () => void }) {
  const [sor, setSor] = useState(false);
  const basla = (devam = false) => {
    onBasla();
    void kayit.baslat(devam);
  };
  const sec = (v: boolean) => {
    const ilk = izin == null;
    setSor(false);
    onIzin(v);
    if (ilk) setTimeout(basla, 350); // pencere kapansın, telefonun mikrofon izni onun üstüne gelmesin
  };
  const suruyor = kayit.durum === 'kayit';
  const yarim = kayit.kesildi && kayit.durum === 'hazir';
  const ad = suruyor ? 'Bitir' : yarim ? 'Baştan anlat' : kayit.durum === 'hazir' ? (TANIMA_VAR ? 'Yeniden anlat' : 'Yeniden konuş') : TANIMA_VAR ? 'Konuşmaya başla' : 'Konuş, komisyon dinlesin';
  return (
    <Kart style={s.mikKart}>
      {yarim ? (
        <>
          <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
            Konuşman yarıda kaldı
          </Yazi>
          <Yazi boyut={13.5} renk={R.soluk} style={s.orta}>
            Uygulamadan çıktığın için kayıt durdu. Söylediklerin duruyor, kaldığın yerden devam edebilirsin.
          </Yazi>
          <Dugme ikon="microphone" metin="Kaldığın yerden devam et" onPress={() => basla(true)} />
        </>
      ) : null}
      <Bas
        onPress={() => {
          hafifDokun();
          if (suruyor) void kayit.bitir();
          else if (dinleAcik && izin == null) setSor(true);
          else basla();
        }}
        accessibilityRole="button"
        accessibilityLabel={ad}
        style={[s.mik, suruyor && s.mikKayit]}>
        <MaterialCommunityIcons name={suruyor ? 'stop' : 'microphone'} size={38} color={R.beyaz} />
      </Bas>
      <Yazi boyut={16} agirlik="cokKalin" renk={suruyor ? R.kirmiziKoyu : R.yesilKoyu} style={s.rakam}>
        {suruyor ? `${TANIMA_VAR ? 'Seni dinliyor' : 'Dinliyor'} ${sure(kayit.saniye)}` : ad}
      </Yazi>
      {suruyor && kayit.metin ? (
        <Yazi boyut={15} style={[s.orta, s.metin]}>
          {kayit.metin}
        </Yazi>
      ) : null}
      {kayit.dinlenir ? <DinleDugmesi kayit={kayit} /> : null}
      <Yazi boyut={13} renk={kayit.hata ? R.kirmiziKoyu : R.soluk} style={s.orta}>
        {kayit.hata ?? (dinleAcik && izin ? 'Cevabını gönderince yapay zekâ dinler, değerlendirmen birkaç saniyede çıkar.' : 'Cevabını gönderince puanın hemen çıkar. Sesin hiçbir yere gönderilmez.')}
      </Yazi>
      <IzinPenceresi acik={sor} onKapat={() => setSor(false)} onSec={sec} />
    </Kart>
  );
}

function DinleDugmesi({ kayit }: { kayit: SesKaydi }) {
  return <Dugme tur="ikinci" ikon={kayit.caliyor ? 'pause' : 'play'} metin={kayit.caliyor ? 'Durdur' : `Kendini dinle (${sure(kayit.saniye)})`} onPress={kayit.oynat} />;
}

const YANLAR = [
  { k: 'guclu', ad: 'Güçlü yanların', ikon: 'check-circle', renk: R.yesil, zemin: '#E7F2E8', baslikIkon: 'thumb-up' },
  { k: 'eksik', ad: 'Eksik yanların', ikon: 'alert-circle', renk: '#B3261E', zemin: '#FBE9E7', baslikIkon: 'alert' },
  { k: 'ekle', ad: 'Bunları da söylersen daha iyi olur', ikon: 'plus-circle', renk: R.altinKoyu, zemin: '#FBF1D6', baslikIkon: 'lightbulb-on' },
] as const;

function PuanKarti({ p }: { p: CevapPuani }) {
  return (
    <Kart style={s.puanKart}>
      <View style={s.puanUst}>
        {p.toplam === null ? null : (
          <>
            <Yazi boyut={13.5} agirlik="kalin" renk={R.soluk}>
              {p.etiket}
            </Yazi>
            <Yazi boyut={50} agirlik="cokKalin" renk={p.toplam >= 65 ? R.yesil : R.altinKoyu} accessibilityLabel={`${p.etiket}, 100 üzerinden ${p.toplam}`}>
              {p.toplam}
            </Yazi>
            <View style={s.cubuk}>
              <View style={[s.cubukIc, { width: `${p.toplam}%`, backgroundColor: p.toplam >= 65 ? R.yesil : R.altin }]} />
            </View>
          </>
        )}
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
          {p.soz}
        </Yazi>
      </View>
      {YANLAR.map((y) =>
        p[y.k].length === 0 ? null : (
          // 17 Ara, başkan: güçlü ve eksik yanlar asıl göze çarpması gereken yer; renkli başlık bandıyla ayrı kutu.
          <View key={y.k} style={[s.yanKutu, { borderColor: y.renk, backgroundColor: y.zemin }]}>
            <View style={[s.yanBant, { backgroundColor: y.renk }]}>
              <MaterialCommunityIcons name={y.baslikIkon} size={20} color={R.beyaz} />
              <Yazi boyut={16} agirlik="cokKalin" renk={R.beyaz} accessibilityRole="header">
                {y.ad} ({p[y.k].length})
              </Yazi>
            </View>
            <View style={s.yanIc}>
              {p[y.k].map((x) => (
                <View key={x} style={s.yan}>
                  <MaterialCommunityIcons name={y.ikon} size={20} color={y.renk} />
                  <Yazi boyut={15.5} agirlik="yari" style={[s.esnek, s.karneNeden]}>
                    {x}
                  </Yazi>
                </View>
              ))}
            </View>
          </View>
        ),
      )}
      <Yazi boyut={12.5} renk={R.soluk}>
        {p.dinlendi ? DINLENDI_NOTU : SINIR_NOTU}
      </Yazi>
    </Kart>
  );
}

/** Kayıt bitince yapay zekâya dinletir. Cevap gelmezse null kalır, telefonun değerlendirmesi gösterilir. */
function useDinleme(kart: MulakatSorusu, kayit: SesKaydi, acik: boolean): Dinleme | 'bekliyor' | null {
  const [sonuc, setSonuc] = useState<Dinleme | 'bekliyor' | null>(null);
  const { durum, dosyalar } = kayit;
  const son = useRef({ dosyalar, kart });
  useEffect(() => {
    son.current = { dosyalar, kart };
  });
  useEffect(() => {
    if (durum !== 'hazir' || !acik) return;
    let yasiyor = true;
    const l = son.current.dosyalar();
    if (l.length === 0) return;
    setSonuc('bekliyor');
    void cevabiDinlet(son.current.kart, l).then((x) => yasiyor && setSonuc(x));
    return () => {
      yasiyor = false;
      setSonuc(null);
    };
  }, [durum, acik, kart.id]);
  return sonuc;
}

function DinleniyorKarti() {
  return (
    <Kart style={s.mikKart}>
      <ActivityIndicator color={R.yesil} />
      <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} accessibilityLiveRegion="polite">
        Cevabın dinleniyor
      </Yazi>
      <Yazi boyut={13.5} renk={R.soluk} style={s.orta}>
        Birkaç saniye içinde değerlendirmen çıkar.
      </Yazi>
    </Kart>
  );
}

/** Konuşmadan bu kadar süre yeni söz gelmezse cevap bitmiş sayılır. */
const SUSMA_MS = 4000; // zor komisyon beklemez ama düşünürken susanı da hemen kesmez (17 Ara başkan: "ııı dedim, kesti")
// "Iıı, şey, yani" gibi dolgu sesleri söz sayılmaz: susunca gönderme yalnız gerçek kelimelerle çalışır,
// son söz dolguysa kişi düşünüyordur, gönderilmez (süre dolunca yine gider).
const DOLGU = /^(ı+|i+|e+|ee+|a+|aa+|hı+|hm+|mm+|ıh+|şey|yani|işte|hani|eee*|ııı*|öö+|ö+)$/;
const gercekKelimeler = (m: string) => m.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû0-9\s]/g, ' ').split(/\s+/).filter((k) => k && !DOLGU.test(k));
const dolguylaBitti = (m: string) => {
  const l = m.toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû0-9\s]/g, ' ').trim().split(/\s+/);
  return l.length > 0 && DOLGU.test(l[l.length - 1]);
};
/** Zor komisyon uzayan cevabı keser (sn): kısa soru / uzun soru. */
/** Cevaptan sonra sıradaki soruya geçmeden önceki ara. */
const GECIS_MS = 3500;
const KES_SN = { kisa: 25, uzun: 40 };
const kopyala = (l: string[]) =>
  Promise.all(
    l.map(async (u, i) => {
      const yeni = `${FileSystem.cacheDirectory}canli-${Date.now()}-${i}.${u.split('.').pop() ?? 'm4a'}`;
      await FileSystem.copyAsync({ from: u, to: yeni });
      return yeni;
    }),
  );
const kopyaSil = (l: string[]) => l.forEach((u) => void FileSystem.deleteAsync(u, { idempotent: true }).catch(() => {}));

/**
 * CANLI SORU (zor komisyon, 17 Ara). Soru okunur, biter bitmez kayıt kendiliğinden başlar.
 * Kişi susunca ya da "Yanıtını gönder"e basınca cevap gider, sıradaki soru hemen gelir.
 * Telefonun puanı o an hesaplanır (ek soruyu o seçer); yapay zekâ değerlendirmesi arkada sürer, sonuçta beklenir.
 */
/** Dinlerken atan kırmızı mikrofon (17 Ara, başkan: "dinlemeye devam ettiği belli olsun"). */
function NabizMik() {
  const n = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const d = Animated.loop(Animated.timing(n, { toValue: 1, duration: 1300, easing: Easing.out(Easing.ease), useNativeDriver: true }));
    d.start();
    return () => d.stop();
  }, [n]);
  return (
    <View style={s.nabizKutu} accessible accessibilityLabel="Seni dinliyor">
      <Animated.View style={[s.nabizHalka, { opacity: n.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] }), transform: [{ scale: n.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] }) }] }]} />
      <View style={[s.mik, s.mikKayit]}>
        <MaterialCommunityIcons name="microphone" size={38} color={R.beyaz} />
      </View>
    </View>
  );
}

function CanliKart({ kart, baslik, alt, onceki, ilk, sert, onKapat, onBitti }: { kart: MulakatSorusu; baslik: string; alt: string; onceki?: string; ilk?: boolean; sert?: boolean; onKapat: () => void; onBitti: (x: CevapPuani | null, gec?: Promise<CevapPuani | null>, kesti?: boolean, soz?: string) => void }) {
  const kayit = useSesKaydi();
  const kayitRef = useRef(kayit);
  kayitRef.current = kayit;
  // Uyarı kartında komisyon önce uyarır (kayıtlı söz); ekranda cevaplanacak soru durur.
  const ses = useSoruSesi(kart.id.startsWith('uyari-') ? UYARI_SOZU : kart.soru);
  const yatay = useYatayEkran();
  const dinleAcik = useKisiselOzellik('mulakat-dinle');
  const [izin] = useDinletmeIzni();
  // İzin mülakatın içinde SORULMAZ (18 Ara, başkan): "Mülakata gir"de bir kez sorulur; cevap yoksa telefon puanlar.
  const izinSor = false;
  // İlk soruda bir kez "Başla" denir; sonraki sorularda dokunmadan akar.
  const [basladi, setBasladi] = useState(!ilk);
  const [gonderildi, setGonderildi] = useState(false);
  const acildi = useRef(false);
  const bitti = useRef(false);
  // Ek soru hep kısa cevap ister (18 Ara: liderlik ek sorusu 2:00, ötekiler 1:00 veriyordu).
  const uzun = !kart.id.startsWith('ek-') && (kart.konu === 'liderlik' || kart.konu === 'brans' || !!kart.parca);
  // Zor komisyon süre dolmadan lafı keser; ek sorularda kesmez (zaten kısa cevap bekler).
  const kesSn = sert && !onceki ? (uzun ? KES_SN.uzun : KES_SN.kisa) : null;
  const sinir = kesSn ?? (uzun ? ANLAT_SN() : KISA_SN());
  const kesti = useRef(false);
  useEkranAcikTut(true, 'mulakat');
  useMesgul(true, 'mulakat-soru');
  const suruyor = kayit.durum === 'kayit';
  const metin = kayit.metin ?? '';
  const ac = useCallback(() => {
    if (acildi.current) return;
    acildi.current = true;
    ses.sus();
    void kayit.baslat();
  }, [ses, kayit]);
  // Soru sesi bitince dinlemeye başla.
  useEffect(() => {
    if (basladi && !izinSor && ses.soruldu && kayit.durum === 'bos' && !kayit.hata) ac();
  }, [basladi, izinSor, ses.soruldu, kayit.durum, kayit.hata, ac]);
  // Susunca gönder: yeni söz gelmeden SUSMA_MS geçerse (en az 3 kelime söylenmişse).
  useEffect(() => {
    // "Bilmiyorum" diyen ve ek soruya kısa cevap veren 45 saniye bekletilmez (18 Ara emülatör).
    const yeter = bilmiyorMu(metin) || gercekKelimeler(metin).length >= (onceki ? 1 : 4);
    if (!suruyor || gonderildi || !TANIMA_VAR || !yeter || dolguylaBitti(metin)) return;
    const z = setTimeout(() => {
      setGonderildi(true);
      void kayitRef.current.bitir();
    }, SUSMA_MS);
    return () => clearTimeout(z);
  }, [suruyor, gonderildi, metin, onceki]);
  // Süre dolunca gönder.
  useEffect(() => {
    if (!suruyor || gonderildi) return;
    const z = setTimeout(() => {
      kesti.current = kesSn !== null;
      setGonderildi(true);
      void kayitRef.current.bitir();
    }, sinir * 1000);
    return () => clearTimeout(z);
  }, [suruyor, gonderildi, sinir, kesSn]);
  // Gönderilince "Cevabın alındı" ekranda kalır; okunmadan sıradaki soruya geçmesin (17 Ara başkan).
  const ekranda = useRef(true);
  useEffect(() => {
    ekranda.current = true;
    return () => {
      ekranda.current = false;
    };
  }, []);
  const beklet = (f: () => void) => setTimeout(() => ekranda.current && f(), GECIS_MS);
  // Kayıt kapandı: telefonun puanı hemen, yapay zekânınki arkada.
  useEffect(() => {
    if (!gonderildi || bitti.current || kayit.durum === 'kayit') return;
    bitti.current = true;
    const olcum = kayit.olcum;
    const anlasildi = kayit.durum === 'hazir' && (!TANIMA_VAR || kelimeSay(metin) > 0);
    const yerel = anlasildi ? cevabiPuanla(metin, kart.noktalar, olcum, kart.ornek, kart.soru) : null;
    const ilkPuan = yerel ? { ...yerel, karne: konusmaKarnesi(metin, olcum) } : null;
    const l = kayit.durum === 'hazir' ? kayit.dosyalar() : [];
    let gec: Promise<CevapPuani | null> | undefined;
    if (dinleAcik && izin === true && l.length > 0) {
      const kopya = kopyala(l);
      gec = kopya
        .then((k) =>
          cevabiDinlet(kart, k)
            .then((d) => (!d ? ilkPuan : d.sessiz ? null : { ...d.puan, karne: konusmaKarnesi(d.metin, olcum) }))
            .finally(() => kopyaSil(k)),
        )
        .catch(() => ilkPuan);
      // Kopyalar bitmeden ekran kapanırsa asıl kayıt silinir; önce kopya, sonra sıradaki soru.
      void kopya.then(
        () => beklet(() => onBitti(ilkPuan, gec, kesti.current, metin)),
        () => beklet(() => onBitti(ilkPuan, undefined, kesti.current, metin)),
      );
    } else beklet(() => onBitti(ilkPuan, undefined, kesti.current, metin));
  }, [gonderildi, kayit, metin, kart, dinleAcik, izin, onBitti]);
  // ERKEN GÖNDERME KİLİDİ (17 Ara, Bahattin): soru biter bitmez kayıt kendiliğinden başlıyor, "Cevap ver" düğmesi
  // aynı yerde "Yanıtını gönder"e dönüyor. İkinci dokunuş boş cevabı gönderip sıradaki soruya geçiriyordu.
  // Kayıt 3 saniyeden yeniyse, ya da telefon sözü yazıya döküyorken tek kelime çıkmadıysa gönderilmez.
  const [erkenUyari, setErkenUyari] = useState(false);
  // 17 Ara (başkan): düğme dinleme başlar başlamaz basılabilir görünüyordu, yanlışlıkla gönderildi. Artık ilk saniyelerde
  // ve konuşma duyulana kadar düğme soluk, üstünde "Seni dinliyor" yazar; basılamaz.
  const erken = suruyor && (kayit.saniye < 5 || (TANIMA_VAR && kelimeSay(metin) < 2 && kayit.saniye < 12));
  const gonder = () => {
    hafifDokun();
    if (suruyor && (kayit.saniye < 5 || (TANIMA_VAR && kelimeSay(metin) < 2 && kayit.saniye < 12))) {
      setErkenUyari(true);
      return;
    }
    if (suruyor) {
      setGonderildi(true);
      void kayit.bitir();
    } else if (yarim) setGonderildi(true);
    else {
      // "Cevap ver" her zaman dinlemeyi başlatır; konuşulmamış kayıt asla gönderilmez (17 Ara, başkan).
      acildi.current = true;
      ses.sus();
      void kayit.baslat(kelimeSay(metin) > 0);
    }
  };
  // Telefon dinlemeyi kendiliğinden kapattıysa (uygulamadan çıkıldı ya da uzun sessizlik) söylenenler durur, devam edilebilir.
  const yarim = kayit.durum === 'hazir' && !gonderildi && kelimeSay(metin) > 0;
  const duyulmadi = kayit.durum === 'hazir' && !gonderildi && kelimeSay(metin) === 0;
  return (
    <MSayfa
      baslik={baslik}
      alt={alt}
      onGeri={onKapat}
      geriIkon="close"
      sag={
        <View style={s.sagIkili}>
          {suruyor || gonderildi ? null : <BildirBayragi kart={kart} />}
          <YuvarlakDugme ikon={ses.acik ? 'volume-high' : 'volume-off'} ad={ses.acik ? 'Soru seslendirmesini kapat' : 'Soru seslendirmesini aç'} onPress={ses.acKapa} />
        </View>
      }
      altSabit={
        !basladi ? (
          <Dugme metin="Mülakatı başlat" ikon="microphone" onPress={() => setBasladi(true)} />
        ) : gonderildi ? (
          <Dugme metin="Komisyon not alıyor" yukleniyor onPress={() => {}} />
        ) : erken ? (
          <Dugme tur="kirmizi" pasif metin="Seni dinliyor, konuş" ikon="microphone" onPress={() => setErkenUyari(true)} />
        ) : suruyor || yarim ? (
          <Dugme tur="kirmizi" metin="Yanıtını gönder" ikon="send" onPress={gonder} />
        ) : !ses.soruldu ? undefined : (
          // Soru sorulurken düğme yok (18 Ara, başkan): soru bitince mikrofon kendiliğinden açılır.
          <Dugme metin="Cevap ver" ikon="microphone" onPress={gonder} />
        )
      }>
      <View style={yatay ? s.yanYana : s.altAlta}>
        <KonusanUye yedek={ses.yedek} video={ses.video} konum={ses.konum} onVideoHazir={ses.videoHazir} yarbay={ses.yarbay} konusuyor={ses.konusuyor} kucuk={yatay || suruyor} />
        <Kart style={[s.soruKart, yatay && s.esnek]}>
          {onceki ? (
            <Yazi boyut={13} renk={R.soluk}>
              {`Az önceki soru: ${onceki}`}
            </Yazi>
          ) : null}
          <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.soru}>
            {kart.soru.replace('Parçayı oku. ', '')}
          </Yazi>
        </Kart>
      </View>
      {!basladi ? (
        <Yazi boyut={14} renk={R.soluk} style={[s.orta, s.metin]}>
          Bu gerçeğine en yakın mülakat. Bir kez başlat, gerisi akar. Komisyon düşünmeni beklemez: soru biter bitmez dinler, susunca sıradakine geçer, uzatırsan lafını keser. Puanın ve örnek cevaplar en sonda.
        </Yazi>
      ) : null}
      {basladi && !suruyor && !gonderildi && !yarim && !kayit.hata ? (
        <Kart style={s.mikKart}>
          <MaterialCommunityIcons name={duyulmadi ? 'microphone-off' : ses.soruldu ? 'microphone' : 'account-voice'} size={34} color={R.altinKoyu} />
          <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta} accessibilityLiveRegion="polite">
            {duyulmadi ? 'Seni duyamadık. "Cevap ver"e dokun, yeniden dinleyelim.' : ses.soruldu ? 'Mikrofon açılıyor' : 'Komisyon soruyor. Soru bitince seni dinlemeye başlarız.'}
          </Yazi>
        </Kart>
      ) : null}
      {suruyor ? (
        <Kart style={s.mikKart}>
          <NabizMik />
          {erkenUyari && kelimeSay(metin) === 0 ? (
            <Yazi boyut={15} agirlik="cokKalin" renk={R.kirmiziKoyu} style={s.orta} accessibilityLiveRegion="polite">
              Komisyon seni dinliyor. Önce cevabını söyle, bitince gönder.
            </Yazi>
          ) : null}
          <Yazi boyut={16} agirlik="cokKalin" renk={R.kirmiziKoyu} style={s.rakam}>
            {kesSn ? `Seni dinliyor ${sure(kayit.saniye)}` : `Seni dinliyor ${sure(kayit.saniye)} / ${sure(sinir)}`}
          </Yazi>
          {metin ? (
            <Yazi boyut={15} style={[s.orta, s.metin]}>
              {metin}
            </Yazi>
          ) : null}
        </Kart>
      ) : null}
      {gonderildi ? (
        <Kart style={s.mikKart}>
          <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta} accessibilityLiveRegion="polite">
            {kelimeSay(metin) === 0 && TANIMA_VAR ? 'Cevabını duyamadık' : kesti.current ? 'Süre doldu, komisyon sözünü kesti' : 'Cevabın alındı'}
          </Yazi>
          <Yazi boyut={14} renk={R.soluk} style={s.orta}>
            Birazdan devam ediyoruz.
          </Yazi>
          {metin ? (
            <Yazi boyut={14} renk={R.soluk} style={[s.orta, s.metin]} numberOfLines={4}>
              {metin}
            </Yazi>
          ) : null}
        </Kart>
      ) : null}
      {yarim ? (
        <Kart style={s.mikKart}>
          <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
            Konuşman yarıda kaldı
          </Yazi>
          <Yazi boyut={13.5} renk={R.soluk} style={s.orta}>
            Dinleme durdu ama söylediklerin duruyor. Devam edebilir ya da böyle gönderebilirsin.
          </Yazi>
          <Dugme tur="ikinci" ikon="microphone" metin="Kaldığın yerden devam et" onPress={() => void kayit.baslat(true)} />
        </Kart>
      ) : null}
      {kayit.hata ? (
        <Yazi boyut={13.5} renk={R.kirmiziKoyu} style={s.orta}>
          {kayit.hata}
        </Yazi>
      ) : null}
    </MSayfa>
  );
}

const KAPANIS_SOZU = { zor: 'Tamam. Teşekkürler, çıkabilirsin.', normal: 'Teşekkür ederiz, mülakatımız bitti. Başarılar, çıkabilirsin.' };
/** Mülakatın son sözü: komisyon teşekkür eder, adayı çıkarır; söz bitince sonuç gelir. */
function KapanisSozu({ zor, onBitti }: { zor: boolean; onBitti: () => void }) {
  const soz = zor ? KAPANIS_SOZU.zor : KAPANIS_SOZU.normal;
  const ses = useSoruSesi(soz);
  const gitti = useRef(false);
  const git = useCallback(() => {
    if (gitti.current) return;
    gitti.current = true;
    ses.sus();
    onBitti();
  }, [ses, onBitti]);
  useEffect(() => {
    // Söz bitince kısa bir an durur; ses gelmezse en geç 10 sn sonra sonuç açılır.
    const z = setTimeout(git, ses.soruldu ? 2500 : 10000);
    return () => clearTimeout(z);
  }, [ses.soruldu, git]);
  return (
    <MSayfa baslik={zor ? 'Zor komisyon' : 'Komisyon'} alt="Mülakat bitti" onGeri={anaya} geriIkon="close" altSabit={<Dugme metin="Sonucumu gör" sagIkon="chevron-right" onPress={git} />}>
      <KonusanUye yedek={false} video={ses.video} konum={ses.konum} onVideoHazir={ses.videoHazir} yarbay={ses.yarbay} konusuyor={ses.konusuyor} />
      <Kart style={s.soruKart}>
        <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.soru}>
          {soz}
        </Yazi>
      </Kart>
    </MSayfa>
  );
}

function DegerlendirmeBekle() {
  return (
    <MSayfa baslik="Zor komisyon" alt="Mülakat bitti" onGeri={anaya} geriIkon="close" ortala>
      <ActivityIndicator color={R.yesil} size="large" />
      <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
        Komisyon puanını hesaplıyor
      </Yazi>
      <Yazi boyut={14} renk={R.soluk} style={s.orta}>
        Bütün cevapların birlikte değerlendiriliyor. Birkaç saniye sürer.
      </Yazi>
    </MSayfa>
  );
}

/**
 * Bir sorunun aşamaları: düşün (yalnız provada ve okuma parçasında), sesli cevapla, örnekle karşılaştır.
 * Cevap yazıya dökülürse (klavyenin mikrofonu, ücretsiz) telefonda değerlendirilir.
 */
/** Örnek cevabın başı: anlamlı olsun diye en az 60 harf, kelime ortasından kesilmez. */
const ornekBasi = (t: string) => {
  const l = t.split(/\s+/);
  let m = '';
  for (const w of l) {
    if (m.length >= 60) break;
    m = m ? `${m} ${w}` : w;
  }
  return m.length < t.length ? `${m.replace(/[.,;:!?]$/, '')} …` : m;
};

function KartAkisi({ kart, prova, baslik, alt, onKapat, sonMetin, onBitti, ornekKisa, mulakatta }: { kart: MulakatSorusu; prova?: boolean; baslik: string; alt: string; onKapat: () => void; sonMetin: string; onBitti: (puan: CevapPuani | null, soz?: string) => void; /** Ücretsiz mülakatta örnek cevabın yalnız başı görünür. */ ornekKisa?: boolean; /** Komisyon mülakatının içinde. */ mulakatta?: boolean }) {
  const [asama, setAsama] = useState<Asama>(prova || kart.parca ? 'dusun' : 'anlat');
  const kayit = useSesKaydi();
  const [elle, setElle] = useState<string | null>(null); // elle düzeltilen cevap, konuşmanın yazısından önce gelir
  const cevap = elle ?? kayit.metin ?? '';
  // Uyarı kartında komisyon önce uyarır (kayıtlı söz); ekranda cevaplanacak soru durur.
  const ses = useSoruSesi(kart.id.startsWith('uyari-') ? UYARI_SOZU : kart.soru);
  const yatay = useYatayEkran();
  const kisaEkran = useWindowDimensions().height < 700;
  const uzun = !kart.id.startsWith('ek-') && (prova || !!kart.parca || kart.konu === 'liderlik' || kart.konu === 'brans');
  const yazdi = kelimeSay(cevap) >= 3;
  // Kayıt biter bitmez değerlendirme çıkar (başkan), metin yazılır ya da düzeltilirse o da değişir.
  const aninda = kayit.durum === 'hazir';
  const dinleAcik = useKisiselOzellik('mulakat-dinle');
  const [izin, setIzin] = useDinletmeIzni();
  const dinletir = dinleAcik && izin === true;
  const dinleme = useDinleme(kart, kayit, dinletir);
  // Konuşma yazıya dökülebildiği hâlde tek söz çıkmadıysa ses ölçümüne güvenilmez: ortam gürültüsüne "akıcı konuştun" diyordu.
  const anlasildi = !TANIMA_VAR || kelimeSay(cevap) > 0;
  const telefonPuani = useMemo(() => ((asama === 'kontrol' || aninda) && anlasildi ? cevabiPuanla(cevap, kart.noktalar, kayit.olcum, kart.ornek, kart.soru) : null), [asama, aninda, anlasildi, cevap, kart.noktalar, kart.ornek, kart.soru, kayit.olcum]);
  const dinleniyor = dinleme === 'bekliyor';
  const dinlendi = dinleme && dinleme !== 'bekliyor' ? dinleme : null;
  const puan = dinlendi ? (dinlendi.sessiz ? null : dinlendi.puan) : telefonPuani;
  const { premium } = useUyelik();
  const karne = useMemo(
    () => ((asama === 'kontrol' || aninda) && anlasildi ? konusmaKarnesi(dinlendi && !dinlendi.sessiz ? dinlendi.metin : cevap, kayit.olcum) : null),
    [asama, aninda, anlasildi, dinlendi, cevap, kayit.olcum],
  );
  // TEK DÜĞME (başkan, 17 Ara): "Cevap ver" → konuşurken kırmızı "Yanıtını gönder" → puan ve ders → altta "Tekrar dene" / "Devam".
  const tekDugme = KAYIT_VAR;
  const premiumUye = useUyelik().premium;
  const [izinSor, setIzinSor] = useState(false);
  const suruyor = kayit.durum === 'kayit';
  const yarim = kayit.kesildi && kayit.durum === 'hazir';
  // "Cevap ver"den mikrofon açılana dek (telefonun mikrofon izni penceresi dahil) süre durur.
  const [aciliyor, setAciliyor] = useState(false);
  useEffect(() => {
    if (suruyor || kayit.hata) setAciliyor(false);
  }, [suruyor, kayit.hata]);
  // Telefon dinlemeyi kendisi kapatırsa (uzun sessizlik) ekran boş "Cevap ver"e dönüyor, söylenen kayboluyordu (18 Ara emülatör denemesi):
  // söz varsa cevap gönderilmiş sayılır, yoksa "duyamadık" yazılır.
  const [duyulmadi, setDuyulmadi] = useState(false);
  const oncekiDurum = useRef(kayit.durum);
  // BAŞTAN BAŞLA (19 Ara, Fırat: "o soru için süre tekrar başlasın"): konuşurken kayıt silinir, süre yeniden başlar.
  const bastan = useRef(false);
  const [sureTur, setSureTur] = useState(0);
  useEffect(() => {
    const o = oncekiDurum.current;
    oncekiDurum.current = kayit.durum;
    if (bastan.current) return; // baştan başlarken kayıt durması cevap sayılmaz
    if (!tekDugme || asama !== 'anlat' || o !== 'kayit' || kayit.durum !== 'hazir' || kayit.kesildi) return;
    if (kelimeSay(kayit.metin ?? '') > 0) {
      void calisildiYaz(kart.id);
      setAsama('kontrol');
    } else setDuyulmadi(true);
  }, [tekDugme, asama, kayit.durum, kayit.kesildi, kayit.metin, kart.id]);
  const konusBasla = () => {
    ses.sus();
    setElle(null);
    setDuyulmadi(false);
    setAciliyor(true);
    void kayit.baslat().finally(() => setTimeout(() => setAciliyor(false), 1500));
  };
  const cevapVer = () => {
    if (dinleAcik && izin == null) setIzinSor(true);
    else konusBasla();
  };
  const gonder = () => {
    ses.sus();
    void kayit.bitir();
    void calisildiYaz(kart.id);
    setAsama('kontrol');
  };
  const bastanBasla = () => {
    hafifDokun();
    bastan.current = true;
    setSureTur((x) => x + 1);
    void kayit
      .bitir()
      .catch(() => {})
      .then(() => {
        bastan.current = false;
        konusBasla();
      });
  };
  const [tekrarKilit, setTekrarKilit] = useState(false);
  const tekrar = () => {
    // TİCARİ YÖNLENDİRME (başkan, 17 Ara): "Tekrar dene" premium üyeye; üye değilse premium penceresi açılır.
    if (!premiumUye) return setTekrarKilit(true);
    setAsama('anlat');
    konusBasla();
  };
  // Düşük puan alan üye olmayana bir kez: "premium üyelerimiz tekrar deneyebiliyor".
  const dusukGosterildi = useRef(false);
  useEffect(() => {
    if (!tekDugme || prova || premiumUye || asama !== 'kontrol' || dinleniyor || dusukGosterildi.current) return;
    if (!puan || puan.toplam === null || puan.toplam >= 65) return;
    dusukGosterildi.current = true;
    const z = setTimeout(() => setTekrarKilit(true), 1200); // önce puanını görsün
    return () => clearTimeout(z);
  }, [tekDugme, prova, premiumUye, asama, dinleniyor, puan]);
  useEkranAcikTut(true, 'mulakat'); // anlatırken ekrana dokunulmaz, kapanmasın
  useMesgul(true, 'mulakat-soru'); // uygulamadan çıkıp dönünce güncelleme soruyu sıfırlamasın
  return (
    <MSayfa
      key={asama}
      baslik={baslik}
      alt={alt}
      onGeri={onKapat}
      geriIkon="close"
      sabitUst={asama === 'anlat' && (tekDugme || !aninda) ? <Sayac key={`a${sureTur}`} sn={uzun ? ANLAT_SN() : KISA_SN()} ad="Kalan süre" calisiyor={ses.soruldu && !izinSor && !aciliyor} konusuyor={kayit.durum === 'kayit'} /> : undefined}
      sag={
        <View style={s.sagIkili}>
          {suruyor ? null : <BildirBayragi kart={kart} />}
          {asama === 'kontrol' || suruyor ? null : <YuvarlakDugme ikon={ses.acik ? 'volume-high' : 'volume-off'} ad={ses.acik ? 'Soru seslendirmesini kapat' : 'Soru seslendirmesini aç'} onPress={ses.acKapa} />}
        </View>
      }
      altSabit={
        tekDugme && asama === 'anlat' ? (
          suruyor || yarim ? (
            <View style={s.ikili}>
              <Dugme tur="ikinci" ikon="restart" metin="Baştan başla" onPress={bastanBasla} style={s.esnek} />
              <Dugme tur="kirmizi" ikon="send" metin="Yanıtını gönder" onPress={gonder} style={s.esnek} />
            </View>
          ) : duyulmadi && mulakatta ? (
            // 18 Ara deneme: sesi duyulmayan aday bu sorudan çıkamıyordu. Geçilen soru 0 sayılır.
            <View style={s.ikili}>
              <Dugme tur="ikinci" metin="Bu soruyu geç" onPress={() => onBitti(null)} style={s.esnek} />
              <Dugme ikon="microphone" metin="Cevap ver" onPress={cevapVer} style={s.esnek} />
            </View>
          ) : (
            <Dugme ikon="microphone" metin="Cevap ver" onPress={cevapVer} />
          )
        ) : tekDugme && asama === 'kontrol' && !prova ? (
          <View style={s.ikili}>
            {/* Değerlendirme çıkmadan geçilemez (18 Ara, başkan: "sonuç görülmeden devam aktif olmasın"). */}
            <Dugme tur="ikinci" ikon="microphone" metin="Tekrar dene" pasif={dinleniyor} onPress={tekrar} style={s.esnek} />
            <Dugme metin={sonMetin} sagIkon="chevron-right" yukleniyor={dinleniyor} onPress={() => !dinleniyor && onBitti(puan ? { ...puan, karne, durum: puan.durum ?? telefonPuani?.durum } : null, cevap)} style={s.esnek} />
          </View>
        ) : (
        <Dugme
          metin={asama === 'kontrol' ? sonMetin : asama === 'dusun' ? 'Hazırım, anlatıyorum' : aninda ? 'Örnek cevaba bak' : yazdi ? 'Cevabımı değerlendir' : 'Cevap vermeden geç'}
          sagIkon="chevron-right"
          onPress={() => {
            ses.sus();
            if (asama === 'dusun') setAsama('anlat');
            else if (asama === 'anlat') {
              void kayit.bitir();
              void calisildiYaz(kart.id);
              setAsama('kontrol');
            } else if (!dinleniyor) onBitti(puan ? { ...puan, karne, durum: puan.durum ?? telefonPuani?.durum } : null, cevap);
          }}
        />
        )
      }>
      <View style={yatay ? s.yanYana : s.altAlta}>
        {asama === 'kontrol' ? null : <KonusanUye yedek={ses.yedek} video={ses.video} konum={ses.konum} onVideoHazir={ses.videoHazir} yarbay={ses.yarbay} konusuyor={ses.konusuyor} kucuk={yatay || kisaEkran || asama === 'anlat' || !!kart.parca} />}
        <Kart style={[s.soruKart, yatay && s.esnek]}>
          <Yazi boyut={asama === 'kontrol' ? 16 : 20} agirlik="cokKalin" renk={R.yesilKoyu} style={asama === 'kontrol' ? undefined : s.soru}>
            {asama === 'dusun' ? kart.soru : kart.soru.replace('Parçayı oku. ', '')}
          </Yazi>
          {asama === 'kontrol' || kayit.durum === 'kayit' ? null : (
            <Dugme tur="sade" kucuk ikon={ses.konusuyor ? 'stop' : 'volume-high'} metin={ses.konusuyor ? 'Sesi durdur' : 'Soruyu dinle'} onPress={ses.konusuyor ? ses.sus : ses.sor} />
          )}
        </Kart>
      </View>
      {kart.parca && asama === 'dusun' ? (
        <Kart style={s.aralikli}>
          <Yazi boyut={16} style={s.parca}>
            {kart.parca.metin}
          </Yazi>
          <Yazi boyut={12.5} renk={R.soluk}>
            {kart.parca.kaynak}
          </Yazi>
        </Kart>
      ) : null}
      {asama === 'dusun' ? <BuyukSayac sn={DUSUN_SN()} calisiyor={ses.soruldu} /> : null}
      {asama === 'anlat' ? (
        <>
          {kart.parca ? (
            <Yazi boyut={14.5} renk={R.soluk} style={[s.metin, s.orta]}>
              Parça kapandı. Aklında kalanı kendi cümlelerinle anlat.
            </Yazi>
          ) : null}
          {/* Değerlendirme, kayıt düğmesinin üstünde: alttaki düğmenin arkasında kalıp gözden kaçmasın. */}
          {!tekDugme && aninda && dinleniyor ? <DinleniyorKarti /> : null}
          {!tekDugme && aninda && !dinleniyor && puan ? <PuanKarti p={puan} /> : null}
          {!tekDugme && aninda && !dinleniyor ? <KonusmaKarnesiKart k={karne} kilitli={!premium} /> : null}
          {!tekDugme && aninda && !dinleniyor && !puan ? (
            <View style={s.sesHata} accessibilityRole="alert">
              <View style={s.sesHataUst}>
                <MaterialCommunityIcons name="microphone-off" size={24} color={R.beyaz} />
                <Yazi boyut={17} agirlik="cokKalin" renk={R.beyaz}>
                  Sesin net duyulmadı
                </Yazi>
              </View>
              <Yazi boyut={14.5} renk={R.beyaz} style={s.karneNeden}>
                Bu kayıttan puan çıkaramadık, cevabın değerlendirilmedi. Sessiz bir yerde, telefonu ağzına biraz yaklaştırıp yeniden anlat.
              </Yazi>
            </View>
          ) : null}
          {tekDugme && suruyor ? (
            <Kart style={s.mikKart}>
              <View style={[s.mik, s.mikKayit]}>
                <MaterialCommunityIcons name="microphone" size={38} color={R.beyaz} />
              </View>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.kirmiziKoyu} style={s.rakam}>
                {`${TANIMA_VAR ? 'Seni dinliyor' : 'Dinliyor'} ${sure(kayit.saniye)}`}
              </Yazi>
              {kayit.metin ? (
                <Yazi boyut={15} style={[s.orta, s.metin]}>
                  {kayit.metin}
                </Yazi>
              ) : null}
            </Kart>
          ) : null}
          {tekDugme && duyulmadi && !suruyor ? (
            <Yazi boyut={14.5} agirlik="kalin" renk={R.kirmiziKoyu} style={s.orta} accessibilityRole="alert">
              Seni duyamadık. "Cevap ver"e dokunup yeniden konuş.
            </Yazi>
          ) : null}
          {tekDugme && yarim ? (
            <Kart style={s.mikKart}>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
                Konuşman yarıda kaldı
              </Yazi>
              <Yazi boyut={13.5} renk={R.soluk} style={s.orta}>
                Uygulamadan çıktığın için kayıt durdu. Söylediklerin duruyor, kaldığın yerden devam edebilir ya da gönderebilirsin.
              </Yazi>
              <Dugme tur="ikinci" ikon="microphone" metin="Kaldığın yerden devam et" onPress={() => void kayit.baslat(true)} />
            </Kart>
          ) : null}
          {tekDugme && kayit.hata ? (
            <Yazi boyut={13.5} renk={R.kirmiziKoyu} style={s.orta}>
              {kayit.hata}
            </Yazi>
          ) : null}
          {tekDugme ? (
            <IzinPenceresi
              acik={izinSor}
              onKapat={() => setIzinSor(false)}
              onSec={(v) => {
                const ilk = izin == null;
                setIzinSor(false);
                setIzin(v);
                if (ilk) setTimeout(konusBasla, 350);
              }}
            />
          ) : null}
          {KAYIT_VAR && !tekDugme ? <KayitKarti
              kayit={kayit}
              dinleAcik={dinleAcik}
              izin={izin}
              onIzin={setIzin}
              onBasla={() => {
                ses.sus();
                setElle(null);
              }}
            /> : null}
          {kayit.durum === 'bos' && !yazdi ? (
            <Kart style={s.aralikli}>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
                Cevabında nelere bakılır?
              </Yazi>
              {BAKILAN.map((x) => (
                <Madde key={x} metin={x} />
              ))}
            </Kart>
          ) : null}
          {!tekDugme && dinlendi && !dinlendi.sessiz ? (
            <Kart style={s.aralikli}>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
                Söylediklerin
              </Yazi>
              <Yazi boyut={14.5} style={s.metin}>
                {dinlendi.metin}
              </Yazi>
            </Kart>
          ) : null}
          {tekDugme || dinleme || kayit.durum === 'kayit' || (TANIMA_VAR && kayit.durum === 'bos' && !kayit.hata && elle === null) ? null : (
            <Kart style={s.aralikli}>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
                {TANIMA_VAR ? 'Söylediklerin' : 'Ne söylediğine de bakalım'}
              </Yazi>
              <Yazi boyut={14} style={s.metin}>
                {TANIMA_VAR ? (yazdi ? 'Telefonun yanlış anladığı bir yer varsa dokunup düzelt, değerlendirmen de değişir.' : 'Ne dediğin anlaşılamadı. Yeniden anlat ya da cevabını buraya yaz.') : 'Kutuya dokun, klavyendeki mikrofon tuşuna bas ve cevabını söyle. Sözlerin yazıya dönüşür, eksik kalanları tek tek söyleriz. İstersen elle de yazabilirsin.'}
              </Yazi>
              <Girdi cokSatir placeholder="Cevabın burada görünecek" value={cevap} onChangeText={setElle} contextMenuHidden />
            </Kart>
          )}
        </>
      ) : null}
      {asama === 'kontrol' ? (
        <>
          {dinleniyor ? <DinleniyorKarti /> : puan ? <PuanKarti p={puan} /> : null}
          {dinleniyor ? null : <KonusmaKarnesiKart k={karne} kilitli={!premium} />}
          {kayit.dinlenir ? <DinleDugmesi kayit={kayit} /> : null}
          {tekDugme && !dinleniyor && (dinlendi && !dinlendi.sessiz ? dinlendi.metin : cevap) ? (
            <Kart style={s.aralikli}>
              <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
                Söylediklerin
              </Yazi>
              <Yazi boyut={14.5} style={s.metin}>
                {dinlendi && !dinlendi.sessiz ? dinlendi.metin : cevap}
              </Yazi>
            </Kart>
          ) : null}
          {tekDugme && !dinleniyor && !puan ? (
            <View style={s.sesHata} accessibilityRole="alert">
              <View style={s.sesHataUst}>
                <MaterialCommunityIcons name="microphone-off" size={24} color={R.beyaz} />
                <Yazi boyut={17} agirlik="cokKalin" renk={R.beyaz}>
                  Sesin net duyulmadı
                </Yazi>
              </View>
              <Yazi boyut={14.5} renk={R.beyaz} style={s.karneNeden}>
                Bu kayıttan puan çıkaramadık, cevabın değerlendirilmedi. Sessiz bir yerde, telefonu ağzına biraz yaklaştırıp tekrar dene.
              </Yazi>
            </View>
          ) : null}
          {/* Deneme mülakatında yok: komisyonda ikinci şans olmaz, puan dürüst kalsın. */}
          {!tekDugme && KAYIT_VAR && !prova ? (
            <Dugme
              tur="ikinci"
              ikon="microphone"
              metin="Bir daha konuş, yeniden dene"
              onPress={() => {
                ses.sus();
                setElle(null);
                setAsama('anlat');
                void kayit.baslat();
              }}
            />
          ) : null}
          {kart.ornek ? <Bolum ad="Örnek cevap" /> : null}
          {kart.ornek && ornekKisa ? (
            // Ücretsiz mülakatta örneğin başı görünür, tamamı premium'da (18 Ara: sonuç ekranı "devamı premium'da" diyordu ama tamamı zaten açıktı).
            <Kart style={s.ornek}>
              <Yazi boyut={15.5} style={s.parca}>
                {ornekBasi(kart.ornek)}
              </Yazi>
              <Dugme tur="sade" kucuk ikon="lock-open-variant" metin="Örneğin tamamı ve cevap kurma adımları premium'da" onPress={() => premiumaGit('mulakat-ornek')} />
            </Kart>
          ) : kart.ornek ? (
            <Kart style={s.ornek}>
              <Yazi boyut={15.5} style={s.parca}>
                {kart.ornek}
              </Yazi>
            </Kart>
          ) : null}
          <Yazi boyut={13} renk={R.soluk}>
            {!kart.ornek ? 'Ek soruda kısa ve somut cevap beklenir. Komisyon, ilk cevabını ezberleyip ezberlemediğini böyle anlar.' : kart.noktalar.length === 0 ? 'Örneği ezberleme, kendi yaşadığın bir olayla değiştir. Ezber, araya giren ilk soruda bozulur.' : 'Cümleyi ezberleme, anlamını öğren ve kendi sözlerinle söyle.'}
          </Yazi>
          {ornekKisa ? null : <Bolum ad="Cevabını böyle kur" />}
          {ornekKisa ? null : (
            <Kart style={s.aralikli}>
              {kart.adimlar.map((x, i) => (
                <Madde key={x} no={i + 1} metin={x} />
              ))}
            </Kart>
          )}
          <Pencere acik={tekrarKilit} onKapat={() => setTekrarKilit(false)} baslik="Tekrar dene premium üyelere özel">
            <Yazi boyut={15} style={s.karneNeden}>
              {puan && puan.toplam !== null && puan.toplam < 65
                ? `Bu cevaptan ${puan.toplam} puan aldın. Premium üyelerimiz aynı soruyu, eksiklerini toparlayıp istedikleri kadar yeniden konuşabiliyor ve puanlarını yükseltebiliyor.`
                : 'Premium üyelerimiz aynı soruyu, eksiklerini toparlayıp istedikleri kadar yeniden konuşabiliyor ve puanlarını yükseltebiliyor.'}
            </Yazi>
            <Dugme
              metin="Premium'a geç"
              ikon="lock-open-variant"
              onPress={() => {
                setTekrarKilit(false);
                premiumaGit('yeniden-cevap');
              }}
            />
            <Dugme tur="sade" kucuk metin="Şimdi değil" onPress={() => setTekrarKilit(false)} />
          </Pencere>
          {/* Mülakatta ek soru önceden söylenmez (18 Ara: sıradaki ek soru burada yazıyordu). */}
          {kart.takip.length > 0 && !mulakatta ? (
            <>
              <Bolum ad={kart.takip.length > 1 ? 'Arkasından bunlar gelebilir' : 'Arkasından bu gelebilir'} />
              <Kart style={s.aralikli}>
                {kart.takip.map((x) => (
                  <Madde key={x} metin={takipYaz(x)} />
                ))}
              </Kart>
            </>
          ) : null}
        </>
      ) : null}
    </MSayfa>
  );
}

/** ÖRNEK CEVABI DİNLE (17 Ara, başkan): örnek cevabı bir aday sesli anlatır. Ses kovadan iner. */
function CevapDinle({ dosya }: { dosya: string }) {
  const calar = useAudioPlayer(null);
  const durum = useAudioPlayerStatus(calar);
  const [yer, setYer] = useState<string | null>(null);
  const [iniyor, setIniyor] = useState(false);
  const caliyor = durum.playing;
  const bas = async () => {
    hafifDokun();
    if (caliyor) return calar.pause();
    let y = yer;
    if (!y) {
      setIniyor(true);
      y = await soruSesiGetir(dosya);
      setIniyor(false);
      if (!y) return;
      setYer(y);
      calar.replace({ uri: y });
    } else if (durum.didJustFinish || (durum.duration > 0 && durum.currentTime >= durum.duration - 0.2)) void calar.seekTo(0);
    calar.play();
  };
  return <Dugme tur="ikinci" kucuk ikon={caliyor ? 'pause' : 'play'} metin={iniyor ? 'Ses hazırlanıyor' : caliyor ? 'Durdur' : 'Örnek cevabı dinle'} onPress={() => void bas()} />;
}

function TekKart({ secim, id, kilitli, calis }: { secim: Secim; id: string; kilitli: boolean; calis: boolean }) {
  const kart = sorular(secim).find((k) => k.id === id);
  const gorulen = kart && !kilitli && !calis ? kart.id : null;
  useEffect(() => {
    if (gorulen) void soruAcildi(gorulen);
  }, [gorulen]);
  if (!kart) return <Redirect href="/mulakat" />;
  // ÖNCE CEVABI GÖR (17 Ara, başkan): soruya dokununca örnek cevap ve kuruluş açılır; komisyonla çalışmak isteğe bağlı.
  if (!calis || kilitli)
    return (
      <MSayfa
        baslik="Soru"
        alt={konuOf(kart.konu).ad}
        onGeri={() => router.back()}
        sag={kilitli ? undefined : <BildirBayragi kart={kart} />}
        altSabit={
          kilitli ? (
            PREMIUM_DUGME
          ) : KAYIT_VAR ? (
            <Dugme metin="Komisyonla çalış" ikon="microphone" onPress={() => router.push({ pathname: '/mulakat', params: { kart: kart.id, calis: '1' } })} />
          ) : undefined
        }>
        <Kart style={s.soruKart}>
          <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.soru} accessibilityLabel={kilitli ? 'Soru premium üyelere açık' : undefined}>
            {kilitli ? yildizla(parcasiz(kart.soru)) : parcasiz(kart.soru)}
          </Yazi>
        </Kart>
        {kilitli ? <KilitNotu /> : null}
        <Bolum ad="Örnek cevap" />
        <Kart style={s.ornek}>
          <Yazi boyut={15.5} style={s.parca} accessibilityLabel={kilitli ? 'Örnek cevap premium üyelere açık' : undefined}>
            {kilitli ? yildizla(kart.ornek) : kart.ornek}
          </Yazi>
          {!kilitli && ORNEK_CEVAP_SESLERI[kart.id] ? <CevapDinle dosya={ORNEK_CEVAP_SESLERI[kart.id]} /> : null}
        </Kart>
        <Bolum ad="Cevabını böyle kur" />
        <Kart style={s.aralikli}>
          {kart.adimlar.map((x, i) => (
            <Madde key={x} no={i + 1} metin={kilitli ? yildizla(x) : x} />
          ))}
        </Kart>
        {kart.takip.length > 0 ? (
          <>
            <Bolum ad={kart.takip.length > 1 ? 'Arkasından bunlar gelebilir' : 'Arkasından bu gelebilir'} />
            <Kart style={s.aralikli}>
              {kart.takip.map((x) => (
                <Madde key={x} metin={kilitli ? yildizla(takipYaz(x)) : takipYaz(x)} />
              ))}
            </Kart>
          </>
        ) : null}
      </MSayfa>
    );
  return <KartAkisi kart={kart} baslik="Soru" alt={konuOf(kart.konu).ad} onKapat={() => router.back()} sonMetin="Bitir" onBitti={() => router.back()} />;
}

/** Parça yalnız düşünme aşamasında görünür; listede ve soru ayrıntısında "Parçayı oku" yazmaz (17 Ara, Bahattin). */
const parcasiz = (m: string) => m.replace('Parçayı oku. ', '');

/** HATA / ÖNERİ BİLDİR (17 Ara, başkan: "açmadan önce hata öneri bildir alanlarını her yere ekle"). */
function bildir(baslik: string, nerede: string) {
  router.push({ pathname: '/geri-bildirim', params: { baslik, kanun: 'Mülakat', madde_no: nerede } });
}
function BildirBayragi({ kart }: { kart: MulakatSorusu }) {
  return <YuvarlakDugme ikon="flag-outline" ad="Bu soruda hata ya da öneri bildir" onPress={() => bildir(kart.soru, `${konuOf(kart.konu).ad} (${kart.id})`)} />;
}

/** Prova soruları: muvazzaf formunda her başlıktan birer soru, kart çekilen mülakatta tek soru. */
// Cevapsız ya da sesi anlaşılmayan soru 0 sayılır (17 Ara: dört soruyu boş geçip birini iyi cevaplayan 90 alıyordu).
// Puansız (yalnız ses ölçümü olan) cevap hesaba girmez.
const ortalama = (l: (CevapPuani | null)[]): number | null => {
  const p = l.flatMap((x) => (!x ? [0] : x.toplam !== null ? [x.toplam] : []));
  if (!l.some((x) => x && x.toplam !== null)) return null;
  return p.length ? Math.round(p.reduce((a, b) => a + b, 0) / p.length) : null;
};

/** Mülakat sonu karnesi (17 Ara, başkan: "provayı tek tip yapalım"): bütün cevapların puanı ve eksikleri. */
function ProvaSonucu({ secim, deste, cevaplar, zor }: { secim: Secim; deste: MulakatSorusu[]; cevaplar: (CevapPuani | null)[]; zor?: boolean }) {
  const g = gecisOf(secim.gecis);
  const puan = ortalama(cevaplar);
  const puanli = cevaplar.filter((x) => !x || x.toplam !== null).length;
  const bos = cevaplar.filter((x) => !x).length;
  const { premium } = useUyelik();
  const karne = karneTopla(cevaplar.map((x) => x?.karne));
  const [kalanHak, setKalanHak] = useState<number | null>(null);
  useEffect(() => {
    if (!premium) void denemeSayisiOku().then((d) => setKalanHak(Math.max(0, UCRETSIZ_PROVA - d)));
  }, [premium]);
  // En düşük puanlı soru: premium kartında onun örnek cevabı anılır.
  const zayifI = cevaplar.reduce<number>((en, x, i) => ((x?.toplam ?? 0) < (cevaplar[en]?.toplam ?? 0) ? i : en), 0);
  return (
    <MSayfa
      key="sonuc"
      baslik={zor ? 'Zor komisyon sonucu' : 'Mülakat sonucu'}
      alt={g.kisa}
      onGeri={anaya}
      geriIkon="close"
      altSabit={
        <View style={s.ikili}>
          <Dugme metin="Bitir" onPress={anaya} style={s.esnek} />
        </View>
      }>
      {puan === null ? null : (
        <Kart style={s.sonuc}>
          <Yazi boyut={54} agirlik="cokKalin" renk={puan >= 65 ? R.yesil : R.altinKoyu}>
            {puan}
          </Yazi>
          <Yazi boyut={15} agirlik="kalin" style={s.orta}>
            {puanli > 1 ? `${puanli} sorunun ortalaması` : 'Cevabının puanı'}
          </Yazi>
          {bos ? (
            <Yazi boyut={13.5} agirlik="kalin" renk={R.kirmiziKoyu} style={s.orta}>
              {bos} soru cevapsız kaldı ya da sesin anlaşılmadı, bunlar 0 sayıldı.
            </Yazi>
          ) : null}
        </Kart>
      )}
      {premium ? null : <PremiumSonucKarti soruSayisi={deste.length} zayif={deste[zayifI] ? deste[zayifI].soru.replace('Parçayı oku. ', '') : null} kalanHak={kalanHak} />}
      <KonusmaKarnesiKart k={karne} kilitli={!premium} baslik="Bütün mülakatın konuşma karnesi" />
      {deste.map((k, i) => {
        const c = cevaplar[i];
        const duzelt = !c ? [] : c.etiket === 'Cevap puanı' && c.ekle.length > 0 ? [...c.eksik, `Şunları da söyle: ${c.ekle.join('; ')}.`] : [...c.eksik, ...c.ekle];
        return (
          <Kart key={k.id} style={s.aralikli}>
            <View style={s.karne}>
              <Yazi boyut={15} agirlik="cokKalin" style={s.esnek}>
                {k.soru.replace('Parçayı oku. ', '')}
              </Yazi>
              {c && c.toplam !== null ? (
                <Yazi boyut={26} agirlik="cokKalin" renk={c.toplam >= 65 ? R.yesil : R.altinKoyu}>
                  {c.toplam}
                </Yazi>
              ) : null}
            </View>
            {!c ? (
              <Yazi boyut={14} renk={R.soluk} style={s.karneNeden}>
                Cevap alınamadı, bu soru 0 sayıldı.
              </Yazi>
            ) : duzelt.length === 0 ? (
              <Yazi boyut={14} renk={R.soluk} style={s.karneNeden}>
                {c.soz}
              </Yazi>
            ) : (
              duzelt.map((x) => <Madde key={x} metin={x} />)
            )}
            {!premium && !zor && k.ornek ? (
              <View style={[s.ornekKutu]}>
                <Yazi boyut={13} agirlik="cokKalin" renk={R.altinKoyu}>
                  Örnek cevaptan
                </Yazi>
                <Yazi boyut={14} style={s.metin}>
                  {ornekBasi(k.ornek)}
                </Yazi>
                <Yazi boyut={12.5} agirlik="kalin" renk={R.soluk}>
                  Devamı ve cevabı kurma adımları premium'da.
                </Yazi>
              </View>
            ) : null}
            {zor && k.ornek ? (
              <View style={[s.ornekKutu]}>
                <Yazi boyut={13} agirlik="cokKalin" renk={R.altinKoyu}>
                  Örnek cevap
                </Yazi>
                <Yazi boyut={14} style={s.metin}>
                  {k.ornek}
                </Yazi>
              </View>
            ) : null}
            <Dugme tur="sade" kucuk ikon="flag-outline" metin="Bu soruda ya da puanda hata bildir" onPress={() => bildir(k.soru, `Mülakat sonucu, puan ${c?.toplam ?? 'yok'} (${k.id})`)} />
          </Kart>
        );
      })}
      <Yazi boyut={13} renk={R.soluk}>
        {SINIR_NOTU}
      </Yazi>
    </MSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  sagIkili: { flexDirection: 'row', gap: 8 },
  altAlta: { gap: 14 },
  yanYana: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  orta: { textAlign: 'center' },
  ortaIkon: { alignSelf: 'center' },
  metin: { lineHeight: 23 },
  parca: { lineHeight: 26 },
  soru: { lineHeight: 29 },
  rakam: { fontVariant: ['tabular-nums'] },
  aralikli: { gap: 12 },
  listeKart: { paddingVertical: 4, gap: 0 },
  ustCizgi: { borderTopWidth: 1, borderTopColor: R.kenar },
  gecis: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },
  gecisSecili: { backgroundColor: R.yesilAcik, borderColor: R.yesil },
  secimSerit: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44, paddingHorizontal: 4 },
  nasil: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
  halka: { alignSelf: 'center', marginTop: 12, width: 200, height: 200 },
  kilitNot: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4 },
  halkaIc: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  izinBag: { minHeight: 32, justifyContent: 'center' },
  mikKart: { alignItems: 'center', gap: 8, paddingVertical: 18 },
  nabizKutu: { width: 130, height: 130, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  nabizHalka: { position: 'absolute', width: 76, height: 76, borderRadius: 38, backgroundColor: R.kirmizi },
  mik: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesil },
  mikKayit: { backgroundColor: R.kirmizi },
  puanUst: { alignItems: 'center', gap: 8, paddingBottom: 4 },
  cubuk: { alignSelf: 'stretch', height: 7, borderRadius: 4, backgroundColor: R.iz, overflow: 'hidden' },
  cubukIc: { height: 7, borderRadius: 4 },
  olcum: { gap: 5 },
  resim: { width: '100%', aspectRatio: 1080 / 633, borderRadius: 20 },
  komisyon: { gap: 10, padding: 12, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
  menu: { borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, overflow: 'hidden', ...golge },
  menuSatir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, paddingHorizontal: 14, paddingVertical: 9, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: R.kenar },
  olcut: { gap: 4, paddingHorizontal: 16, paddingVertical: 12 },
  puanSatirIc: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sesHata: { gap: 8, padding: 16, borderRadius: 18, backgroundColor: '#B3261E', borderWidth: 1, borderColor: '#8C1D18' },
  sesHataUst: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  gecenYil: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', backgroundColor: R.altinZemin, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginBottom: 3 },
  menuSatirOne: { minHeight: 80, paddingVertical: 12 },
  menuOne: { borderWidth: 2, borderColor: R.altinKoyu, backgroundColor: R.sari },
  gelisiyor: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari },
  menuIkon: { width: 40, alignItems: 'center' },
  menuNo: { position: 'absolute', top: -8, right: -2, minWidth: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: R.yesil },
  altKomisyon: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  girKart: { borderRadius: 20, borderWidth: 2, borderColor: R.yesil, backgroundColor: R.kart, overflow: 'hidden', ...golge },
  // 18 Ara (başkan): "Sorular ve örnek cevaplar" ilk ekrana sığsın diye resim ve boşluklar küçüldü (150 → 104).
  girResim: { width: '100%', height: 104 },
  girIc: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, gap: 6 },
  altResim: { width: 74, height: 52, borderRadius: 10 },
  soruAlt: { marginTop: -6 },
  devamGor: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, minHeight: 44, marginTop: -4 },
  secenek: { gap: 8, padding: 16, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.kart, ...golge },
  secenekZor: { borderColor: '#E8B4AE' },
  dinleAyar: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart },
  secenekUst: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  komisyonUst: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  komisyonKucuk: { width: 108, height: 64, borderRadius: 12 },
  komisyonYazi: { flex: 1, gap: 3 },
  izgara: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kutu: { flexBasis: '46%', flexGrow: 1, minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 11, paddingVertical: 8, borderRadius: 16, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, ...golge },
  kutuAd: { lineHeight: 17 },
  anaDugme: { flex: 1.25 },
  puanKart: { gap: 18 },
  yan: { flexDirection: 'row', gap: 9 },
  yanKutu: { borderWidth: 1.5, borderRadius: 16, overflow: 'hidden' },
  yanBant: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10 },
  yanIc: { gap: 10, padding: 14 },
  karne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  karneNeden: { lineHeight: 20 },
  zarflar: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 14 },
  zarf: { width: '46%', maxWidth: 190, minHeight: 138, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: 20, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.sari, ...golge },
  zarfSonuk: { opacity: 0.35 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 10 },
  puanSatir: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11 },
  madde: { flexDirection: 'row', gap: 10 },
  maddeNo: { width: 16, lineHeight: 23 },
  nokta: { width: 7, height: 7, borderRadius: 4, marginTop: 8, backgroundColor: R.altin },
  hata: { gap: 4, padding: 12, borderRadius: 14, backgroundColor: R.pembe, borderWidth: 1, borderColor: R.pembeKenar },
  sayac: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 4 },
  soruKart: { paddingVertical: 18 },
  ornek: { backgroundColor: R.sari, borderColor: R.sariKenar },
  ornekKutu: { gap: 4, padding: 12, borderRadius: 14, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  ikili: { flexDirection: 'row', gap: 10 },
  sonuc: { alignItems: 'center', gap: 6, paddingVertical: 22 },
});
