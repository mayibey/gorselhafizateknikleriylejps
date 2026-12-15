/**
 * YENİ AÇIK TEMA — ödeme ekranı (16 Ara 2026). Yalnız GÖRÜNÜM: fiyat, teklif, satın alma, geri yükleme
 * ve bütün kurallar `app/paywall.tsx`'te. Plan seçilir, altta tek düğmeyle alınır (dolu yeşil yalnız o).
 * Fiyat her zaman mağazadan gelen metindir; burada hesap yapılmaz, sayı uydurulmaz.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { hafifDokun } from '@/lib/dokunus';
import { o } from '@/lib/ekran-olcek';

import { Bas, R, Yazi } from './ortak';
import { Dugme, Kart, YeniSayfa, type IkonAdi } from './parcalar';

export type YeniPlan = {
  id: string;
  ad: string;
  fiyat: string;
  /** İndirim varsa üstü çizili asıl fiyat. */
  eski?: string;
  alt: string;
  /** Alttaki ana düğmenin yazısı. */
  dugme: string;
  mesgul: boolean;
  pasif: boolean;
  onAl: () => void;
};

export function YeniPaywall({
  kapsam,
  planlar,
  ilkSecili,
  sahip,
  uyarilar,
  indirim,
  aciklama,
  mesaj,
  dogrulaniyor,
  abonelikBaglantisi,
  yasal,
  onAbonelik,
  onGeriYukle,
  onKod,
  onSartlar,
  onGizlilik,
  onGeri,
}: {
  kapsam: string[];
  planlar: YeniPlan[];
  ilkSecili?: string;
  /** Üyelik varsa durumu anlatan cümle. */
  sahip?: string | null;
  uyarilar: { ikon: IkonAdi; metin: string; onPress?: () => void; eylem?: string }[];
  indirim?: string | null;
  /** Plan değişikliğinin ne yapacağını anlatan metinler. */
  aciklama: string[];
  mesaj: { tip: 'basari' | 'hata'; metin: string } | null;
  dogrulaniyor: boolean;
  abonelikBaglantisi?: string | null;
  yasal: string;
  onAbonelik: () => void;
  onGeriYukle: () => void;
  onKod: () => void;
  onSartlar: () => void;
  onGizlilik: () => void;
  onGeri: () => void;
}) {
  const [secim, setSecim] = useState(ilkSecili);
  const plan = planlar.find((x) => x.id === secim) ?? planlar.find((x) => x.id === ilkSecili) ?? planlar[0];
  const islemde = planlar.some((x) => x.mesgul);
  return (
    <YeniSayfa
      baslik="Tam Erişim"
      alt="Tek paket, uygulamadaki her şey dahil"
      onGeri={onGeri}
      geriIkon="close"
      altSabit={
        plan ? (
          <>
            {mesaj ? <Mesaj {...mesaj} /> : null}
            <Dugme metin={plan.dugme} onPress={plan.onAl} pasif={plan.pasif || dogrulaniyor} yukleniyor={plan.mesgul || dogrulaniyor} />
          </>
        ) : undefined
      }>
      {uyarilar.map((u) => (
        <View key={u.metin} style={s.uyari}>
          <MaterialCommunityIcons name={u.ikon} size={o(21)} color={R.altinKoyu} />
          <View style={s.esnek}>
            <Yazi boyut={13.5} renk={R.metin}>
              {u.metin}
            </Yazi>
            {u.eylem && u.onPress ? (
              <Yazi boyut={13.5} agirlik="kalin" renk={R.yesil} onPress={u.onPress} accessibilityRole="link" style={s.eylem}>
                {u.eylem}
              </Yazi>
            ) : null}
          </View>
        </View>
      ))}

      <Kart style={s.kapsam}>
        {kapsam.map((k) => (
          <View key={k} style={s.kapsamSatir}>
            <MaterialCommunityIcons name="check" size={o(19)} color={R.altinKoyu} />
            <Yazi boyut={14.5} agirlik="yari" style={s.esnek}>
              {k}
            </Yazi>
          </View>
        ))}
      </Kart>

      {sahip ? (
        <View style={[s.uyari, s.sahip]}>
          <MaterialCommunityIcons name="check-decagram" size={o(22)} color={R.yesil} />
          <Yazi boyut={14.5} agirlik="kalin" renk={R.yesilKoyu} style={s.esnek}>
            {sahip}
          </Yazi>
        </View>
      ) : null}

      {indirim ? (
        <View style={s.uyari}>
          <MaterialCommunityIcons name="ticket-percent-outline" size={o(21)} color={R.altinKoyu} />
          <Yazi boyut={14} agirlik="kalin" renk={R.altinKoyu} style={s.esnek}>
            {indirim}
          </Yazi>
        </View>
      ) : null}

      {planlar.length > 0 ? (
        <View style={s.planlar} accessibilityRole="radiogroup">
          {planlar.map((x) => {
            const a = x.id === plan?.id;
            return (
              <Bas
                key={x.id}
                disabled={islemde}
                onPress={() => {
                  hafifDokun();
                  setSecim(x.id);
                }}
                accessibilityRole="radio"
                accessibilityState={{ checked: a }}
                accessibilityLabel={`${x.ad}, ${x.fiyat}, ${x.alt}`}
                style={[s.plan, a && s.planSecili]}>
                <MaterialCommunityIcons name={a ? 'radiobox-marked' : 'radiobox-blank'} size={o(23)} color={a ? R.yesil : R.soluk} />
                <View style={s.esnek}>
                  <Yazi boyut={16} agirlik="cokKalin">
                    {x.ad}
                  </Yazi>
                  <Yazi boyut={12.5} renk={R.soluk}>
                    {x.alt}
                  </Yazi>
                </View>
                <View style={s.fiyat}>
                  {x.eski ? (
                    <Yazi boyut={12.5} renk={R.soluk} style={s.cizili}>
                      {x.eski}
                    </Yazi>
                  ) : null}
                  <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
                    {x.fiyat}
                  </Yazi>
                </View>
              </Bas>
            );
          })}
        </View>
      ) : null}

      {aciklama.map((m) => (
        <Yazi key={m} boyut={13} renk={R.soluk}>
          {m}
        </Yazi>
      ))}
      {abonelikBaglantisi ? (
        <Yazi boyut={13.5} agirlik="kalin" renk={R.yesil} onPress={onAbonelik} accessibilityRole="link" style={s.eylem}>
          {abonelikBaglantisi}
        </Yazi>
      ) : null}

      {!plan && mesaj ? <Mesaj {...mesaj} /> : null}
      {!plan && dogrulaniyor ? <ActivityIndicator color={R.yesil} /> : null}

      <View style={s.ikili}>
        <Dugme kucuk tur="ikinci" ikon="restore" metin="Geri yükle" onPress={onGeriYukle} pasif={dogrulaniyor} style={s.esnek} />
        <Dugme kucuk tur="ikinci" ikon="ticket-percent-outline" metin="İndirim kodu" onPress={onKod} style={s.esnek} />
      </View>

      <Yazi boyut={12} renk={R.soluk} style={s.orta}>
        {yasal}
      </Yazi>
      <View style={s.baglar}>
        <Yazi boyut={13} agirlik="kalin" renk={R.yesil} onPress={onSartlar} accessibilityRole="link" style={s.eylem}>
          Kullanım Şartları
        </Yazi>
        <Yazi boyut={13} agirlik="kalin" renk={R.yesil} onPress={onGizlilik} accessibilityRole="link" style={s.eylem}>
          Gizlilik Politikası
        </Yazi>
      </View>
    </YeniSayfa>
  );
}

