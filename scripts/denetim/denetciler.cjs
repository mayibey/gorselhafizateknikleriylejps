/**
 * DENETÇİLER. Her biri: { id, ad, bak(c) -> {bakilan, sorun[]}, boz(c) -> bozulmuş c }.
 *  - bakilan: kaç şeye bakıldı (0 ise denetçi boş çalışmış demektir, üst denetçi hata verir).
 *  - boz: bilerek hata sokar; denetçi bunu yakalamazsa üst denetçi "kör denetçi" der.
 * Yeni denetçi eklerken `boz` yazmak ZORUNLU.
 */
const { readFileSync, readdirSync, existsSync, statSync } = require('node:fs');
const { join } = require('node:path');
const { kok, al } = require('./yukle.cjs');
const oku = (y) => readFileSync(join(kok, y), 'utf8');
const agac = (d) => readdirSync(join(kok, d)).flatMap((a) => (statSync(join(kok, d, a)).isDirectory() ? agac(`${d}/${a}`) : [`${d}/${a}`]));

/** Denetçilerin baktığı ortak veri; bir kez kurulur, `boz` üstünde kopya değiştirir. */
async function hazirla() {
  const S = al('lib/sinav.ts');
  const WEB = al('db/database.web.ts');
  const SEED = al('db/seed.ts');
  const banka = al('assets/kart-sorulari.ts').KART_SORULARI;
  const kart = await WEB.getAllCards();
  const bd = al('assets/genel-denemeler-brans-diger.ts').GENEL_DENEMELER_BRANS_DIGER;
  const kb = al('assets/genel-denemeler-karma-brans.ts').GENEL_DENEMELER_KARMA_BRANS;
  const takim = [
    ['müşterek'], ['karma', 'karma'], ['jandarma branş', 'brans', 'jandarma'], ['premium', 'premium'],
    ...Object.keys(bd).map((b) => [`${b} branş`, 'brans', b]), ...Object.keys(kb).map((b) => [`${b} karma`, 'karmab', b]),
  ];
  const denemeler = takim.flatMap(([ad, blok, brans]) =>
    S.genelDenemeler(blok, brans).map((d) => ({ ad: `${ad} ${d.no}`, blok, brans, no: d.no, sorular: S.getGenelDenemeSorulari(d.no, blok, brans) })));
  const ekranlar = agac('src/app').concat(agac('src/components')).filter((y) => /\.tsx?$/.test(y));
  return {
    S, SEED, banka, kart, denemeler, bd, kb,
    laws: SEED.SEED_LAWS,
    duello: al('assets/duello-sorulari.ts').DUELLO_SORULARI,
    konular: al('assets/konular.ts').GENEL_KONU_LISTESI,
    kongre: al('assets/konu-kongreler.ts'),
    gorselYol: al('assets/kart-gorselleri.ts').KART_GORSEL_YOLLARI,
    sesYol: al('assets/kart-sesleri.ts').KART_SES_YOLLARI,
    sesBoyut: al('assets/ses-boyutlari.ts').SES_BOYUT,
    sayi: al('assets/kart-soru-sayilari.ts').KART_SORU_SAYILARI,
    emirSayi: al('assets/emir-madde-kapsam.ts').EMIR_SORU_SAYILARI,
    sohbet: al('assets/mulakat-sohbet.ts'),
    mulSes: al('assets/mulakat-sesleri.ts').MULAKAT_SESLERI,
    mulVideo: al('assets/mulakat-videolari.ts').MULAKAT_VIDEOLARI,
    metin: new Map(ekranlar.map((y) => [y, oku(y)])),
    db: { web: 'db/database.web.ts', native: 'db/database.native.ts' },
    srs: al('lib/srs.ts'), perf: al('lib/performans.ts'),
  };
}
const klon = (x) => structuredClone(x);
const tumSorular = (c) => [
  ...Object.entries(c.banka).flatMap(([k, l]) => l.map((q) => ({ q, yer: `banka ${k}`, law: +k }))),
  ...c.duello.map((q) => ({ q, yer: 'düello', law: q.kanun })),
  ...c.denemeler.filter((d) => !d.blok || d.blok === 'karma' || d.blok === 'premium' || d.brans === 'jandarma').flatMap((d) => d.sorular.map((q) => ({ q, yer: d.ad, law: q.lawId }))),
  ...c.konular.flatMap((k) => k.sorular.map((q) => ({ q, yer: `konu ${k.kod}` }))),
];

const D = [];
const ekle = (d) => D.push(d);

