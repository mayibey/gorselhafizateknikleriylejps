/**
 * YENİ AÇIK TEMA: Duyurular (16 Ara 2026, B seçeneği: yeni duyurunun kartı altın kenarlı, "Yeni" rozeti).
 * Yalnız görünüm; duyuru çekme, okundu işaretleme ve yönlendirme app/duyurular.tsx içinde.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Animated, Linking, StyleSheet, View } from 'react-native';

import type { Duyuru } from '@/lib/duyuru';
import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { Bas, DurumKart, R, Yazi, golge } from './ortak';
import { BosDurum, Dugme, YeniSayfa } from './parcalar';

/** ISO → "5 Temmuz 2026" (tr-TR). Hata olursa boş döner. */
function tarihBicim(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return '';
  }
}

function Kart({ d, yeni, onPaywall }: { d: Duyuru; yeni: boolean; onPaywall: () => void }) {
  const tarih = tarihBicim(d.created_at);
  // link='paywall' → dokununca satın alma ekranı. "Etiket|https://..." biçimi: etiket düğme yazısı olur.
  const paywallGit = d.link === 'paywall';
  const hamLink = d.link ?? '';
  const boru = hamLink.indexOf('|');
  const linkEtiket = boru > 0 ? hamLink.slice(0, boru).trim() : '';
  const linkAdres = boru > 0 ? hamLink.slice(boru + 1).trim() : hamLink;
  const urlGit = !!linkAdres && /^(https?:\/\/|t\.me\/)/i.test(linkAdres);
  const telegramMi = /(^|\/\/)(t\.me|telegram\.)/i.test(linkAdres);
  const dugmeYazi = linkEtiket || (telegramMi ? "Telegram'a Katıl" : 'Bağlantıyı Aç');
  const linkAc = () => {
    const u = linkAdres.startsWith('http') ? linkAdres : `https://${linkAdres}`;
    void Linking.openURL(u).catch(() => {});
  };

  const govde = (
    <>
      <View style={s.baslikSatir}>
        <Yazi boyut={16.5} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek} accessibilityRole="header">
          {d.baslik}
        </Yazi>
        {yeni ? (
          <View style={s.yeni}>
            <Yazi boyut={11.5} agirlik="cokKalin" renk={R.altinKoyu}>
              Yeni
            </Yazi>
          </View>
        ) : null}
      </View>
      <View style={s.baslikSatir}>
        {tarih ? (
          <Yazi boyut={12.5} agirlik="yari" renk={R.soluk}>
            {tarih}
          </Yazi>
        ) : null}
        {d.hedef === 'premium' ? (
          <View style={s.premium}>
            <MaterialCommunityIcons name="star-four-points-outline" size={o(12)} color={R.altinKoyu} />
            <Yazi boyut={11.5} agirlik="cokKalin" renk={R.altinKoyu}>
              Premium
            </Yazi>
          </View>
        ) : null}
      </View>
      <Yazi boyut={14.5} renk={R.metin} style={s.metin}>
        {d.metin}
      </Yazi>
      {paywallGit ? (
        <View style={s.aksiyon}>
          <Yazi boyut={14} agirlik="cokKalin" renk={R.yesil}>
            İndirimi gör
          </Yazi>
          <MaterialCommunityIcons name="chevron-right" size={o(20)} color={R.yesil} />
        </View>
      ) : null}
      {urlGit ? (
        <Dugme metin={dugmeYazi} ikon={telegramMi ? 'send' : 'open-in-new'} onPress={linkAc} style={s.link} />
      ) : null}
    </>
  );

  const stil = [s.kart, yeni && s.kartYeni];
  if (paywallGit)
    return (
      <Bas
        onPress={() => {
          hafifDokun();
          onPaywall();
        }}
        accessibilityRole="button"
        accessibilityLabel={`${d.baslik}, satın alma ekranını aç`}
        style={stil}>
        {govde}
      </Bas>
    );
  return <View style={stil}>{govde}</View>;
}

