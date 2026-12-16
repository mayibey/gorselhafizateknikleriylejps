/**
 * YENİ AÇIK TEMA: Er Meydanı Sıralama, Lig ve Geçmiş Maçlar (16 Ara 2026, B seçeneği).
 * İlk üç sıcak beyaz kartta altın kenarla, kalanlar beyaz listede, kendi sıran altta sabit koyu yeşil şerit.
 * Altın, gümüş, bronz yalnız sıra dairesinde. Yalnız görünüm; veri ve şikâyet akışı eski dosyalarda.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, View } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { BosDurum, Kart, YeniSayfa, type IkonAdi } from './parcalar';

/** Liste satırı: hem haftalık sıralama hem lig tablosu aynı satırı kullanır. */
export type SiraKaydi = { sira: number; rumuz: string; puan: number; alt: string; ben: boolean };

const GUMUS = '#C9CCCF';
const BRONZ = '#C98B4E';

function daireRengi(sira: number): string {
  return sira === 1 ? R.altin : sira === 2 ? GUMUS : BRONZ;
}

/** Şikâyet: her satırda var, dikkat çekmeyen küçük bayrak. Dokunma alanı 44. */
function SikayetDugme({ rumuz, onSikayet, koyu }: { rumuz: string; onSikayet: (rumuz: string) => void; koyu?: boolean }) {
  return (
    <Bas
      onPress={() => onSikayet(rumuz)}
      accessibilityRole="button"
      accessibilityLabel={`${rumuz} takma adını şikayet et`}
      style={s.sikayet}>
      <MaterialCommunityIcons name="flag-outline" size={o(17)} color={koyu ? 'rgba(255,255,255,0.6)' : R.soluk} />
    </Bas>
  );
}

function PuanHap({ puan, koyu }: { puan: number; koyu?: boolean }) {
  return (
    <View style={[s.hap, koyu && s.hapAcik]} accessible accessibilityLabel={`${puan} puan`}>
      <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
        {puan} puan
      </Yazi>
    </View>
  );
}

/** İlk üç: sıcak beyaz kart, altın kenar, satır satır (birinci satır hafif sarı). */
function IlkUc({ liste, onSikayet }: { liste: SiraKaydi[]; onSikayet?: (rumuz: string) => void }) {
  return (
    <View style={s.ilkUc}>
      {liste.map((r, i) => (
        <View
          key={`${r.sira}-${r.rumuz}`}
          accessible
          accessibilityLabel={`${r.sira}. sıra, ${r.rumuz}${r.ben ? ', sen' : ''}, ${r.puan} puan`}
          style={[s.ilkSatir, i < liste.length - 1 && s.ilkAyirac, r.sira === 1 && s.ilkBirinci]}>
          <View style={[s.daire, { backgroundColor: daireRengi(r.sira) }]}>
            <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
              {r.sira}
            </Yazi>
          </View>
          <View style={s.esnek}>
            <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1}>
              {r.rumuz}
              {r.ben ? ' (sen)' : ''}
            </Yazi>
            {r.alt ? (
              <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
                {r.alt}
              </Yazi>
            ) : null}
          </View>
          <PuanHap puan={r.puan} />
          {onSikayet ? r.ben ? <View style={s.sikayet} /> : <SikayetDugme rumuz={r.rumuz} onSikayet={onSikayet} /> : null}
        </View>
      ))}
    </View>
  );
}

/** Dördüncü sıradan sonrası: beyaz liste. */
function DigerleriListesi({ liste, onSikayet }: { liste: SiraKaydi[]; onSikayet?: (rumuz: string) => void }) {
  if (liste.length === 0) return null;
  return (
    <Kart style={s.digerKart}>
      {liste.map((r, i) => (
        <View
          key={`${r.sira}-${r.rumuz}`}
          accessible
          accessibilityLabel={`${r.sira}. sıra, ${r.rumuz}${r.ben ? ', sen' : ''}, ${r.puan} puan`}
          style={[s.satir, i < liste.length - 1 && s.satirAyirac, r.ben && s.satirBen]}>
          <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.siraNo}>
            {r.sira}.
          </Yazi>
          <View style={s.esnek}>
            <Yazi boyut={15.5} agirlik="kalin" renk={R.metin} numberOfLines={1}>
              {r.rumuz}
              {r.ben ? ' (sen)' : ''}
            </Yazi>
            {r.alt ? (
              <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
                {r.alt}
              </Yazi>
            ) : null}
          </View>
          <PuanHap puan={r.puan} />
          {onSikayet ? r.ben ? <View style={s.sikayet} /> : <SikayetDugme rumuz={r.rumuz} onSikayet={onSikayet} /> : null}
        </View>
      ))}
    </Kart>
  );
}