ekle({
  id: 'soru-bicim', ad: 'Her sorunun şıkları, doğru cevabı, açıklaması sağlam mı',
  bak(c) {
    const l = tumSorular(c), sorun = [];
    for (const { q, yer } of l) {
      const ek = (m) => sorun.push(`${yer} ${q.id}: ${m}`);
      if (!q.soru?.trim()) ek('soru metni boş');
      if (q.siklar.length !== 5 && q.siklar.length !== 2) ek(`${q.siklar.length} şık var`);
      if (!(q.dogru >= 0 && q.dogru < q.siklar.length)) ek('doğru cevap şıkların dışında');
      if (q.siklar.some((s) => !String(s).trim())) ek('boş şık');
      if (new Set(q.siklar.map((s) => String(s).trim().toLocaleLowerCase('tr'))).size !== q.siklar.length) ek('aynı şık iki kez');
      if (!q.aciklama?.trim()) ek('açıklama boş');
      if (/undefined|\[object|\bNaN\b|�/.test(q.soru + q.siklar.join() + q.aciklama)) ek('bozuk metin');
    }
    return { bakilan: l.length, sorun };
  },
  boz(c) { const banka = { ...c.banka, 1: klon(c.banka[1]) }; banka[1][3].dogru = 9; banka[1][5].siklar[1] = banka[1][5].siklar[0]; return { ...c, banka }; },
});

ekle({
  id: 'soru-kimlik', ad: 'Soru numaraları tek mi, kanunu var mı, künyesi kanunuyla aynı mı',
  bak(c) {
    const ad = new Map(c.laws.map((l) => [l.id, l.ad])), gor = new Map(), sorun = []; let n = 0;
    for (const [k, l] of Object.entries(c.banka)) for (const q of l) {
      n++;
      if (!ad.has(+k)) sorun.push(`${q.id}: ${k} numaralı kanun listede yok`);
      if (gor.has(q.id)) sorun.push(`${q.id}: iki kez geçiyor (${gor.get(q.id)} ve ${k})`);
      gor.set(q.id, k);
      const no = ad.get(+k)?.match(/^(\d{3,4}) sayılı/)?.[1], kn = /^\s*(\d{3,4})\b/.exec(q.kaynak)?.[1];
      if (no && kn && no !== kn) sorun.push(`${q.id}: ${no} bankasında ama künyesi "${q.kaynak}"`);
    }
    for (const q of c.duello) { n++; if (!ad.has(q.kanun)) sorun.push(`düello ${q.id}: kanunu yok`); else if (gor.has(q.id) && +gor.get(q.id) !== q.kanun) sorun.push(`düello ${q.id}: bankada ${gor.get(q.id)}, düelloda ${q.kanun}`); }
    return { bakilan: n, sorun };
  },
  boz(c) { const banka = { ...c.banka }; banka[6] = [klon(c.banka[1][0]), ...c.banka[6]]; return { ...c, banka }; },
});

ekle({
  id: 'soru-kart', ad: 'Denemedeki her soru doğru kanunun doğru maddesine gidiyor mu',
  bak(c) {
    const ger = new Map(); for (const [k, l] of Object.entries(c.banka)) for (const q of l) ger.set(q.id, +k);
    const kartlar = new Map(); for (const k of c.kart) (kartlar.get(k.law_id) ?? kartlar.set(k.law_id, []).get(k.law_id)).push(k);
    const kartOf = new Map(c.kart.map((k) => [k.id, k])), kanunlar = new Set(c.laws.map((l) => l.id)), sorun = []; let n = 0;
    for (const d of c.denemeler) for (const q of d.sorular) {
      n++;
      if (q.lawId == null) { sorun.push(`${d.ad} ${q.id}: soru kanununu taşımıyor`); continue; }
      if (!kanunlar.has(q.lawId)) sorun.push(`${d.ad} ${q.id}: bilinmeyen kanun ${q.lawId}`);
      if (ger.has(q.id) && ger.get(q.id) !== q.lawId) sorun.push(`${d.ad} ${q.id}: bankada ${ger.get(q.id)}, denemede ${q.lawId}`);
      const h = c.S.kaynakMaddeAnahtarlari(q.kaynak ?? '');
      for (const id of c.S.eslesenKartIdleri(q.kaynak ?? '', kartlar.get(q.lawId) ?? [])) {
        const k = kartOf.get(id);
        if (k.law_id !== q.lawId || !h.some((x) => c.S.kartMaddeAnahtarlari(k).has(x))) sorun.push(`${d.ad} ${q.id}: ${q.kaynak} → ${k.madde_no}`);
      }
    }
    return { bakilan: n, sorun };
  },
  boz(c) { const denemeler = [...c.denemeler]; const i = denemeler.findIndex((d) => d.brans === 'mebs'); denemeler[i] = { ...denemeler[i], sorular: denemeler[i].sorular.map(({ lawId, ...q }) => q) }; return { ...c, denemeler }; },
});

ekle({
  id: 'madde-anahtar', ad: 'Ek, geçici ve harfli maddeler aynı numaralı maddeyle karışmıyor',
  bak(c) {
    const ornek = [
      ['5237 m.1/1', '1'], ['5237 m.21-22', '21,22'], ['6136 Ek m.4', 'E4'], ['2803 Ek Madde 14/b', 'E14'], ['1774 Geçici m.4', 'G4'], ['6136 m.Ek 1/4', 'E1'],
      ['2803 m.13/A', '13/A'], ['5326 m.43/B-1', '43/B'], ['5442 m.11/D', '11'], ['1380 m.3, m.34, Ek Madde 3', '3,34,E3'], ['m.11/a-1, m.11/a-3', '11'], ['1774 Ek3', 'E3'],
    ];
    const sorun = ornek.filter(([k, b]) => c.S.kaynakMaddeAnahtarlari(k).sort().join() !== b.split(',').sort().join()).map(([k, b]) => `"${k}" → ${c.S.kaynakMaddeAnahtarlari(k)} (beklenen ${b})`);
    for (const [bekle, kanun, kaynak] of [['m.Ek 3', 2, '2803 Ek Madde 3'], ['m.43/A', 6, '5326 m.43/A'], ['m.Ek 7', 40, '2559 Ek m.7']]) {
      const ids = c.S.eslesenKartIdleri(kaynak, c.kart.filter((k) => k.law_id === kanun));
      if (!ids.length || ids.some((i) => !c.kart.find((k) => k.id === i).madde_no.endsWith(bekle))) sorun.push(`${kaynak} sorusu ${bekle} kartına gitmiyor`);
    }
    return { bakilan: ornek.length + 3, sorun };
  },
  boz(c) { return { ...c, S: { ...c.S, kaynakMaddeAnahtarlari: (k) => [...k.matchAll(/m\.\s*(\d+)/g)].map((m) => m[1]) } }; },
});

ekle({
  id: 'deneme-butun', ad: 'Denemelerde kaybolan ya da tekrar eden soru var mı',
  bak(c) {
    const ids = new Set(Object.values(c.banka).flat().map((q) => q.id)), sorun = []; let n = 0;
    for (const [tur, kay] of [['branş', c.bd], ['karma', c.kb]]) for (const [b, l] of Object.entries(kay)) for (const d of l) for (const id of d.idler) { n++; if (!ids.has(id)) sorun.push(`${b} ${tur} ${d.no}: ${id} bankada yok, deneme eksik soruyla açılıyor`); }
    for (const d of c.denemeler) { n++; const t = d.sorular.map((q) => q.soru.trim() + [...q.siklar].sort().join('|')); if (new Set(t).size !== t.length) sorun.push(`${d.ad}: aynı soru iki kez`); if (!d.sorular.length) sorun.push(`${d.ad}: boş deneme`); }
    return { bakilan: n, sorun };
  },
  boz(c) { const bd = klon(c.bd); bd.mebs[0].idler[0] = 'YOK-1'; return { ...c, bd }; },
});

ekle({
  id: 'kapsam', ad: 'Kişinin denemesinde başka branşın ya da rütbesinin kanunu çıkmıyor',
  bak(c) {
    const { rutbeGorur } = al('lib/rutbe-kapsam.ts'), sorun = []; let n = 0;
    const blok = new Map(c.laws.map((l) => [l.id, l.blok])), bid = new Map(c.SEED.SEED_BRANCHES.map((b) => [b.slug, b.id]));
    const brKanun = new Map(); for (const x of c.SEED.SEED_LAW_BRANCHES) (brKanun.get(x.branch_id) ?? brKanun.set(x.branch_id, new Set()).get(x.branch_id)).add(x.law_id);
    const premium = new Map(c.S.premiumDenemeler().map((p) => [p.no, p]));
    for (const d of c.denemeler) {
      const p = d.blok === 'premium' ? premium.get(d.no) : null;
      const uzm = d.brans === 'jandarma-uzm', b = p?.brans ?? (uzm ? 'jandarma' : d.brans);
      if (!b || !bid.has(b)) { if (d.blok === 'premium') sorun.push(`${d.ad}: branşı tanınmıyor (${b})`); continue; }
      const izin = brKanun.get(bid.get(b)) ?? new Set();
      for (const q of d.sorular) {
        n++;
        if (blok.get(q.lawId) !== 'müşterek' && !izin.has(q.lawId)) sorun.push(`${d.ad} ${q.id}: ${q.lawId} numaralı kanun ${b} branşında yok`);
        const r = uzm ? 'uzmerb' : ['uzmj', 'uzmerb'].includes(p?.rutbe) ? p.rutbe : null;
        if (r && !rutbeGorur(q.lawId, r)) sorun.push(`${d.ad} ${q.id}: ${q.lawId} numaralı kanun uzman rütbesinde yok`);
      }
    }
    return { bakilan: n, sorun };
  },
  boz(c) { const denemeler = [...c.denemeler]; const i = denemeler.findIndex((d) => d.brans === 'mebs'); denemeler[i] = { ...denemeler[i], sorular: denemeler[i].sorular.map((q, j) => (j ? q : { ...q, lawId: 40 })) }; return { ...c, denemeler }; },
});

ekle({
  id: 'sayilar', ad: 'Ekranda yazan soru sayısı ile açılan soru sayısı aynı mı',
  bak(c) {
    const sorun = []; let n = 0;
    for (const l of c.laws) { n++; const g = c.banka[l.id]?.length ?? 0, y = c.sayi[l.id] ?? 0; if (g !== y) sorun.push(`${l.ad.slice(0, 40)}: yazan ${y}, gerçek ${g}`); }
    for (const b of c.SEED.SEED_BRANCHES) for (const l of c.laws) {
      const y = c.emirSayi[b.slug]?.[l.id] ?? c.emirSayi['müşterek']?.[l.id]; if (y == null) continue;
      n++; const g = c.S.getSinavSorulari(l.id, () => 0.5, b.slug).length; if (g !== y) sorun.push(`${b.ad}, ${l.ad.slice(0, 40)}: yazan ${y}, açılan ${g}`);
    }
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, sayi: { ...c.sayi, 1: 3 } }; },
});

