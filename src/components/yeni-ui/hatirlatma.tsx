/**
 * YENİ AÇIK TEMA: Hatırlatma (16 Ara 2026, A seçeneği: her hatırlatma tek satır, saat altında eksi/artı düğmeleri).
 * A seçildi: B'deki dolu yeşil onay kutuları yerine açma kapama anahtarı, böylece yeşil yalnız
 * Kaydet düğmesinde ve anahtarlarda kalıyor.
 * Yalnız görünüm; ayar okuma, kaydetme ve planlama app/egitim-plani.tsx içinde.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Switch, View } from 'react-native';

import type { BildirimAyar, PushTani } from '@/lib/bildirim';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { Dugme, Kart, YeniSayfa, type IkonAdi } from './parcalar';

const pad = (n: number) => n.toString().padStart(2, '0');

export type YeniHatirlatmaProps = {
  onGeri?: () => void;
  /** null = yükleniyor. */
  ayar: BildirimAyar | null;
  onDegis: (p: Partial<BildirimAyar>) => void;
  onKaydet: () => void;
  kaydediyor: boolean;
  durum: string | null;
  tani: PushTani | null;
  izinYok: boolean;
  onAyarlariAc: () => void;
};

function Adim({ ad, etiket, onAzalt, onArtir }: { ad: string; etiket: string; onAzalt: () => void; onArtir: () => void }) {
  return (
    <View style={s.adim}>
      <Bas onPress={() => { hafifDokun(); onAzalt(); }} hitSlop={4} accessibilityRole="button" accessibilityLabel={`${ad} azalt`} style={s.adimDugme}>
        <MaterialCommunityIcons name="minus" size={o(20)} color={R.yesilKoyu} />
      </Bas>
      <View style={s.adimDeger}>
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu}>
          {etiket}
        </Yazi>
      </View>
      <Bas onPress={() => { hafifDokun(); onArtir(); }} hitSlop={4} accessibilityRole="button" accessibilityLabel={`${ad} artır`} style={s.adimDugme}>
        <MaterialCommunityIcons name="plus" size={o(20)} color={R.yesilKoyu} />
      </Bas>
    </View>
  );
}

function SaatSatir({ ikon, ad, saat, dakika, onDegis }: { ikon: IkonAdi; ad: string; saat: number; dakika: number; onDegis: (s: number, d: number) => void }) {
  return (
    <View style={s.saatSatir}>
      <View style={s.ustSatir}>
        <MaterialCommunityIcons name={ikon} size={o(22)} color={R.altinKoyu} />
        <Yazi boyut={16} agirlik="cokKalin" renk={R.metin} style={s.esnek}>
          {ad}
        </Yazi>
        <View style={s.saatKutu}>
          <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu}>
            {pad(saat)}:{pad(dakika)}
          </Yazi>
        </View>
      </View>
      <View style={s.kontrol}>
        <View style={s.grup}>
          <Adim ad={`${ad} saati`} etiket={pad(saat)} onAzalt={() => onDegis((saat + 23) % 24, dakika)} onArtir={() => onDegis((saat + 1) % 24, dakika)} />
          <Yazi boyut={12} renk={R.soluk}>
            saat
          </Yazi>
        </View>
        <View style={s.grup}>
          <Adim ad={`${ad} dakikası`} etiket={pad(dakika)} onAzalt={() => onDegis(saat, (dakika + 55) % 60)} onArtir={() => onDegis(saat, (dakika + 5) % 60)} />
          <Yazi boyut={12} renk={R.soluk}>
            dakika (5'er)
          </Yazi>
        </View>
      </View>
    </View>
  );
}

function AnahtarSatir({ ad, alt, ikon, deger, onDeger }: { ad: string; alt?: string; ikon?: IkonAdi; deger: boolean; onDeger: (v: boolean) => void }) {
  return (
    <View style={s.ustSatir}>
      {ikon ? <MaterialCommunityIcons name={ikon} size={o(22)} color={R.altinKoyu} /> : null}
      <View style={s.esnek}>
        <Yazi boyut={16} agirlik="cokKalin" renk={R.metin}>
          {ad}
        </Yazi>
        {alt ? (
          <Yazi boyut={12.5} renk={R.soluk}>
            {alt}
          </Yazi>
        ) : null}
      </View>
      <Switch value={deger} onValueChange={onDeger} trackColor={{ true: R.yesil, false: R.kenar }} thumbColor={R.beyaz} accessibilityLabel={`${ad} aç kapat`} />
    </View>
  );
}