/** Sıralama listesi: ilk üç altın kenarlı kartta, kalanlar beyaz listede. */
export function SiraListesi({ liste, onSikayet }: { liste: SiraKaydi[]; onSikayet?: (rumuz: string) => void }) {
  const ilk = liste.filter((r) => r.sira <= 3);
  const geri = liste.filter((r) => r.sira > 3);
  return (
    <>
      {ilk.length > 0 ? <IlkUc liste={ilk} onSikayet={onSikayet} /> : null}
      <DigerleriListesi liste={geri} onSikayet={onSikayet} />
    </>
  );
}

/** Altta sabit koyu yeşil şerit: kendi sıran. */
function BenSerit({ sira, rumuz, puan }: { sira: number; rumuz: string; puan: number }) {
  return (
    <View style={s.serit} accessible accessibilityLabel={`Senin sıran ${sira}, ${rumuz}, ${puan} puan`}>
      <View style={s.seritSira}>
        <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu}>
          {sira}. sıra
        </Yazi>
      </View>
      <Yazi boyut={16} agirlik="cokKalin" renk={R.beyaz} numberOfLines={1} style={s.esnek}>
        {rumuz} (sen)
      </Yazi>
      <PuanHap puan={puan} koyu />
    </View>
  );
}

export type YeniSiralamaProps = {
  onGeri: () => void;
  /** null = yükleniyor */
  liste: SiraKaydi[] | null;
  siram: { sira: number; puan: number; mac_sayisi: number } | null;
  sampiyon: { rumuz: string; puan: number } | null;
  onSikayet: (rumuz: string) => void;
};

export function YeniSiralama({ onGeri, liste, siram, sampiyon, onSikayet }: YeniSiralamaProps) {
  const benSatir = (liste ?? []).find((r) => r.ben);
  const serit = siram
    ? { sira: siram.sira, puan: siram.puan, rumuz: benSatir?.rumuz ?? 'Sen' }
    : benSatir
      ? { sira: benSatir.sira, puan: benSatir.puan, rumuz: benSatir.rumuz }
      : null;
  return (
    <YeniSayfa
      baslik="Haftalık Sıralama"
      alt="Pazartesi sıfırlanır"
      onGeri={onGeri}
      kaydir={false}
      altSabit={serit ? <BenSerit {...serit} /> : undefined}>
      <ScrollView style={s.tasma} contentContainerStyle={s.icerik} showsVerticalScrollIndicator={false}>
        {sampiyon ? (
          <View
            style={s.sampiyon}
            accessible
            accessibilityLabel={`Geçen haftanın birincisi ${sampiyon.rumuz}, ${sampiyon.puan} puan`}>
            <MaterialCommunityIcons name="trophy-outline" size={o(26)} color={R.altinKoyu} />
            <View style={s.esnek}>
              <Yazi boyut={12} agirlik="yari" renk={R.soluk}>
                Geçen haftanın birincisi
              </Yazi>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1}>
                {sampiyon.rumuz} · {sampiyon.puan} puan
              </Yazi>
            </View>
          </View>
        ) : null}

        {liste === null ? (
          <DurumKart />
        ) : liste.length === 0 ? (
          <BosDurum ikon="podium" baslik="Henüz kimse yok" metin="Bu hafta meydana kimse çıkmadı. Bir maç kazanıp ilk sıraya oturabilirsin." />
        ) : (
          <>
            <SiraListesi liste={liste} onSikayet={onSikayet} />
            {!serit ? (
              <Yazi boyut={13.5} renk={R.soluk} style={s.ortaYazi}>
                Sıralamaya girmek için bir maç oyna ve puan topla.
              </Yazi>
            ) : null}
          </>
        )}
      </ScrollView>
    </YeniSayfa>
  );
}

/* ------------------------------ LİG ------------------------------ */

function Istat({ ikon, etiket, deger }: { ikon: IkonAdi; etiket: string; deger: number }) {
  return (
    <View style={s.istat} accessible accessibilityLabel={`${etiket} ${deger}`}>
      <MaterialCommunityIcons name={ikon} size={o(18)} color={R.altinKoyu} />
      <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu}>
        {deger}
      </Yazi>
      <Yazi boyut={12} renk={R.soluk} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
        {etiket}
      </Yazi>
    </View>
  );
}

