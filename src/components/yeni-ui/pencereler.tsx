/**
 * YENİ AÇIK TEMA: açılır pencerelerin gövdeleri (16 Ara 2026).
 * Veri, kural ve sunucu çağrısı eski dosyalarda kalır; buraya yalnız proplarla gelir.
 * Hepsi pencere.tsx ortak kabını kullanır. Yalnız yeni temada çağrılır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type ReactNode, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ACILIS_ZEMIN, YananAnka } from '@/components/guncelleme/yanan-anka';
import { useYeniLogo } from '@/lib/yeni-logo';
import { SafeAreaView } from 'react-native-safe-area-context';

import { o } from '@/lib/ekran-olcek';

import { R, Yazi } from './ortak';
import { Cipler, Dugme, Girdi, YeniSayfa, type IkonAdi } from './parcalar';
import {
  PencereBaslik,
  PencereDugmeler,
  PencereHata,
  PencereIlerleme,
  PencereKart,
  PencereMetin,
  PencereSecenek,
  YeniPencere,
  PERDE,
} from './pencere';

type Ortak = { onizleme?: boolean };

// ───────────────────────── 21a İndirme

export function IndirSorPenceresi({ acik = true, ad, boyut, onIndir, onVazgec, onizleme }: Ortak & { acik?: boolean; ad: string; boyut: string; onIndir: () => void; onVazgec: () => void }) {
  return (
    <YeniPencere acik={acik} onKapat={onVazgec} ad="Kanun indirme" onizleme={onizleme}>
      <PencereBaslik ikon="download-outline" baslik="Bu kanun henüz indirilmedi" metin={`${ad} içeriği (görseller ve sesli anlatım, ${boyut}) telefonunda yok. İndirince kartlar anında açılır ve sesler kesilmez.`} />
      <PencereDugmeler ana={{ metin: `İndir (${boyut})`, onPress: onIndir, ikon: 'download' }} ikinci={{ metin: 'Vazgeç', onPress: onVazgec }} />
    </YeniPencere>
  );
}

export function IndirIniyorPenceresi({
  acik = true,
  hata,
  ad,
  yuzde,
  arka,
  onArka,
  onTekrar,
  onKapat,
  onizleme,
}: Ortak & { acik?: boolean; hata?: boolean; ad: string; yuzde: number; arka: boolean; onArka: () => void; onTekrar: () => void; onKapat: () => void }) {
  if (hata) {
    return (
      <YeniPencere acik={acik} onKapat={onKapat} ad="İndirme hatası" onizleme={onizleme}>
        <PencereBaslik ikon="alert-circle-outline" ikonRenk={R.kirmiziKoyu} ikonZemin={R.pembe} ikonKenar={R.kirmizi} baslik="İndirme tamamlanamadı" metin="Bağlantını kontrol edip tekrar dene." />
        <PencereDugmeler ana={{ metin: 'Tekrar dene', onPress: onTekrar, ikon: 'refresh' }} ikinci={{ metin: 'Kapat', onPress: onKapat }} />
      </YeniPencere>
    );
  }
  return (
    <YeniPencere acik={acik} onKapat={onArka} animasyonsuz ad="İndiriliyor" onizleme={onizleme}>
      <PencereBaslik baslik={ad} metin="Kart görselleri ve sesleri telefonuna iniyor." />
      <View style={s.yuzdeSatir}>
        <Yazi boyut={17} agirlik="cokKalin" renk={R.yesilKoyu}>{`%${yuzde}`}</Yazi>
      </View>
      <PencereIlerleme yuzde={yuzde} />
      <PencereMetin boyut={13}>
        {arka ? 'Başka uygulamaya geçebilirsin, indirme arka planda sürer.' : 'Uygulamadan çıkarsan indirme durur, geri dönünce kaldığı yerden devam eder.'}
      </PencereMetin>
      <PencereDugmeler ana={{ metin: 'Arka planda indir', onPress: onArka }} />
    </YeniPencere>
  );
}

// ───────────────────────── Hata bildir

export function HataBildirPenceresi({
  acik = true,
  tamam,
  kategoriler,
  kategori,
  onKategori,
  soruMetni,
  mesaj,
  onMesaj,
  hata,
  gonderiliyor,
  onGonder,
  onKapat,
  onizleme,
}: Ortak & {
  acik?: boolean;
  tamam: boolean;
  kategoriler: readonly { anahtar: string; etiket: string }[];
  kategori: string;
  onKategori: (k: string) => void;
  soruMetni: string;
  mesaj: string;
  onMesaj: (t: string) => void;
  hata: boolean;
  gonderiliyor: boolean;
  onGonder: () => void;
  onKapat: () => void;
}) {
  if (tamam) {
    return (
      <YeniPencere acik={acik} onKapat={onKapat} orta ad="Bildirim kaydedildi" onizleme={onizleme}>
        <PencereBaslik ikon="check" ikonRenk={R.yesil} ikonZemin={R.yesilAcik} ikonKenar={R.yesil} baslik="Bildirimin kaydedildi" metin="Soruyu inceleyip düzelteceğiz. Bildirdiğin için sağ ol." />
        <PencereDugmeler ana={{ metin: 'Kapat', onPress: onKapat }} />
      </YeniPencere>
    );
  }
  return (
    <YeniPencere
      acik={acik}
      onKapat={onKapat}
      ad="Hata bildir"
      onizleme={onizleme}
      sabitAlt={
        <PencereDugmeler yanyana ikinci={{ metin: 'Vazgeç', onPress: onKapat }} ana={{ metin: 'Gönder', onPress: onGonder, yukleniyor: gonderiliyor }} />
      }>
      <PencereBaslik sol baslik="Bu soruda ne sorun var?" />
      <View style={s.soruKutu}>
        <Yazi boyut={13} renk={R.soluk} numberOfLines={3}>
          {soruMetni}
        </Yazi>
      </View>
      <View style={s.secenekler}>
        {kategoriler.map((k) => (
          <PencereSecenek key={k.anahtar} ad={k.etiket} secili={kategori === k.anahtar} onPress={() => onKategori(k.anahtar)} />
        ))}
      </View>
      <Girdi placeholder="İstersen açıkla: doğrusu ne olmalı?" value={mesaj} onChangeText={onMesaj} cokSatir maxLength={600} accessibilityLabel="Açıklama" />
      {hata ? <PencereHata metin="Gönderilemedi. Bağlantını kontrol edip tekrar dene." /> : null}
    </YeniPencere>
  );
}

// ───────────────────────── 21b Sınav sonucu

export function SinavSonucuYeni({
  duzenleme,
  rutbeler,
  rutbe,
  onRutbe,
  bransAdlari,
  brans,
  onBrans,
  secim,
  onSecim,
  puanMetin,
  onPuan,
  hata,
  kaydediliyor,
  onGonder,
  onVazgec,
  onGonderKlavye,
}: {
  duzenleme: boolean;
  rutbeler: readonly { k: string; ad: string }[];
  rutbe: string | null;
  onRutbe: (k: string) => void;
  bransAdlari: readonly { k: string; ad: string }[] | null;
  brans: string | null;
  onBrans: (k: string) => void;
  secim: 'puan' | 'girmedi' | null;
  onSecim: (k: 'puan' | 'girmedi') => void;
  puanMetin: string;
  onPuan: (t: string) => void;
  hata: string | null;
  kaydediliyor: boolean;
  onGonder: () => void;
  onVazgec?: () => void;
  onGonderKlavye?: () => void;
}) {
  const [acikSecim, setAcikSecim] = useState<'rutbe' | 'brans' | null>(null);
  return (
    <YeniSayfa
      onGeri={duzenleme && !kaydediliyor ? onVazgec : undefined}
      geriOzel
      altSabit={
        <PencereDugmeler
          ana={{ metin: duzenleme ? 'Kaydet' : 'Gönder ve devam et', onPress: onGonder, yukleniyor: kaydediliyor }}
          sade={duzenleme && onVazgec ? { metin: 'Vazgeç', onPress: onVazgec, pasif: kaydediliyor } : undefined}
        />
      }>
      <View style={s.sayfaBaslik}>
        <Yazi boyut={12.5} agirlik="kalin" renk={R.altinKoyu}>
          JSPS · 10 EKİM 2026
        </Yazi>
        <Yazi boyut={24} agirlik="serif" renk={R.yesilKoyu} accessibilityRole="header">
          {duzenleme ? 'Sınav sonucunu düzenle' : 'Sınav sonucunu bizimle paylaşmak ister misin?'}
        </Yazi>
        <Yazi boyut={14.5} renk={R.soluk}>
          {duzenleme
            ? 'Yanlış girdiysen düzeltip kaydet. Önceki cevabının yerine geçer.'
            : 'Kaç aldığını paylaşırsan hazırlık içeriklerimizi buna göre geliştireceğiz. Bilgilerin yalnızca istatistik için kullanılır, adın hiçbir yerde yayınlanmaz.'}
        </Yazi>
      </View>

      <View style={s.ikiKutu}>
        <View style={s.sutun}>
          <Yazi boyut={14} agirlik="kalin">
            Rütbe
          </Yazi>
          <SecimKutuYeni ikonsuz ikon="shield-account-outline" metin={rutbeler.find((x) => x.k === rutbe)?.ad ?? 'Seç'} bos={!rutbe} onPress={() => setAcikSecim('rutbe')} />
        </View>
        <View style={s.ayrac} />
        <View style={s.sutun}>
          <Yazi boyut={14} agirlik="kalin">
            Branş
          </Yazi>
          <SecimKutuYeni ikonsuz ikon="briefcase-outline" metin={bransAdlari?.find((x) => x.k === brans)?.ad ?? (bransAdlari ? 'Seç' : 'Önce rütbe')} bos={!brans} onPress={() => bransAdlari && setAcikSecim('brans')} />
        </View>
      </View>
      <SecimYeni acik={acikSecim === 'rutbe'} baslik="Rütbe" secenekler={[...rutbeler]} deger={rutbe} onSec={(k) => { onRutbe(k); setAcikSecim(null); }} onKapat={() => setAcikSecim(null)} />
      <SecimYeni acik={acikSecim === 'brans' && !!bransAdlari} baslik="Branş" secenekler={bransAdlari ? [...bransAdlari] : []} deger={brans} onSec={(k) => { onBrans(k); setAcikSecim(null); }} onKapat={() => setAcikSecim(null)} />

      <Yazi boyut={14} agirlik="kalin">
        Sonucun
      </Yazi>
      <Cipler
        esit
        secenekler={[{ k: 'puan', ad: 'Puanımı yazayım' }, { k: 'girmedi', ad: 'Sınava girmedim' }]}
        secili={secim ?? ''}
        onSec={(k) => onSecim(k as 'puan' | 'girmedi')}
      />
      {secim === 'puan' ? (
        <Girdi
          placeholder="Örn. 59,59"
          value={puanMetin}
          onChangeText={onPuan}
          keyboardType="decimal-pad"
          maxLength={6}
          returnKeyType="done"
          onSubmitEditing={onGonderKlavye}
          accessibilityLabel="Puan"
        />
      ) : null}
      {hata ? <PencereHata metin={hata} /> : null}
    </YeniSayfa>
  );
}

// ───────────────────────── Premium

export function IndirimPenceresi({
  yuzde,
  gun,
  sa,
  dk,
  sn,
  v2,
  onAl,
  onSonra,
  onBirDahaGosterme,
  onizleme,
}: Ortak & { yuzde: number; gun: number; sa: number; dk: number; sn: number; v2: boolean; onAl: () => void; onSonra: () => void; onBirDahaGosterme: () => void }) {
  const iki = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const kutu = (deger: number, ad: string) => (
    <View style={s.sayacSar} accessible accessibilityLabel={`${deger} ${ad}`}>
      <View style={s.sayacKutu}>
        <Yazi boyut={22} agirlik="cokKalin" renk={R.yesilKoyu} style={s.rakam}>
          {iki(deger)}
        </Yazi>
      </View>
      <Yazi boyut={10.5} agirlik="kalin" renk={R.soluk}>
        {ad}
      </Yazi>
    </View>
  );
  return (
    <YeniPencere onKapat={onSonra} orta ad="İlk gün fırsatı" onizleme={onizleme}>
      <PencereBaslik ikon="ticket-percent" baslik="İlk gün fırsatın sürüyor" metin={`%${yuzde} indirimli üyelik için kalan süre`} />
      <View style={s.sayac}>
        {kutu(gun, 'GÜN')}
        {kutu(sa, 'SAAT')}
        {kutu(dk, 'DK')}
        {kutu(sn, 'SN')}
      </View>
      <PencereMetin boyut={14}>{`Yıllık ve ömür boyu üyeliği bu süre içinde %${yuzde} indirimli alabilirsin. Süre dolunca fiyat normale döner.`}</PencereMetin>
      <PencereDugmeler
        ana={{ metin: 'İndirimli al', onPress: onAl, ikon: 'flash' }}
        ikinci={{ metin: v2 ? 'Sonra hatırlat' : 'Şimdilik kapat', onPress: onSonra }}
        sade={v2 ? { metin: 'Bir daha gösterme', onPress: onBirDahaGosterme } : undefined}
      />
    </YeniPencere>
  );
}

export function KilitKartiYeni({ kanunAd, onAc }: { kanunAd?: string | null; onAc: () => void }) {
  return (
    <View style={s.kilitKart}>
      <PencereBaslik
        ikon="lock-outline"
        baslik="Bu içerik kilitli"
        metin={`${kanunAd ? `“${kanunAd}” ` : 'Bu bölüm '}premium erişim gerektiriyor. Kilidi açınca tüm kanun kartları, sesli anlatım ve deneme sınavları senin olur.`}
      />
      <Dugme metin="Kilidi aç" ikon="lock-open-variant-outline" onPress={onAc} />
      <PencereMetin boyut={12.5}>TCK ve denemesi her zaman ücretsiz.</PencereMetin>
    </View>
  );
}

// ───────────────────────── 21c Güncelleme

/** Mağazadan güncelleme (kapatılamaz). */
export function ZorunluGuncellemeYeni({ magazaAd, magazaIkon, onGuncelle, onizleme }: Ortak & { magazaAd: string; magazaIkon: IkonAdi; onGuncelle: () => void }) {
  return (
    <YeniPencere kapanmaz tamEkran orta ad="Yeni sürüm gerekli" onizleme={onizleme}>
      <PencereBaslik ikon="download" baslik="Yeni sürüm gerekli" metin={`Uygulamanın yeni bir sürümü yayınlandı. Devam edebilmek için uygulamayı güncelle.`} />
      <PencereDugmeler ana={{ metin: 'Güncelle', onPress: onGuncelle, ikon: magazaIkon }} />
      <PencereMetin boyut={12.5}>{`Güncelledikten sonra uygulamayı yeniden aç. Düğme çalışmazsa ${magazaAd} uygulamasını açıp "Mevzu JSPS" diye arat.`}</PencereMetin>
    </YeniPencere>
  );
}

