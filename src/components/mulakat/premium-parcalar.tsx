/**
 * PREMIUM MÜLAKAT PARÇALARI (17 Ara 2026, başkan: "premium aldığına değecek bir şeyler"):
 * konuşma karnesi ve gelişim çizelgesi. Premium olmayan bulanık bir örnek ve kilit görür.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { KONULAR } from '../../assets/mulakat-sohbet';
import { R, Yazi } from '@/components/yeni-ui/ortak';
import { Dugme, Kart, Pencere } from '@/components/yeni-ui/parcalar';
import { HIZ_ALT, HIZ_UST, karneOgut, saniye, type KonusmaKarnesi } from '@/lib/mulakat-karne';
import type { Prova } from '@/lib/mulakat-kayit';
import { bugunISO } from '@/lib/srs';

function Kilit({ metin }: { metin: string }) {
  return (
    <View style={s.kilit}>
      <View style={s.kilitSatir}>
        <MaterialCommunityIcons name="star-circle-outline" size={20} color={R.altinKoyu} />
        <Yazi boyut={14} agirlik="kalin" style={s.esnek}>
          {metin}
        </Yazi>
      </View>
      <Dugme kucuk metin="Premium'a geç" ikon="lock-open-variant" onPress={() => router.push('/paywall')} />
    </View>
  );
}

function Olcu({ ad, deger, iyi }: { ad: string; deger: string; iyi: boolean | null }) {
  return (
    <View style={s.olcu}>
      <Yazi boyut={22} agirlik="cokKalin" renk={iyi === null ? R.metin : iyi ? R.yesil : R.altinKoyu} style={s.rakam}>
        {deger}
      </Yazi>
      <Yazi boyut={12} renk={R.soluk} style={s.orta}>
        {ad}
      </Yazi>
    </View>
  );
}

export function KonusmaKarnesiKart({ k, kilitli, baslik = 'Konuşma karnesi' }: { k: KonusmaKarnesi | null | undefined; kilitli: boolean; baslik?: string }) {
  if (!k) return null;
  const ogut = karneOgut(k);
  return (
    <Kart style={s.kart}>
      <View style={s.baslik}>
        <MaterialCommunityIcons name="microphone-variant" size={22} color={R.altinKoyu} />
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
          {baslik}
        </Yazi>
      </View>
      {kilitli ? (
        <Kilit metin="Ne kadar hızlı konuştuğunu, kaç kez &quot;şey, yani, ııı&quot; dediğini ve ne kadar sustuğunu premium üyeler görür." />
      ) : (
        <>
          <View style={s.izgara}>
            <Olcu ad="konuşma süresi" deger={k.sure === null ? '-' : saniye(k.sure)} iyi={null} />
            <Olcu ad="kelime / dakika" deger={k.hiz === null ? '-' : String(k.hiz)} iyi={k.hiz === null ? null : k.hiz >= HIZ_ALT && k.hiz <= HIZ_UST} />
            <Olcu ad="dolgu sözü" deger={String(k.dolguToplam)} iyi={k.dolguToplam < 3} />
            <Olcu ad="uzun susma" deger={k.uzunSusma === null ? '-' : String(k.uzunSusma)} iyi={k.uzunSusma === null ? null : k.uzunSusma < 2} />
          </View>
          {k.dolgu.length ? (
            <Yazi boyut={13.5} renk={R.soluk}>
              Dolgu sözlerin: {k.dolgu.map((d) => `"${d.soz}" ${d.sayi} kez`).join(', ')}.
            </Yazi>
          ) : null}
          {ogut.length ? (
            ogut.map((x) => (
              <View key={x} style={s.ogut}>
                <MaterialCommunityIcons name="arrow-right-circle-outline" size={18} color={R.altinKoyu} />
                <Yazi boyut={14} style={s.esnek}>
                  {x}
                </Yazi>
              </View>
            ))
          ) : (
            <Yazi boyut={14} renk={R.yesil} agirlik="kalin">
              Akıcı ve anlaşılır bir hızla konuştun.
            </Yazi>
          )}
          <Yazi boyut={12} renk={R.soluk}>
            Rahat anlaşılan konuşma dakikada {HIZ_ALT}-{HIZ_UST} kelime arasıdır (bizim alıştırma ölçümüz). Telefon bazı &quot;ııı&quot; seslerini yazıya dökmeyebilir.
          </Yazi>
        </>
      )}
    </Kart>
  );
}

const konuAdi = (k: string) => KONULAR.find((x) => x.k === k)?.ad ?? k;

/** Son mülakat puanları çubuk çizelge + en zayıf başlık. */
export function GelisimCizelgesi({ provalar, kilitli }: { provalar: Prova[]; kilitli: boolean }) {
  if (!provalar.length) return null;
  const son = provalar.slice(0, 8).reverse();
  const toplam = new Map<string, { t: number; n: number }>();
  for (const p of provalar.slice(0, 10)) for (const [k, v] of Object.entries(p.konular ?? {})) {
    const e = toplam.get(k) ?? { t: 0, n: 0 };
    toplam.set(k, { t: e.t + v, n: e.n + 1 });
  }
  const zayif = [...toplam.entries()].map(([k, e]) => ({ k, o: Math.round(e.t / e.n) })).sort((a, b) => a.o - b.o)[0];
  const ilk = son[0].puan;
  const sonP = son[son.length - 1].puan;
  return (
    <Kart style={s.kart}>
      <View style={s.baslik}>
        <MaterialCommunityIcons name="chart-bar" size={22} color={R.altinKoyu} />
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
          Gelişimin
        </Yazi>
        {!kilitli && son.length > 1 ? (
          <Yazi boyut={13.5} agirlik="kalin" renk={sonP >= ilk ? R.yesil : R.altinKoyu}>
            {sonP >= ilk ? `+${sonP - ilk} puan` : `${sonP - ilk} puan`}
          </Yazi>
        ) : null}
      </View>
      {kilitli ? (
        <Kilit metin="Her mülakatının puanını çizelgede görür, en zayıf başlığından çalışırsın." />
      ) : (
        <>
          <View style={s.cubuklar} accessibilityLabel={`Son ${son.length} mülakat puanın: ${son.map((p) => p.puan).join(', ')}`}>
            {son.map((p, i) => (
              <View key={`${p.tarih}-${i}`} style={s.cubukKol}>
                <Yazi boyut={11.5} agirlik="kalin" style={s.rakam}>
                  {p.puan}
                </Yazi>
                <View style={s.cubukYol}>
                  <View style={[s.cubuk, { height: `${Math.max(4, p.puan)}%`, backgroundColor: p.puan >= 65 ? R.yesil : R.altin }]} />
                </View>
                <Yazi boyut={10.5} renk={R.soluk}>
                  {p.tarih.slice(8, 10)}.{p.tarih.slice(5, 7)}
                </Yazi>
              </View>
            ))}
          </View>
          {zayif ? (
            <View style={s.zayif}>
              <Yazi boyut={14} style={s.esnek}>
                En zayıf başlığın: <Yazi boyut={14} agirlik="cokKalin">{konuAdi(zayif.k)}</Yazi> (ortalama {zayif.o})
              </Yazi>
              <Dugme kucuk tur="ikinci" metin="Çalış" onPress={() => router.push(`/mulakat?zarf=1&konu=${zayif.k}`)} />
            </View>
          ) : null}
        </>
      )}
    </Kart>
  );
}

