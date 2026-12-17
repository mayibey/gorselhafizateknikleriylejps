// Mülakat cevabı değerlendirme (16 Ara 2026). Ses SAKLANMAZ: gelir, Google'a dinletilir, sonuç döner.
// Kapılar: oturum, `mulakat-dinle` bayrağı (önce yalnız ekip), kişi başı günde GUNLUK cevap.
// İstek: POST { soru, ornek, noktalar: string[], sesler: base64[], tur: 'audio/mp4' }
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

import { degerlendir } from './degerlendir.ts';

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const URL_ = Deno.env.get('SUPABASE_URL')!;
const GUNLUK = 40;
const EKIP_GUNLUK = 500;
const KAYNAK = 'mulakat-degerlendir';
/** 3 dakikalık kaydın base64 hâli: eski sürümde yaklaşık 3,8, 1.0.48'de (sıkıştırılmamış ses) 7,7 milyon harf. */
const EN_BUYUK = 8_500_000;
const TURLER = ['audio/mp4', 'audio/m4a', 'audio/aac', 'audio/mpeg', 'audio/webm', 'audio/wav'];
const yanit = (g: unknown, k = 200) => new Response(JSON.stringify(g), { status: k, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return yanit({ hata: 'POST gerekli' }, 405);
  const auth = req.headers.get('Authorization');
  if (!auth) return yanit({ hata: 'Yetkisiz' }, 401);
  const { data: { user } } = await createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } }).auth.getUser();
  if (!user) return yanit({ hata: 'Geçersiz oturum' }, 401);
  const admin = createClient(URL_, Deno.env.get('SERVICE_ROLE_KEY')!);

  const { data: ayar } = await admin.from('uygulama_ayar').select('anahtar, deger').in('anahtar', ['ozellik_kisi', 'ozellik_herkes']);
  const oku = (a: string) => {
    const d = ayar?.find((x) => x.anahtar === a)?.deger;
    try { return typeof d === 'string' ? JSON.parse(d) : d; } catch { return null; }
  };
  const herkes = oku('ozellik_herkes');
  const kisi = oku('ozellik_kisi')?.[user.id];
  const ekip = Array.isArray(kisi) && kisi.includes('mulakat-dinle');
  if (!ekip && !(Array.isArray(herkes) && herkes.includes('mulakat-dinle'))) return yanit({ hata: 'Kapalı' }, 403);
  if (!ekip) {
    const { data: pr } = await admin.rpc('premium_mi', { p_user: user.id });
    if (!pr) return yanit({ hata: 'Üyelik gerekli' }, 402);
  }

  let g: Record<string, unknown>;
  try { g = await req.json(); } catch { return yanit({ hata: 'Geçersiz gövde' }, 400); }
  const { soru, ornek, noktalar, sesler, tur } = g;
  if (typeof soru !== 'string' || typeof ornek !== 'string' || !Array.isArray(sesler) || !sesler.length || sesler.length > 20 || !sesler.every((x) => typeof x === 'string' && x) || !TURLER.includes(String(tur))) return yanit({ hata: 'Eksik bilgi' }, 400);
  if (sesler.reduce((t: number, x: string) => t + x.length, 0) > EN_BUYUK) return yanit({ hata: 'Kayıt çok uzun' }, 413);

  // Sayaç okunamazsa KAPALI davran: ücretli iş sınırsız kalmasın.
  const { count, error } = await admin.from('icerik_erisim_log').select('*', { count: 'exact', head: true }).eq('user_id', user.id).eq('kaynak', KAYNAK).gte('zaman', new Date(Date.now() - 86_400_000).toISOString());
  if (error) { console.error('sayac', error.message); return yanit({ hata: 'Şu an olmadı' }, 503); }
  // Ekip deneme yapıyor (başkan, 17 Ara): Bahattin 40'a takıldı, ekipte sınır 500.
  if ((count ?? 0) >= (ekip ? EKIP_GUNLUK : GUNLUK)) return yanit({ hata: 'Bugünlük sınır doldu' }, 429);
  const { error: yazHata } = await admin.from('icerik_erisim_log').insert({ user_id: user.id, yol: 'mulakat', kaynak: KAYNAK });
  if (yazHata) { console.error('sayac yaz', yazHata.message); return yanit({ hata: 'Şu an olmadı' }, 503); }

  try {
    const { sonuc, jeton } = await degerlendir(Deno.env.get('GEMINI_API_KEY')!, {
      soru: soru.slice(0, 1500), ornek: ornek.slice(0, 4000), sesler, tur: String(tur),
      noktalar: Array.isArray(noktalar) ? noktalar.filter((x): x is string => typeof x === 'string').slice(0, 12) : [],
    });
    console.log('jeton', JSON.stringify(jeton));
    return yanit({ sonuc });
  } catch (e) {
    console.error('degerlendir', String(e));
    return yanit({ hata: 'Şu an olmadı' }, 502);
  }
});