export function YeniHatirlatma(p: YeniHatirlatmaProps) {
  const a = p.ayar;
  const taniYazi =
    p.tani && p.tani.asama !== 'tamam' && p.tani.asama !== 'web'
      ? p.tani.asama === 'izin-verilmedi'
        ? 'Uzak bildirimler kapalı. Telefon ayarlarından bu uygulamaya bildirim izni ver.'
        : p.tani.asama === 'gercek-cihaz-degil'
          ? 'Uzak bildirimler yalnız gerçek telefonda çalışır.'
          : `Uzak bildirimler bu cihazda kurulamadı (${p.tani.asama}${p.tani.hata ? ': ' + p.tani.hata : ''}).`
      : null;
  // Eski metindeki emoji yeni temada yazılmaz.
  const durum = p.durum ? p.durum.replace(/\s*\p{Extended_Pictographic}/gu, '').replace('içtimalar', 'hatırlatmalar') : null;
  return (
    <YeniSayfa
      baslik="Hatırlatma"
      onGeri={p.onGeri}
      altSabit={a ? <Dugme metin={p.kaydediyor ? 'Planlanıyor…' : 'Kaydet'} onPress={p.onKaydet} pasif={p.kaydediyor} /> : undefined}>
      {!a ? (
        <DurumKart />
      ) : (
        <>
          <Kart>
            <AnahtarSatir ad="Bildirimler" alt="Günde 3 hatırlatma: sabah, gece ve sürpriz." deger={a.aktif} onDeger={(v) => p.onDegis({ aktif: v })} />
          </Kart>
          <Kart style={s.kartGrup}>
            <SaatSatir ikon="weather-sunset-up" ad="Sabah" saat={a.sabahSaat} dakika={a.sabahDakika} onDegis={(sa, d) => p.onDegis({ sabahSaat: sa, sabahDakika: d })} />
            <View style={s.ayrac} />
            <SaatSatir ikon="weather-night" ad="Gece" saat={a.geceSaat} dakika={a.geceDakika} onDegis={(sa, d) => p.onDegis({ geceSaat: sa, geceDakika: d })} />
            <View style={s.ayrac} />
            <AnahtarSatir ikon="flash-outline" ad="Gün içinde sürpriz" alt="Sabah ve gece arasında rastgele bir saatte gelir." deger={a.firsatAktif} onDeger={(v) => p.onDegis({ firsatAktif: v })} />
          </Kart>
          <Kart>
            <View style={s.ustSatir}>
              <View style={s.esnek}>
                <Yazi boyut={16} agirlik="cokKalin" renk={R.metin}>
                  Her oturumda kart sayısı
                </Yazi>
                <Yazi boyut={12.5} renk={R.soluk}>
                  Hatırlatmada kaç kart çalışacağını belirler.
                </Yazi>
              </View>
              <Adim ad="Kart sayısı" etiket={`${a.gunlukKart}`} onAzalt={() => p.onDegis({ gunlukKart: Math.max(5, a.gunlukKart - 5) })} onArtir={() => p.onDegis({ gunlukKart: Math.min(50, a.gunlukKart + 5) })} />
            </View>
          </Kart>
          {durum ? (
            <Yazi boyut={14} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta} accessibilityLiveRegion="polite">
              {durum}
            </Yazi>
          ) : null}
          {taniYazi ? (
            <Yazi boyut={12.5} renk={R.soluk} style={s.orta}>
              {taniYazi}
            </Yazi>
          ) : null}
          {p.izinYok ? <Dugme tur="ikinci" ikon="cog-outline" metin="Bildirim ayarlarını aç" onPress={p.onAyarlariAc} /> : null}
        </>
      )}
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  kartGrup: { gap: 12 },
  ustSatir: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  saatSatir: { gap: 10 },
  saatKutu: { minWidth: 70, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, alignItems: 'center', backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  kontrol: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8, columnGap: 8 },
  grup: { alignItems: 'center', gap: 2 },
  ayrac: { height: 1, backgroundColor: R.kenar },
  adim: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  adimDugme: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: R.beyaz, borderWidth: 1.5, borderColor: R.altin },
  adimDeger: { minWidth: 46, height: 40, paddingHorizontal: 6, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: R.beyaz, borderWidth: 1, borderColor: R.kenar, ...golge },
});
