/**
 * YENİ AÇIK TEMA — Konu & Test girişi (16 Ara 2026, başkan): önce üç bölüm (Genel Kültür, Müşterek,
 * Branş), sonra her bölümün kendi ekranı. Bölümler emrin Ek-1 listesindeki üç başlıktır; Anayasa
 * o listede Genel Kültür'ün içindedir, ayrı bölüm değildir.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';
import { useKisiselOzellik } from '@/lib/ozellik';

import { Bas, EkranBaslik, R, Yazi, golge } from './ortak';

export type KonuBolum = 'genel' | 'müşterek' | 'brans';

type Bolum = { k: KonuBolum; ad: string; aciklama: string; soru: string; resim: ImageSourcePropType; yuzde: number | null };

/** Emrin Ek-1 listesindeki Genel Kültür ve Muhakeme Yeteneği konuları, listedeki sırayla. */
export const GENEL_KONULAR: { ad: string; alt: string; /** Hazırsa satırdaki not ve açılacak adres. */ acik?: string; hedef?: Href }[] = [
  { ad: 'Türkçe ve Dil Bilgisi', alt: 'Ses bilgisi, yazım, ögeler, anlam, anlatım bozukluğu', acik: '5 konu hazır', hedef: '/konu?grup=T%C3%BCrk%C3%A7e%20ve%20Dil%20Bilgisi' },
  { ad: 'Atatürk İlkeleri ve İnkılap Tarihi', alt: 'Millî Mücadele, inkılaplar, Atatürkçülük', acik: '7 konu hazır', hedef: '/konu?grup=Atat%C3%BCrk%20%C4%B0lkeleri%20ve%20%C4%B0nk%C4%B1lap%20Tarihi' },
  { ad: 'Türkiye Cumhuriyeti Anayasası', alt: 'Temel haklar, yasama, yürütme, yargı', acik: '5 konu hazır', hedef: '/konu?grup=T%C3%BCrkiye%20Cumhuriyeti%20Anayasas%C4%B1' },
  { ad: 'Güncel Konular', alt: 'Savunma, uluslararası gündem, kültür ve spor', acik: '3 konu hazır', hedef: '/konu?grup=G%C3%BCncel%20Konular' },
  { ad: 'Muhakeme Yeteneği', alt: 'Sıralama, yön, sayı ve problem soruları', acik: '2 konu hazır', hedef: '/konu?grup=Muhakeme%20Yetene%C4%9Fi' },
  { ad: 'Türk ve Osmanlı Tarihi', alt: 'İlk Türk devletlerinden Osmanlı\'nın son dönemine', acik: '4 konu hazır', hedef: '/konu?grup=T%C3%BCrk%20ve%20Osmanl%C4%B1%20Tarihi' },
  { ad: 'Türkiye Coğrafyası', alt: 'Yer şekilleri, iklim, nüfus ve ekonomi', acik: '3 konu hazır', hedef: '/konu?grup=T%C3%BCrkiye%20Co%C4%9Frafyas%C4%B1' },
];

/** Giriş: kaldığın yer + üç bölüm kartı. */
export function BolumSecimi({
  bransAd,
  yuzde,
  kaldigin,
  onSec,
}: {
  bransAd: string | null;
  yuzde: Record<'müşterek' | 'brans', number | null>;
  kaldigin?: { ad: string; onPress: () => void };
  onSec: (b: KonuBolum) => void;
}) {
  const mulakat = useKisiselOzellik('mulakat');
  // Soru sayıları 2026 sınavlarından ölçüldü (1-20, 21-60, 61-100).
  const liste: Bolum[] = [
    { k: 'genel', ad: 'Genel Kültür', aciklama: 'Türkçe, tarih, coğrafya, Anayasa, güncel konular, muhakeme', soru: '20 soru', resim: require('../../../assets/ui/oyunlar/hafiza.png'), yuzde: null },
    { k: 'müşterek', ad: 'Müşterek Konular', aciklama: 'Her branşın ortak sorumlu olduğu kanun ve yönetmelikler', soru: '40 soru', resim: require('../../../assets/ui/oyunlar/esles.png'), yuzde: yuzde['müşterek'] },
    { k: 'brans', ad: 'Branş Konuları', aciklama: bransAd ? `${bransAd} branşının kendi mevzuatı` : 'Kendi branşının mevzuatı', soru: '40 soru', resim: require('../../../assets/ui/oyunlar/hangi.png'), yuzde: yuzde.brans },
  ];
  return (
    <>
      {kaldigin ? (
        <Bas
          onPress={() => {
            hafifDokun();
            kaldigin.onPress();
          }}
          accessibilityRole="button"
          accessibilityLabel={`Kaldığın yerden devam et: ${kaldigin.ad}`}
          style={s.kaldigin}>
          <MaterialCommunityIcons name="bookmark" size={18} color={R.altinKoyu} />
          <Yazi boyut={13.5} numberOfLines={1} style={s.esnek}>
            Kaldığın yer: <Yazi boyut={13.5} agirlik="kalin">{kaldigin.ad}</Yazi>
          </Yazi>
          <MaterialCommunityIcons name="chevron-right" size={20} color={R.metin} />
        </Bas>
      ) : null}
      {liste.map((b) => (
        <Bas
          key={b.k}
          onPress={() => {
            hafifDokun();
            onSec(b.k);
          }}
          accessibilityRole="button"
          accessibilityLabel={`${b.ad}. ${b.aciklama}. 2026 sınavında ${b.soru}`}
          style={s.bolum}>
          <Image source={b.resim} style={s.resim} resizeMode="contain" />
          <View style={s.orta}>
            <Yazi boyut={19} agirlik="serif" renk={R.yesilKoyu}>
              {b.ad}
            </Yazi>
            <Yazi boyut={13.5} renk={R.soluk}>
              {b.aciklama}
            </Yazi>
            <View style={s.altSatir}>
              <View style={s.etiket}>
                <Yazi boyut={12} agirlik="kalin" renk={R.altinKoyu}>
                  Sınavda {b.soru}
                </Yazi>
              </View>
              {b.yuzde ? (
                <Yazi boyut={12.5} agirlik="yari" renk={R.yesil}>
                  %{b.yuzde} tamam
                </Yazi>
              ) : null}
            </View>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={26} color={R.altinKoyu} />
        </Bas>
      ))}
      {mulakat ? (
        <Bas
          onPress={() => {
            hafifDokun();
            router.push('/mulakat');
          }}
          accessibilityRole="button"
          accessibilityLabel="Mülakat. Yazılı sınavdan sonraki aşama. Soru çek, sesli anlat, sistem değerlendirsin"
          style={[s.bolum, s.mulakat]}>
          <View style={[s.resim, s.mulakatIkon]}>
            <MaterialCommunityIcons name="account-tie-voice-outline" size={40} color={R.altinKoyu} />
          </View>
          <View style={s.orta}>
            <Yazi boyut={19} agirlik="serif" renk={R.yesilKoyu}>
              Mülakat
            </Yazi>
            <Yazi boyut={13.5} renk={R.soluk}>
              Geçişine ve branşına göre sorular, örnek cevaplar, prova
            </Yazi>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={26} color={R.altinKoyu} />
        </Bas>
      ) : null}
    </>
  );
}