ekle({
  id: 'kart-dosya', ad: 'Her kartın resmi, sesi ve patikadaki yeri var mı',
  bak(c) {
    const sorun = [], bolumde = new Set(c.SEED.SEED_BOLUM_KARTLARI.map((b) => b.card_id)), ids = new Set();
    const kanunlar = new Set(c.laws.map((l) => l.id)), bl = new Map(c.SEED.SEED_BOLUMLER.map((b) => [b.id, b]));
    for (const k of c.kart) {
      const ek = (m) => sorun.push(`${k.madde_no} (${k.gorsel_yolu}): ${m}`);
      if (ids.has(k.id)) ek('kart numarası iki kez'); ids.add(k.id);
      if (!kanunlar.has(k.law_id)) ek('kanunu yok');
      if (!k.gorsel_yolu || !c.gorselYol[k.gorsel_yolu]) ek('resmi yok');
      const ses = c.sesYol[k.gorsel_yolu]; if (!ses) ek('sesi yok'); else if (!(c.sesBoyut[k.gorsel_yolu] ?? c.sesBoyut[ses])) ek('ses boyutu kayıtlı değil');
      if (!bolumde.has(k.id)) ek('patikada yeri yok');
    }
    for (const b of c.SEED.SEED_BOLUM_KARTLARI) { const k = c.kart.find((x) => x.id === b.card_id); if (!k) sorun.push(`bölüm ${b.bolum_id}: olmayan kart ${b.card_id}`); else if (bl.get(b.bolum_id)?.law_id !== k.law_id) sorun.push(`${k.madde_no}: başka kanunun bölümünde`); }
    return { bakilan: c.kart.length, sorun };
  },
  boz(c) { const gorselYol = { ...c.gorselYol }; delete gorselYol[c.kart[7].gorsel_yolu]; return { ...c, gorselYol }; },
});