/** Eski tam sayfa güncelleme ekranının yeni hâli (indiriliyor / hazır). */
export function OtaYukleniyorYeni({ hazir, basildi, onYenidenBaslat }: { hazir: boolean; basildi: boolean; onYenidenBaslat: () => void }) {
  const yeniLogo = useYeniLogo();
  return (
    <SafeAreaView style={[s.otaZemin, yeniLogo && { backgroundColor: ACILIS_ZEMIN }]} edges={['top', 'bottom', 'left', 'right']}>
      {yeniLogo ? <YananAnka genislik={190} /> : null}
      <PencereKart style={s.otaKart}>
        <View style={s.otaIc}>
          {hazir ? (
            <>
              <PencereBaslik ikon="check" ikonRenk={R.yesil} ikonZemin={R.yesilAcik} ikonKenar={R.yesil} baslik="Güncelleme hazır" metin="Yenilikleri görmek için uygulamanın yeniden başlaması gerekiyor. Verilerin ve ilerlemen olduğu gibi kalır." />
              <PencereDugmeler ana={{ metin: basildi ? 'Başlatılıyor…' : 'Yeniden başlat', onPress: onYenidenBaslat, ikon: 'restart', yukleniyor: basildi }} />
              <PencereMetin boyut={12.5}>Düğme işe yaramazsa uygulamayı tamamen kapatıp yeniden aç. Aynı sonucu verir.</PencereMetin>
            </>
          ) : (
            <>
              <ActivityIndicator size="large" color={R.altinKoyu} />
              <PencereBaslik baslik="Güncelleme indiriliyor" metin="Birkaç saniye sürecek." />
            </>
          )}
        </View>
      </PencereKart>
    </SafeAreaView>
  );
}

