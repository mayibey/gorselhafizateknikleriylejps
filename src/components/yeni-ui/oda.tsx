/**
 * YENİ AÇIK TEMA — Er Meydanı bekleme odası ve dereceli maç kuyruğu (16 Ara 2026, çizim 04, A seçeneği).
 * Yalnız görünüm; oda yoklaması, başlatma, atma, iptal, yönlendirme ve sunucu çağrıları
 * er-meydani-oda.tsx ile dereceli-kuyruk.tsx içinde kalır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi, golge } from './ortak';
import { Cubuk, Dugme, YeniSayfa } from './parcalar';

export type YeniOdaOyuncu = { id?: string; rumuz: string; ben?: boolean };

export type YeniOdaProps = {
  /** false: oda bilgisi henüz gelmedi. */
  hazir: boolean;
  kod: string;
  oyuncular: YeniOdaOyuncu[];
  maxO: number;
  benKuran: boolean;
  baslatiliyor: boolean;
  onGeri: () => void;
  onPaylas: () => void;
  onAt: (id: string, ad: string) => void;
  onBaslat: () => void;
  onIptal: () => void;
};

export function YeniOda(a: YeniOdaProps) {
  const dolu = a.oyuncular.length >= a.maxO;
  const yetmez = a.oyuncular.length < 2;
  const bos = Math.max(0, a.maxO - a.oyuncular.length);

  return (
    <YeniSayfa
      baslik="Bekleme Odası"
      onGeri={a.onGeri}
      geriOzel
      altSabit={
        a.hazir ? (
          a.benKuran ? (
            <>
              <Dugme
                metin={yetmez ? 'En az 2 oyuncu gerek' : a.baslatiliyor ? 'Başlatılıyor…' : 'Maçı Başlat'}
                ikon="flag-checkered"
                pasif={yetmez || a.baslatiliyor}
                onPress={a.onBaslat}
              />
              <Dugme metin="Odayı İptal Et" tur="tehlike" onPress={a.onIptal} />
            </>
          ) : (
            <View style={s.kuranBekle} accessibilityRole="text" accessibilityLabel="Kurucunun maçı başlatması bekleniyor">
              <ActivityIndicator size="small" color={R.altinKoyu} />
              <Yazi boyut={14.5} agirlik="yari" renk={R.soluk} style={s.orta}>
                Kurucunun maçı başlatması bekleniyor…
              </Yazi>
            </View>
          )
        ) : undefined
      }>
      <View style={s.kodKutu}>
        <View style={s.kodSol}>
          <Yazi boyut={13} agirlik="kalin" renk={R.soluk}>
            Oda Kodu
          </Yazi>
          <Yazi
            boyut={30}
            agirlik="cokKalin"
            renk={R.yesilKoyu}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.6}
            style={s.kod}
            accessibilityLabel={`Oda kodu ${a.kod.split('').join(' ')}`}>
            {a.kod}
          </Yazi>
        </View>
        <View style={s.ayrac} />
        <Bas onPress={a.onPaylas} accessibilityRole="button" accessibilityLabel="Kodu paylaş" style={s.paylas}>
          <MaterialCommunityIcons name="share-variant" size={o(20)} color={R.yesilKoyu} />
          <Yazi boyut={13.5} agirlik="cokKalin" renk={R.yesilKoyu} style={s.paylasYazi}>
            Paylaş
          </Yazi>
        </Bas>
      </View>

      <View style={s.liste}>
        <View style={s.listeBaslik}>
          <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} accessibilityRole="header">
            Oyuncular {a.oyuncular.length}/{a.maxO}
          </Yazi>
          {dolu ? (
            <View style={s.doluRozet}>
              <Yazi boyut={12} agirlik="kalin" renk={R.yesilKoyu}>
                Oda dolu
              </Yazi>
            </View>
          ) : null}
        </View>

        {!a.hazir ? (
          <View style={s.yukleniyor} accessibilityLabel="Oda yükleniyor">
            <ActivityIndicator color={R.yesil} />
            <Yazi boyut={14} renk={R.soluk}>
              Oda yükleniyor…
            </Yazi>
          </View>
        ) : (
          <>
            {a.oyuncular.map((p, i) => (
              <View key={p.id ?? i} style={[s.satir, p.ben && s.satirBen]}>
                <MaterialCommunityIcons
                  name={i === 0 ? 'star-outline' : 'account-outline'}
                  size={o(21)}
                  color={i === 0 ? R.altinKoyu : R.soluk}
                />
                <Yazi boyut={15.5} agirlik="kalin" numberOfLines={1} style={s.esnek}>
                  {p.rumuz}
                  {p.ben ? ' (sen)' : ''}
                  {i === 0 ? ', kurucu' : ''}
                </Yazi>
                {a.benKuran && !p.ben && p.id ? (
                  <Bas
                    hitSlop={6}
                    onPress={() => a.onAt(p.id as string, p.rumuz)}
                    accessibilityRole="button"
                    accessibilityLabel={`${p.rumuz} adlı oyuncuyu odadan çıkar`}
                    style={s.at}>
                    <Yazi boyut={13.5} agirlik="cokKalin" renk={R.kirmiziKoyu}>
                      Çıkar
                    </Yazi>
                  </Bas>
                ) : null}
              </View>
            ))}
            {Array.from({ length: bos }).map((_, i) => (
              <View key={`bos${i}`} style={s.satir}>
                <MaterialCommunityIcons name="account-clock-outline" size={o(21)} color={R.soluk} />
                <Yazi boyut={15} agirlik="yari" renk={R.soluk}>
                  Bekleniyor
                </Yazi>
              </View>
            ))}
          </>
        )}
      </View>

      <Yazi boyut={12.5} renk={R.soluk} style={s.orta}>
        Geri çıkarsan odadan ayrılırsın. Aynı anda yalnız tek odada olabilirsin.
      </Yazi>
    </YeniSayfa>
  );
}