ekle({
  id: 'konular', ad: 'Genel kültür kartları, resimleri ve testleri birbirine bağlı mı',
  bak(c) {
    const sorun = [], resim = new Map(); let n = 0;
    for (const k of c.konular) {
      const nolar = new Set(k.kartlar.map((x) => x.no));
      for (const x of k.kartlar) { n++; if (!x.metin?.trim() || !x.civi?.trim()) sorun.push(`${k.kod} kart ${x.no}: metni ya da özeti boş`); if (x.gorsel) { if (resim.has(x.gorsel)) sorun.push(`${k.kod} kart ${x.no}: ${resim.get(x.gorsel)} ile aynı resim`); resim.set(x.gorsel, `${k.kod} kart ${x.no}`); if (!new RegExp(`/${k.kod}[_-]${x.no}\\.`).test(x.gorsel)) sorun.push(`${k.kod} kart ${x.no}: resim adı başka karta ait (${x.gorsel})`); } }
      for (const q of k.sorular) { n++; if (!nolar.has(q.kart)) sorun.push(`${k.kod} ${q.id}: olmayan ${q.kart}. karta bağlı`); }
      for (const no of nolar) if (!k.sorular.some((q) => q.kart === no)) sorun.push(`${k.kod} kart ${no}: hiç sorusu yok`);
    }
    return { bakilan: n, sorun };
  },
  boz(c) { const konular = klon(c.konular); konular[0].sorular[0].kart = 99; return { ...c, konular }; },
});

