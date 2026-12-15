/**
 * YENİ AÇIK TEMA — Eksik Taraması'nın web sayfası (16 Ara 2026).
 *
 * Sayfa sunucudan gelir ve koyu lacivert yazılmıştır; sunucudaki kopyaya DOKUNULMAZ (öbür kullanıcılar eski
 * hâlini görür). Yalnız bayrağı açık telefonda, sayfa yüklenince bu kod sayfanın KENDİ stil kurallarındaki
 * renkleri açık temaya çevirir. Soru, puan, kayıt ve düğmelerin işi değişmez. Kural bulunamazsa sessizce geçer.
 */
export const MASA_TEMA_JS = `(function(){
  if (window.__yeniTema) return;
  var METIN='#1F2A22', SOLUK='#5E5A4E', KART='#FFFBF2', KENAR='#EADFC6';
  function oku(t){
    var m=/^#([0-9a-f]{3,8})$/i.exec(t);
    if(m){var h=m[1]; if(h.length===3) h=h.replace(/./g,'$&$&'); return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1];}
    m=/^rgba?\\(([^)]+)\\)$/i.exec(t); if(!m) return null;
    var p=m[1].split(/[\\s,\\/]+/).map(parseFloat); return [p[0],p[1],p[2],p.length>3&&!isNaN(p[3])?p[3]:1];
  }
  function tur(c){
    var r=c[0],g=c[1],b=c[2],x=Math.max(r,g,b),n=Math.min(r,g,b),d=x-n,l=(0.299*r+0.587*g+0.114*b)/255,h=0;
    if(d){h=x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4; h*=60;}
    var s=x?d/x:0;
    if(l<0.3) return (h<30||h>330)&&s>0.4?'koyuKirmizi':'koyu';
    if(s<0.2) return l>0.8?'acik':'gri';
    if(h>=25&&h<=60) return s>0.45?'altin':'acik';
    if(h<25||h>330) return 'kirmizi';
    if(h>=100&&h<=170) return 'yesil';
    return s>0.5?'mavi':l>0.8?'acik':'gri';
  }
  function cevir(renk,yer,altinDugme){
    var c=oku(renk); if(!c||c[3]===0) return renk; var t=tur(c),a=c[3];
    if(yer==='yazi') return {acik:METIN,gri:SOLUK,altin:'#8A5A12',kirmizi:'#A93226',koyuKirmizi:'#A93226',yesil:'#1F6B43',mavi:'#1F6B43',koyu:altinDugme?'#FFFFFF':METIN}[t];
    if(yer==='kenar') return {acik:KENAR,gri:KENAR,altin:a<0.9?'#EBCB78':'#C9A227',kirmizi:a<0.9?'#F1CFC5':'#D24B3E',koyuKirmizi:'#F1CFC5',yesil:a<0.9?'#BFD3B0':'#1F6B43',mavi:a<0.9?KENAR:'#1F6B43',koyu:KENAR}[t];
    if(t==='koyu') return KART;
    if(t==='koyuKirmizi') return '#FBEAE4';
    if(t==='acik'||t==='gri') return a<0.5?'#E6DDCB':KART;
    if(a<0.5) return {altin:'#FCF1D2',kirmizi:'#FBEAE4',yesil:'#EFF3E4',mavi:'#EFF3E4'}[t];
    return {altin:'#C9A227',kirmizi:'#D24B3E',yesil:'#1F6B43',mavi:'#1F6B43'}[t];
  }
  var RENK=/#[0-9a-f]{3,8}\\b|rgba?\\([^()]*\\)/gi;
  function kural(st){
    var m=st.cssText; if(!m) return;
    var altinDugme=/linear-gradient\\([^;]*(#F8D57A|248,\\s*213,\\s*122)/i.test(m);
    var y=m.split(/;(?![^(]*\\))/).map(function(d){
      var i=d.indexOf(':'); if(i<0) return d;
      var ad=d.slice(0,i).trim().toLowerCase(), v=d.slice(i+1);
      if(/url\\(/.test(v)) return d;
      if(ad==='text-shadow') return ad+': none';
      if(ad==='box-shadow') return ad+': '+(/none/.test(v)?'none':'0 3px 10px rgba(60,45,20,0.08)');
      if(/^background/.test(ad)){
        if(altinDugme&&/gradient/.test(v)) return ad+': linear-gradient(180deg,#2A7A50,#173F2A)';
        if(/gradient/.test(v)) return ad+': '+KART;
        return ad+': '+v.replace(RENK,function(c){return cevir(c,'zemin')});
      }
      if(/^(border|outline)/.test(ad)) return ad+': '+v.replace(RENK,function(c){return cevir(c,'kenar')});
      if(/^(color|fill|stroke|-webkit-text)/.test(ad)) return ad+': '+v.replace(RENK,function(c){return cevir(c,'yazi',altinDugme)});
      return d;
    }).join(';');
    if(y!==m) st.cssText=y;
  }
  function gez(ks){ for(var i=0;i<ks.length;i++){ var k=ks[i]; try{ if(k.style&&k.selectorText) { if(!/^:root$/.test(k.selectorText)) kural(k.style); } if(k.cssRules) gez(k.cssRules);}catch(e){} } }
  function uygula(){
    if (window.__yeniTema || !document.body) return;
    window.__yeniTema=1;
    for(var i=0;i<document.styleSheets.length;i++){ try{ gez(document.styleSheets[i].cssRules); }catch(e){} }
    var s=document.createElement('style'); s.id='yeni-tema';
    s.textContent=':root:root{color-scheme:light;--zemin:#F8F2E4;--zemin2:#FFFBF2;--panel:#FFFBF2;--panel2:#FFFBF2;--cizgi:#EADFC6;--cizgi2:#D9CBA8;--metin:#1F2A22;--soluk:#5E5A4E;--soluk2:#5E5A4E;--altin:#C9A227;--altin2:#8A5A12;--altinZemin:#FCF1D2;--sinyal:#1F6B43;--sinyalZemin:#EFF3E4;--dogru:#1F6B43;--dogruZemin:#EFF3E4;--yanlis:#A93226;--yanlisZemin:#FBEAE4}'
      +'html,body{background:#F8F2E4!important;color:#1F2A22}'
      +'#gece{display:none!important}'
      +'.secimIk,.satirIk,.hzIk{color:#8A5A12!important}'
      +'.btn.ana{background:linear-gradient(180deg,#2A7A50,#173F2A)!important;color:#fff!important;border-color:transparent!important}.btn.ana svg{color:#fff!important}'
      +'.btn.kucuk,.btn.kucuk.ana{background:#FFFBF2!important;color:#173F2A!important;border:1.5px solid #C9A227!important}.btn.kucuk svg{color:#173F2A!important}'
      +'.tzIk,.tuzakIk{color:#fff!important}#ozetAc svg{color:#fff!important}#ozetAc>span:first-child,#ozetAc [class*=Ik]{background:rgba(255,255,255,0.14)!important;border-color:rgba(255,255,255,0.35)!important}'
      +'.ilerle{background:#E6DDCB!important}.ilerle>span{background:#C9A227!important}'
      +'.pill{color:color-mix(in srgb,var(--p) 42%,#1F2A22)!important;background:color-mix(in srgb,var(--p) 14%,#FFFBF2)!important}'
      +'.gBaslik,.gAlt,.gSinava,.gGun{display:none!important}.geriIk{visibility:hidden}'
      +'.gMarka,.gManset,.heroBas,.ustBar h2,.hzSayi,.bolumBaslik,.secimMetin b,.secBaslik h3{color:#173F2A!important}'
      +'.gManset em,.heroBas em{color:#8A5A12!important}';
    document.head.appendChild(s);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',uygula); else uygula();
  window.addEventListener('load',uygula);
})(); true;`;
