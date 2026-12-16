# 17 Ara 2026: Eksik Taraması 2. sürüm (bayrak 'tarama-v2'). masa4.js'e bir kez uygulanır; kapalıyken davranış aynıdır.
import io,sys
F='scripts/harekat-masasi/masa4.js'; t=io.open(F,encoding='utf8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
def d(a,b,n=1):
    global t
    if t.count(a)!=n: sys.exit(f'ESLESME {t.count(a)}: {a[:90]}')
    t=t.replace(a,b)
# --- ortak yardımcılar ---
d("const PREMIUM=window.MERKEZ_PREMIUM!==false;","""const PREMIUM=window.MERKEZ_PREMIUM!==false;
const V2=YAYIN.includes('tarama-v2'); // yalnız tarama/v2/ kopyasında açık (yukle_v2.py ekler)
const CU_PARCA=20; // v2: check-up 20'şer soruluk turlar; sonuçlar birleşir
const gunFark=t=>t?Math.round((new Date(bugun())-new Date(t))/86400000):0;
// Yanlış takibi: yanlış yapılan soru, ARALIKLI iki doğru cevaptan sonra listeden çıkar (K.yt: {s:doğru sayısı, t:gün}).
function cevapYaz(q,c){const a=kid(q.i),v=c===q.d?1:0;const ilk=K.tani[a];K.tani[a]=v;K.cevap[a]=c;
  if(V2){K.yt=K.yt||{};const y=K.yt[a];
    if(!v)K.yt[a]={s:0,t:bugun()};
    else if(y){if(y.s===0)K.yt[a]={s:1,t:bugun()};else if(gunFark(y.t)>=2)delete K.yt[a];}
    else if(ilk===0)K.yt[a]={s:1,t:bugun()};}
  return v;}
function yanlisHavuz(){const o=[];for(const k of KANUN)for(const q of k.q){const a=kid(q.i),y=(K.yt||{})[a];if(K.tani[a]===0||(y&&y.s===1&&gunFark(y.t)>=2))o.push(q);}return o;}""")
# birleştirmede yt korunur
d("if(Array.isArray(b.ozel))K.ozel=b.ozel; }","if(Array.isArray(b.ozel))K.ozel=b.ozel; if(b.yt)K.yt=Object.assign({},b.yt,K.yt||{}); }")
# --- cevap yazımı tek yoldan ---
d("{const v=S.cevap[i]===q.d?1:0;K.tani[kid(q.i)]=v;K.cevap[kid(q.i)]=S.cevap[i];n++;d+=v;}","{const v=cevapYaz(q,S.cevap[i]);n++;d+=v;}")
d("{const v=S.cevap[i]===q.d?1:0;K.tani[kid(q.i)]=v;K.cevap[kid(q.i)]=S.cevap[i];n++;d+=v;if(!v)","{const v=cevapYaz(q,S.cevap[i]);n++;d+=v;if(!v)")
d("{K.tani[kid(q.i)]=S.cevap[i]===q.d?1:0;K.cevap[kid(q.i)]=S.cevap[i];}","cevapYaz(q,S.cevap[i]);")
# --- röntgen sonucu o günkü cevaplarla (sonradan verilen cevap eski sonucu değiştirmesin) ---
d("function kanunDurum(k,sadece){","function kanunDurum(k,sadece,R){")
d("const v=K.tani[kid(q.i)];if(v===undefined)continue;n++;","const v=V2&&R&&R.c?(R.c[q.i]===undefined?undefined:R.c[q.i]===q.d?1:0):K.tani[kid(q.i)];if(v===undefined)continue;n++;")
d("(n-d===0?'hazir':n-d===1?'orta':'kritik');}","(V2&&n<3?(n-d===0?'az':'bak'):n-d===0?'hazir':n-d===1?'orta':'kritik');}")
d("const DURUM={hazir:","const DURUM={az:['Az soru','#7FA3AE'],bak:['Tekrar bak','#F09A3E'],hazir:")
d("function tipIst(sorular){","function tipIst(sorular,R){")
d("const d=c.filter(q=>K.tani[kid(q.i)]===1).length;return {id,ad,n:c.length","const d=c.filter(q=>V2&&R&&R.c?R.c[q.i]===q.d:K.tani[kid(q.i)]===1).length;return {id,ad,n:c.length")
d("function hazirlik(sadece){const ks=KANUN.map(k=>kanunDurum(k,sadece))","function hazirlik(sadece,R){const ks=KANUN.map(k=>kanunDurum(k,sadece,R))")
d("const H=R=>hazirlik(new Set(R.ids));","const H=R=>hazirlik(new Set(R.ids),R);")
d("const ks=KANUN.map(k=>kanunDurum(k,sadece)).filter(x=>x.n);\n  const sira={kritik:0,zayif:1,orta:2,hazir:3};","const ks=KANUN.map(k=>kanunDurum(k,sadece,R)).filter(x=>x.n);\n  const sira={kritik:0,zayif:1,bak:1.5,orta:2,az:3,hazir:4};")
d("const H=hazirlik(sadece);\n","const H=hazirlik(sadece,R);\n  const onceki=V2?(K.rontgenler||[]).filter(x=>(x.saat||x.tarih)<(R.saat||R.tarih)).slice(-1)[0]:null;const oH=onceki?hazirlik(new Set(onceki.ids),onceki):null;\n")
d("const tipler=tipIst(sorular).filter(t=>t.id!=='bosluk'","const tipler=tipIst(sorular,R).filter(t=>t.id!=='bosluk'")
d("x.durum==='kritik'||x.durum==='zayif'||x.durum==='orta')","x.durum==='kritik'||x.durum==='zayif'||x.durum==='bak'||x.durum==='orta')")
d("<p>${cumle}</p></div></section>\n  <h3 class=\"bolumBaslik\">Kanun bazında analiz</h3>","<p>${cumle}</p>${oH!=null?`<p class=\"v2Onceki\">Önceki röntgenin (${tarihYaz(onceki.tarih)}): <b>${oH}</b>. ${H>oH?H-oH+' puan yükseldin.':H<oH?oH-H+' puan düştün. Sorular her seferinde değişir, tek sonuca takılma.':'Aynı yerdesin.'}</p>`:''}</div></section>\n  <h3 class=\"bolumBaslik\">Kanun bazında analiz</h3>${V2&&ks.some(x=>x.n<3)?'<p class=\"kucukNot\">\"Az soru\": bu kanundan bir iki soru geldi, kesin konuşmak için yetmez. \"Tekrar bak\": az sorunun içinde yanlışın var.</p>':''}")
d("<small>${esc(kisa(ilkEksik.k))} check-up · 8-12 soru</small>","<small>${esc(kisa(ilkEksik.k))} check-up${V2?` · ${Math.min(CU_PARCA,ilkEksik.k.q.length)} soru`:' · 8-12 soru'}</small>")
# --- kısa röntgen ---
d("function rontgenDagilim(grup){","function rontgenDagilim(grup,RONTGEN_BLOK=40){")
d("const RONTGEN_BLOK=40; // sınav düzeni: 40 müşterek + 40 branş\n","// sınav düzeni: 40 müşterek + 40 branş (kısa röntgende 10 + 10)\n")
d("function rontgenBaslat(){ if","function rontgenBaslat(kisaMi){ kisaMi=kisaMi===true; if")
d("rontgenDagilim(g).flatMap","rontgenDagilim(g,kisaMi?10:40).flatMap")
d("""<p class="rxNot">Her seferinde""","""${V2?`<button class="rxBtn ikincil" id="cekKisa">${IK.buyutec}<span>KISA RÖNTGEN</span><small>20 soru · yaklaşık 6 dakika</small></button>`:''}
  <p class="rxNot">Her seferinde""")
d("  if($('#devamR'))$('#devamR').onclick=aktifDevam;","  if($('#cekKisa'))$('#cekKisa').onclick=()=>{if(yarim){K.aktif=null;kaydet();}rontgenBaslat(true);};\n  if($('#devamR'))$('#devamR').onclick=aktifDevam;")
# --- check-up turları ---
d("  const s=maddeyeGoreSec(k,k.q.length,haric);","  const s=maddeyeGoreSec(k,V2?Math.min(CU_PARCA,k.q.length):k.q.length,haric);")
d("[`Yeni soru · ${kalanN}`,'#F3C24A']","[V2?`${kalanN} soru kaldı`:`Yeni soru · ${kalanN}`,'#F3C24A']")
d("const cevaplanan=durum==='devam'?","const bB=V2&&durum==='devam'?K.aktif.ids.length:bolumBoyu(x.k);const cevaplanan=durum==='devam'?")
d("durum==='devam'?cevaplanan/bolumBoyu(x.k):0","durum==='devam'?cevaplanan/bB:0")
d("cevaplanan+'/'+bolumBoyu(x.k)+' cevaplandı'","cevaplanan+'/'+bB+' cevaplandı'")
d("Her kanunda o kanundan çıkabilecek bütün sorular sorulur. Yarım bırakırsan kaldığın yerden devam edersin.","${V2?`Sorular ${CU_PARCA} soruluk turlarla gelir. Her turun sonunda eksik maddelerini görürsün, sonraki tur yeni sorularla devam eder.`:'Her kanunda o kanundan çıkabilecek bütün sorular sorulur. Yarım bırakırsan kaldığın yerden devam edersin.'}")
d("${kalanSorular(k,cu).length} yeni soru · çöz ${IK.sag}","${V2?`Sonraki tur · ${kalanSorular(k,cu).length} soru kaldı`:`${kalanSorular(k,cu).length} yeni soru · çöz`} ${IK.sag}")
# --- yanlışların tekrarı bitince geldiği yere dön ---
d("  YIGIN.pop();iz(()=>giris());\n","  YIGIN.pop();if(!V2)iz(()=>giris());\n")
d("K.aktif=null;kaydet();S=null;$('#geri').onclick=giris;\n}","K.aktif=null;kaydet();S=null;$('#geri').onclick=V2?(()=>{if(YIGIN.length){ekranaDon();derinlikBildir();}else giris();}):giris;\n}")
# --- giriş ---
d("  const gecmis=K.rontgenler||(K.rontgen?[K.rontgen]:[]);\n  $('#ekran').innerHTML=`\n","""  const gecmis=K.rontgenler||(K.rontgen?[K.rontgen]:[]);
  if(V2){girisV2(gecmis,rSoru,ozetler,yarimR,yarimC,yarimYazi);return;}
  $('#ekran').innerHTML=`
""")
d("/* RÖNTGEN SAYFASI: devam et / çek / sonuçlarım */","""/* v2 GİRİŞ: tek cümle durum + sıradaki adım + bütün kanunlardaki yanlışlar + iki ölçüm yolu */
function siradakiAdim(gecmis,yarimR,yarimC,yarimYazi){
  if(yarimR||yarimC)return {b:'Yarım kalanı tamamla',a:`${yarimR?'Röntgen':esc(kisa(BYID[K.aktif.meta.kanun]))+' check-up'} · ${yarimYazi(K.aktif)} cevaplandı`,f:()=>{if(!aktifDevam())giris();}};
  const R=gecmis[gecmis.length-1];
  if(!R&&!Object.keys(K.checkup).length)return {b:'Önce nerede eksik olduğunu gör',a:'Kısa röntgen · 20 soru, yaklaşık 6 dakika',f:()=>rontgenBaslat(true)};
  const y=yanlisHavuz();
  if(y.length>=10)return {b:'Yanlışlarını tekrar çöz',a:`${y.length} soru bekliyor · bir turda en çok ${CU_PARCA} soru`,f:yanlislarim};
  if(R){const set=new Set(R.ids);const z=KANUN.map(k=>kanunDurum(k,set,R)).filter(x=>x.n&&x.d<x.n&&!K.checkup[x.k.id]).sort((a,b)=>(w(b.k.id)*(1-b.oran))-(w(a.k.id)*(1-a.oran)))[0];
    if(z)return {b:`${esc(kisa(z.k))} check-up`,a:`Röntgende ${z.n} sorunun ${z.n-z.d} tanesini yanlış yaptın · ${Math.min(CU_PARCA,z.k.q.length)} soru`,f:()=>checkupBolum(z.k.id)};}
  const s=KANUN.filter(k=>K.checkup[k.id]&&kalanSorular(k,K.checkup[k.id]).length).sort((a,b)=>cuOzet(a,K.checkup[a.id]).oran-cuOzet(b,K.checkup[b.id]).oran)[0];
  if(s)return {b:`${esc(kisa(s))}: sonraki tur`,a:`${kalanSorular(s,K.checkup[s.id]).length} soru kaldı`,f:()=>checkupBolum(s.id,true)};
  return {b:'Yeni röntgen çek',a:'Ne kadar ilerlediğini gör',f:()=>rontgenSayfa()};
}
function girisV2(gecmis,rSoru,ozetler,yarimR,yarimC,yarimYazi){
  const R=gecmis[gecmis.length-1],h=R?hazirlik(new Set(R.ids),R):null,y=yanlisHavuz().length,s=siradakiAdim(gecmis,yarimR,yarimC,yarimYazi);
  $('#ekran').innerHTML=`<section class="v2Bas"><h2>Eksiğini bul, kapat</h2>
    <p>${h==null?'Birkaç soruyla hangi kanunda eksik olduğunu gösteririz. Sonra yalnız eksik maddelere çalışırsın.':`Son röntgenin ${tarihYaz(R.tarih)}: hazırlığın 100 üzerinden <b>${h}</b>.`}</p></section>
  <button class="v2Adim" id="adim"><small>SIRADAKİ ADIMIN</small><b>${s.b}</b><span>${s.a}</span><i>${IK.ok}</i></button>
  <button class="secim" id="bRontgen"><span class="secimIk">${IK.buyutec}</span><span class="secimMetin"><b>Röntgen</b><small>Bütün kanunlardan karışık sorular, kanun kanun sonuç</small><em>20 ya da ${rSoru} soru${gecmis.length?` · ${gecmis.length} sonuç`:''}</em></span><span class="secimOk">${IK.sag}</span></button>
  <button class="secim" id="bCheckup"><span class="secimIk">${IK.belge}</span><span class="secimMetin"><b>Check-up</b><small>Tek kanunu madde madde yokla</small><em>${ozetler?`${ozetler} kanunda sonucun var`:`${CU_PARCA} soruluk turlar`}</em></span><span class="secimOk">${IK.sag}</span></button>
  <button class="secim" id="bYanlis"><span class="secimIk">${IK.hedef}</span><span class="secimMetin"><b>Yanlışlarım</b><small>Bütün kanunlardaki yanlışların tek yerde</small><em>${y?`${y} soru bekliyor`:'Şu an bekleyen yanlışın yok'}</em></span><span class="secimOk">${IK.sag}</span></button>`;
  $('#adim').onclick=s.f;$('#bRontgen').onclick=rontgenSayfa;$('#bCheckup').onclick=checkupListe;$('#bYanlis').onclick=yanlislarim;
}
function yanlislarim(){
  iz(yanlislarim);
  document.body.classList.remove('sinavda','giriste');window.scrollTo({top:0});
  const ys=yanlisHavuz();const g=KANUN.map(k=>({k,q:ys.filter(q=>q.l===k.id)})).filter(x=>x.q.length).sort((a,b)=>b.q.length-a.q.length||w(b.k.id)-w(a.k.id));
  $('#ekran').innerHTML=`<div class="ustBar"><button class="geriIk" id="geri">‹</button><h2>Yanlışlarım</h2><span></span></div>
  ${ys.length?`<p class="kucukNot" style="text-align:center">Bir soru, en az iki gün arayla iki kez doğru yapılınca bu listeden çıkar.</p>
  <button class="anaBtn2" id="yCoz">Karışık çöz · ${Math.min(CU_PARCA,ys.length)} soru ${IK.ok}<small>toplam ${ys.length} soru bekliyor</small></button>
  <h3 class="bolumBaslik">Kanun kanun</h3>
  <section class="liste">${g.map(x=>`<button class="satir cu" data-id="${x.k.id}"><span class="satirIk">${IK.belge}</span><span class="satirMetin"><b>${esc(kisa(x.k))}</b><small>${x.q.length} yanlış</small></span><span class="satirOk">${IK.sag}</span></button>`).join('')}</section>`:'<p class="kucukNot" style="text-align:center">Bekleyen yanlışın yok. Röntgen ya da check-up çözdükçe yanlışların burada toplanır.</p>'}`;
  $('#geri').onclick=()=>{if(!window.merkezGeri())giris();};
  const coz=(q,ad)=>{if(kilit('rontgen'))return;basla(karistir(q).slice(0,CU_PARCA),ad,{tani:true,tur:'tekrar'});};
  if($('#yCoz'))$('#yCoz').onclick=()=>coz(ys,'Yanlışlarım');
  document.querySelectorAll('.satir.cu').forEach(b=>b.onclick=()=>{const x=g.find(x=>x.k.id===+b.dataset.id);coz(x.q,`${kisa(x.k)} · yanlışlar`);});
}
/* RÖNTGEN SAYFASI: devam et / çek / sonuçlarım */""")
io.open(F,'w',encoding='utf8',newline='').write(t.replace('\n','\r\n') if crlf else t)