ekle({
  id: 'mulakat', ad: 'Mülakat sorularının örnek cevabı, sesi ve videosu yerinde mi',
  bak(c) {
    const sorun = new Set(), dosya = new Set(Object.values(c.mulSes)); let n = 0;
    for (const g of ['uzman-asb', 'asb-sb', 'muv-asb', 'muv-sb']) for (const b of c.SEED.SEED_BRANCHES) {
      const l = c.sohbet.butunSorular(g, b.slug, b.ad), ids = new Set();
      for (const q of l) { n++; if (ids.has(q.id)) sorun.add(`${g} ${b.slug}: ${q.id} iki kez`); ids.add(q.id); if (!q.ornek?.trim()) sorun.add(`${q.id}: örnek cevap yok`); if (/\{hedef\}/i.test(q.soru + q.ornek)) sorun.add(`${q.id}: {hedef} yazısı kalmış`); if (!c.mulSes[q.soru.replace(/ \([^)]*\)$/, '')]) sorun.add(`sesi yok: ${q.soru}`); }
    }
    for (const v of c.mulVideo) { n++; if (!dosya.has(v)) sorun.add(`video ${v}: hiçbir soruya bağlı değil`); }
    return { bakilan: n, sorun: [...sorun] };
  },
  boz(c) { return { ...c, mulVideo: new Set([...c.mulVideo, 'a00000000']) }; },
});