function Mesaj({ tip, metin }: { tip: 'basari' | 'hata'; metin: string }) {
  const iyi = tip === 'basari';
  return (
    <View style={[s.uyari, iyi ? s.sahip : s.hata]} accessibilityLiveRegion="polite">
      <MaterialCommunityIcons name={iyi ? 'check-circle' : 'alert-circle-outline'} size={o(20)} color={iyi ? R.yesil : R.kirmiziKoyu} />
      <Yazi boyut={13.5} agirlik="yari" renk={iyi ? R.yesilKoyu : R.kirmiziKoyu} style={s.esnek}>
        {metin}
      </Yazi>
    </View>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  uyari: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: R.sariKenar,
    backgroundColor: R.sari,
  },
  sahip: { backgroundColor: R.yesilAcik, borderColor: R.yesilAcikKenar, alignItems: 'center' },
  hata: { backgroundColor: R.pembe, borderColor: R.pembeKenar, marginBottom: 8 },
  eylem: { paddingVertical: 6 },
  kapsam: { gap: 9, paddingVertical: 14 },
  kapsamSatir: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  planlar: { gap: 10 },
  plan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 66,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
  },
  planSecili: { borderColor: R.altin, backgroundColor: R.sari },
  fiyat: { alignItems: 'flex-end', maxWidth: '46%' },
  cizili: { textDecorationLine: 'line-through' },
  ikili: { flexDirection: 'row', gap: 10 },
  baglar: { flexDirection: 'row', justifyContent: 'center', gap: 24 },
});
