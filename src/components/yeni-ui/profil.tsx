/**
 * YENİ AÇIK TEMA — Profil (13 Ara 2026). Veri eski Profil ekranının künye bandıyla aynı
 * kaynaklardan gelir (profil, rütbe, branş, üyelik, useEvsafIstatistik). Sahte veri yok.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { useEvsafIstatistik } from '@/components/evsaf/karargah-tasinanlar';
import { SinavSonucSatiri } from '@/components/profil/sinav-sonuc-satiri';
import { urunBilgi } from '@/constants/urunler';
import { RESMI_BAGLANTI_YOK } from '@/constants/yasal-metin';
import { getBranches } from '@/db/database';
import { type Profil, profilGetir } from '@/lib/auth';
import { useAuth } from '@/lib/auth-context';
import { useBrans } from '@/lib/brans-context';
import { okunmamisCevapVarMi } from '@/lib/destek';
import { useRutbe } from '@/lib/rutbe-context';
import { RUTBELER } from '@/lib/rutbe-store';
import { useUyelik } from '@/lib/uyelik-context';

import { CamKart, CamSatir, EkranBaslik, Hap, HeroKart, YR, Yazi, YeniEkran } from './ortak';

export function YeniProfil() {
  const router = useRouter();
  const { kullanici } = useAuth();
  const { aktifHaklar, premium } = useUyelik();
  const { brans } = useBrans();
  const { rutbe } = useRutbe();
  const { hazirlik, streak, bekleyen } = useEvsafIstatistik();
  const [profil, setProfil] = useState<Profil | null>(null);
  const [bransAd, setBransAd] = useState<string | null>(null);
  const [destekRozet, setDestekRozet] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let iptal = false;
      if (kullanici) {
        void profilGetir().then((p) => {
          if (!iptal) setProfil(p);
        });
      } else setProfil(null);
      void getBranches()
        .then((bs) => {
          if (!iptal) setBransAd(bs.find((b) => b.slug === brans)?.ad ?? null);
        })
        .catch(() => {});
      void okunmamisCevapVarMi().then((v) => {
        if (!iptal) setDestekRozet(v);
      });
      return () => {
        iptal = true;
      };
    }, [kullanici, brans]),
  );

  const adSoyad = profil ? `${profil.ad ?? ''} ${profil.soyad ?? ''}`.trim() : '';
  const rutbeAd = RUTBELER.find((r) => r.slug === rutbe)?.ad ?? null;
  const gorev = [rutbeAd, bransAd].filter(Boolean).join(' ');
  const paket =
    aktifHaklar.length > 0
      ? ((urunBilgi(aktifHaklar[0].urun)?.ad ?? 'Tam Erişim').split(/[·–-]/)[0].trim() || 'Tam Erişim')
      : null;

  return (
    <YeniEkran>
      <EkranBaslik baslik="Profil" />
      <HeroKart>
        <View style={s.kimlik}>
          <View style={s.rozet}>
            <Image source={require('../../../assets/images/mock-arma.webp')} style={s.rozetGorsel} />
          </View>
          <View style={s.esnek}>
            <Yazi boyut={20} agirlik="serif" renk={YR.beyaz} numberOfLines={1}>
              {adSoyad || 'Hesabım'}
            </Yazi>
            {gorev ? (
              <Yazi boyut={13} agirlik="kalin" renk={YR.altinEtiket} numberOfLines={1}>
                {gorev}
              </Yazi>
            ) : null}
            {paket ? (
              <View style={s.paket}>
                <Hap metin={paket} ikon="shield-star" zemin="rgba(231,192,99,0.16)" renk={YR.altinEtiket} kenar="rgba(231,192,99,0.45)" />
              </View>
            ) : null}
          </View>
        </View>
        <View style={s.istSatir}>
          <Ist deger={`%${hazirlik ?? 0}`} etiket="İlerleme" />
          <View style={s.dikey} />
          <Ist deger={streak === null || streak === 0 ? '—' : String(streak)} etiket="Çalışma serisi" />
          <View style={s.dikey} />
          <Ist deger={String(bekleyen)} etiket="Zorlandığın kart" />
        </View>
      </HeroKart>

      <SinavSonucSatiri yeni />

      <CamKart style={s.liste}>
        {!premium ? (
          <CamSatir ikon="crown-outline" ikonRenk={YR.kehribar} baslik="Tam Erişim'e geç" onPress={() => router.push('/paywall')} />
        ) : null}
        <CamSatir ikon="target" ikonRenk={YR.kirmizi} baslik="Zorlandığın kartlar" deger={bekleyen > 0 ? String(bekleyen) : undefined} onPress={() => router.push('/zayif-mevziler')} />
        <CamSatir ikon="bell-outline" ikonRenk={YR.petrol} baslik="Duyurular" onPress={() => router.push('/duyurular')} />
        <CamSatir ikon="cog-outline" ikonRenk={YR.lacivert} baslik="Ayarlar" onPress={() => router.push('/ayarlar')} />
        <CamSatir ikon="message-alert-outline" ikonRenk={YR.indigo} baslik="Hata / Öneri Bildir" onPress={() => router.push('/geri-bildirim')} />
        <CamSatir ikon="lifebuoy" ikonRenk={YR.zumrut} baslik="Destek / Taleplerim" rozet={destekRozet} onPress={() => router.push('/destek')} />
        <CamSatir
          ikon="shield-lock-outline"
          ikonRenk={YR.metinSoluk}
          baslik="Gizlilik & Kullanım Şartları"
          son
          onPress={() => router.push({ pathname: '/yasal', params: { tip: 'gizlilik' } })}
        />
      </CamKart>
      <View style={s.not}>
        <MaterialCommunityIcons name="shield-outline" size={14} color={YR.metinSoluk} />
        <Yazi boyut={12} renk={YR.metinSoluk} style={s.esnek}>
          {RESMI_BAGLANTI_YOK}
        </Yazi>
      </View>
    </YeniEkran>
  );
}

function Ist({ deger, etiket }: { deger: string; etiket: string }) {
  return (
    <View style={s.ist}>
      <Yazi boyut={22} agirlik="cokKalin" renk={YR.altinEtiket}>
        {deger}
      </Yazi>
      <Yazi boyut={12} agirlik="yari" renk="rgba(255,255,255,0.78)" numberOfLines={1}>
        {etiket}
      </Yazi>
    </View>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  kimlik: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  rozet: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(231,192,99,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(231,192,99,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rozetGorsel: { width: 52, height: 52, resizeMode: 'contain' },
  paket: { marginTop: 6 },
  istSatir: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  ist: { flex: 1, alignItems: 'center', gap: 2 },
  dikey: { width: StyleSheet.hairlineWidth, height: 36, backgroundColor: 'rgba(255,255,255,0.2)' },
  liste: { paddingVertical: 4 },
  not: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 4 },
});