/** Bir kullanıcının yolculuğu; aynı adımlar telefon ve tarayıcı veri katmanında çalışır. */
async function yolculuk(c, db) {
  const s = [], bekle = (k, m) => { if (!k) s.push(m); };
  const say = async () => { const [k, p, z, g, t, sic] = [await db.getStudyCards(), await db.getPerformans(), await db.getZayifKuyruk(), await db.getStudyDays(), await db.getSinavSonuclari(), await db.getSicilKayitlari()]; return { calisilan: k.filter((x) => x.kutu > 0).length, cevap: p.length, zayif: z.map((x) => x.id).sort(), gun: g.length, deneme: t.length, sicil: sic.length }; };
  await db.ilerlemeSifirla();
  // 1) SIFIR KULLANICI: hiçbir yerde ilerleme görünmez, kartlar tam ve sıralı.
  const bos = await say();
  bekle(!bos.calisilan && !bos.cevap && !bos.zayif.length && !bos.gun && !bos.deneme && !bos.sicil, `sıfır kullanıcıda ilerleme var: ${JSON.stringify(bos)}`);
  bekle((await db.getAllCards()).length === c.kart.length, 'kart sayısı eksik');
  const tck = await db.getCardsByLaw(1); bekle(tck.length > 0 && tck.every((k) => k.yeni && k.kutu === 0 && k.law_id === 1), 'TCK kartları yeni görünmüyor');
  // 2) ÇALIŞMA: Öğrendim kutuyu artırır, Tekrar göster zayıfa atar, iki doğruyla çıkar.
  const [a, b, d] = tck;
  const r = await db.recordReview(a.id, 0, 'biliyorum'); bekle(r.kutu === 1, 'Öğrendim kutuyu 1 yapmadı');
  await db.recordReview(b.id, 0, 'zor'); await db.recordReview(d.id, 0, 'tekrar');
  let x = await say(); bekle(x.calisilan === 3 && x.cevap === 3 && x.gun === 1, `üç karttan sonra: ${JSON.stringify(x)}`);
  bekle(x.zayif.join() === String(b.id), `zayıf havuzda yalnız ${b.id} olmalı, olan: ${x.zayif}`);
  bekle((await db.getCardsByLaw(6)).every((k) => k.yeni), 'başka kanunun kartı ilerlemiş göründü');
  await db.recordReview(b.id, 1, 'biliyorum'); bekle((await say()).zayif.length === 1, 'tek doğruyla zayıftan çıktı');
  await db.recordReview(b.id, 2, 'biliyorum'); bekle((await say()).zayif.length === 0, 'iki doğruya rağmen zayıfta kaldı');
  // 3) DENEME: branş denemesindeki yanlış yalnız kendi kanununun kartını zayıfa atar.
  const q = c.denemeler.find((y) => y.brans === 'jandarma' && y.blok === 'karmab').sorular.find((y) => c.S.eslesenKartIdleri(y.kaynak, c.kart.filter((k) => k.law_id === (y.lawId ?? -1))).length === 1);
  if (!q) s.push('karma denemede kartı bulunan soru yok'); else {
    const ids = c.S.eslesenKartIdleri(q.kaynak, c.kart.filter((k) => k.law_id === q.lawId));
    for (const id of ids) await db.kaydetPerformans(id, 'genel', 'yanlis');
    bekle((await say()).zayif.join() === ids.join(), 'deneme yanlışı doğru karta düşmedi');
    const teyit = c.S.teyitSorulari(await db.getZayifKuyruk(), () => 0); bekle(teyit.every((t) => ids.includes(t.cardId) && c.S.eslesenKartIdleri(t.soru.kaynak, c.kart.filter((k) => k.id === t.cardId)).length === 1), 'teyit sorusu başka kartın');
  }
  await db.ekleSinavSonucu(1, 0, 15, 20, '2026-12-17'); await db.ekleSicilKaydi({ tip: 'odul', derece: 'takdir', baslik: 'x', metin: 'x', sebep: 'x', anahtar: 'takdir:1', tarih: '2026-12-17' });
  // 4) YENİ TELEFON: yedek boş cihaza aynen iner; ikinci kez inince çoğalmaz; kutu geri gitmez.
  const once = await say(), yedek = JSON.parse(JSON.stringify(await db.ilerlemeDisaAktar()));
  await db.ilerlemeSifirla(); bekle((await say()).calisilan === 0, 'çıkışta ilerleme silinmedi'); await db.ilerlemeIceAktar(yedek, true);
  bekle(JSON.stringify(await say()) === JSON.stringify(once), 'yeni telefona ilerleme eksik geldi');
  await db.ilerlemeIceAktar(yedek, false); bekle(JSON.stringify(await say()) === JSON.stringify(once), 'aynı yedek ikinci kez inince kayıtlar çoğaldı');
  await db.recordReview(a.id, 5, 'biliyorum'); await db.ilerlemeIceAktar(yedek, false);
  bekle((await db.getCardsByLaw(1)).find((k) => k.id === a.id).kutu === 6, 'eski yedek ilerlemeyi geri götürdü');
  const son = { ...(await say()), kuyruk: (await db.getDailyQueue()).map((k) => k.id), tck: (await db.getCardsByLaw(1)).map((k) => [k.id, k.kutu, k.yeni]), kanunlar: [] };
  for (const br of c.SEED.SEED_BRANCHES) son.kanunlar.push((await db.getLaws(br.slug)).map((l) => `${l.id}:${l.kartSayisi}`).sort().join());
  const kanunlu = c.laws.filter((l) => c.kart.some((k) => k.law_id === l.id)); son.bolum = [];
  for (const l of kanunlu) for (const bl of await db.getBolumler(l.id)) son.bolum.push(`${bl.id}:${(await db.getCardsByBolum(bl.id)).map((k) => k.id)}`);
  await db.ilerlemeSifirla();
  return { sorun: s, son };
}
ekle({
  id: 'kullanici', ad: 'Sıfır ve ilerlemeli kullanıcı: telefon koduyla baştan sona',
  async bak(c) {
    const t = await yolculuk(c, c.dbTaklit ?? al(c.db.native)), w = await yolculuk(c, al(c.db.web));
    const sorun = [...t.sorun.map((x) => `telefon: ${x}`), ...w.sorun.map((x) => `tarayıcı: ${x}`)];
    for (const k of Object.keys(t.son)) if (JSON.stringify(t.son[k]) !== JSON.stringify(w.son[k])) sorun.push(`telefon ve tarayıcı farklı sonuç verdi: ${k}`);
    return { bakilan: 20 * 2 + t.son.bolum.length, sorun };
  },
  boz(c) { const db = al(c.db.native); return { ...c, dbTaklit: { ...db, recordReview: (id, k, cv) => db.recordReview(id + 1, k, cv) } }; },
});

