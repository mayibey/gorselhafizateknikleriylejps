/**
 * ÇAPRAZ DENETİM — `npm run denetim`
 *
 * 1. DENETÇİLER uygulamanın gerçek kodunu ve bütün verisini denetler (denetciler.cjs).
 * 2. ÜST DENETÇİ denetçileri denetler: her birine bilerek hata sokar, yakalamayan "kör"dür;
 *    hiçbir şeye bakmadan geçen "boş"tur; geçen sefere göre belirgin az şeye bakan "daralmış"tır.
 * 3. KAPSAM: hiçbir denetçinin çalıştırmadığı dosyalar ve gözle bakılmamış (ya da bakıldıktan sonra
 *    değişmiş) ekranlar kendiliğinden listelenir. Elle liste tutulmaz; yeni dosya eklenince çıkar.
 *
 * Çıkış kodu 1 = hata ya da kör denetçi var (güncelleme betiği yayını durdurur).
 *   node scripts/denetim/index.cjs                      → denetle, docs/DENETIM_RAPORU.md yaz
 *   node scripts/denetim/index.cjs --bakildi A B ...    → "bu ekranlara bugün gözle baktım" kaydı
 */
const { writeFileSync, readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const { createHash } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { kok, yuklenen } = require('./yukle.cjs');
const { D, hazirla, oku, agac } = require('./denetciler.cjs');
D.push(...require('./saf.cjs'));
const json = (y, v) => (existsSync(join(kok, y)) ? JSON.parse(oku(y)) : v);
const BAKIS = 'scripts/denetim/ekran-bakis.json', GECMIS = 'scripts/denetim/gecmis.json';
const iz = (y) => createHash('sha1').update(oku(y).replace(/\r/g, '')).digest('hex').slice(0, 10);
const bugun = new Date().toLocaleDateString('sv');
const ekranlar = agac('src/app').filter((y) => /\.tsx$/.test(y) && !/_layout/.test(y)).map((y) => [y.slice(8, -4).replace('(tabs)/', ''), y]);

/** Bilgisayarda çalıştırılamayan dosyalar ve nedeni. Buraya yazmak "denetlendi" demek DEĞİL; raporda ayrı görünür. */
const TELEFON_ISI = /^src\/lib\/(auth|satinalma|bildirim|ses|imzali|indirme|filigran|ekran|ota|anlik|guncelleme|cihaz|sifreleme|supabase|takip|yatay|skia|mulakat-(dinle|kayit|ses)|duyuru|destek|telegram|promo|uzak|istemci|oyun-(kaynak|kayit)|gorsel-kaynak|dokunus)/;

if (process.argv.includes('--bakildi')) {
  const b = json(BAKIS, {}), ad = process.argv.slice(process.argv.indexOf('--bakildi') + 1);
  for (const a of ad) { const e = ekranlar.find(([x]) => x === a); if (!e) { console.log('böyle ekran yok:', a); process.exitCode = 1; continue; } b[a] = { tarih: bugun, iz: iz(e[1]) }; }
  writeFileSync(join(kok, BAKIS), JSON.stringify(b, null, 1)); console.log('kaydedildi:', ad.length); return;
}

(async () => {
  const c = await hazirla(), gecmis = json(GECMIS, {}), satir = [], hata = [];
  for (const d of D) {
    let r, not = [];
    try { r = await d.bak(c); } catch (e) { r = { bakilan: 0, sorun: [`denetçi çöktü: ${e.message}`] }; }
    let yakaladi = false;
    try { yakaladi = !!d.boz && (await d.bak(await d.boz(c))).sorun.length > r.sorun.length; } catch { yakaladi = true; }
    if (!d.boz) not.push('SINANMAMIŞ'); else if (!yakaladi) not.push('KÖR: sokulan hatayı görmedi');
    if (!r.bakilan) not.push('BOŞ: hiçbir şeye bakmadı');
    if (gecmis[d.id] && r.bakilan < gecmis[d.id] * 0.9) not.push(`DARALMIŞ: önce ${gecmis[d.id]}, şimdi ${r.bakilan}`);
    satir.push({ d, r, not }); gecmis[d.id] = r.bakilan;
    hata.push(...r.sorun.map((s) => `${d.ad}: ${s}`), ...not.map((n) => `Denetçi "${d.id}" ${n}`));
    console.log(`${r.sorun.length || not.length ? '✗' : '✓'} ${d.ad} (${r.bakilan})${r.sorun.length ? ` → ${r.sorun.length} sorun` : ''}${not.length ? ' → ' + not.join(', ') : ''}`);
    for (const s of r.sorun.slice(0, 5)) console.log('    ', s.slice(0, 180));
  }
  // Önceden yazılmış bağımsız betikler: kendi sonuçları çapraz okunur.
  const dis = [['bayrak', 'Unutulmuş özellik bayrağı', 'node', ['scripts/bayrak-denetle.mjs']], ['soru-standart', 'Soru yazım standardı', 'node', ['scripts/soru-denetci.mjs', '--kisa']]];
  for (const [id, ad, k, a] of dis) { const r = spawnSync(k, a, { cwd: kok, encoding: 'utf8' }); const n = [...(r.stdout || '').matchAll(/✗/g)].length; // eski, bilinen sapmalar taban sayılır; yalnız artarsa hata
    const ok = r.status === 0 || (r.stdout && n <= (gecmis[`${id}-taban`] ??= n)); satir.push({ d: { id, ad: `${ad} (ayrı betik)` }, r: { bakilan: 1, sorun: ok ? [] : [(r.stdout || r.stderr).trim().split('\n').slice(-3).join(' ')] }, not: [] }); if (!ok) hata.push(`${ad}: betik hata verdi`); console.log(`${ok ? '✓' : '✗'} ${ad}`); }

  const calisan = new Set(yuklenen()), mantik = [...agac('src/lib'), ...agac('src/db'), ...agac('src/assets')].filter((y) => /\.tsx?$/.test(y) && !/\.d\.ts$/.test(y));
  const bakilmayan = mantik.filter((y) => !calisan.has(y)), telefon = bakilmayan.filter((y) => TELEFON_ISI.test(y)), acik = bakilmayan.filter((y) => !TELEFON_ISI.test(y));
  const bakis = json(BAKIS, {});
  const hic = ekranlar.filter(([a]) => !bakis[a]).map(([a]) => a), eski = ekranlar.filter(([a, y]) => bakis[a] && bakis[a].iz !== iz(y)).map(([a]) => `${a} (${bakis[a].tarih})`);
  const taranan = new Set(json('scratchpad/_tarama.json', []).map((e) => e[1].split('?')[0] || 'index')), taranmayan = ekranlar.filter(([a]) => !taranan.has(a) && !a.startsWith('+')).map(([a]) => a);
  writeFileSync(join(kok, GECMIS), JSON.stringify(gecmis, null, 1));
  const L = (l) => (l.length ? l.map((x) => `- ${x}`).join('\n') : '- yok');
  writeFileSync(join(kok, 'docs/DENETIM_RAPORU.md'), `# Çapraz denetim raporu (${bugun})\n\n\`npm run denetim\` yazar, elle düzenleme.\n\n**Sonuç:** ${hata.length ? `${hata.length} sorun` : 'sorun yok'}. ${D.length} denetçinin ${satir.filter((s) => s.d.boz && !s.not.length).length} tanesi, kendisine bilerek sokulan hatayı yakaladı.\n\n| Denetim | Bakılan | Sorun |\n|---|---|---|\n${satir.map((s) => `| ${s.d.ad} | ${s.r.bakilan} | ${[s.r.sorun.length || '', ...s.not].filter(Boolean).join(', ') || 'yok'} |`).join('\n')}\n\n## Sorunlar\n${L(hata.slice(0, 200))}\n\n## Kimsenin bakmadığı yerler\n\n### Hiç gözle bakılmamış ekranlar\n${L(hic)}\n\n### Bakıldıktan sonra değişmiş ekranlar\n${L(eski)}\n\n### Otomatik ekran taramasında olmayan ekranlar\n${L(taranmayan)}\n\n### Hiçbir denetçinin çalıştırmadığı dosyalar\n${L(acik)}\n\n### Yalnız telefonda denenebilenler\n${L(telefon)}\n`);
  console.log(`\nSorun: ${hata.length} · bakılmamış ekran: ${hic.length} · sonra değişen: ${eski.length} · taranmayan ekran: ${taranmayan.length} · denetçisiz dosya: ${acik.length} (+${telefon.length} telefon işi)\nRapor: docs/DENETIM_RAPORU.md`);
  process.exitCode = hata.length ? 1 : 0;
})();
