/**
 * İNTERNET KAPISI (16 Ara 2026, başkan: "uygulama internetsiz çalışmasın, her açılışta kontrol etsin").
 *
 * Kapatılan açık: aboneliği biten / iade alan / başkasının hesabıyla içeriği indiren kişi interneti kesince
 * son bilinen üyelikle süresiz devam edebiliyordu. Açılışta ve uygulama öne gelince sunucuya ulaşılamazsa
 * ekran kapanır.
 *
 * Bayrak 'internet-sart' (ozellik_kisi / ozellik_herkes). kisiselOzellikAcikMi KULLANILMAZ: o, ağ yokken
 * false döner ve önbelleğe "kapalı" yazar; interneti kesen kişi ikinci açılışta kapıyı aşardı. Burada kayıt
 * yalnız sunucu GERÇEKTEN cevap verince değişir.
 *
 * BİZİM SUNUCU ÇÖKERSE: telefonda internet var ama bize ulaşılamıyorsa, son doğrulama 24 saatten yeniyse
 * içeri alınır (parasını ödeyen kullanıcı bizim arızamız yüzünden dışarıda kalmasın).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { SUPABASE_ANON_KEY, SUPABASE_URL } from '@/constants/config';
import { ayarOku } from '@/lib/uzak-ayar';

const BAYRAK = 'internet-sart';
const BAYRAK_KEY = 'jsps.internetKapisi.kim'; // '*' = herkes, aksi hâlde kullanıcı kimliği
const SON_KEY = 'jsps.internetKapisi.son'; // son başarılı sunucu teması (ms)
const SUNUCU_PAYI_MS = 24 * 60 * 60 * 1000;

export type KapiSonuc = 'acik' | 'internet-yok' | 'sunucu-yok';

/** Son bilinen bayrak (ağsız). */
export async function internetKapisiAcikMi(uid: string): Promise<boolean> {
  try {
    const kim = await AsyncStorage.getItem(BAYRAK_KEY);
    return kim === '*' || kim === uid;
  } catch {
    return false;
  }
}

/** Bayrağı sunucudan tazeler; iki ayar da okunamadıysa kayda DOKUNMAZ. */
export async function internetKapisiTazele(uid: string): Promise<boolean> {
  try {
    const [herkes, kisi] = await Promise.all([ayarOku('ozellik_herkes'), ayarOku('ozellik_kisi')]);
    if (herkes == null || kisi == null) return internetKapisiAcikMi(uid);
    const kim = (JSON.parse(herkes) as string[]).includes(BAYRAK)
      ? '*'
      : (JSON.parse(kisi) as Record<string, string[]>)[uid]?.includes(BAYRAK)
        ? uid
        : '';
    await AsyncStorage.setItem(BAYRAK_KEY, kim);
    await AsyncStorage.setItem(SON_KEY, String(Date.now())); // ayarlar okundu = sunucuya ulaşıldı
    return kim !== '';
  } catch {
    return internetKapisiAcikMi(uid);
  }
}

async function cevapVarMi(url: string, sart: (r: Response) => Promise<boolean>, basliklar?: Record<string, string>): Promise<boolean> {
  const iptal = new AbortController();
  const t = setTimeout(() => iptal.abort(), 6000);
  try {
    return await sart(await fetch(url, { headers: basliklar, cache: 'no-store', signal: iptal.signal }));
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

// Gövdeye de bakılır: otel/kafe Wi-Fi giriş sayfası her adrese 200 döner, internet var sanılmasın.
const sunucuCevapVerdi = () =>
  cevapVarMi(`${SUPABASE_URL}/auth/v1/health`, async (r) => r.ok && (await r.text()).includes('GoTrue'), { apikey: SUPABASE_ANON_KEY });

const internetVar = () => cevapVarMi('https://connectivitycheck.gstatic.com/generate_204', async (r) => r.status === 204);

/** Son 24 saatte sunucuyla konuşulmuş mu? (İleri tarihli kayıt sayılmaz: saat geri alınmış demektir.) */
async function yakinDogrulandi(): Promise<boolean> {
  const son = Number(await AsyncStorage.getItem(SON_KEY).catch(() => null)) || 0;
  const gecen = Date.now() - son;
  return son > 0 && gecen >= 0 && gecen < SUNUCU_PAYI_MS;
}

/** Sunucuya ulaşılıyor mu? Uykudan uyanan telefon bağlantıyı geç kurar: kapatmadan önce 3 kez denenir.
 *  Sunucu asılı kalmışsa (internet var, son 24 saatte doğrulanmış) kullanıcı bekletilmez, ilk denemede girer. */
export async function kapiKontrol(): Promise<KapiSonuc> {
  let internet = false;
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise((r) => setTimeout(r, 1500));
    const sunucu = sunucuCevapVerdi();
    const ag = internetVar();
    if (await sunucu) {
      AsyncStorage.setItem(SON_KEY, String(Date.now())).catch(() => {});
      return 'acik';
    }
    internet = await ag;
    if (internet && (await yakinDogrulandi())) return 'acik';
  }
  return internet ? 'sunucu-yok' : 'internet-yok';
}