/** Açılış perdesi: logo + indirme çubuğu; bitince "Güncelleme tamamlandı" kartı. */
export function OtaPerdesiYeni({ hazir, yuzde, baslatiliyor, altBosluk, onOnayla }: { hazir: boolean; yuzde: number | null; baslatiliyor: boolean; altBosluk: number; onOnayla: () => void }) {
  const yeniLogo = useYeniLogo();
  return (
    <View style={[StyleSheet.absoluteFill, s.perdeKok, yeniLogo && { backgroundColor: ACILIS_ZEMIN }]}>
      {yeniLogo ? <YananAnka genislik={260} /> : <Image source={require('@/assets/images/mevzu-icon-512.png')} style={s.logo} resizeMode="contain" accessibilityIgnoresInvertColors />}
      <View style={[s.perdeAlt, { bottom: altBosluk + 40 }]}>
        <PencereIlerleme yuzde={yuzde ?? 8} />
        <Yazi boyut={15} agirlik="yari" style={s.orta}>
          {hazir ? 'Güncelleme indirildi' : `Güncelleme indiriliyor${yuzde !== null ? ` %${yuzde}` : '…'}`}
        </Yazi>
      </View>
      {hazir ? (
        <View style={[StyleSheet.absoluteFill, s.perdeOrtu]}>
          <PencereKart>
            <View style={s.otaIc} accessibilityViewIsModal>
              <PencereBaslik ikon="check" ikonRenk={R.yesil} ikonZemin={R.yesilAcik} ikonKenar={R.yesil} baslik="Güncelleme tamamlandı" metin="Yeni sürümün açılması için uygulama yeniden başlayacak." />
              <PencereDugmeler ana={{ metin: 'Onayla', onPress: onOnayla, yukleniyor: baslatiliyor }} />
            </View>
          </PencereKart>
        </View>
      ) : null}
    </View>
  );
}

