/** Saf hesap dosyaları: arama, seri, ödül ve ceza, düello, mülakat puanı, soru ve açıklama gösterimi, isim, doğrulama. */
const { al } = require('./yukle.cjs');
const L = (a) => al(`lib/${a}.ts`);
const harf = (s) => String(s).replace(/\s+/g, '');
module.exports = [{
  id: 'arama', ad: 'Aramada her madde kendi adıyla bulunuyor, yanlış karta götürmüyor',
  async bak(c) {
    const A = L('ara'), DB = al(c.db.web), M = al('db/madde-metinleri.ts'), sorun = []; let n = 0;
    await DB.initDatabase(); const kart = await DB.getAllCards();
    const ix = A.araIndeksHazirla(kart, M.maddeMetni, () => ''); const id = new Map(kart.map((k) => [k.id, k]));
    for (const k of ix) { n++; const r = A.araKanunlar(c.araTaklit ? ix.filter((x) => x !== k) : ix, k.maddeNo, 'madde'), e = r.find((x) => x.lawId === k.lawId && x.maddeNo === k.maddeNo); if (!e) sorun.push(`${k.maddeNo} aranınca çıkmıyor`); else if (id.get(e.cardId)?.madde_no !== k.maddeNo) sorun.push(`${k.maddeNo} başka karta gidiyor`); if (c.araTaklit && sorun.length) break; }
    for (const [a, b] of [['IŞIK', 'ışık'], ['İRTİKÂP', 'irtikap'], ['Şüpheli', 'supheli']]) { n++; if (A.trKucuk(a) !== A.trKucuk(b)) sorun.push(`büyük küçük harf: ${a}`); }
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, araTaklit: true }; },
}, {
  id: 'soru-gosterim', ad: 'Soru ve açıklama ekrana yazılırken hiçbir kelime kaybolmuyor',
  bak(c) {
    const S = L('soru-bicim'), A = L('aciklama-bicim'), sorun = []; let n = 0;
    for (const l of Object.values(c.banka)) for (const q of l) {
      n++; const b = S.soruAyir(q.soru), s = harf(b.govdeKaynak + b.govde + b.soruKaynak + b.soru.map((x) => x.metin).join('') + b.sonra), as = harf(q.soru);
      if (s.length < as.length - 8 || (c.kesTaklit && n === 1)) sorun.push(`${q.id}: ekranda ${as.length - s.length} harf eksik`);
      if (q.aciklama && harf(A.aciklamaAyir(q.aciklama).map((x) => x.metin).join('')) !== harf(q.aciklama)) sorun.push(`${q.id}: açıklama ekranda değişiyor`);
    }
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, kesTaklit: true }; },
}, {
  id: 'duello', ad: 'Er Meydanı: iki telefona aynı sorular geliyor, her kanunda yeterli soru var',
  bak(c) {
    const E = L('er-meydani-mantik'), O = L('oyun-kapsam'), sorun = []; let n = 0;
    for (const b of c.SEED.SEED_BRANCHES) for (const r of [null, 'uzm', 'asb', 'sb']) {
      n++; const k = E.kullaniciKanunlari(b.slug, r), bag = new Set(c.SEED.SEED_LAW_BRANCHES.filter((x) => x.branch_id === b.id).map((x) => x.law_id));
      if (!k.musterek.length) sorun.push(`${b.ad}: müşterek kanun yok`);
      for (const l of k.brans) if (!bag.has(l.id)) sorun.push(`${b.ad}: düelloda başka branşın kanunu (${l.ad})`);
      const eksik = [...bag].filter((i) => (c.banka[i] ?? []).length && !E.DUELLO_KANUNLAR.some((d) => d.id === i && (d.blok === 'müşterek' || d.branslar.includes(b.id))));
      if (eksik.length) sorun.push(`${b.ad}: düelloda seçilemeyen kanun ${eksik.join(', ')}`);
      const o = O.oyunKapsami(b.slug, r); if (o && !o.length) sorun.push(`${b.ad}: oyun kapsamı boş`);
    }
    for (const d of E.DUELLO_KANUNLAR) { n++; const a = E.getErMeydaniSorulari(77 + d.id, 10, [d.id]), b = E.getErMeydaniSorulari(c.tohumTaklit ? 1 : 77 + d.id, 10, [d.id]); if (JSON.stringify(a) !== JSON.stringify(b)) sorun.push(`${d.ad}: iki telefona farklı sorular`); if (!a.length || a.length < Math.min(10, (c.banka[d.id] ?? []).filter((q) => q.siklar.length === 5).length)) sorun.push(`${d.ad}: düelloda ${a.length} soru var`); if (a.some((q) => q.kanun !== d.id)) sorun.push(`${d.ad}: başka kanunun sorusu`); }
    for (const [x, y] of [[E.puanSoru(false, 0), 0], [E.puanSoru(true, 0), 200], [E.puanSoru(true, 99999), 100]]) { n++; if (x !== y) sorun.push(`puan ${x}, beklenen ${y}`); }
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, tohumTaklit: true }; },
}, {
  id: 'mulakat-puan', ad: 'Mülakat puanı: kendi örnek cevabımız yüksek, ilgisiz cevap düşük alıyor',
  bak(c) {
    const P = L('mulakat-puan'), gor = new Map(), sorun = [];
    for (const g of ['uzman-asb', 'asb-sb', 'muv-asb', 'muv-sb']) for (const b of c.SEED.SEED_BRANCHES) for (const q of c.sohbet.butunSorular(g, b.slug, b.ad)) gor.set(q.id, q);
    for (const q of gor.values()) {
      const no = q.noktalar ?? [], p = P.cevabiPuanla(c.puanTaklit ? 'bilmiyorum şey yani' : q.ornek, no, null), k = no.length ? P.cevabiPuanla('Bugün hava çok güzeldi, parkta biraz yürüdüm ve eve döndüm.', no, null) : null;
      if (!p || p.toplam < 70) sorun.push(`${q.id}: örnek cevabımız ${p?.toplam} puan alıyor`);
      if (k && k.toplam > 30) sorun.push(`${q.id}: ilgisiz cevap ${k.toplam} puan alıyor`);
    }
    return { bakilan: gor.size, sorun };
  },
  boz(c) { return { ...c, puanTaklit: true }; },
}, {
  id: 'kucuk-hesap', ad: 'Seri, belge, geri sayım, isim, telefon, şifre ve kanun adı hesapları',
  bak(c) {
    const T = L('stats'), G = L('geri-sayim'), I = L('isim-dogrula'), K = L('kanun-adi'), D = L('dogrulama'), H = L('hece'), KM = L('konusma-metni'), S = L('sicil'), sorun = []; let n = 0;
    const es = (ad, x, y) => { n++; if (JSON.stringify(x) !== JSON.stringify(c.hesapTaklit ? `${y}!` : y)) sorun.push(`${ad}: ${JSON.stringify(x)} geldi, ${JSON.stringify(y)} bekleniyordu`); };
    es('seri bugün ve dün', T.hesaplaStreak(['2026-12-31', '2027-01-01'], '2027-01-01'), 2);
    es('bugün çalışmamış', T.hesaplaStreak(['2026-12-30', '2026-12-31'], '2027-01-01'), 2);
    es('seri kopmuş', T.hesaplaStreak(['2026-12-29'], '2027-01-01'), 0);
    es('artık yıl', S.gunEkle('2028-02-28', 1), '2028-02-29');
    es('hazırlık yüzdesi', T.hesaplaIstatistik([{ kutu: 4 }, { kutu: 1 }, { kutu: 0 }], 4).hazirlikYuzde, 25);
    es('geri sayım', G.kalanMetin('2027-01-02T01:00:05Z', Date.parse('2027-01-01T00:00:00Z')), '1 gün 1 sa 0 dk 5 sn');
    es('geçmiş tarih', G.kalanMetin('2026-01-01T00:00:00Z', Date.parse('2027-01-01T00:00:00Z')), null);
    es('isim', I.isimBicimle('  ışıl  İNCİ '), 'Işıl İnci'); es('gerçek isim', I.isimSorunu('Ayşe Nur', 'Öz'), null);
    for (const [a, b] of [['Aa', 'Aa'], ['Komutan', '123'], ['A', 'Yılmaz'], ['', '']]) es(`uydurma isim ${a} ${b}`, !!I.isimSorunu(a, b), true);
    es('telefon', D.telefonHatasi('0532 000 00 00'), null); es('kısa telefon', !!D.telefonHatasi('0532'), true); es('e-posta', !!D.epostaHatasi('a@b'), true); es('e-posta', D.epostaHatasi('a@b.com'), null); es('kısa şifre', !!D.sifreHatasi('123'), true);
    es('konuşma', KM.konusmaMetni(KM.sonucEkle(KM.sonucEkle(KM.BOS_KONUSMA, 'merhaba', true), 'komutanım', false)), 'merhaba komutanım');
    for (const k of c.kart) { n++; const e = K.kisaMaddeEtiket(k.madde_no); if (!e.trim() || /undefined|null/.test(e)) sorun.push(`${k.madde_no}: etiket bozuk`); }
    for (const l of c.laws) { n++; const a = K.darAd(l.id, l.ad); if (a.trim().length < 3) sorun.push(`${l.ad}: kısa adı bozuk`); if (harf(H.hecele(l.ad)).replace(/­/g, '') !== harf(l.ad).replace(/­/g, '')) sorun.push(`${l.ad}: heceleme yazıyı değiştiriyor`); }
    return { bakilan: n, sorun };
  },
  boz(c) { return { ...c, hesapTaklit: true }; },
}];