ekle({
  id: 'guncelleme', ad: 'Uygulama güncellenince eski telefondaki ilerleme duruyor, yeni içerik geliyor',
  async bak(c) {
    const yol = require.resolve(join(kok, 'src/db/database.native.ts')), DB = al(c.db.native), sorun = []; let n = 0;
    await DB.initDatabase(); await DB.ilerlemeSifirla();
    for (const id of c.kart.filter((k) => [1, 6, 47].includes(k.law_id)).slice(0, 40).map((k) => k.id)) await DB.recordReview(id, 3, 'biliyorum');
    const al2 = async (d) => JSON.stringify([(await d.getStudyCards()).map((k) => [k.id, k.kutu, k.sonraki_tarih]), (await d.getPerformans()).length, await d.getStudyDays()]);
    const once = await al2(DB), ham = globalThis.__sqliteTaklit.get('jsps.db');
    for (const eski of [33, 28, 24, 18]) {
      n++; ham.exec(`DELETE FROM law_branches WHERE law_id=47 AND branch_id>1; PRAGMA user_version=${eski}`);
      const onceki = require.cache[yol]; delete require.cache[yol]; const yeni = al(c.db.native); await yeni.initDatabase();
      if (c.kayipTaklit) ham.exec('DELETE FROM srs');
      if ((await al2(yeni)) !== once) sorun.push(`${eski} sürümünden güncellenince ilerleme değişti`);
      if ((await yeni.getAllCards()).length !== c.kart.length) sorun.push(`${eski} sürümünden güncellenince kart sayısı tutmuyor`);
      for (const b of ['istihkam', 'ikmal', 'bakim']) if (!(await yeni.getLaws(b)).some((l) => l.id === 47 && l.kartSayisi > 0)) sorun.push(`${eski} sürümünden güncellenince ${b} 3091'i görmüyor`);
      require.cache[yol] = onceki;
    }
    await DB.ilerlemeSifirla();
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, kayipTaklit: true }; },
});

ekle({
  id: 'emir-brans', ad: 'Emirde (Ek-1) branşa yazılı, uygulamada olan kanun o branşta görünüyor',
  bak(c) {
    const bolum = oku('scripts/denetim/ek1.txt').split(/MESLEK B[^\n]*BRANŞ KONULARI/).slice(1), sorun = []; let n = 0;
    for (const b of bolum) {
      const br = c.SEED.SEED_BRANCHES.find((x) => x.ad.toLocaleUpperCase('tr') === /\(([^)]*)\)/.exec(b)?.[1]); if (!br) { sorun.push('emirde tanınmayan branş başlığı'); continue; }
      const bagli = new Set((c.bagTaklit ?? c.SEED.SEED_LAW_BRANCHES).filter((x) => x.branch_id === br.id).map((x) => x.law_id));
      // Sayfa kayması: MEBS'in ilk satırı (5809) başlığın üstünde basılı.
      for (const m of b.matchAll(/(?<![\/\d])(\d{3,4})\s+(?:SAYILI|TAŞINMAZ)[^\n]*/g)) {
        if (/YÖNETMEL|GENELGE|CETVEL/.test(m[0]) || (br.slug === 'jandarma' && m[1] === '5809')) continue; n++;
        const var_ = c.laws.filter((l) => l.ad.startsWith(m[1] + ' ') && !/Yönetmeli/.test(l.ad));
        if (var_.length && !var_.some((l) => l.blok === 'müşterek' || bagli.has(l.id))) sorun.push(`${br.ad}: ${m[0].replace(/\s+/g, ' ').slice(0, 70)} uygulamada var ama branşta görünmüyor`);
      }
    }
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, bagTaklit: c.SEED.SEED_LAW_BRANCHES.filter((x) => !(x.law_id === 47 && x.branch_id === 6)) }; },
});