// ───────────────────────── Belge ismi, e-posta doğrulama, seçiciler

export function BelgeIsimPenceresi({
  acik,
  onKapat,
  ad,
  soyad,
  onAd,
  onSoyad,
  tamAd,
  kaydediliyor,
  onOnayla,
  onizleme,
}: Ortak & { acik: boolean; onKapat: () => void; ad: string; soyad: string; onAd: (t: string) => void; onSoyad: (t: string) => void; tamAd: string; kaydediliyor: boolean; onOnayla: () => void }) {
  return (
    <YeniPencere acik={acik} onKapat={onKapat} orta ad="Belge adı" onizleme={onizleme}>
      <PencereBaslik ikon="medal-outline" baslik="Belgende adın nasıl yazılsın?" metin="Takdir Belgende görünecek. Gerçek ad ve soyadını yazabilir ya da boş bırakabilirsin." />
      <Girdi placeholder="Ad" value={ad} onChangeText={onAd} autoCapitalize="words" autoCorrect={false} maxLength={40} accessibilityLabel="Ad" />
      <Girdi placeholder="Soyad" value={soyad} onChangeText={onSoyad} autoCapitalize="words" autoCorrect={false} maxLength={40} accessibilityLabel="Soyad" />
      <PencereDugmeler ana={{ metin: tamAd ? 'Onayla' : 'Boş bırak, devam et', onPress: onOnayla, yukleniyor: kaydediliyor }} />
    </YeniPencere>
  );
}

