/**
 * KİŞİYE ÖZEL ÖZELLİK BAYRAĞI — yeni arayüz denemeleri önce YALNIZ başkanın
 * cihazında açılır (9 Ağu 2026 kararı; oyun sürümündeki --taslak/--onayla düzeninin
 * arayüz karşılığı). Herkese giden OTA'da kod UYKUDA durur; sunucudaki harita
 * kimde açacağını söyler.
 *
 * Kaynak: `uygulama_ayar.ozellik_kisi` = JSON `{ "<user_id>": ["bayrak-adi", ...] }`.
 * Kayıt yoksa/okunamazsa/oturum yoksa bayrak KAPALI — davranış bugünküyle aynı.
 * ASLA hata fırlatmaz. ayarOku kendi önbelleğini kullanır (5 dk).
 *
 * YEREL ÖNBELLEK (9 Ağu akşam, başkan: açılışta 5 sekme görünüp 4'e düşüyor):
 * sunucu cevabı her açılışta ~1 sn sürüyor ve arayüz o sırada bayraksız çiziliyordu.
 * Son bilinen değer AsyncStorage'da tutulur; hook önce onu okur (milisaniyeler),
 * sunucu cevabı gelince hem günceller hem önbelleği tazeler. Cihazda kullanıcı
 * değişirse en kötü ihtimalle tek açılışlık yanlış ön-değer olur, sunucu düzeltir.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Updates from 'expo-updates';
import { useEffect, useState } from 'react';

import { YAYIN_HERKESE } from '@/constants/config';
import { supabase } from '@/lib/supabase';
import { surumKucukMu } from '@/lib/surum';
import { ayarOku } from '@/lib/uzak-ayar';

// YAYIN: önizleme bayrakları herkese açılır (bkz. config.YAYIN_HERKESE).
//
// ⚠️ 21 AĞU 2026 — PAHALI DERS: 1.0.45'te bu listeye SADECE iki bayrak konmuştu; asıl
// tasarımı taşıyan `talim-mevzuata` (22 dosya/35 yer: gece teması, Karargâh taşınanları,
// sade Evsaf, ödeme ekranı, Talim→Mevzuat) ve `gece-er-meydani` (10 dosya/21 yer: tüm
// Er Meydanı + ana zemin) UNUTULDU. Sonuç: kullanıcı "güncelledim" deyip açtığında
// tasarımın büyük kısmını GÖRMÜYORDU. Yeni bir bayrak açılırken BU LİSTEYE eklemeyi
// unutma — kontrolü `npm run bayrak:denetle` yapar.
const YAYIN_BAYRAKLARI = new Set([
  'on-izleme',
  'patika-oyunvari',
  'talim-mevzuata',
  'gece-er-meydani',
  'patika-arka',
]);

// SÜRÜMLE AÇILACAKLAR (16 Ara 2026). Başkan gece kararı: "yeni temayı ve özellikleri herkese açma, bayraklar
// şimdiki gibi yalnız belirli hesaplarda kalsın". Bu yüzden paketle KENDİLİĞİNDEN açılmaz; herkese açmak için
// `uygulama_ayar.surum_1048_herkes` = "1" yazılır (yeni paket gerekmez, 1.0.48'den eski paketleri etkilemez).
// Paketin sürümü runtimeVersion'dan okunur: expoConfig.version OTA ile değiştiği için kullanılmaz.
const SURUM_1048 = new Set(['yeni-acik-tema', 'sade-adlar', 'giris-kutular', 'giris-klavye', 'yeni-logo', 'yatay', 'mulakat']);
const PAKET_1048 = !!Updates.runtimeVersion && surumKucukMu('1.0.47', Updates.runtimeVersion);

// SUNUCUDAN AÇILANLAR (21 Ağu): bundan sonra bir özelliği herkese açmak için YENİ BUILD
// GEREKMESİN diye. `uygulama_ayar.ozellik_herkes` = JSON dizi ["bayrak-adi", ...].
// Gömülü liste TABANDIR (eşzamanlı, titremesiz); sunucu listesi yalnız ÜSTÜNE EKLER,
// hiçbir şeyi kapatmaz → sunucu erişilemese bile bugünkü davranış aynen sürer.
let sunucuListe: Set<string> | null = null;
async function sunucudaAcikMi(ad: string): Promise<boolean> {
  try {
    if (sunucuListe) return sunucuListe.has(ad);
    const ham = (await ayarOku('ozellik_herkes'))?.trim();
    if (ham == null) return false; // okunamadı (bağlantı): boş listeyi saklama, sonraki sorguda yeniden dene
    const dizi = ham ? (JSON.parse(ham) as string[]) : [];
    sunucuListe = new Set(Array.isArray(dizi) ? dizi : []);
    return sunucuListe.has(ad);
  } catch {
    return false;
  }
}

/** Sunucuya sormadan, ilk karede bilinen açık bayrak (gömülü liste). */
export const yayindaAcik = (ad: string) => YAYIN_HERKESE && YAYIN_BAYRAKLARI.has(ad);

