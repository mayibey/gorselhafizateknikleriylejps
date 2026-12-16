/**
 * YENİ AÇIK TEMA — Şifre ekranları ve telefonla giriş (16 Ara 2026, 07-sifre A: adım göstergesi).
 * Yalnız görünüm; kod gönderme, doğrulama ve şifre kaydı kendi ekran dosyalarında kalır.
 */
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { o } from '@/lib/ekran-olcek';

import { R, Yazi } from './ortak';
import { Dugme, Girdi, Kart, YeniSayfa } from './parcalar';

/** Adım göstergesi: biten adım yeşil onay, şimdiki adım altın daire, bekleyen soluk. `bitti`: hepsi tamam. */
export function AdimCubugu({ adimlar, aktif, bitti }: { adimlar: string[]; aktif: number; bitti?: boolean }) {
  return (
    <Kart style={s.cubukKart}>
      <View
        style={s.cubuk}
        accessible
        accessibilityLabel={bitti ? 'Tüm adımlar tamamlandı' : `Adım ${aktif + 1} / ${adimlar.length}: ${adimlar[aktif]}`}>
        {adimlar.map((ad, i) => {
          const tamam = bitti || i < aktif;
          const simdi = !bitti && i === aktif;
          return (
            <View key={ad} style={s.adim}>
              <View style={s.daireSatir}>
                <View style={[s.cizgi, i === 0 && s.gizli, (tamam || simdi) && s.cizgiDolu]} />
                <View style={[s.daire, simdi && s.daireSimdi, tamam && s.daireTamam]}>
                  {tamam ? (
                    <MaterialCommunityIcons name="check" size={o(18)} color={R.beyaz} />
                  ) : (
                    <Yazi boyut={15} agirlik="cokKalin" renk={simdi ? R.beyaz : R.soluk}>
                      {i + 1}
                    </Yazi>
                  )}
                </View>
                <View style={[s.cizgi, i === adimlar.length - 1 && s.gizli, tamam && s.cizgiDolu]} />
              </View>
              <Yazi boyut={12.5} agirlik={simdi ? 'cokKalin' : 'yari'} renk={simdi || tamam ? R.yesilKoyu : R.soluk} numberOfLines={1} style={s.orta}>
                {ad}
              </Yazi>
            </View>
          );
        })}
      </View>
    </Kart>
  );
}

function HataKutu({ metin }: { metin: string | null }) {
  if (!metin) return null;
  return (
    <View style={s.hata} accessibilityRole="alert" accessibilityLiveRegion="polite">
      <MaterialCommunityIcons name="alert-circle-outline" size={o(20)} color={R.kirmiziKoyu} />
      <Yazi boyut={13.5} agirlik="yari" renk={R.kirmiziKoyu} style={s.esnek}>
        {metin}
      </Yazi>
    </View>
  );
}

const SIFRE_ADIMLARI = ['E-posta', 'Kod', 'Yeni şifre'];

export type YeniSifremiUnuttumProps = {
  adim: 'eposta' | 'kod' | 'sifre' | 'bitti';
  eposta: string;
  onEposta: (t: string) => void;
  kod: string;
  onKod: (t: string) => void;
  sifre: string;
  onSifre: (t: string) => void;
  sifreTekrar: string;
  onSifreTekrar: (t: string) => void;
  mesgul: boolean;
  hata: string | null;
  sayac: number;
  onGeri: () => void;
  onKodGonder: () => void;
  onKodDogrula: () => void;
  onSifreKaydet: () => void;
  onTekrarGonder: () => void;
  onDon: () => void;
};

