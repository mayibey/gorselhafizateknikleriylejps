/**
 * BAYRAK DENETİMİ — `npm run bayrak:denetle`
 *
 * NEDEN VAR: 1.0.45'te tasarımın büyük kısmı kişiye özel bayrak arkasında kalmıştı;
 * yayın listesine eklenmesi UNUTULDU ve kullanıcı güncelleyince yeni tasarımı görmedi.
 * Bu betik, kodda kullanılan HER bayrağı bulur ve yayın listesinde olup olmadığını söyler.
 * Kasten kapalı tutulanlar KASITLI_KAPALI'ya yazılır; gerisi UYARI verir.
 *
 * Çıkış kodu 1 = listede olmayan (unutulmuş olabilecek) bayrak var.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = join(dirname(fileURLToPath(import.meta.url)), '..');

// Bilerek herkese AÇILMAYAN bayraklar — sebebiyle birlikte.
const KASITLI_KAPALI = {
  'mulakat-dinle': 'MÜLAKAT CEVABINI YAPAY ZEKÂYA DİNLETME (16 Ara 2026, başkan) — kullandıkça ücretli, sunucudan açılıp kapanır. Ekipte açık; 1.0.48 yayına girince ozellik_herkes (sunucu da aynı bayrağa bakar, premium ister).',
  'ios-yukseltme': 'HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'kisisel-filigran': 'HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'isim-zorunlu': 'AD SOYAD KAPISI — yalnız başkanda; herkese açma kararı verilmedi.',
  'mulakat': 'MÜLAKAT HAZIRLIK (16 Ara 2026, başkan) — geçiş türü + branş seçimi, puan formu, soru kartları, prova. ÖNCE BAŞKAN DENEYECEK; "yay" gelince ozellik_herkes. Giriş düğmeleri yalnız yeni temada, eski temaya da düğme gerekir.',
  'internet-sart': 'İNTERNET KAPISI (16 Ara 2026, başkan) — internetsiz çalışmaz, her açılışta sunucuya bakar. 16 Ara 2026 başkan "herkese açalım" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'giris-klavye': 'GİRİŞ KLAVYESİ (16 Ara 2026) — eski giriş ekranında Android klavyesi kutuyu örtmesin; başkanın "yay" onayını bekliyor, ozellik_herkes ile açılır.',
  'yatay': 'YATAY KULLANIM (16 Ara 2026, başkan) — 1.0.48 yerel parçasını ister; ÖNCE BAŞKAN DENEYECEK, "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir.',
  'yeni-logo': 'YENİ LOGO açılış/güncelleme ekranları (16 Ara 2026) — "yay" gelince ozellik_herkes dizisine eklenir.',
  'teshis': 'Mikrofon hatasının gerçek nedenini yazar; yalnız başkan, herkese AÇILMAZ.',
  'mulakat-flow': 'FLOW VİDEOLARI (18 Ara 2026): soruları albay/yarbay videosu sorar. 18 Ara 2026 başkan "yayınla" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'yeni-acik-tema': 'YENİ AÇIK TEMA (13 Ara 2026, başkan) — açık zemin, cam kartlar, renkli karolar; Ana Sayfa, Ders & Test, Oyunlar, Profil ve yüzen alt bar. YALNIZ BAŞKANIN HESABINDA; başka hiç kimse görmeyecek. Herkese açmak yalnız açık "yay" onayıyla.',
  'giris-kutular': 'GİRİŞ KUTULARI (11 Ara 2026, başkan) — ana sayfada satırlar + iki büyük kutu yerine eşit kutular (Ders & Test, Deneme, Oyun, Altın Özet, Eksik Taraması, Zorlandığın Kartlar); Mevzuat sekmesi "Ders & Test". ÖNCE BAŞKAN DENEYECEK; "yay" gelince ozellik_herkes.',
  'sade-adlar': 'SADE ADLAR (11 Ara 2026, başkan) — askerî adlar sadeleşti (Ana Sayfa, Profil, Denemeler, Zorlandığın Kartlar, Eksik Taraması, Buradan Başla, Bugünün Hedefi…), Mevzuat düğmesi "Testler · 2/12", Er Meydanı ligi gizli, ödül-ceza sicilinden ceza kalktı. ÖNCE BAŞKAN DENEYECEK; "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir.',
  'indirme-arka': 'ARKA PLANDA İNDİRME (4 Ara 2026, başkan) — kanun indirmesi başka uygulamaya geçince de sürer; iPhone telefonun kendi indiricisine sıraya verir. Yalnız başkanda; yay gelince herkese.',
  'ses-dugme': 'SES DURDUR/BAŞLAT + KALIN SARMA ÇUBUĞU (4 Ara 2026, başkan) — kart akışında Sesli Anlatım ile Madde Metni arasında yuvarlak durdur/başlat; alttaki çubuk kalın, noktalı, geçen/toplam süreli. ÖNCE BAŞKAN DENEYECEK; "yay" gelince uygulama_ayar.ozellik_herkes.',
  'indirme-v2': 'DAYANIKLI İNDİRME (4 Ara 2026, başkan: TCK indirirken HTTP 546 ile kesildi) — sunucu yoğunluğunda sabırla yeniden dener, takılan resim indirmeyi durdurmaz (sonda tekrar denenir), arka plana alınınca ön plana dönüşte devam eder. ÖNCE BAŞKAN DENEYECEK; "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir. 4 Ara 2026 başkan "gönder gitsin" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'ota-perde': 'OTA GÜNCELLEME PERDESİ (3 Ara 2026, başkan: yeniden başlat siyah ekranda kalıyor) — YÖKDİL tarzı: uygulama altta kurulu, perde üstte, yüzdeli indirme + Onayla, krem yeniden yükleme ekranı. ÖNCE BAŞKAN DENEYECEK; "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir. 4 Ara 2026 başkan "gönder gitsin" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'zayif-madde-kart': 'EVSAF ER MEYDANI ZAYIF MADDE -> KART (24 Kas 2026, başkan) — kanuna dokununca maddeler yerinde açılır, maddeye dokununca o kart açılır (eskiden yalnız uyarı kutusu vardı). ÖNCE BAŞKAN DENEYECEK; "yay" gelince ozellik_herkes dizisine eklenir.',
  'oda-nabiz': 'ODA NABZI + SORU KAYDI (24 Kas 2026, başkan) — oda maçında 10 snde bir "buradayım"; uygulamayı kapatan 45 sn sonra "ayrıldı" (0 puan), diğerlerinin sonucu hemen çıkar; her maçın soruları + işaretlenen şık er_meydani_cevap_log tablosuna yazılır. ÖNCE BAŞKAN DENEYECEK; "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir.',
  'yillik-gecis-v2': 'AYLIK→YILLIK GEÇİŞ V2 (21 Kas 2026, başkan) — Android tek geçiş modu (tam ücret + kalan gün eklenir) ve düğme üstünde iade açıklaması. ÖNCE BAŞKAN DENEYECEK (TestFlight deneme satın alma); "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir.',
  'odeme-tur-sonu':'TUR SONU ÖDEME EKRANI (17 Kas 2026, başkan) — yeni hesap uygulama turunu bitirince ödeme ekranı bir kez kendiliğinden açılır. ÖNCE BAŞKAN DENEYECEK; "yay" gelince uygulama_ayar.ozellik_herkes dizisine eklenir.',
  'indirim-hatirlat-v2': 'İNDİRİM HATIRLATMA V2 (11 Kas 2026, başkan) — uygulamada bir şey yapınca (çalışma/kart/oyun/deneme) Karargah dönüşünde çıkar; oturumda 1, arada ≥30 dk; "Bir daha gösterme". 11 Kas 2026 başkan "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'sinav-sonuc-sor': 'SINAV SONUCU KAPISI (2 Kas 2026, başkan) — açılışta 10 Ekim JSPS puanını sorar. + Evsaf "JSPS sonucum · Düzenle" satırı. 2 Kas 2026 başkan "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes).',
  'oyun-brans-kapsam': 'OYUNLARDA BRANŞ KAPSAMI (30 Eki 2026, Serkan Demirci) — oyun soruları müşterek + kendi branşıyla süzülür. 30 Eki 2026 başkan "doğrula, herkese aç" dedi (Edge headless + TS testiyle doğrulandı), HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'er-tekrar-45': 'ER MEYDANI TEKRAR OYNA 45 sn + aynı konular (29 Eki 2026, Serkan Demirci) — 29 Eki başkan "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'karargah-duyuru': 'KARARGÂH DUYURUSU (24 Eki 2026) — geri sayım yerine duyuru; metin uygulama_ayar.karargah_duyuru. 24 Eki 2026 başkan "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'ilgili-kart-uygun': 'EN UYGUN KART SEÇİMİ (16 Eki, Özge bildirimi, e7d2e97) — 24 Eki 2026 başkan "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'kitap-ara': 'KİTAPTA ARAMA (Altın Özet / PDF görüntüleyici 🔍, 4 Eki 2026, kullanıcı isteği) — 4 Eki 2026 başkan test edip "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'eksik-tarama': 'Harekât Merkezi (Röntgen/Check-up/Altın Özet) — 30 Eyl 2026 HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes), premium kapılı. Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'karma-deneme': 'Karma genel denemeler (5x100) — ÖNCE BAŞKAN KONTROL EDECEK (23 Ağu). Onay gelince yeni yayına gerek yok: uygulama_ayar.ozellik_herkes dizisine "karma-deneme" eklenir.',
  'anlik-guncelleme': '1. KADEME (deneme) — başkan + Kemalettin; 30 sn\'de bir kendiliğinden yeniler. Herkese açmak için bu bayrak DEĞİL, sunucu şalteri kullanılır: uygulama_ayar.anlik_guncelleme_herkes = 1 (nazik kip).',
  'patika-yolculuk': 'Sinematik 3B yolculuk motoru YARIM (ağaç görselleri/doku/ses eksik) — iş durduruldu, bitmeden açılmaz.',
  'ekran-goruntusu-serbest': 'EKRAN GÖRÜNTÜSÜ YASAĞI MUAFİYETİ — sadece başkan + Kemalettin. Herkese açılırsa telifli kart görsellerinin koruması TAMAMEN biter. ASLA yayın listesine ekleme.',
  'ilgili-kart-kitap': 'İLGİLİ KART / KİTAP (4 Eki 2026, Mehmet Ali: 5809 sorusunda TCK açılıyordu) — kart varsa kart, yoksa kanunun PDF kitabı. 3 Eki 2026 başkan "yay" dedi, HERKESE AÇIK: sunucudan (ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
  'oturum-koruma': 'OTURUM KORUMA (tablette kendiliğinden çıkış) — 3 Eki 2026 başkan "yay" dedi, HERKESE AÇIK: sunucudan (uygulama_ayar.ozellik_herkes). Sonraki build ile YAYIN_BAYRAKLARI listesine alınabilir.',
};

function dosyalar(dir) {
  const out = [];
  for (const ad of readdirSync(dir)) {
    const tam = join(dir, ad);
    if (statSync(tam).isDirectory()) out.push(...dosyalar(tam));
    else if (/\.tsx?$/.test(ad)) out.push(tam);
  }
  return out;
}

// Yayın listesini kaynaktan oku (tek doğruluk kaynağı: ozellik.ts)
const ozellik = readFileSync(join(kok, 'src/lib/ozellik.ts'), 'utf8');
const blok = ozellik.slice(ozellik.indexOf('const YAYIN_BAYRAKLARI'), ozellik.indexOf(']);', ozellik.indexOf('const YAYIN_BAYRAKLARI')));
const yayinda = new Set([...blok.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]));

const sb = ozellik.slice(ozellik.indexOf('const SURUM_1048'), ozellik.indexOf(']);', ozellik.indexOf('const SURUM_1048')));
const surumle = new Set([...sb.matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]));

// Kodda kullanılan bayraklar
const kullanim = new Map(); // bayrak -> kaç yerde
for (const f of dosyalar(join(kok, 'src'))) {
  if (f.endsWith(`lib${process.platform === 'win32' ? '\\' : '/'}ozellik.ts`)) continue;
  const s = readFileSync(f, 'utf8');
  for (const m of s.matchAll(/useKisiselOzellik\('([a-z0-9-]+)'\)|kisiselOzellikAcikMi\('([a-z0-9-]+)'\)/g)) {
    const ad = m[1] || m[2];
    kullanim.set(ad, (kullanim.get(ad) || 0) + 1);
  }
}

console.log('BAYRAK DENETİMİ\n');
let unutulan = 0;
for (const [ad, adet] of [...kullanim].sort((a, b) => b[1] - a[1])) {
  if (yayinda.has(ad)) { console.log(`  ✅ ${ad.padEnd(20)} herkese açık        (${adet} yerde)`); continue; }
  if (surumle.has(ad)) { console.log(`  🆕 ${ad.padEnd(20)} paketi 1.0.48+ olana surum_1048_herkes=1 ile açılır (${adet} yerde)`); continue; }
  if (KASITLI_KAPALI[ad]) { console.log(`  ⏸️  ${ad.padEnd(20)} bilerek kapalı      (${adet} yerde) — ${KASITLI_KAPALI[ad]}`); continue; }
  console.log(`  ⚠️  ${ad.padEnd(20)} YAYIN LİSTESİNDE YOK (${adet} yerde) — kullanıcı bunu GÖRMÜYOR!`);
  unutulan++;
}
console.log(`\nKullanılan bayrak: ${kullanim.size} · yayında: ${[...kullanim.keys()].filter((a) => yayinda.has(a)).length} · unutulmuş olabilecek: ${unutulan}`);
if (unutulan) {
  console.log('\nUnutulan bayrak varsa: ya src/lib/ozellik.ts YAYIN_BAYRAKLARI listesine ekle,');
  console.log('ya da bilerek kapalıysa scripts/bayrak-denetle.mjs KASITLI_KAPALI listesine sebebiyle yaz.');
  process.exit(1);
}
