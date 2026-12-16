/**
 * YENİ AÇIK TEMA — Kart ekranının parçaları (15 Ara 2026, başkan A'yı seçti): ince üst satır,
 * koyu yeşil ses şeridi (çal, sar, hız, madde metni) ve iki karar düğmesi. Kartın üstünü hiçbir şey
 * örtmez. Ses, kayıt ve kilit kuralları app/akis.tsx'te; burada yalnız görünüm var.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi } from './ortak';

/** Saniye → "d:ss". */
const sure = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function KartUst({ baslik, alt, yuzde, onKapat, onBildir, sag }: { baslik: string; alt: string | null; yuzde: number | null; onKapat: () => void; onBildir: (() => void) | null; /** Sağ köşe başka bir düğmeyse (test ekranı). */ sag?: ReactNode }) {
  return (
    <View style={s.ust}>
      <View style={s.ustSatir}>
        <Bas onPress={onKapat} accessibilityRole="button" accessibilityLabel="Kapat" style={s.kapat}>
          <MaterialCommunityIcons name="close" size={24} color={R.yesilKoyu} />
        </Bas>
        <View style={s.ustOrta}>
          <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} accessibilityRole="header">
            {baslik}
          </Yazi>
          {alt ? (
            <Yazi boyut={12} renk={R.soluk} numberOfLines={1}>
              {alt}
            </Yazi>
          ) : null}
        </View>
        {sag ? (
          sag
        ) : onBildir ? (
          <Bas onPress={onBildir} accessibilityRole="button" accessibilityLabel="Hata ya da öneri bildir" style={s.bildir}>
            <MaterialCommunityIcons name="message-alert-outline" size={19} color={R.yesilKoyu} />
            <Yazi boyut={11.5} agirlik="yari" renk={R.yesilKoyu}>
              Hata bildir
            </Yazi>
          </Bas>
        ) : (
          <View style={s.bildir} />
        )}
      </View>
      {yuzde !== null ? (
        <View style={s.iz}>
          <View style={[s.dolu, { width: `${yuzde}%` }]} />
        </View>
      ) : null}
    </View>
  );
}

export function SesSeridi({
  acik,
  sesVar,
  oynuyor,
  oran,
  sureSn,
  hiz,
  maddeAcik,
  onCalDur,
  onSar,
  onHiz,
  onMadde,
  metinAdi = 'Madde metni',
}: {
  /** Kart görseli gelmeden ses ve metin kapalıdır. */
  acik: boolean;
  sesVar: boolean;
  oynuyor: boolean;
  oran: number;
  /** null = süre bilinmiyor (telefonun kendi sesiyle okuma). */
  sureSn: number | null;
  hiz: number;
  maddeAcik: boolean;
  onCalDur: () => void;
  onSar: (oran: number) => void;
  onHiz: () => void;
  /** Yoksa "Madde metni" düğmesi çizilmez (metni altında duran konu kartları). */
  onMadde?: () => void;
  /** Genel Kültür kartında "Özet metin". */
  metinAdi?: string;
}) {
  const [en, setEn] = useState(0);
  const sesli = acik && sesVar;
  const sar = (x: number) => {
    if (en > 0 && Number.isFinite(x)) onSar(Math.min(1, Math.max(0, x / en)));
  };
  return (
    <View style={[s.serit, !acik && s.pasif]}>
      <Bas
        disabled={!sesli}
        onPress={onCalDur}
        accessibilityRole="button"
        accessibilityState={{ disabled: !sesli }}
        accessibilityLabel={oynuyor ? 'Sesli anlatımı durdur' : 'Sesli anlatımı başlat'}
        style={[s.cal, !sesVar && s.pasif]}>
        <MaterialCommunityIcons name={oynuyor ? 'pause' : 'play'} size={25} color={R.yesilKoyu} />
      </Bas>
      <View style={s.esnek}>
        <View
          style={s.cubukAlan}
          onLayout={(e) => setEn(e.nativeEvent.layout.width)}
          onStartShouldSetResponder={() => sesli}
          onMoveShouldSetResponder={() => sesli}
          onResponderGrant={(e) => sar(e.nativeEvent.locationX)}
          onResponderMove={(e) => sar(e.nativeEvent.locationX)}
          hitSlop={{ top: 10, bottom: 14 }}
          accessibilityRole="adjustable"
          accessibilityLabel="Sesli anlatımda ileri ya da geri sar">
          <View style={s.cubuk} pointerEvents="none">
            <View style={[s.cubukDolu, { width: `${Math.round(oran * 100)}%` }]} />
          </View>
          <View pointerEvents="none" style={[s.nokta, { left: Math.max(0, oran * en - o(7)) }]} />
        </View>
        <Yazi boyut={11} agirlik="yari" renk={R.beyaz} numberOfLines={1} style={s.sure}>
          {!sesVar ? 'Bu kartta ses yok' : sureSn != null ? `${sure(oran * sureSn)} / ${sure(sureSn)}` : 'Sesli anlatım'}
        </Yazi>
      </View>
      <Bas
        disabled={!sesli}
        onPress={() => {
          hafifDokun();
          onHiz();
        }}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel={`Okuma hızı ${hiz}, değiştir`}
        style={s.hiz}>
        <Yazi boyut={13} agirlik="cokKalin" renk="#F0D27C">
          {String(hiz).replace('.', ',')}x
        </Yazi>
      </Bas>
      {onMadde ? <Bas
        disabled={!acik}
        onPress={() => {
          hafifDokun();
          onMadde();
        }}
        accessibilityRole="button"
        accessibilityState={{ disabled: !acik, expanded: maddeAcik }}
        accessibilityLabel={maddeAcik ? 'Kartı göster' : metinAdi}
        style={[s.madde, maddeAcik && s.maddeAcik]}>
        <Yazi boyut={12.5} agirlik="kalin" renk={maddeAcik ? R.yesilKoyu : R.beyaz} numberOfLines={1}>
          {maddeAcik ? 'Kartı göster' : metinAdi}
        </Yazi>
      </Bas> : null}
    </View>
  );
}