ekle({
  id: 'tekrar-kurali', ad: 'Tekrar aralıkları ve zayıf havuz kuralı değişmemiş',
  bak(c) {
    const sorun = [], g = new Date(2026, 11, 17), b = [1, 2, 4, 7, 14, 30, 30];
    b.forEach((gun, k) => { const t = new Date(g); t.setDate(t.getDate() + gun); if (c.srs.sonrakiTarih(k, g) !== c.srs.yerelISO(t)) sorun.push(`kutu ${k}: ${gun} gün sonra gelmeli`); });
    const kart = [{ ...c.kart[0] }], st = (...x) => x.map(([kaynak, sonuc]) => ({ card_id: kart[0].id, kaynak, sonuc, tarih: '2026-12-17' })), z = (...x) => c.perf.zayifKartlar(st(...x), kart).length;
    if (z(['calisma', 'tekrar']) !== 0) sorun.push("'tekrar' zayıf sayılmamalı");
    if (z(['genel', 'yanlis'], ['calisma', 'biliyorum']) !== 1) sorun.push('tek doğruyla çıkmamalı');
    if (z(['quiz', 'yanlis'], ['calisma', 'biliyorum'], ['quiz', 'dogru']) !== 0) sorun.push('iki doğruyla çıkmalı');
    return { bakilan: 10, sorun };
  },
  boz(c) { return { ...c, srs: { ...c.srs, sonrakiTarih: () => '2026-12-18' } }; },
});

ekle({
  id: 'baglantilar', ad: 'Düğmelerin götürdüğü her ekran gerçekten var mı',
  bak(c) {
    const var_ = new Set(agac('src/app').filter((y) => /\.tsx$/.test(y)).map((y) => '/' + y.slice(8, -4).replace(/\([^)]*\)\//g, '').replace(/(^|\/)index$/, '')));
    const desen = [...var_].filter((x) => x.includes('[')).map((x) => new RegExp('^' + x.replace(/\[[^\]]+\]/g, '[^/]+') + '$')), sorun = []; let n = 0;
    for (const [y, m] of c.metin) for (const e of m.matchAll(/(?:(?:push|replace|navigate)\(\s*|href=\{?|pathname:\s*)(['"`])(\/[^'"`?#$]*)(\$\{)?/g)) {
      n++; const r = e[2].replace(/\/\([^)]*\)/g, '').replace(/\/$/, ''); if (e[3]) { if (![...var_].some((v) => v.startsWith(r))) sorun.push(`${y}: ${e[2]} diye ekran yok`); continue; }
      if (!var_.has(r) && !(r === '' && var_.has('/')) && !desen.some((d) => d.test(r))) sorun.push(`${y}: ${e[2]} diye ekran yok`);
    }
    return { bakilan: n, sorun };
  },
  boz(c) { const metin = new Map(c.metin); metin.set('src/app/deneme.tsx', "router.push('/olmayan-ekran')"); return { ...c, metin }; },
});

const YASAK = [[/Kaçırdığın/i, '"kaçırdığın" yasak'], [/\bkahraman(lar)?(ım|ımız)?\b/i, '"kahraman" yasak'], [/mayibey@|ademyilmaz@gmail/i, 'kişisel adres yazılmış'], [/service_role|sb_secret_/, 'gizli anahtar adı']];
ekle({
  id: 'yazim', ad: 'Ekran yazılarında yasak ifade ve gizli bilgi yok',
  bak(c) {
    const sorun = []; let n = 0;
    for (const [y, m] of c.metin) { const t = m.replace(/\/\*[\s\S]*?\*\//g, (x) => x.replace(/[^\n]/g, ' ')).replace(/(^|[^:'"`])\/\/.*$/gm, '$1'); n++; t.split('\n').forEach((s, i) => { for (const [d, a] of YASAK) if (d.test(s)) sorun.push(`${y}:${i + 1} ${a}`); }); }
    return { bakilan: n, sorun };
  },
  boz(c) { const metin = new Map(c.metin); metin.set('src/app/deneme.tsx', '<AppText>Kaçırdığın kartlar</AppText>'); return { ...c, metin }; },
});

ekle({
  id: 'dort-dosya', ad: 'Telefon ve tarayıcı veri katmanı aynı işlevleri sunuyor',
  bak(c) {
    const ad = (m) => new Set([...m.matchAll(/export (?:declare )?(?:async )?function (\w+)/g)].map((x) => x[1]));
    const d = ad(oku('src/db/database.d.ts')), n = ad(c.nativeMetin ?? oku('src/db/database.native.ts')), w = ad(oku('src/db/database.web.ts')), sorun = [];
    for (const x of new Set([...d, ...n, ...w])) for (const [k, s] of [['tip dosyası', d], ['telefon', n], ['tarayıcı', w]]) if (!s.has(x)) sorun.push(`${x}: ${k} tarafında yok`);
    return { bakilan: d.size, sorun };
  },
  boz(c) { return { ...c, nativeMetin: oku('src/db/database.native.ts').replace('export async function getZayifKuyruk', 'async function getZayifKuyruk') }; },
});

module.exports = { D, hazirla, oku, agac };