export function DogrulamaYeni({ eposta, mesaj, mesgul, onDogruladim, onTekrar }: { eposta: string; mesaj: string | null; mesgul: boolean; onDogruladim: () => void; onTekrar: () => void }) {
  return (
    <YeniSayfa baslik="E-posta doğrulama" ortala>
      <PencereKart style={s.tamGenislik}>
        <View style={s.otaIc}>
          <PencereBaslik ikon="email-alert-outline" baslik="Önce e-postanı doğrula" metin={`${eposta} adresine bir doğrulama bağlantısı gönderdik. İçeriğe erişmek için o bağlantıya dokunman yeterli. Sonra buraya dönüp "Doğruladım"a bas.`} />
          {mesaj ? (
            <Yazi boyut={13.5} agirlik="yari" renk={R.altinKoyu} style={s.orta} accessibilityLiveRegion="polite">
              {mesaj}
            </Yazi>
          ) : null}
          <PencereDugmeler ana={{ metin: 'Doğruladım, kontrol et', onPress: onDogruladim, yukleniyor: mesgul }} ikinci={{ metin: 'E-postayı tekrar gönder', onPress: onTekrar, pasif: mesgul }} />
        </View>
      </PencereKart>
    </YeniSayfa>
  );
}

export function DogumTarihiYeni({
  acik,
  onKapat,
  onTamam,
  sutunlar,
  onizleme,
}: Ortak & {
  acik: boolean;
  onKapat: () => void;
  onTamam: () => void;
  sutunlar: { ad: string; veri: number[]; secili: number; onSec: (n: number) => void; yaz: (n: number) => string; genis: number }[];
}) {
  return (
    <YeniPencere acik={acik} onKapat={onKapat} ad="Doğum tarihi" kaydirmaz onizleme={onizleme}>
      <PencereBaslik baslik="Doğum tarihi" />
      <View style={s.kolonlar}>
        {sutunlar.map((k) => (
          <ScrollView key={k.ad} style={[s.kolon, { flex: k.genis }]} showsVerticalScrollIndicator={false} nestedScrollEnabled accessibilityLabel={k.ad}>
            {k.veri.map((n) => {
              const sec = n === k.secili;
              return (
                <Pressable key={n} onPress={() => k.onSec(n)} accessibilityRole="button" accessibilityState={{ selected: sec }} accessibilityLabel={`${k.ad} ${k.yaz(n)}`} style={[s.kolonSatir, sec && s.kolonSecili]}>
                  <Yazi boyut={15} agirlik={sec ? 'cokKalin' : 'orta'} renk={sec ? R.yesilKoyu : R.metin} numberOfLines={1}>
                    {k.yaz(n)}
                  </Yazi>
                </Pressable>
              );
            })}
          </ScrollView>
        ))}
      </View>
      <PencereDugmeler ana={{ metin: 'Tamam', onPress: onTamam }} />
    </YeniPencere>
  );
}