const ONBELLEK_ONEK = 'ozellik-kisi:';

// EŞZAMANLI bellek önbelleği (10 Ağu: Ödül-Ceza açılınca kırmızı kart bir kare
// parlayıp sönüyordu). Sebep: her useKisiselOzellik false başlayıp async'te true'ya
// dönüyor → bayraksız ilk kare çiziliyor. Oturum içinde bir kez çözüldükten sonra
// SONRAKİ her bileşen ilk karede doğru değerle başlar; titreme biter.
const bellekHarita = new Map<string, boolean>();

/** Bu oturumda son bilinen değer; sunucuya gitmez (her metinde çağrılabilecek kadar ucuz). */
export function ozellikBellekte(ad: string): boolean {
  return yayindaAcik(ad) || (bellekHarita.get(ad) ?? false);
}

export async function kisiselOzellikAcikMi(ad: string): Promise<boolean> {
  if (yayindaAcik(ad)) return true; // YAYIN: herkese açık (gömülü liste)
  if (await sunucudaAcikMi(ad)) return true; // YAYIN: sunucudan açılmış (build gerekmez)
  if (PAKET_1048 && SURUM_1048.has(ad) && (await ayarOku('surum_1048_herkes'))?.trim() === '1') return true;
  try {
    if (!supabase) return false;
    const ham = (await ayarOku('ozellik_kisi'))?.trim();
    if (!ham) return false;
    const harita = JSON.parse(ham) as Record<string, string[]>;
    const { data } = await supabase.auth.getUser();
    const uid = data.user?.id;
    if (!uid) return false;
    const liste = harita[uid];
    return Array.isArray(liste) && liste.includes(ad);
  } catch {
    return false;
  }
}

/** Bileşen içinden: bayrak açık mı? İlk çizimde son bilinen değer (oturum belleği →
 *  titreme yok), arkada AsyncStorage + sunucu ile tazelenir. */
export function useKisiselOzellik(ad: string): boolean {
  // YAYIN: herkese açık bayraklar sunucu beklemeden İLK KAREDE true (bkz. yayindaAcik).
  const zorla = yayindaAcik(ad);
  // Oturumda daha önce çözüldüyse İLK KARE doğru değerle başlar (bayraksız kare = titreme).
  const [acik, setAcik] = useState(() => zorla || (bellekHarita.get(ad) ?? false));
  useEffect(() => {
    let yasiyor = true;
    let sunucuGeldi = false;
    // 1) Yerel önbellek — sunucudan önce yetişir; sunucu cevabı geldiyse artık dokunmaz.
    AsyncStorage.getItem(ONBELLEK_ONEK + ad)
      .then((v) => {
        if (v === '1' || v === '0') {
          if (!sunucuGeldi) bellekHarita.set(ad, v === '1');
          if (yasiyor && !sunucuGeldi && v === '1') setAcik(true);
        }
      })
      .catch(() => {});
    // 2) Sunucu — kesin değer; iki önbelleği de tazele.
    void kisiselOzellikAcikMi(ad).then((v) => {
      sunucuGeldi = true;
      bellekHarita.set(ad, v);
      if (yasiyor) setAcik(v);
      AsyncStorage.setItem(ONBELLEK_ONEK + ad, v ? '1' : '0').catch(() => {});
    });
    return () => {
      yasiyor = false;
    };
  }, [ad]);
  return zorla || acik;
}
