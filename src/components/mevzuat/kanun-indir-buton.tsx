/**
 * Kanun indirme butonu (Mevzuat satırı) — durum: İndir / %X iniyor / İndirildi (+ sil).
 * KONTROLLÜ: state'i useKanunIndirme hook'undan alır (satır gate'i ile paylaşır).
 * Yalnız uzak kaynak (ICERIK_TABANI) + indirme-destekli platformda görünür.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, type GestureResponderEvent, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { ICERIK_TABANI } from '@/constants/config';
import { Palette, Radius, Spacing } from '@/constants/theme';
import type { IndirmeDurum } from '@/hooks/use-kanun-indirme';
import { R, Yazi } from '@/components/yeni-ui/ortak';
import { o } from '@/lib/ekran-olcek';
import { indirmeDestekli } from '@/lib/indirme';
import { useNewUI } from '@/lib/yeni-ui';

/** Bayt → okunabilir MB metni (ör. "12.3 MB"). 0 → boş (henüz ölçülmedi). */
function mbMetin(bayt: number): string {
  if (!bayt || bayt <= 0) return '';
  const mb = bayt / (1024 * 1024);
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
}

export function KanunIndirButon({
  durum,
  yuzde,
  inenBayt,
  tahminiBayt = 0,
  onIndir,
  onSil,
}: {
  durum: IndirmeDurum;
  yuzde: number;
  inenBayt: number;
  /** İndirmeden ÖNCE bilinen boyut kestirimi (bayt) → "İndir · 45 MB". */
  tahminiBayt?: number;
  onIndir: () => void;
  onSil: () => void;
}) {
  // YENİ AÇIK TEMA: beyaz zemin, altın kenar; indirildi = açık yeşil + onay ikonu. Eski temada aynen.
  const yeni = useNewUI();
  if (!indirmeDestekli || !ICERIK_TABANI) return null;

  const dur = (fn: () => void) => (e?: GestureResponderEvent) => {
    e?.stopPropagation();
    fn();
  };

  if (yeni) {
    const mb = mbMetin(inenBayt);
    if (durum === 'iniyor') {
      return (
        <View style={[styles.kutuYeni, styles.iniyorYeni]} accessible accessibilityLabel={`Kanun iniyor, yüzde ${yuzde}`}>
          <ActivityIndicator size="small" color={R.altinKoyu} />
          <Yazi boyut={12.5} agirlik="kalin" renk={R.yesilKoyu}>{`%${yuzde}${mb ? ` · ${mb}` : ''}`}</Yazi>
        </View>
      );
    }
    if (durum === 'indirildi') {
      return (
        <Pressable style={[styles.kutuYeni, styles.indirildiYeni]} onPress={dur(onSil)} hitSlop={6} accessibilityRole="button" accessibilityLabel="İndirileni sil">
          <MaterialCommunityIcons name="check-circle" size={o(16)} color={R.yesil} />
          <Yazi boyut={12.5} agirlik="kalin" renk={R.yesilKoyu}>İndirildi</Yazi>
          <MaterialCommunityIcons name="trash-can-outline" size={o(15)} color={R.soluk} />
        </Pressable>
      );
    }
    return (
      <Pressable style={[styles.kutuYeni, styles.indirYeni]} onPress={dur(onIndir)} hitSlop={6} accessibilityRole="button" accessibilityLabel="Kanunu indir">
        <MaterialCommunityIcons name="download" size={o(16)} color={R.altinKoyu} />
        <Yazi boyut={12.5} agirlik="kalin" renk={R.metin}>{`İndir${mbMetin(tahminiBayt) ? ` · ${mbMetin(tahminiBayt)}` : ''}`}</Yazi>
      </Pressable>
    );
  }

  if (durum === 'iniyor') {
    const mb = mbMetin(inenBayt);
    return (
      <View style={[styles.kutu, styles.iniyor]}>
        <ActivityIndicator size="small" color={Palette.lacivert} />
        <AppText variant="etiket" bold color="lacivert">
          %{yuzde}
          {mb ? ` · ${mb}` : ''}
        </AppText>
      </View>
    );
  }

  if (durum === 'indirildi') {
    return (
      <Pressable
        style={[styles.kutu, styles.indirildi]}
        onPress={dur(onSil)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel="İndirileni sil">
        <MaterialCommunityIcons name="check-circle" size={16} color={Palette.yesil} />
        <AppText variant="etiket" bold color="yesil">
          İndirildi
        </AppText>
        <MaterialCommunityIcons name="trash-can-outline" size={15} color={Palette.solukMetin} />
      </Pressable>
    );
  }

  return (
    <Pressable
      style={[styles.kutu, styles.indir]}
      onPress={dur(onIndir)}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Kanunu indir">
      <MaterialCommunityIcons name="download" size={16} color={Palette.lacivert} />
      <AppText variant="etiket" bold color="lacivert">
        İndir{mbMetin(tahminiBayt) ? ` · ${mbMetin(tahminiBayt)}` : ''}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kutuYeni: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1.5 },
  indirYeni: { backgroundColor: R.beyaz, borderColor: R.altin },
  iniyorYeni: { backgroundColor: R.beyaz, borderColor: R.kenar },
  indirildiYeni: { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar },
  kutu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radius.s,
    borderWidth: 1,
  },
  indir: {
    backgroundColor: Palette.altinSolukYuzey,
    borderColor: Palette.altin,
  },
  iniyor: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
  },
  indirildi: {
    backgroundColor: Palette.kartKremi,
    borderColor: Palette.kenarlik,
  },
});