export type YeniLigProps = {
  onGeri: () => void;
  sezonYazi: string;
  durum: { kademe: string; puan: number; sira: number; mac: number; galip: number; maglup: number } | null;
  liste: SiraKaydi[] | null;
};

export function YeniLig({ onGeri, sezonYazi, durum, liste }: YeniLigProps) {
  return (
    <YeniSayfa baslik="Lig" alt={sezonYazi} onGeri={onGeri} kaydir={false}>
      <ScrollView style={s.tasma} contentContainerStyle={s.icerik} showsVerticalScrollIndicator={false}>
        {durum ? (
          <View style={s.durumKart} accessible accessibilityLabel={`Derecen ${durum.kademe}, ${durum.puan} puan, ${durum.sira}. sıra`}>
            <View style={s.durumUst}>
              <View style={s.esnek}>
                <Yazi boyut={12} agirlik="yari" renk={R.soluk}>
                  Derecen
                </Yazi>
                <Yazi boyut={24} agirlik="serif" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
                  {durum.kademe}
                </Yazi>
              </View>
              <View style={s.durumSag}>
                <Yazi boyut={26} agirlik="cokKalin" renk={R.yesilKoyu}>
                  {durum.puan}
                </Yazi>
                <Yazi boyut={12} renk={R.soluk}>
                  puan · {durum.sira}. sıra
                </Yazi>
              </View>
            </View>
            <View style={s.istatlar}>
              <Istat ikon="sword-cross" etiket="Maç" deger={durum.mac} />
              <Istat ikon="check-circle-outline" etiket="Galibiyet" deger={durum.galip} />
              <Istat ikon="close-circle-outline" etiket="Mağlubiyet" deger={durum.maglup} />
            </View>
          </View>
        ) : null}

        {liste === null ? (
          <DurumKart />
        ) : liste.length === 0 ? (
          <BosDurum ikon="trophy-outline" baslik="Tablo boş" metin="Bu sezon henüz dereceli maç oynanmadı. İlk dereceli maçı sen oynayabilirsin." />
        ) : (
          <SiraListesi liste={liste} />
        )}
      </ScrollView>
    </YeniSayfa>
  );
}

/* ------------------------------ GEÇMİŞ ------------------------------ */

export type GecmisKaydi = {
  id: string;
  sonuc: 'kazandi' | 'kaybetti' | 'berabere';
  baslik: string;
  alt: string;
  /** Oda maçında yalnız kendi skorun; rakip yok. */
  benim: number;
  rakip: number | null;
};

const SONUC: Record<GecmisKaydi['sonuc'], { yazi: string; ikon: IkonAdi; renk: string }> = {
  kazandi: { yazi: 'Kazandın', ikon: 'check-circle', renk: R.yesil },
  kaybetti: { yazi: 'Kaybettin', ikon: 'close-circle', renk: R.kirmiziKoyu },
  berabere: { yazi: 'Berabere', ikon: 'minus-circle', renk: R.soluk },
};

export type YeniGecmisProps = {
  onGeri: () => void;
  liste: GecmisKaydi[] | null;
  ozet: { toplam: number; galibiyet: number; maglubiyet: number; oran: number; enYuksek: number } | null;
  sinirda: boolean;
};

function OzetKutu({ deger, etiket, okunus }: { deger: string; etiket: string; okunus?: string }) {
  return (
    <View style={s.ozetKutu} accessible accessibilityLabel={`${okunus ?? etiket} ${deger}`}>
      <Yazi boyut={18} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
        {deger}
      </Yazi>
      <Yazi boyut={11.5} renk={R.soluk} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
        {etiket}
      </Yazi>
    </View>
  );
}