export function SecimYeni({
  acik,
  baslik,
  secenekler,
  deger,
  onSec,
  onKapat,
  onizleme,
}: Ortak & {
  acik: boolean;
  baslik: string;
  secenekler: { k: string; ad: string }[];
  deger: string | null;
  onSec: (k: string) => void;
  onKapat: () => void;
}) {
  return (
    <YeniPencere acik={acik} onKapat={onKapat} ad={baslik} onizleme={onizleme}>
      <PencereBaslik baslik={baslik} />
      <View style={s.secenekler}>
        {secenekler.map((x) => (
          <PencereSecenek key={x.k} ad={x.ad} secili={x.k === deger} onPress={() => onSec(x.k)} />
        ))}
      </View>
    </YeniPencere>
  );
}

/** Seçim kutusunun kapalı hâli (Girdi ile aynı görünüm). */
export function SecimKutuYeni({ ikon, metin, bos, onPress, ikonsuz }: { ikon: IkonAdi; metin: string; bos: boolean; onPress: () => void; ikonsuz?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={metin} style={s.secimKutu}>
      {ikonsuz ? null : <MaterialCommunityIcons name={ikon} size={o(20)} color={R.soluk} />}
      <Yazi boyut={15} agirlik="yari" renk={bos ? R.soluk : R.metin} numberOfLines={2} style={s.esnek}>
        {metin}
      </Yazi>
      <MaterialCommunityIcons name="chevron-down" size={o(20)} color={R.soluk} />
    </Pressable>
  );
}