/** Bölüm ekranının başlığı: geri oku + bölüm adı. */
export function BolumBaslik({ ad, onGeri }: { ad: string; onGeri: () => void }) {
  return (
    <View style={s.baslik}>
      <Bas onPress={onGeri} hitSlop={8} accessibilityRole="button" accessibilityLabel="Bölümlere dön" style={s.geri}>
        <MaterialCommunityIcons name="chevron-left" size={26} color={R.yesilKoyu} />
      </Bas>
      <View style={s.esnek}>
        <EkranBaslik baslik={ad} />
      </View>
    </View>
  );
}

/** Genel Kültür ekranı: emirdeki beş konu. Hazır konusu olan satır açılır; öbürleri "Hazırlanıyor" der, dokunulmaz. */
export function GenelKonular() {
  return (
    <>
      {GENEL_KONULAR.map((k, i) => (
        <Bas
          key={k.ad}
          disabled={!k.acik}
          onPress={() => {
            hafifDokun();
            if (k.hedef) router.push(k.hedef);
          }}
          accessibilityRole="button"
          accessibilityState={{ disabled: !k.acik }}
          accessibilityLabel={`${k.ad}. ${k.acik ? k.acik : 'Hazırlanıyor'}`}
          style={s.konu}>
          <View style={s.no}>
            <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
              {i + 1}
            </Yazi>
          </View>
          <View style={s.konuOrta}>
            <Yazi boyut={15.5} agirlik="kalin">
              {k.ad}
            </Yazi>
            <Yazi boyut={12.5} renk={R.soluk}>
              {k.alt}
            </Yazi>
            {k.acik ? (
              <Yazi boyut={13} agirlik="kalin" renk={R.yesil}>
                {k.acik}
              </Yazi>
            ) : null}
          </View>
          {k.acik ? (
            <MaterialCommunityIcons name="chevron-right" size={24} color={R.altinKoyu} />
          ) : (
            <View style={s.etiket}>
              <Yazi boyut={11.5} agirlik="kalin" renk={R.altinKoyu}>
                Hazırlanıyor
              </Yazi>
            </View>
          )}
        </Bas>
      ))}
    </>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  kaldigin: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingHorizontal: 12, borderRadius: 14, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  bolum: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 18, paddingHorizontal: 14, backgroundColor: R.kart, borderColor: R.kenar, borderWidth: 1, borderRadius: 20, ...golge },
  resim: { width: 64, height: 64 },
  mulakat: { backgroundColor: R.sari, borderColor: R.sariKenar },
  mulakatIkon: { alignItems: 'center', justifyContent: 'center' },
  orta: { flex: 1, gap: 5 },
  altSatir: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 3 },
  etiket: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 9, backgroundColor: R.sari },
  baslik: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  geri: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  konu: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68, paddingHorizontal: 12, paddingVertical: 12, backgroundColor: R.kart, borderColor: R.kenar, borderWidth: 1, borderRadius: 18, ...golge },
  no: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altinZemin },
  konuOrta: { flex: 1, gap: 2 },
});
