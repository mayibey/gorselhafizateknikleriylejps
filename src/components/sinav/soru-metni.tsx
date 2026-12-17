import { StyleSheet, Text, View } from 'react-native';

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

/**
 * soruRenk: soru sözünün rengi. Soru olumsuzsa ("hangisi yanlıştır") kırmızı, değilse ("hangileri doğrudur")
 * yeşil (başkan, 17 Ara). Öncül ve gövdede soru sözü boyanmaz: "doğru" kelimesi cevabı ele vermesin.
 */
function Vurgulu({ metin, renk, soruRenk = YR.soru }: { metin: string; renk: string; soruRenk?: string | null }) {
  return (
    <Text style={{ color: renk }}>
      {vurguBol(metin).map((x, i) =>
        x.tur === 'soru' && soruRenk === null ? (
          x.metin
        ) : x.tur ? (
          <Text key={i} style={{ color: x.tur === 'soru' ? soruRenk! : YR.olcu }}>
            {x.metin}
          </Text>
        ) : (
          x.metin
        ),
      )}
    </Text>
  );
}

/** Öncül satırı: "I. …", "II) …", "a) …". Satır başında olmalı. */
const ONCUL = /^\s*((?:I{1,3}|IV|V|VI{1,3}|IX|X)|[a-eA-E])[.)]\s+(.+)$/;

/** Metni öncül öncesi düz yazı, öncül listesi ve sonrası olarak böler. En az iki öncül yoksa bölmez. */
function onculAyir(metin: string): { once: string; onculler: { no: string; metin: string }[]; sonra: string } {
  // Bazı sorularda öncüllerin bir kısmı aynı satırda ("… yürütülür. II. e-Yazışma …"): nokta sonrası numarada satır kır.
  const satirlar = metin.replace(/([.;:!?])[ \t]+((?:I{1,3}|IV|V|VI{1,3}|IX|X)\.[ \t])/g, '$1\n$2').split('\n');
  const ilk = satirlar.findIndex((x) => ONCUL.test(x));
  if (ilk < 0) return { once: metin, onculler: [], sonra: '' };
  let son = ilk;
  while (son + 1 < satirlar.length && ONCUL.test(satirlar[son + 1])) son++;
  if (son === ilk) return { once: metin, onculler: [], sonra: '' };
  const onculler = satirlar.slice(ilk, son + 1).map((x) => {
    const m = ONCUL.exec(x)!;
    return { no: m[1], metin: m[2].trim() };
  });
  return { once: satirlar.slice(0, ilk).join('\n').trim(), onculler, sonra: satirlar.slice(son + 1).join('\n').trim() };
}

/** Öncüller yazı çorbası olmasın (başkan, 17 Ara): ayrı kutuda, numara rozetiyle, normal kalınlıkta. */
function OnculKutusu({ onculler }: { onculler: { no: string; metin: string }[] }) {
  return (
    <View style={o.kutu}>
      {onculler.map((x, i) => (
        <View key={i} style={[o.satir, i > 0 && o.cizgi]}>
          <View style={o.rozet}>
            <Text style={o.no} maxFontSizeMultiplier={1.4}>
              {x.no}
            </Text>
          </View>
          <Text style={o.metin}>
            <Vurgulu metin={x.metin} renk={YR.metin} soruRenk={null} />
          </Text>
        </View>
      ))}
    </View>
  );
}

const o = StyleSheet.create({
  sarmal: { gap: 12 },
  kutu: { backgroundColor: '#FFFBF2', borderRadius: 16, borderWidth: 1, borderColor: '#EADFC6', paddingHorizontal: 12, paddingVertical: 4 },
  satir: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 10 },
  cizgi: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#E2D6BC' },
  rozet: { minWidth: 30, height: 26, paddingHorizontal: 6, borderRadius: 13, backgroundColor: '#F3E7C1', alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  no: { fontFamily: 'Inter_800ExtraBold', fontSize: 13, color: '#173F2A' },
  metin: { flex: 1, fontFamily: 'Inter_500Medium', fontSize: 16, lineHeight: 23, color: YR.metin },
});

function YeniSoruMetni({ metin, ...rest }: AppTextProps & { metin: string }) {
  const { govdeKaynak, govde, soruKaynak, soru, sonra } = soruAyir(metin);
  const ters = soru.some((p) => p.olumsuz);
  if (!soru.length) {
    const b = onculAyir(soruBicimle(metin));
    if (!b.onculler.length)
      return (
        <AppText {...rest}>
          <Vurgulu metin={soruBicimle(metin)} renk={YR.metin} />
        </AppText>
      );
    return (
      <View style={o.sarmal}>
        {b.once ? (
          <AppText {...rest}>
            <Vurgulu metin={b.once} renk={YR.metin} />
          </AppText>
        ) : null}
        <OnculKutusu onculler={b.onculler} />
        {b.sonra ? (
          <AppText {...rest}>
            <Vurgulu metin={b.sonra} renk={YR.metin} />
          </AppText>
        ) : null}
      </View>
    );
  }
  // Öncüller kökten önce (gövdede) ya da sonra gelebilir; ikisi de ayrı kutuya alınır.
  const g = onculAyir(govde ?? '');
  const sn = onculAyir(sonra ?? '');
  const kok = (
    <AppText {...rest}>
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
          <Vurgulu key={i} metin={p.metin} renk={YR.metin} soruRenk={ters ? YR.olumsuz : YR.soru} />
        ),
      )}
      {sn.once ? <Text style={{ color: YR.metin }}>{`\n${sn.once}`}</Text> : null}
    </AppText>
  );
  if (!g.onculler.length && !sn.onculler.length)
    return (
      <AppText {...rest}>
        {govdeKaynak ? <Text style={{ color: YR.kaynak }}>{govdeKaynak} </Text> : null}
        {govde ? <Vurgulu metin={govde} renk={YR.govde} soruRenk={null} /> : null}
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
            <Vurgulu key={i} metin={p.metin} renk={YR.metin} soruRenk={ters ? YR.olumsuz : YR.soru} />
          ),
        )}
        {sonra ? <Text style={{ color: YR.metin }}>{`\n${sonra}`}</Text> : null}
      </AppText>
    );
  return (
    <View style={o.sarmal}>
      {govdeKaynak || g.once ? (
        <AppText {...rest}>
          {govdeKaynak ? <Text style={{ color: YR.kaynak }}>{govdeKaynak} </Text> : null}
          {g.once ? <Vurgulu metin={g.once} renk={YR.govde} soruRenk={null} /> : null}
        </AppText>
      ) : null}
      {g.onculler.length ? <OnculKutusu onculler={g.onculler} /> : null}
      {g.sonra ? (
        <AppText {...rest}>
          <Vurgulu metin={g.sonra} renk={YR.govde} soruRenk={null} />
        </AppText>
      ) : null}
      {kok}
      {sn.onculler.length ? <OnculKutusu onculler={sn.onculler} /> : null}
      {sn.sonra ? (
        <AppText {...rest}>
          <Vurgulu metin={sn.sonra} renk={YR.metin} />
        </AppText>
      ) : null}
    </View>
  );
}