export function YeniGecmis({ onGeri, liste, ozet, sinirda }: YeniGecmisProps) {
  return (
    <YeniSayfa baslik="Geçmiş Maçlar" alt="Son 60 maçın, en yeni üstte" onGeri={onGeri} kaydir={false}>
      <ScrollView style={s.tasma} contentContainerStyle={s.icerik} showsVerticalScrollIndicator={false}>
        {ozet && ozet.toplam > 0 ? (
          <View style={s.ozet}>
            <OzetKutu deger={String(ozet.toplam)} etiket="Maç" />
            <View style={s.ozetAyirac} />
            <OzetKutu deger={`${ozet.galibiyet} - ${ozet.maglubiyet}`} etiket="G - M" okunus="Galibiyet mağlubiyet" />
            <View style={s.ozetAyirac} />
            <OzetKutu deger={`%${ozet.oran}`} etiket="Kazanma" />
            <View style={s.ozetAyirac} />
            <OzetKutu deger={String(ozet.enYuksek)} etiket="En yüksek" />
          </View>
        ) : null}

        {liste === null ? (
          <DurumKart />
        ) : liste.length === 0 ? (
          <BosDurum ikon="sword-cross" baslik="Henüz maç yok" metin="Meydana çıkıp ilk maçını oynayabilirsin. Maçların burada görünür." />
        ) : (
          <>
            <Kart style={s.digerKart}>
              {liste.map((m, i) => {
                const d = SONUC[m.sonuc];
                const skor = m.rakip === null ? `${m.benim} puan` : `${m.benim} - ${m.rakip}`;
                return (
                  <View
                    key={m.id}
                    accessible
                    accessibilityLabel={`${d.yazi}, ${m.baslik}, ${skor}, ${m.alt}`}
                    style={[s.satir, i < liste.length - 1 && s.satirAyirac]}>
                    <View style={s.sonucSutun}>
                      <MaterialCommunityIcons name={d.ikon} size={o(24)} color={d.renk} />
                      <Yazi boyut={11.5} agirlik="cokKalin" renk={d.renk} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                        {d.yazi}
                      </Yazi>
                    </View>
                    <View style={s.esnek}>
                      <Yazi boyut={15} agirlik="kalin" renk={R.metin} numberOfLines={1}>
                        {m.baslik}
                      </Yazi>
                      <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
                        {m.alt}
                      </Yazi>
                    </View>
                    <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1}>
                      {skor}
                    </Yazi>
                  </View>
                );
              })}
            </Kart>
            {sinirda ? (
              <Yazi boyut={13.5} renk={R.soluk} style={s.ortaYazi}>
                Yalnız son 60 maç gösteriliyor.
              </Yazi>
            ) : null}
          </>
        )}
      </ScrollView>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  tasma: { flex: 1, marginHorizontal: -16 },
  icerik: { paddingHorizontal: 16, paddingBottom: 24, gap: 12 },
  ortaYazi: { textAlign: 'center' },

  sampiyon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: R.sariKenar,
    backgroundColor: R.sari,
  },

  ilkUc: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
    ...golge,
  },
  ilkSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 60, paddingVertical: 6 },
  ilkAyirac: { borderBottomWidth: 1, borderBottomColor: R.sariKenar },
  ilkBirinci: { backgroundColor: R.sari, marginHorizontal: -14, paddingHorizontal: 14, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  daire: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },

  hap: { paddingHorizontal: 11, minHeight: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altinZemin },
  hapAcik: { backgroundColor: R.kart },

  sikayet: { width: 36, height: 44, alignItems: 'center', justifyContent: 'center', marginRight: -6 },

  digerKart: { paddingVertical: 4, paddingHorizontal: 12 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingVertical: 6 },
  satirAyirac: { borderBottomWidth: 1, borderBottomColor: R.kenar },
  satirBen: { backgroundColor: R.sari, marginHorizontal: -12, paddingHorizontal: 12, borderRadius: 12 },
  siraNo: { width: 34 },

  serit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 58,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: R.altin,
    backgroundColor: R.yesilKoyu,
  },
  seritSira: { paddingHorizontal: 11, minHeight: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: R.altin },

  durumKart: { padding: 16, gap: 14, borderRadius: 22, borderWidth: 1.5, borderColor: R.altin, backgroundColor: R.kart, ...golge },
  durumUst: { flexDirection: 'row', alignItems: 'flex-end', gap: 12 },
  durumSag: { alignItems: 'flex-end' },
  istatlar: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 10, borderTopWidth: 1, borderTopColor: R.sariKenar },
  istat: { flex: 1, alignItems: 'center', gap: 2 },

  ozet: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 20, borderWidth: 1.5, borderColor: R.altin, backgroundColor: R.kart, ...golge },
  ozetKutu: { flex: 1, alignItems: 'center', gap: 2, paddingHorizontal: 2 },
  ozetAyirac: { width: 1, alignSelf: 'stretch', backgroundColor: R.sariKenar },

  sonucSutun: { width: 64, alignItems: 'center', gap: 2 },
});