export function YeniSifremiUnuttum(a: YeniSifremiUnuttumProps) {
  const no = a.adim === 'eposta' ? 0 : a.adim === 'kod' ? 1 : 2;
  const alt =
    a.adim === 'eposta' ? (
      <>
        <HataKutu metin={a.hata} />
        <Dugme metin="Kodu gönder" onPress={a.onKodGonder} yukleniyor={a.mesgul} />
      </>
    ) : a.adim === 'kod' ? (
      <>
        <HataKutu metin={a.hata} />
        <Dugme metin="Kodu doğrula" onPress={a.onKodDogrula} yukleniyor={a.mesgul} />
        <Dugme
          metin={a.sayac > 0 ? `Kodu tekrar gönder (${a.sayac} sn)` : 'Kodu tekrar gönder'}
          tur="ikinci"
          onPress={a.onTekrarGonder}
          pasif={a.sayac > 0 || a.mesgul}
        />
      </>
    ) : a.adim === 'sifre' ? (
      <>
        <HataKutu metin={a.hata} />
        <Dugme metin="Şifreyi kaydet" onPress={a.onSifreKaydet} yukleniyor={a.mesgul} />
      </>
    ) : (
      <Dugme metin="Uygulamaya dön" onPress={a.onDon} />
    );

  return (
    <YeniSayfa baslik="Şifremi Unuttum" onGeri={a.onGeri} altSabit={alt}>
      <AdimCubugu adimlar={SIFRE_ADIMLARI} aktif={no} bitti={a.adim === 'bitti'} />
      <Kart style={s.icerik}>
        {a.adim === 'eposta' ? (
          <>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              E-posta adresini yaz
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              Sorun değil. Hesabının e-posta adresini yaz, sana 6 haneli bir sıfırlama kodu gönderelim.
            </Yazi>
            <Girdi
              ikon="email-outline"
              placeholder="E-posta adresi"
              value={a.eposta}
              onChangeText={a.onEposta}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              inputMode="email"
              textContentType="emailAddress"
              autoComplete="email"
            />
          </>
        ) : a.adim === 'kod' ? (
          <>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Kodu e-postana gönderdik
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              {a.eposta.trim()} adresine bir kod gönderdik. Maildeki kodu aşağıya yaz. Gelmezse spam klasörünü
              kontrol et.
            </Yazi>
            <Girdi
              ikon="numeric"
              placeholder="Sıfırlama kodu"
              value={a.kod}
              onChangeText={a.onKod}
              keyboardType="number-pad"
              autoCorrect={false}
              textContentType="oneTimeCode"
              autoComplete="one-time-code"
              style={s.kodYazi}
            />
          </>
        ) : a.adim === 'sifre' ? (
          <>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Yeni şifreni belirle
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              Kod doğrulandı. Şimdi yeni şifreni yaz.
            </Yazi>
            <Girdi
              ikon="lock-outline"
              placeholder="Yeni şifre"
              value={a.sifre}
              onChangeText={a.onSifre}
              gizli
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="newPassword"
              autoComplete="new-password"
            />
            <Girdi
              ikon="lock-check-outline"
              placeholder="Yeni şifre (tekrar)"
              value={a.sifreTekrar}
              onChangeText={a.onSifreTekrar}
              gizli
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="newPassword"
              autoComplete="new-password"
            />
          </>
        ) : (
          <>
            <View style={s.onayDaire}>
              <MaterialCommunityIcons name="check" size={o(34)} color={R.yesil} />
            </View>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Şifren güncellendi
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              Giriş de yapıldı. Doğrudan çalışmaya devam edebilirsin.
            </Yazi>
          </>
        )}
      </Kart>
    </YeniSayfa>
  );
}

export type YeniSifreYenileProps = {
  durum: 'isleniyor' | 'form' | 'gecersiz';
  sifre: string;
  onSifre: (t: string) => void;
  tekrar: string;
  onTekrar: (t: string) => void;
  mesgul: boolean;
  hata: string | null;
  onKaydet: () => void;
  onDon: () => void;
};

export function YeniSifreYenile(a: YeniSifreYenileProps) {
  const alt =
    a.durum === 'form' ? (
      <>
        <HataKutu metin={a.hata} />
        <Dugme metin="Şifreyi kaydet" onPress={a.onKaydet} yukleniyor={a.mesgul} />
      </>
    ) : a.durum === 'gecersiz' ? (
      <Dugme metin="Giriş ekranına dön" onPress={a.onDon} />
    ) : undefined;
  return (
    <YeniSayfa baslik="Yeni Şifre" onGeri={a.onDon} altSabit={alt}>
      <Kart style={s.icerik}>
        {a.durum === 'isleniyor' ? (
          <View style={s.merkez} accessibilityLiveRegion="polite">
            <ActivityIndicator color={R.yesil} />
            <Yazi boyut={14.5} renk={R.soluk}>
              Bağlantı doğrulanıyor…
            </Yazi>
          </View>
        ) : a.durum === 'gecersiz' ? (
          <>
            <View style={s.uyariDaire}>
              <MaterialCommunityIcons name="link-variant-off" size={o(30)} color={R.kirmiziKoyu} />
            </View>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Bağlantı geçersiz
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              Bağlantı geçersiz veya süresi dolmuş. Giriş ekranından "Şifremi unuttum" ile yeni bir bağlantı iste.
            </Yazi>
          </>
        ) : (
          <>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Yeni şifreni belirle
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              En az 8 karakter olsun; içinde en az bir harf ve bir rakam bulunsun.
            </Yazi>
            <Girdi
              ikon="lock-outline"
              placeholder="Yeni şifre"
              value={a.sifre}
              onChangeText={a.onSifre}
              gizli
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="newPassword"
              autoComplete="new-password"
            />
            <Girdi
              ikon="lock-check-outline"
              placeholder="Yeni şifre (tekrar)"
              value={a.tekrar}
              onChangeText={a.onTekrar}
              gizli
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="newPassword"
              autoComplete="new-password"
            />
          </>
        )}
      </Kart>
    </YeniSayfa>
  );
}

