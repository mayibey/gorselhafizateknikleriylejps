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

import { GECISLER } from '../../assets/mulakat';
import { KONULAR } from '../../assets/mulakat-sohbet';
import { Bas, R, Yazi } from '@/components/yeni-ui/ortak';
import { Dugme, Kart, Pencere } from '@/components/yeni-ui/parcalar';
import { premiumaGit } from '@/lib/mulakat-istatistik';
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
      <Dugme kucuk metin="Premium'a geç" ikon="lock-open-variant" onPress={() => premiumaGit('kilit-satiri')} />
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
          {k.hiz !== null && k.sure !== null ? (
            <Yazi boyut={13.5} renk={R.soluk}>
              Hız hesabı: {k.kelime} kelimeyi {saniye(k.sure)} içinde söyledin.{k.sure < 20 ? ' Cevap kısa olduğu için bu hız kaba bir ölçümdür; 20 saniyeden uzun cevaplarda daha doğru çıkar.' : ''}
            </Yazi>
          ) : null}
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
          ) : k.sure === null && k.uzunSusma === null ? (
            <Yazi boyut={14} renk={R.soluk}>
              Sesin ölçülemedi, bu yüzden konuşma hızı ve susma hakkında bir şey söyleyemiyoruz.
            </Yazi>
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
const tarihKisa = (t: string) => `${t.slice(8, 10)}.${t.slice(5, 7)}`;

/** Küçük ölçü kutusu: büyük rakam, altında ad. */
function GelisimOlcu({ ad, deger, renk, alt }: { ad: string; deger: string; renk?: string; alt?: string }) {
  return (
    <View style={s.olcuKutu}>
      <Yazi boyut={24} agirlik="cokKalin" renk={renk ?? R.yesilKoyu} style={s.rakam}>
        {deger}
      </Yazi>
      <Yazi boyut={12} agirlik="kalin" renk={R.soluk}>
        {ad}
      </Yazi>
      {alt ? (
        <Yazi boyut={11.5} agirlik="kalin" renk={alt.startsWith('-') ? R.altinKoyu : R.yesil}>
          {alt}
        </Yazi>
      ) : null}
    </View>
  );
}

/**
 * GELİŞİM (17 Ara, başkan: "amatör, izah etmiyor; zayıf yanlar burada olsun, tıklayınca açılsın").
 * Üstte son/ortalama/en iyi, ortada geçme çizgili puan çizelgesi, altta açılır zayıf başlıklar.
 */
export function GelisimCizelgesi({ provalar, kilitli }: { provalar: Prova[]; kilitli: boolean }) {
  // 18 Ara deneme: geçme notu sabit 70 yazılıydı; astsubaylığa ve subaylığa geçişte 60.
  const GECME = GECISLER.find((g) => g.k === provalar[0]?.gecis)?.gecme ?? 70;
  const [acik, setAcik] = useState<string | null>(null);
  if (!provalar.length) return null;
  const son10 = provalar.slice(0, 10);
  const seri = son10.slice().reverse(); // eskiden yeniye
  const sonP = provalar[0].puan;
  const onceki = provalar[1]?.puan;
  const ort = Math.round(son10.reduce((a, p) => a + p.puan, 0) / son10.length);
  const enIyi = Math.max(...son10.map((p) => p.puan));
  const toplam = new Map<string, { t: number; n: number }>();
  for (const p of son10)
    for (const [k, v] of Object.entries(p.konular ?? {})) {
      const e = toplam.get(k) ?? { t: 0, n: 0 };
      toplam.set(k, { t: e.t + v, n: e.n + 1 });
    }
  const basliklar = [...toplam.entries()].map(([k, e]) => ({ k, o: Math.round(e.t / e.n), n: e.n })).sort((a, b) => a.o - b.o);
  const zayiflar = basliklar.filter((x) => x.o < GECME).slice(0, 4);
  const sonKonusma = provalar.find((p) => typeof p.hiz === 'number');
  return (
    <Kart style={s.kart}>
      <View style={s.baslik}>
        <MaterialCommunityIcons name="chart-line" size={22} color={R.altinKoyu} />
        <Yazi boyut={16} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
          Gelişimin
        </Yazi>
        <Yazi boyut={12.5} agirlik="kalin" renk={R.soluk}>
          {provalar.length === 1 ? 'İlk mülakatın' : `Son ${seri.length} mülakat`}
        </Yazi>
      </View>
      {kilitli ? (
        <Kilit metin="Her mülakatının puanını çizelgede görür, zayıf başlıklarını tek tek açıp çalışırsın." />
      ) : (
        <>
          <View style={s.olculer}>
            <GelisimOlcu ad="Son puan" deger={String(sonP)} renk={sonP >= GECME ? R.yesil : R.altinKoyu} alt={onceki === undefined ? undefined : `${sonP - onceki >= 0 ? '+' : ''}${sonP - onceki} öncekine göre`} />
            <GelisimOlcu ad="Ortalama" deger={provalar.length > 1 ? String(ort) : '-'} />
            <GelisimOlcu ad="En iyi" deger={provalar.length > 1 ? String(enIyi) : '-'} />
          </View>
          {seri.length > 1 ? (
            <View accessibilityLabel={`Son ${seri.length} mülakat puanın: ${seri.map((p) => p.puan).join(', ')}. Geçme notu ${GECME}.`}>
              <View style={s.cizelge}>
                <View style={[s.gecmeCizgi, { bottom: `${GECME}%` }]} />
                <Yazi boyut={10.5} agirlik="kalin" renk={R.soluk} style={[s.gecmeYazi, { bottom: `${GECME}%` }]}>
                  {`geçme ${GECME}`}
                </Yazi>
                {seri.map((p, i) => (
                  <View key={`${p.tarih}-${i}`} style={s.sutun}>
                    <View style={[s.cubuk, { height: `${Math.max(3, p.puan)}%`, backgroundColor: p.puan >= GECME ? R.yesil : R.altin }]}>
                      <Yazi boyut={10.5} agirlik="cokKalin" renk={R.beyaz} style={[s.rakam, s.orta]} numberOfLines={1}>
                        {p.puan >= 18 ? p.puan : ''}
                      </Yazi>
                    </View>
                  </View>
                ))}
              </View>
              <View style={s.tarihler}>
                {seri.map((p, i) => (
                  <View key={`${p.tarih}-t${i}`} style={s.tarihKol}>
                    {p.zor ? <MaterialCommunityIcons name="fire" size={11} color={R.kirmiziKoyu} /> : null}
                    <Yazi boyut={10} renk={R.soluk} numberOfLines={1}>
                      {tarihKisa(p.tarih)}
                    </Yazi>
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <Yazi boyut={13.5} renk={R.soluk}>
              {`İlk mülakatından ${sonP} puan aldın, geçme notu ${GECME}. Bir mülakat daha yap, gelişim çizgin burada çıksın.`}
            </Yazi>
          )}
          {sonKonusma && typeof sonKonusma.hiz === 'number' ? (
            <View style={s.konusma}>
              <MaterialCommunityIcons name="microphone-outline" size={18} color={R.altinKoyu} />
              <Yazi boyut={13.5} style={s.esnek}>
                {`Son mülakatta dakikada ${sonKonusma.hiz} kelime konuştun${sonKonusma.hiz < HIZ_ALT ? ' (yavaş)' : sonKonusma.hiz > HIZ_UST ? ' (hızlı)' : ' (iyi hız)'}, ${sonKonusma.dolgu ?? 0} kez "şey, yani, ııı" dedin.`}
              </Yazi>
            </View>
          ) : null}
          {basliklar.length > 0 ? (
            <View style={s.zayifBolum}>
              <Yazi boyut={15} agirlik="cokKalin" renk={R.yesilKoyu}>
                {zayiflar.length ? 'Zayıf yanların' : 'Başlıkların'}
              </Yazi>
              {zayiflar.length === 0 ? (
                <Yazi boyut={13.5} renk={R.soluk}>
                  {`Sorulan bütün başlıklarda ortalaman ${GECME}'in üstünde.`}
                </Yazi>
              ) : null}
              {(zayiflar.length ? zayiflar : basliklar.slice(0, 3)).map((x) => {
                const konu = KONULAR.find((y) => y.k === x.k);
                const ac = acik === x.k;
                return (
                  <View key={x.k} style={s.zayifSatirKap}>
                    <Bas onPress={() => setAcik(ac ? null : x.k)} accessibilityRole="button" accessibilityState={{ expanded: ac }} accessibilityLabel={`${konuAdi(x.k)}, ortalama ${x.o}`} style={s.zayifSatir}>
                      <View style={s.esnek}>
                        <Yazi boyut={14} agirlik="cokKalin" numberOfLines={1}>
                          {konuAdi(x.k)}
                        </Yazi>
                        <View style={s.minikYol}>
                          <View style={[s.minik, { width: `${Math.max(3, x.o)}%`, backgroundColor: x.o >= GECME ? R.yesil : R.altin }]} />
                        </View>
                      </View>
                      <Yazi boyut={18} agirlik="cokKalin" renk={x.o >= GECME ? R.yesil : R.altinKoyu} style={s.rakam}>
                        {x.o}
                      </Yazi>
                      <MaterialCommunityIcons name={ac ? 'chevron-up' : 'chevron-down'} size={22} color={R.soluk} />
                    </Bas>
                    {ac ? (
                      <View style={s.zayifIc}>
                        <Yazi boyut={13} renk={R.soluk}>
                          {`${x.n} mülakatta soruldu, ortalaman ${x.o}. Bu başlıkta cevabını böyle kur:`}
                        </Yazi>
                        {(konu?.adimlar ?? []).slice(0, 3).map((a, i) => (
                          <View key={a} style={s.ogut}>
                            <Yazi boyut={13.5} agirlik="cokKalin" renk={R.altinKoyu}>
                              {`${i + 1}.`}
                            </Yazi>
                            <Yazi boyut={13.5} style={s.esnek}>
                              {a}
                            </Yazi>
                          </View>
                        ))}
                        <Dugme kucuk metin="Bu başlığı çalış" ikon="microphone" onPress={() => router.push(`/mulakat?zarf=1&konu=${x.k}`)} />
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>
          ) : null}
        </>
      )}
    </Kart>
  );
}

const KOMISYON = require('../../../assets/images/mulakat-heyet.webp');
/** Premium mülakatta olanlar (17 Ara, başkan: "premium'da neler olduğunu görebilsinler"). Yalnız gerçekten olanı yaz. */
export const PREMIUM_MULAKAT: { ikon: React.ComponentProps<typeof MaterialCommunityIcons>['name']; ad: string; metin: string }[] = [
  { ikon: 'account-voice', ad: 'Komisyon araya girer', metin: 'Her cevabından sonra komisyon bir ek soru sorar. Gerçek mülakattaki gibi ezberin değil, hazırlığın ölçülür.' },
  { ikon: 'fire', ad: 'Zor komisyon', metin: 'Kadın üye başkanlık eder. Süre kısadır, zayıf cevabın arkasından "Emin misin?", "Somut bir örnek ver" gibi baskı sorusu gelir.' },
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
          premiumaGit('sonuc-ekrani');
        }}
      />
      <Dugme tur="sade" metin="Şimdi değil" onPress={onKapat} />
    </Pencere>
  );
}

/**
 * ÜCRETSİZ MÜLAKAT SONUCU (18 Ara, başkan: "niye premium'a geçsin, sonucu cezbedecek şeyler olsun").
 * Bu mülakatta neyin kapalı kaldığını kişinin kendi sonucuna göre söyler. Yalnız gerçekten olanı yaz.
 */
export function PremiumSonucKarti({ soruSayisi, zayif, kalanHak }: { soruSayisi: number; zayif: string | null; kalanHak: number | null }) {
  const maddeler = [
    { ikon: 'account-voice' as const, metin: `Bu mülakatta ${soruSayisi} soru sordu. Premium'da komisyon gerektiğinde her sorunun arkasından ek soru sorar, mülakat gerçeği gibi uzar.` },
    { ikon: 'fire' as const, metin: 'Zor komisyonda yarbay sorar: süre kısadır, uzatırsan lafını keser, "Emin misin?" diye sıkıştırır.' },
    { ikon: 'book-open-variant' as const, metin: zayif ? `"${zayif}" sorusunun örnek cevabını ve cevabı kurma adımlarını görürsün.` : 'Her sorunun örnek cevabını ve cevabı kurma adımlarını görürsün.' },
    { ikon: 'microphone-variant' as const, metin: 'Konuşma karnende hızını, "şey, yani" sayını ve sustuğun yerleri görürsün.' },
    { ikon: 'infinity' as const, metin: 'Hak sınırı yok, istediğin kadar komisyonun karşısına geçersin.' },
  ];
  return (
    <Kart style={[s.kart, s.davet]}>
      <View style={s.baslik}>
        <MaterialCommunityIcons name="star-circle" size={24} color={R.altinKoyu} />
        <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu} style={s.esnek}>
          Gerçek mülakata premium'la hazırlan
        </Yazi>
      </View>
      <View style={s.liste}>
        {maddeler.map((x) => (
          <View key={x.ikon} style={s.satir}>
            <View style={s.ikonKap}>
              <MaterialCommunityIcons name={x.ikon} size={18} color={R.altinKoyu} />
            </View>
            <Yazi boyut={14} style={s.esnek}>
              {x.metin}
            </Yazi>
          </View>
        ))}
      </View>
      <Dugme metin="Premium'a geç" ikon="lock-open-variant" onPress={() => premiumaGit('sonuc-ekrani')} />
      {kalanHak !== null ? (
        <Yazi boyut={13} renk={R.soluk} style={s.orta}>
          {kalanHak > 0 ? `Ücretsiz mülakat hakkın: ${kalanHak}` : 'Ücretsiz mülakat hakkın bitti.'}
        </Yazi>
      ) : null}
    </Kart>
  );
}

const s = StyleSheet.create({
  kart: { gap: 12 },
  davet: { borderWidth: 1.5, borderColor: R.sariKenar, backgroundColor: R.sari },
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  rakam: { fontVariant: ['tabular-nums'] },
  baslik: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  kilit: { gap: 10 },
  kilitSatir: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  izgara: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 10 },
  olcu: { width: '50%', alignItems: 'center', gap: 2 },
  ogut: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  olculer: { flexDirection: 'row', gap: 8 },
  olcuKutu: { flex: 1, alignItems: 'center', gap: 1, paddingVertical: 10, borderRadius: 14, backgroundColor: R.sari, borderWidth: 1, borderColor: R.sariKenar },
  cizelge: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 120, paddingRight: 44, borderBottomWidth: 1, borderBottomColor: R.kenar },
  gecmeCizgi: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1.5, borderStyle: 'dashed', borderTopColor: R.yesil },
  gecmeYazi: { position: 'absolute', right: 0, marginBottom: 2 },
  sutun: { flex: 1, height: '100%', justifyContent: 'flex-end', alignItems: 'center' },
  cubuk: { width: '78%', maxWidth: 34, borderTopLeftRadius: 6, borderTopRightRadius: 6, paddingTop: 3 },
  tarihler: { flexDirection: 'row', gap: 6, paddingRight: 44, marginTop: 4 },
  tarihKol: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 1 },
  konusma: { flexDirection: 'row', gap: 8, alignItems: 'flex-start', padding: 10, borderRadius: 12, backgroundColor: R.sari },
  zayifBolum: { gap: 8, borderTopWidth: 1, borderTopColor: R.kenar, paddingTop: 12 },
  zayifSatirKap: { borderRadius: 14, borderWidth: 1, borderColor: R.kenar, overflow: 'hidden' },
  zayifSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, paddingHorizontal: 12, paddingVertical: 8 },
  minikYol: { height: 5, borderRadius: 3, backgroundColor: R.iz, marginTop: 6, overflow: 'hidden' },
  minik: { height: 5, borderRadius: 3 },
  zayifIc: { gap: 8, paddingHorizontal: 12, paddingBottom: 12 },
  pencereResim: { width: '100%', height: 120, borderRadius: 14 },
  liste: { gap: 10 },
  satir: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  ikonKap: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: R.sari },
});