export function YeniDuyurular({
  onGeri,
  duyurular,
  sonGorulme,
  onPaywall,
}: {
  onGeri?: () => void;
  /** null = yükleniyor. */
  duyurular: Duyuru[] | null;
  /** Ekran açılmadan önceki son görülme anı (ms); bundan yeni olan duyuruya "Yeni" yazılır. */
  sonGorulme: number;
  onPaywall: () => void;
}) {
  return (
    <YeniSayfa baslik="Duyurular" onGeri={onGeri}>
      {duyurular === null ? (
        <DurumKart />
      ) : duyurular.length === 0 ? (
        <BosDurum ikon="bullhorn-outline" baslik="Henüz duyuru yok" metin="Yeni bir haber olunca burada görürsün." />
      ) : (
        duyurular.map((d) => <Kart key={d.id} d={d} yeni={new Date(d.created_at).getTime() > sonGorulme} onPaywall={onPaywall} />)
      )}
    </YeniSayfa>
  );
}

/** Ana sayfadaki duyuru şeridi: duyuru yokken sade satır, yenisi varken altın zeminli satır. */
export function YeniDuyuruSeridi({ yeni, onPress }: { yeni: Duyuru | null; onPress: () => void }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={yeni ? `Yeni duyuru: ${yeni.baslik}` : 'Duyurular'}
      style={[s.serit, yeni && s.seritYeni]}>
      <MaterialCommunityIcons name={yeni ? 'bullhorn' : 'bullhorn-outline'} size={o(20)} color={R.altinKoyu} />
      {yeni ? (
        <View style={s.esnek}>
          <Yazi boyut={12} agirlik="cokKalin" renk={R.altinKoyu}>
            Yeni duyuru
          </Yazi>
          <Yazi boyut={14} agirlik="kalin" renk={R.metin} numberOfLines={1}>
            {yeni.baslik}
          </Yazi>
        </View>
      ) : (
        <Yazi boyut={14.5} agirlik="kalin" renk={R.soluk} style={s.esnek}>
          Duyurular
        </Yazi>
      )}
      <MaterialCommunityIcons name="chevron-right" size={o(21)} color={R.soluk} />
    </Bas>
  );
}

/** Başlıktaki duyuru düğmesi: yuvarlak, okunmamış varsa altın nokta. */
export function YeniDuyuruDugmesi({ okunmamis, onPress, nabiz, olcek }: { okunmamis: boolean; onPress: () => void; nabiz: Animated.Value; olcek: Animated.AnimatedInterpolation<number> }) {
  return (
    <Bas
      onPress={() => {
        hafifDokun();
        onPress();
      }}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={okunmamis ? 'Duyurular, yeni duyuru var' : 'Duyurular'}
      style={s.dugme}>
      <Animated.View style={{ opacity: nabiz }}>
        <MaterialCommunityIcons name={okunmamis ? 'bullhorn' : 'bullhorn-outline'} size={o(22)} color={R.altinKoyu} />
      </Animated.View>
      {okunmamis ? <Animated.View style={[s.nokta, { transform: [{ scale: olcek }] }]} /> : null}
    </Bas>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  kart: { gap: 6, padding: 15, borderRadius: 20, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.kart, ...golge },
  kartYeni: { borderColor: R.altin, borderWidth: 1.5, backgroundColor: R.beyaz },
  baslikSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  yeni: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  premium: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metin: { marginTop: 2 },
  aksiyon: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', minHeight: 44, gap: 2 },
  link: { marginTop: 8 },

  serit: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  seritYeni: { backgroundColor: R.sari, borderColor: R.sariKenar },

  dugme: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: R.kart, borderWidth: 1, borderColor: R.kenar },
  nokta: { position: 'absolute', top: 8, right: 8, width: 10, height: 10, borderRadius: 5, backgroundColor: R.altin, borderWidth: 1.5, borderColor: R.kart },
});