const TELEFON_ADIMLARI = ['Numara', 'Kod'];

export type YeniTelefonGirisProps = {
  adim: 'numara' | 'kod';
  telefon: string;
  onTelefon: (t: string) => void;
  /** Kod adımında gösterilen numara (05xx biçiminde). */
  numaraGoster: string;
  kod: string;
  onKod: (t: string) => void;
  mesgul: boolean;
  hata: string | null;
  sayac: number;
  onGeri: () => void;
  onKodGonder: () => void;
  onDogrula: () => void;
  onTekrarGonder: () => void;
};

export function YeniTelefonGiris(a: YeniTelefonGirisProps) {
  const alt =
    a.adim === 'numara' ? (
      <>
        <HataKutu metin={a.hata} />
        <Dugme metin="Kodu SMS ile gönder" onPress={a.onKodGonder} yukleniyor={a.mesgul} />
      </>
    ) : (
      <>
        <HataKutu metin={a.hata} />
        <Dugme metin="Doğrula ve giriş yap" onPress={a.onDogrula} yukleniyor={a.mesgul} />
        <Dugme
          metin={a.sayac > 0 ? `Kodu tekrar gönder (${a.sayac} sn)` : 'Kodu tekrar gönder'}
          tur="ikinci"
          onPress={a.onTekrarGonder}
          pasif={a.sayac > 0 || a.mesgul}
        />
      </>
    );
  return (
    <YeniSayfa baslik="Telefon ile Giriş" onGeri={a.onGeri} altSabit={alt}>
      <AdimCubugu adimlar={TELEFON_ADIMLARI} aktif={a.adim === 'numara' ? 0 : 1} />
      <Kart style={s.icerik}>
        {a.adim === 'numara' ? (
          <>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Telefon numaranı yaz
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              SMS ile tek kullanımlık giriş kodu gönderelim. Hesabın yoksa otomatik oluşturulur.
            </Yazi>
            <Girdi
              ikon="phone-outline"
              placeholder="05xx xxx xx xx"
              value={a.telefon}
              onChangeText={a.onTelefon}
              keyboardType="phone-pad"
              autoCorrect={false}
              inputMode="tel"
              textContentType="telephoneNumber"
              autoComplete="tel"
            />
          </>
        ) : (
          <>
            <Yazi boyut={20} agirlik="cokKalin" renk={R.yesilKoyu} style={s.orta}>
              Kodu SMS ile gönderdik
            </Yazi>
            <Yazi boyut={14.5} renk={R.soluk} style={s.orta}>
              {a.numaraGoster} numarasına SMS ile bir kod gönderdik. Kodu aşağıya yaz.
            </Yazi>
            <Girdi
              ikon="numeric"
              placeholder="Doğrulama kodu"
              value={a.kod}
              onChangeText={a.onKod}
              keyboardType="number-pad"
              autoCorrect={false}
              textContentType="oneTimeCode"
              autoComplete="sms-otp"
              style={s.kodYazi}
            />
          </>
        )}
      </Kart>
    </YeniSayfa>
  );
}

const s = StyleSheet.create({
  esnek: { flex: 1 },
  orta: { textAlign: 'center' },
  cubukKart: { paddingVertical: 12 },
  cubuk: { flexDirection: 'row' },
  adim: { flex: 1, alignItems: 'center', gap: 6 },
  daireSatir: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch' },
  cizgi: { flex: 1, height: 3, borderRadius: 2, backgroundColor: R.iz },
  cizgiDolu: { backgroundColor: R.yesilKoyu },
  gizli: { opacity: 0 },
  daire: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: R.kenar,
    backgroundColor: R.kart,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daireSimdi: { backgroundColor: R.altinKoyu, borderColor: R.altinKoyu },
  daireTamam: { backgroundColor: R.yesilKoyu, borderColor: R.yesilKoyu },
  icerik: { gap: 14, paddingVertical: 20 },
  hata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: R.pembeKenar,
    backgroundColor: R.pembe,
  },
  kodYazi: { letterSpacing: 4, fontFamily: 'Inter_800ExtraBold' },
  merkez: { alignItems: 'center', gap: 10, paddingVertical: 16 },
  onayDaire: {
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: R.yesilAcik,
    borderWidth: 1.5,
    borderColor: R.yesil,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uyariDaire: {
    alignSelf: 'center',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: R.pembe,
    borderWidth: 1,
    borderColor: R.pembeKenar,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