const KOMISYON = require('../../../assets/images/mulakat-komisyon.webp');
/** Premium mülakatta olanlar (17 Ara, başkan: "premium'da neler olduğunu görebilsinler"). Yalnız gerçekten olanı yaz. */
export const PREMIUM_MULAKAT: { ikon: React.ComponentProps<typeof MaterialCommunityIcons>['name']; ad: string; metin: string }[] = [
  { ikon: 'account-voice', ad: 'Komisyon araya girer', metin: 'Her cevabından sonra komisyon bir ek soru sorar. Gerçek mülakattaki gibi ezberin değil, hazırlığın ölçülür.' },
  { ikon: 'fire', ad: 'Zor komisyon', metin: 'Masadaki başka üye sorar. Süre kısadır, her cevabının arkasından "Emin misin?", "Somut bir örnek ver" gibi baskı sorusu gelir.' },
  { ikon: 'microphone-variant', ad: 'Konuşma karnesi', metin: 'Ne kadar hızlı konuştuğunu, kaç kez "şey, yani, ııı" dediğini ve ne kadar sustuğunu görürsün.' },
  { ikon: 'card-account-details-outline', ad: 'Sana özel tanıtım metni', metin: 'Rütbeni, görev yerini ve öne çıkan işini yaz; açılış cevabın sana göre hazırlansın.' },
  { ikon: 'chart-bar', ad: 'Gelişim çizelgesi', metin: 'Her mülakatının puanı çizelgede birikir, en zayıf başlığın gösterilir.' },
  { ikon: 'book-open-variant', ad: 'Bütün sorular ve en uygun cevaplar', metin: 'Her başlıktaki bütün soruların örnek cevaplarını ve cevabı kurma adımlarını görürsün.' },
  { ikon: 'infinity', ad: 'Sınırsız mülakat', metin: 'Ücretsiz deneme hakkı bitmez, istediğin kadar komisyonun karşısına geçersin.' },
];

