import { Text } from 'react-native';

import { AppText, type AppTextProps } from '@/components/ui/app-text';
import { Palette } from '@/constants/theme';
import { soruAyir, soruBicimle, vurguBol } from '@/lib/soru-bicim';

/**
 * Soru kökünü renk hiyerarşisiyle gösterir (Ünal önerisi + başkan, 24 Eyl 2026):
 *  - Dayanak ("… Yönetmeliği'ne göre,")  → sabit ALTIN (her soruda aynı yer, aynı renk)
 *  - Asıl sorulan kısım (can alıcı yer)   → LACİVERT-MAVİ (lacivert2), kalın
 *  - "değildir / yanlıştır / yer almaz"   → KIRMIZI, altı çizili (gerçek kitapçıktaki gibi)
 *  - Olay/bilgi gövdesi                   → sakin kahve (solukMetin); öncüller normal renk
 * Veriye dokunulmaz. Başkan onayıyla 24 Eyl 2026'da herkese açıldı.
 */
export function SoruMetni({ metin, gece, yeni, ...rest }: AppTextProps & { metin: string; gece?: boolean; yeni?: boolean }) {
  const { govdeKaynak, govde, soruKaynak, soru, sonra } = soruAyir(metin);
  if (!soru.length) return <AppText {...rest}>{soruBicimle(metin)}</AppText>;

  if (yeni && !gece) return <YeniSoruMetni metin={metin} {...rest} />;
  const renk = {
    kaynak: gece ? Palette.altinParlak : Palette.altinMetin,
    soru: gece ? Palette.beyaz : yeni ? '#173F2A' : Palette.lacivert2,
    olumsuz: gece ? Palette.kirmiziParlak : Palette.kirmizi,
    govde: gece ? Palette.kartMetinIkincil : Palette.solukMetin,
  };

  return (
    <AppText {...rest}>
      {govdeKaynak ? <Text style={{ color: renk.kaynak }}>{govdeKaynak} </Text> : null}
      {govde ? <Text style={{ color: renk.govde }}>{govde}</Text> : null}
      {govdeKaynak || govde ? '\n\n' : null}
      {soruKaynak ? <Text style={{ color: renk.kaynak }}>{soruKaynak} </Text> : null}
      {soru.map((p, i) => (
        <Text
          key={i}
          style={
            p.olumsuz
              ? { color: renk.olumsuz, textDecorationLine: 'underline' }
              : p.bos
                ? { color: renk.kaynak }
                : { color: renk.soru }
          }>
          {p.metin}
        </Text>
      ))}
      {sonra ? `\n${sonra}` : null}
    </AppText>
  );
}

/**
 * YENİ TEMA (17 Ara, başkan: "düz tek renk olmasın"): soru normal renkte, yalnız önemli yerler renkli.
 * Dayanak altın · soru kelimesi (hangisidir, kaçtır) yeşil · sayı, süre ve sınır (en az, sadece) lacivert ·
 * olumsuz (değildir) kırmızı altı çizili · olay gövdesi soluk. Dört renkten fazlası yok.
 */
const YR = { kaynak: '#8A5A12', metin: '#1F2A22', soru: '#1F6B43', olcu: '#173B6B', olumsuz: '#A93226', govde: '#5E5A4E' };

function Vurgulu({ metin, renk }: { metin: string; renk: string }) {
  return (
    <Text style={{ color: renk }}>
      {vurguBol(metin).map((x, i) =>
        x.tur ? (
          <Text key={i} style={{ color: x.tur === 'soru' ? YR.soru : YR.olcu }}>
            {x.metin}
          </Text>
        ) : (
          x.metin
        ),
      )}
    </Text>
  );
}

function YeniSoruMetni({ metin, ...rest }: AppTextProps & { metin: string }) {
  const { govdeKaynak, govde, soruKaynak, soru, sonra } = soruAyir(metin);
  if (!soru.length)
    return (
      <AppText {...rest}>
        <Vurgulu metin={soruBicimle(metin)} renk={YR.metin} />
      </AppText>
    );
  return (
    <AppText {...rest}>
      {govdeKaynak ? <Text style={{ color: YR.kaynak }}>{govdeKaynak} </Text> : null}
      {govde ? <Vurgulu metin={govde} renk={YR.govde} /> : null}
      {govdeKaynak || govde ? '\n\n' : null}
      {soruKaynak ? <Text style={{ color: YR.kaynak }}>{soruKaynak} </Text> : null}
      {soru.map((p, i) =>
        p.olumsuz ? (
          <Text key={i} style={{ color: YR.olumsuz, textDecorationLine: 'underline' }}>
            {p.metin}
          </Text>
        ) : p.bos ? (
          <Text key={i} style={{ color: YR.kaynak }}>
            {p.metin}
          </Text>
        ) : (
          <Vurgulu key={i} metin={p.metin} renk={YR.metin} />
        ),
      )}
      {sonra ? <Text style={{ color: YR.metin }}>{`\n${sonra}`}</Text> : null}
    </AppText>
  );
}
