/**
 * MÜLAKAT CEVAP PUANI (16 Ara 2026, başkan: "API ücreti olmadan puanlasın"). Cihazda çalışır, cevap
 * sunucuya gitmez. Anlamı DEĞİL sözü ölçer. Bilgi sorusunda (noktalar dolu) 100 üstünden puan verir.
 * Kişisel soruda puan YOK (toplam null), yalnız geri bildirim: kelimeye bakan puan orada yanıltıyor,
 * ölçtüm, alakasız bir hikâye 63 alırken kendi örneklerimiz 33 aldı. Saf fonksiyon.
 */
export type Nokta = { ad: string; kok: string };
export type Satir = { ad: string; iyi: boolean; neden: string; /** Bilgi sorusunda bu eksik yüzünden düşen puan. */ kirpma?: number };
export type CevapPuani = { toplam: number | null; soz: string; satirlar: Satir[] };

const DOLGU = new Set(['şey', 'yani', 'işte', 'hani', 'falan', 'filan', 'ııı', 'ıı', 'eee', 'ee']);
const GEREKCE = /(çünkü|bu yüzden|bu nedenle|bundan dolayı|bu sebeple|nedeni|sebebi|sayesinde|dolayısıyla|amacıyla|([ıiuü](ğı|ği|ğu|ğü)|[dt][ıiuü]ğ[ıiuü]m|m[ae]k) için)/;
const ORNEK = /(örneğin|mesela|örnek olarak|bir gün|geçen (yıl|sene|ay|hafta))/;
/** Geçmiş zaman anlatımı (yaptım, gördüm) yaşanmış olaya işaret eder. */
const YASANMIS = /[dt][ıiuü]m$/;
const YASANMIS_DEGIL = new Set(['yardım', 'adım', 'tüm']);

const duz = (m: string) =>
  m.toLocaleLowerCase('tr').replace(/[’'`]/g, '').replace(/[^a-zçğıöşüâîû0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
const kelimeler = (m: string) => (duz(m) ? duz(m).split(' ') : []);
export const kelimeSay = (m: string) => kelimeler(m).length;
const gecer = (metin: string, kok: string) => kok.split('|').some((k) => ` ${metin} `.includes(` ${k}`));

export function cevabiPuanla(cevap: string, noktalar: Nokta[]): CevapPuani {
  const m = duz(cevap);
  const l = kelimeler(cevap);
  const n = l.length;
  const bilgi = noktalar.length > 0;
  const enAz = bilgi ? 15 : 25;
  const dolgu = l.filter((k) => DOLGU.has(k));
  const dolguOran = n ? dolgu.length / n : 0;

  const uzunlukIyi = n >= enAz && n <= 220;
  const uzunluk = { ad: 'Uzunluk', iyi: uzunlukIyi, neden: n < enAz ? `${n} kelime söyledin, kısa kaldı.` : uzunlukIyi ? `${n} kelime söyledin, uzunluğu yerinde.` : `${n} kelime söyledin, uzadı. Komisyon sözünü kesebilir.` };
  const akici = { ad: 'Akıcılık', iyi: dolguOran <= 0.04, neden: dolgu.length === 0 ? 'Dolgu sözcük kullanmadın.' : `${dolgu.length} kez dolgu sözcük kullandın: ${[...new Set(dolgu)].join(', ')}.` };

  if (bilgi) {
    const eksik = noktalar.filter((x) => !gecer(m, x.kok));
    const oran = (noktalar.length - eksik.length) / noktalar.length;
    // Puan beklenen noktalardan gelir; kısa ya da dolgulu cevap 10'ar puan düşürür.
    const satirlar: Satir[] = [
      { ad: 'Beklenen noktalar', iyi: eksik.length === 0, neden: eksik.length === 0 ? 'Beklenen noktaların hepsine değindin.' : `${noktalar.length} noktadan ${noktalar.length - eksik.length} tanesine değindin. Cevabında bunlar geçmedi: ${eksik.map((x) => x.ad).join(', ')}.` },
      { ...uzunluk, kirpma: uzunlukIyi ? undefined : 10 },
      { ...akici, kirpma: akici.iyi ? undefined : 10 },
    ];
    const toplam = Math.max(0, Math.round(oran * 100) - satirlar.reduce((x, y) => x + (y.kirpma ?? 0), 0));
    const soz = toplam >= 85 ? 'Çok iyi. Komisyonun karşısında da böyle anlat.' : toplam >= 65 ? 'İyi bir cevap, küçük eksikleri var.' : toplam >= 40 ? 'Temeli var, eksik noktaları tamamla.' : 'Bu konuya biraz daha çalış, sonra yeniden anlat.';
    return { toplam, soz, satirlar };
  }
  const gerekce = GEREKCE.test(`${m} `);
  const ornek = ORNEK.test(m) || l.some((k) => YASANMIS.test(k) && !YASANMIS_DEGIL.has(k));
  const satirlar: Satir[] = [
    { ad: 'Gerekçe', iyi: gerekce, neden: gerekce ? 'Söylediğini bir nedene bağladın.' : 'Neden böyle düşündüğünü söyle. Bir cümleni "çünkü" ile sürdür.' },
    { ad: 'Örnek', iyi: ornek, neden: ornek ? 'Yaşadığın bir olayı ya da örneği ekledin.' : 'Yaşadığın bir olayı tek cümleyle ekle.' },
    uzunluk,
    akici,
  ];
  const iyi = satirlar.filter((x) => x.iyi).length;
  return { toplam: null, satirlar, soz: iyi === 4 ? 'Cevabının yapısı sağlam.' : iyi >= 2 ? 'Cevabının yapısı iyi, eksik kalanları tamamla.' : 'Cevabını biraz daha aç.' };
}
