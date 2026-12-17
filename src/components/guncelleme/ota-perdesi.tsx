import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Updates from 'expo-updates';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { OtaPerdesiYeni } from '@/components/yeni-ui/pencereler';
import { useNewUIGiris } from '@/lib/yeni-ui';
import { Palette, Radius, Spacing } from '@/constants/theme';
import { otaYenidenBaslat } from '@/lib/ota';
import { ACILIS_ZEMIN, YananAnka } from '@/components/guncelleme/yanan-anka';
import { useYeniLogo } from '@/lib/yeni-logo';

/**
 * OTA GÜNCELLEME PERDESİ (3 Ara 2026, başkan: "Yeniden başlat deyince siyah ekranda kalıyor,
 * YÖKDİL'de çözmüştük, aynısını kur"). YÖKDİL `AcilisPerdesi` düzeninin JSPS karşılığı.
 *
 * ESKİ (ota-yukleniyor.tsx): güncelleme inerken BÜTÜN uygulama ağacı söküp yerine tek ekran
 * konuyordu; düğmeye basınca reloadAsync o yarım açılışın ortasında çağrılıyor → siyah ekran.
 *
 * YENİ:
 *  · Uygulama ALTTA normal kurulur; bu perde yalnız ÜSTÜNE örtülür (absoluteFill, zIndex 100).
 *  · İndirme yüzdeli çubukla görünür; bitince "Güncelleme tamamlandı" kutusu + Onayla.
 *  · Onayla → açılıştan en az 1,5 sn geçmiş olsun (ilk çizim otursun), sonra yeniden başlat.
 *    Yeniden başlatırken yerel krem "yeniden yükleme" ekranı (siyah kare yerine).
 *  · Yeniden başlatma olmazsa (hata ya da 8 sn içinde hiçbir şey olmazsa) perde kalkar,
 *    uygulama eski hâliyle açılır; güncelleme bir sonraki açılışta zaten yüklenir. Kilit yok.
 */
const ACILIS = Date.now();
const EN_AZ_ACILIS_MS = 1500;
const YENIDEN_BASLAMA_EMNIYET_MS = 8000;

export function OtaPerdesi({ hazir, onKapat }: { hazir: boolean; onKapat: () => void }) {
  const ins = useSafeAreaInsets();
  const yeni = useNewUIGiris() === true; // açılışta çalışır: okunmadıysa eski görünüm
  const yeniLogo = useYeniLogo();
  const { downloadProgress } = Updates.useUpdates();
  const [baslatiliyor, setBaslatiliyor] = useState(false);
  const emniyet = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (emniyet.current) clearTimeout(emniyet.current);
  }, []);

  const yuzde = hazir
    ? 100
    : typeof downloadProgress === 'number'
      ? Math.round(Math.min(1, Math.max(0, downloadProgress)) * 100)
      : null;

  const onayla = async () => {
    if (baslatiliyor) return;
    setBaslatiliyor(true);
    await new Promise((r) => setTimeout(r, Math.max(150, EN_AZ_ACILIS_MS - (Date.now() - ACILIS))));
    // Yeniden başlama hiç gerçekleşmezse kullanıcı perdede mahsur kalmasın.
    emniyet.current = setTimeout(onKapat, YENIDEN_BASLAMA_EMNIYET_MS);
    const oldu = await otaYenidenBaslat();
    if (!oldu) {
      if (emniyet.current) clearTimeout(emniyet.current);
      onKapat();
    }
  };

  if (yeni) return <OtaPerdesiYeni hazir={hazir} yuzde={yuzde} baslatiliyor={baslatiliyor} altBosluk={ins.bottom} onOnayla={onayla} />;

  return (
    <View style={[StyleSheet.absoluteFill, s.kok, yeniLogo && { backgroundColor: ACILIS_ZEMIN }]}>
      {yeniLogo ? <YananAnka genislik={260} /> : <Image source={require('@/assets/images/mevzu-icon-512.png')} style={s.logo} resizeMode="contain" />}
      <View style={[s.alt, { bottom: ins.bottom + 40 }]}>
        <View style={s.yol}>
          <View style={[s.dolu, { width: `${yuzde ?? 8}%` }]} />
        </View>
        <AppText variant="govde" style={s.orta}>
          {hazir ? 'Güncelleme indirildi' : `Güncelleme indiriliyor${yuzde !== null ? ` %${yuzde}` : '…'}`}
        </AppText>
      </View>

      {hazir ? (
        <View style={[StyleSheet.absoluteFill, s.ortu]}>
          <View style={s.kutu} accessibilityViewIsModal>
            <View style={s.ikon}>
              <MaterialCommunityIcons name="check" size={30} color={Palette.beyaz} />
            </View>
            <AppText variant="altBaslik" style={s.orta}>
              Güncelleme tamamlandı
            </AppText>
            <AppText variant="govde" color="solukMetin" style={s.orta}>
              Yeni sürümün açılması için uygulama yeniden başlayacak.
            </AppText>
            <Pressable
              onPress={onayla}
              disabled={baslatiliyor}
              accessibilityRole="button"
              style={({ pressed }) => [s.dugme, pressed && { opacity: 0.85 }]}
            >
              {baslatiliyor ? (
                <ActivityIndicator color={Palette.beyaz} />
              ) : (
                <AppText variant="altBaslik" color="beyaz">
                  Onayla
                </AppText>
              )}
            </Pressable>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  kok: { backgroundColor: Palette.kremZemin, alignItems: 'center', justifyContent: 'center', zIndex: 100, elevation: 100 },
  logo: { width: 160, height: 160, borderRadius: 32 },
  anka: { width: 280, height: 280 },
  alt: { position: 'absolute', left: 32, right: 32, gap: Spacing.two + 2 },
  yol: { height: 10, borderRadius: 5, backgroundColor: Palette.ilerlemeTrack, overflow: 'hidden' },
  dolu: { height: '100%', borderRadius: 5, backgroundColor: Palette.ilerlemeDolu },
  orta: { textAlign: 'center' },
  ortu: { backgroundColor: 'rgba(11,31,58,0.55)', alignItems: 'center', justifyContent: 'center', padding: Spacing.four },
  kutu: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Palette.kartKremi,
    borderRadius: Radius.l,
    padding: Spacing.four,
    gap: Spacing.two + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.kenarlik,
  },
  ikon: { width: 56, height: 56, borderRadius: 28, backgroundColor: Palette.yesil, alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.one },
  dugme: {
    alignSelf: 'stretch',
    marginTop: Spacing.one + 2,
    minHeight: 50,
    borderRadius: Radius.m,
    backgroundColor: Palette.lacivert,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