const GOSTERILDI = 'jsps.mulakat.premium-pencere';

/** Premium olmayan, mülakat ekranına günde bir kez girince görür; "Premium'da neler var?" ile yeniden açılır. */
export function usePremiumPenceresi(kilitli: boolean, engel: boolean) {
  const [acik, setAcik] = useState(false);
  useEffect(() => {
    if (!kilitli || engel) return;
    let iptal = false;
    void AsyncStorage.getItem(GOSTERILDI).then((g) => {
      if (iptal || g === bugunISO()) return;
      setAcik(true);
      void AsyncStorage.setItem(GOSTERILDI, bugunISO());
    });
    return () => {
      iptal = true;
    };
  }, [kilitli, engel]);
  return [acik, setAcik] as const;
}

export function PremiumMulakatPenceresi({ acik, onKapat }: { acik: boolean; onKapat: () => void }) {
  return (
    <Pencere acik={acik} onKapat={onKapat} baslik="Premium mülakat">
      <Image source={KOMISYON} style={s.pencereResim} contentFit="cover" accessible={false} />
      <Yazi boyut={15} style={s.orta}>
        Komisyonun karşısına hazır çık. Premium üyelikte mülakat hazırlığında bunlar da var:
      </Yazi>
      <View style={s.liste}>
        {PREMIUM_MULAKAT.map((x) => (
          <View key={x.ad} style={s.satir}>
            <View style={s.ikonKap}>
              <MaterialCommunityIcons name={x.ikon} size={20} color={R.altinKoyu} />
            </View>
            <View style={s.esnek}>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
                {x.ad}
              </Yazi>
              <Yazi boyut={13} renk={R.soluk}>
                {x.metin}
              </Yazi>
            </View>
          </View>
        ))}
      </View>
      <Dugme
        metin="Premium'a geç"
        ikon="lock-open-variant"
        onPress={() => {
          onKapat();
          router.push('/paywall');
        }}
      />
      <Dugme tur="sade" metin="Şimdi değil" onPress={onKapat} />
    </Pencere>
  );
}

const s = StyleSheet.create({
  kart: { gap: 12 },
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  rakam: { fontVariant: ['tabular-nums'] },
  baslik: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  kilit: { gap: 10 },
  kilitSatir: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  izgara: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 10 },
  olcu: { width: '50%', alignItems: 'center', gap: 2 },
  ogut: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  cubuklar: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 130 },
  cubukKol: { flex: 1, alignItems: 'center', gap: 3, height: '100%' },
  cubukYol: { flex: 1, width: '70%', justifyContent: 'flex-end', borderRadius: 6, backgroundColor: R.kenar, overflow: 'hidden' },
  cubuk: { width: '100%', borderRadius: 6 },
  zayif: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pencereResim: { width: '100%', height: 120, borderRadius: 14 },
  liste: { gap: 10 },
  satir: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  ikonKap: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: R.sari },
});