export type YeniKuyrukProps = {
  faz: 'araniyor' | 'havuzda' | 'bekleniyor' | 'bitti';
  /** Canlı aramada kalan saniye ve toplam. */
  kalanSn: number;
  toplamSn: number;
  rakip?: string | null;
  delta?: number | null;
  yeniRating?: number | null;
  kademe?: string | null;
  onGeri: () => void;
  /** Canlı aramada: sıraya al ve bildirim bekle. */
  onBildir: () => void;
  /** Er Meydanı'na dön, sıra/kayıt korunur. */
  onDon: () => void;
  /** Sunucu kaydını iptal et (vazgeç, sıradan çık, çekil). */
  onCekil: () => void;
};

export function YeniKuyruk(a: YeniKuyrukProps) {
  const kazandi = (a.delta ?? 0) > 0;
  const ikon =
    a.faz === 'havuzda' ? 'account-clock-outline' : a.faz === 'bekleniyor' ? 'timer-sand' : kazandi ? 'trophy-outline' : 'flag-checkered';

  const baslik =
    a.faz === 'araniyor'
      ? 'Rakip aranıyor'
      : a.faz === 'havuzda'
        ? 'Eşleşme sırasına alındın'
        : a.faz === 'bekleniyor'
          ? 'Rakip bekleniyor'
          : kazandi
            ? 'Kazandın'
            : 'Maç bitti';

  const metin =
    a.faz === 'araniyor'
      ? 'Seviyene yakın bir rakip aranıyor. Bulunmazsa talebin sıraya alınır, rakip çıkınca sana bildirim gelir. Beklemek zorunda değilsin.'
      : a.faz === 'havuzda'
        ? 'Şu an uygun bir rakip yok. Talebin sırada bekliyor. Seviyene yakın biri maç aradığında otomatik eşleşirsin ve sana bildirim gelir. Uygulamayı kapatabilirsin, sıradaki yerin korunur.'
        : a.faz === 'bekleniyor'
          ? `Maçını tamamladın. ${a.rakip ?? 'Rakibin'} sınavını bitirince sonuç hesaplanır ve derecen bildirimle gelir. Beklemen gerekmez.`
          : null;

  return (
    <YeniSayfa
      baslik="Dereceli Maç"
      onGeri={a.onGeri}
      geriOzel
      ortala
      altSabit={
        a.faz === 'araniyor' ? (
          <>
            <Dugme metin="Rakip Bulununca Bildir" ikon="bell-ring-outline" onPress={a.onBildir} />
            <Dugme metin="Aramaktan vazgeç" tur="sade" onPress={a.onCekil} />
          </>
        ) : a.faz === 'havuzda' ? (
          <>
            <Dugme metin="Er Meydanı'na dön, sırada kal" onPress={a.onDon} />
            <Dugme metin="Sıradan çık" tur="sade" onPress={a.onCekil} />
          </>
        ) : a.faz === 'bekleniyor' ? (
          <>
            <Dugme metin="Er Meydanı'na dön" onPress={a.onDon} />
            <Dugme metin="Maçtan çekil" tur="sade" onPress={a.onCekil} />
          </>
        ) : (
          <Dugme metin="Er Meydanı'na dön" onPress={a.onDon} />
        )
      }>
      <View style={s.kuyrukOrta}>
        <View style={s.halka}>
          {a.faz === 'araniyor' ? (
            <ActivityIndicator size="large" color={R.altinKoyu} />
          ) : (
            <MaterialCommunityIcons name={ikon} size={o(44)} color={R.altinKoyu} />
          )}
        </View>
        <Yazi boyut={24} agirlik="serif" renk={R.yesilKoyu} style={s.orta} accessibilityRole="header">
          {baslik}
        </Yazi>

        {a.faz === 'bitti' ? (
          <>
            {a.delta != null ? (
              <Yazi boyut={22} agirlik="cokKalin" renk={a.delta > 0 ? R.yesil : R.kirmiziKoyu} style={s.orta}>
                {a.delta > 0 ? '+' : ''}
                {a.delta} puan
              </Yazi>
            ) : null}
            {a.yeniRating != null ? (
              <Yazi boyut={15} agirlik="yari" renk={R.soluk} style={s.orta}>
                Yeni derecen: {a.yeniRating}
                {a.kademe ? `, ${a.kademe}` : ''}
              </Yazi>
            ) : null}
          </>
        ) : (
          <Yazi boyut={15} renk={R.soluk} style={s.orta}>
            {metin}
          </Yazi>
        )}

        {a.faz === 'araniyor' ? (
          <View style={s.sayac} accessibilityLabel={`Canlı aramada kalan süre ${a.kalanSn} saniye`}>
            <Cubuk yuzde={a.toplamSn > 0 ? (a.kalanSn / a.toplamSn) * 100 : 0} renk={R.altin} />
            <Yazi boyut={13.5} agirlik="kalin" renk={R.soluk} style={s.orta}>
              {a.kalanSn} sn
            </Yazi>
          </View>
        ) : null}

        {a.faz === 'bekleniyor' ? (
          <Yazi boyut={12.5} renk={R.soluk} style={s.orta}>
            Çekilirsen yeni bir maç arayabilirsin.
          </Yazi>
        ) : null}
      </View>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },

  kodKutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: R.altin,
    backgroundColor: R.kart,
    ...golge,
  },
  kodSol: { flex: 1, minWidth: 0, gap: 2 },
  kod: { letterSpacing: 3 },
  ayrac: { width: 1, alignSelf: 'stretch', backgroundColor: R.kenar },
  paylas: {
    minHeight: 52,
    minWidth: 88,
    maxWidth: 120,
    paddingHorizontal: 10,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: R.beyaz,
    borderWidth: 1.5,
    borderColor: R.altin,
  },
  paylasYazi: { flexShrink: 1 },

  liste: { borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, padding: 8, gap: 2 },
  listeBaslik: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingHorizontal: 8, paddingVertical: 8 },
  doluRozet: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: R.yesilAcik, borderWidth: 1, borderColor: R.yesilAcikKenar },
  yukleniyor: { alignItems: 'center', gap: 8, paddingVertical: 28 },
  satir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  satirBen: { backgroundColor: R.yesilAcik },
  at: {
    minHeight: 44,
    minWidth: 64,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.pembe,
    borderWidth: 1,
    borderColor: R.pembeKenar,
  },

  kuranBekle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 52, paddingHorizontal: 12 },

  kuyrukOrta: { alignItems: 'center', gap: 14, paddingHorizontal: 8 },
  halka: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: R.sari,
    borderWidth: 1,
    borderColor: R.sariKenar,
  },
  sayac: { alignSelf: 'stretch', gap: 6, marginTop: 4 },
});