/** Profil: ad, soyad (ve önizlemede telefon, doğum, cinsiyet) düzenleme penceresi. */
export function AdDuzenlePenceresi({
  acik,
  onKapat,
  onizlemeAlanlari,
  ad,
  onAd,
  soyad,
  onSoyad,
  tel,
  onTel,
  dogumMetni,
  onDogum,
  cinsiyetler,
  cinsiyet,
  onCinsiyet,
  kaydediliyor,
  onKaydet,
  baslik,
  aciklama,
  onizleme,
}: Ortak & {
  acik: boolean;
  onKapat: () => void;
  onizlemeAlanlari: boolean;
  ad: string;
  onAd: (t: string) => void;
  soyad: string;
  onSoyad: (t: string) => void;
  tel: string;
  onTel: (t: string) => void;
  dogumMetni: string;
  onDogum: () => void;
  cinsiyetler: { k: string; ad: string }[];
  cinsiyet: string | null;
  onCinsiyet: (k: string | null) => void;
  kaydediliyor: boolean;
  onKaydet: () => void;
  baslik: string;
  aciklama: string;
}) {
  return (
    <YeniPencere
      acik={acik}
      onKapat={kaydediliyor ? undefined : onKapat}
      orta
      ad={baslik}
      onizleme={onizleme}
      sabitAlt={<PencereDugmeler yanyana ikinci={{ metin: 'Vazgeç', onPress: onKapat, pasif: kaydediliyor }} ana={{ metin: 'Kaydet', onPress: onKaydet, yukleniyor: kaydediliyor }} />}>
      <PencereBaslik ikon="account-circle-outline" baslik={baslik} metin={aciklama} />
      <Girdi placeholder="Ad" value={ad} onChangeText={onAd} autoCapitalize="words" maxLength={40} editable={!kaydediliyor} accessibilityLabel="Ad" />
      <Girdi placeholder="Soyad" value={soyad} onChangeText={onSoyad} autoCapitalize="words" maxLength={40} editable={!kaydediliyor} accessibilityLabel="Soyad" />
      {onizlemeAlanlari ? (
        <>
          <Girdi placeholder="Telefon (isteğe bağlı)" value={tel} onChangeText={onTel} keyboardType="phone-pad" maxLength={20} editable={!kaydediliyor} accessibilityLabel="Telefon" />
          <SecimKutuYeni ikon="calendar-outline" metin={dogumMetni} bos={dogumMetni.includes('isteğe bağlı')} onPress={onDogum} />
          <Cipler secenekler={cinsiyetler} secili={cinsiyet ?? ''} onSec={(k) => onCinsiyet(k === cinsiyet ? null : k)} />
        </>
      ) : null}
    </YeniPencere>
  );
}

/** Deneme sayfası için: örtü rengi zemin. */
export function PerdeZemin({ children }: { children?: ReactNode }) {
  return <View style={s.perdeZemin}>{children}</View>;
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  yuzdeSatir: { flexDirection: 'row', justifyContent: 'space-between' },
  orta: { textAlign: 'center' },
  soruKutu: { padding: 12, borderRadius: 14, backgroundColor: R.krem, borderWidth: 1, borderColor: R.kenar },
  secenekler: { gap: 8 },
  sayfaBaslik: { gap: 8 },
  ikiKutu: { flexDirection: 'row', gap: 10, padding: 12, borderRadius: 18, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.kart },
  sutun: { flex: 1, gap: 8 },
  ayrac: { width: 1, backgroundColor: R.kenar },
  sayac: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  sayacSar: { alignItems: 'center', gap: 4, minWidth: 56 },
  sayacKutu: { minWidth: 56, minHeight: 52, paddingHorizontal: 8, borderRadius: 14, borderWidth: 1.5, borderColor: R.sariKenar, backgroundColor: R.beyaz, alignItems: 'center', justifyContent: 'center' },
  rakam: { fontVariant: ['tabular-nums'] },
  kilitKart: { gap: 14, padding: 20, borderRadius: 22, borderWidth: 1, borderColor: R.sariKenar, backgroundColor: R.kart },
  otaZemin: { flex: 1, backgroundColor: R.krem, alignItems: 'center', justifyContent: 'center', padding: 20 },
  otaKart: { maxWidth: 420 },
  otaIc: { padding: 20, gap: 14, alignItems: 'stretch' },
  tamGenislik: { maxWidth: undefined },
  perdeKok: { backgroundColor: R.krem, alignItems: 'center', justifyContent: 'center', zIndex: 100, elevation: 100 },
  logo: { width: 160, height: 160, borderRadius: 32 },
  anka: { width: 280, height: 280 },
  ankaKucuk: { width: 220, height: 190, alignSelf: 'center' },
  perdeAlt: { position: 'absolute', left: 32, right: 32, gap: 10 },
  perdeOrtu: { backgroundColor: PERDE, alignItems: 'center', justifyContent: 'center', padding: 20 },
  kolonlar: { flexDirection: 'row', gap: 8, height: 220 },
  kolon: { borderRadius: 14, borderWidth: 1, borderColor: R.kenar, backgroundColor: R.beyaz },
  kolonSatir: { minHeight: 44, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1.5, borderColor: 'transparent' },
  kolonSecili: { backgroundColor: R.yesilAcik, borderColor: R.yesil },
  secimKutu: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 14, borderRadius: 16, borderWidth: 1.5, borderColor: R.kenar, backgroundColor: R.kart },
  perdeZemin: { flex: 1, backgroundColor: PERDE, padding: 16, gap: 18, alignItems: 'center' },
});