export function KararDugmeleri({ acik, hata, onOgrendim, onTekrar }: { acik: boolean; hata: boolean; onOgrendim: () => void; onTekrar: () => void }) {
  return (
    <View style={s.karar}>
      {hata ? (
        <Yazi boyut={13} agirlik="kalin" renk={R.kirmiziKoyu} style={s.hata}>
          Kaydedilemedi, tekrar dene.
        </Yazi>
      ) : null}
      <View style={s.ikili}>
        <Bas
          disabled={!acik}
          onPress={() => {
            hafifDokun();
            onOgrendim();
          }}
          accessibilityRole="button"
          accessibilityState={{ disabled: !acik }}
          style={[s.dugme, s.ogrendim, !acik && s.pasif]}>
          <MaterialCommunityIcons name={acik ? 'check-bold' : 'eye-off-outline'} size={19} color={R.beyaz} />
          <Yazi boyut={acik ? 16 : 14} agirlik="kalin" renk={R.beyaz} numberOfLines={1}>
            {acik ? 'Öğrendim' : 'Önce kartı gör'}
          </Yazi>
        </Bas>
        <Bas
          disabled={!acik}
          onPress={() => {
            hafifDokun();
            onTekrar();
          }}
          accessibilityRole="button"
          accessibilityState={{ disabled: !acik }}
          style={[s.dugme, s.tekrar, !acik && s.pasif]}>
          <MaterialCommunityIcons name="refresh" size={19} color={R.yesilKoyu} />
          <Yazi boyut={16} agirlik="kalin" renk={R.yesilKoyu} numberOfLines={1}>
            Tekrar göster
          </Yazi>
        </Bas>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  pasif: { opacity: 0.5 },
  ust: { width: '100%', maxWidth: 620, alignSelf: 'center', paddingHorizontal: 12, paddingTop: 2, gap: 5 },
  ustSatir: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  kapat: { width: 84, height: 44, justifyContent: 'center' },
  ustOrta: { flex: 1, alignItems: 'center' },
  bildir: { width: 84, height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4 },
  iz: { height: 5, borderRadius: 3, backgroundColor: R.iz, overflow: 'hidden' },
  dolu: { height: '100%', borderRadius: 3, backgroundColor: R.yesil },
  serit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginHorizontal: 12,
    paddingHorizontal: 9,
    height: 56,
    borderRadius: 18,
    backgroundColor: R.yesilKoyu,
  },
  cal: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E9C35A' },
  cubukAlan: { height: 20, justifyContent: 'center', marginTop: 4 },
  cubuk: { height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden' },
  cubukDolu: { height: '100%', borderRadius: 3, backgroundColor: '#E9C35A' },
  nokta: { position: 'absolute', top: 3, width: 14, height: 14, borderRadius: 7, backgroundColor: R.beyaz },
  sure: { fontVariant: ['tabular-nums'] },
  hiz: { minWidth: 34, height: 40, alignItems: 'center', justifyContent: 'center' },
  madde: {
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 11,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.75)',
  },
  maddeAcik: { backgroundColor: '#E9C35A', borderColor: '#E9C35A' },
  karar: { paddingHorizontal: 12, paddingTop: 9, paddingBottom: 10, gap: 6 },
  hata: { textAlign: 'center' },
  ikili: { flexDirection: 'row', gap: 10 },
  dugme: { flex: 1, height: 54, borderRadius: 17, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  ogrendim: { backgroundColor: R.yesilKoyu },
  tekrar: { backgroundColor: R.kart, borderWidth: 1.5, borderColor: R.yesilKoyu },
});
