/**
 * Oyun sayfası için YENİ AÇIK TEMA (yalnız yeniUI bayrağı açıkken).
 *
 * Oyun sayfası (assets/oyun/oyun-merkezi.html) koyu temalıdır ve sunucudan da gelir.
 * Sayfaya dokunmadan, WebView'e ENJEKTE edilen bir stil katmanıyla krem/yeşil/altın temaya
 * çevirilir. Yalnız görünüm: oyun mantığı, sorular, puan, kayıt değişmez. Sınıf/ID bulunmazsa
 * ilgili kural sessizce etkisiz kalır; betik hata fırlatmaz.
 *
 * Özgüllük: sayfanın kendi katmanları `!important` ve çok katmanlı olduğu için bütün kurallar
 * `#tel:not(#a):not(#b)` (üç id) ile yazılır; sayfanın hiçbir kuralı bunu geçemez.
 */

const R = {
  krem: '#F8F2E4',
  kart: '#FFFBF2',
  kenar: '#EADFC6',
  koyuYesil: '#173F2A',
  yesil: '#1F6B43',
  yesilAcik: '#E3F0E6',
  altin: '#C9A227',
  altinKoyu: '#8A5A12',
  altinZemin: '#F6E9BF',
  metin: '#1F2A22',
  soluk: '#5E5A4E',
  kirmizi: '#A93226',
  kirmiziAcik: '#F7E1DD',
};

// Üç id'lik özgüllük: #tel + iki sahte id.
const T = '#tel:not(#ya):not(#yb)';
// Sayfanın doğrudan body/html kuralları ve gövdeye eklenen katmanlar için.
const B = 'html body:not(#ya):not(#yb)';
const O = 'body #tanitimOrtu:not(#ya):not(#yb)';

export const OYUN_TEMA_CSS = `
/* ===== değişkenler: sayfanın var(--...) kullanan her yeri otomatik uyar ===== */
html:root:not(#ya):not(#yb){
  color-scheme:light;
  --lacivert:${R.koyuYesil}; --lacivert2:${R.yesil}; --metin:${R.metin};
  --kremZemin:${R.krem}; --kart:${R.kart}; --kenar:${R.kenar}; --ayirici:${R.kenar}; --soluk:${R.soluk};
  --altin:${R.altin}; --altinKoyu:${R.altinKoyu}; --altinMetin:${R.altinKoyu};
  --altinYuzey:${R.altinZemin}; --track:#E8DEC8; --golge:rgba(31,42,34,.08);
  --kirmizi:${R.kirmizi}; --yesil:${R.yesil}; --amber:${R.altinKoyu}; --ac:${R.altinKoyu};
}
${B}{background:${R.krem} !important;color:${R.metin} !important}
${B} #zerre, ${B} #konfeti{opacity:1}
${B} #tel .ust, ${B} .ust, ${B} .notlar{display:none !important}

/* ===== çerçeve ve zemin ===== */
${T}{background:${R.krem} !important;background-image:none !important;color:${R.metin} !important}
${T} #govde{background:${R.krem} !important;background-image:none !important;color:${R.metin} !important}
${T} #govde::before, ${T} #govde::after{background:none !important;box-shadow:none !important}
${T} #zerre{display:none !important}

/* ===== üst şerit: krem, koyu yazı ===== */
${T} #bar{background:${R.krem} !important;background-image:none !important;border-bottom:1px solid ${R.kenar} !important;
  box-shadow:none !important;color:${R.koyuYesil} !important;padding:10px 14px !important;gap:10px !important}
${T} #bar::after, ${T} #bar::before{background:none !important;box-shadow:none !important}
${T} #barBas, ${T} #barBas *{color:${R.koyuYesil} !important;font-family:Georgia,"Times New Roman",serif !important;
  text-transform:none !important;letter-spacing:0 !important;text-shadow:none !important;font-weight:700 !important}
${T} #barBas{font-size:19px !important}
${T} #barBas svg, ${T} #barBas .cArma{display:none !important}
${T} #barSag{display:inline-block !important;color:${R.koyuYesil} !important;background:${R.kart} !important;
  border:1px solid ${R.altin} !important;border-radius:999px !important;padding:4px 10px !important;
  font-size:12px !important;letter-spacing:0 !important;font-weight:700 !important;text-transform:none !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important;white-space:nowrap;flex:none !important}
${T} #barSag:empty{display:none !important}
${T} #geri, ${T} #nasil, ${T} #bildir{background:${R.kart} !important;border:1px solid ${R.kenar} !important;
  color:${R.koyuYesil} !important;box-shadow:0 1px 3px rgba(31,42,34,.08) !important;border-radius:50% !important;
  text-shadow:none !important;margin-left:0 !important}
${T} #geri{width:40px !important;height:40px !important;font-size:24px !important;padding:0 0 3px !important;
  align-items:center;justify-content:center}
${T} #nasil{width:36px !important;height:36px !important;font-size:16px !important;font-weight:800 !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} #bildir{width:36px !important;height:36px !important;padding:0 !important;font-size:0 !important;gap:0 !important;
  display:flex !important;align-items:center;justify-content:center}
${T} #bildir svg{width:16px !important;height:16px !important;color:${R.soluk} !important;stroke:${R.soluk} !important}
${T} #bildir::first-letter{font-size:15px !important;color:${R.soluk} !important}
${T} #geri:active, ${T} #nasil:active, ${T} #bildir:active{background:${R.altinZemin} !important}

/* ===== genel metin ===== */
${T} .cumle, ${T} .mt, ${T} .al, ${T} .c, ${T} .baslikS, ${T} .sucAd, ${T} .sucMt, ${T} .tAd, ${T} .kBas,
${T} .kAc, ${T} .asHak, ${T} label{color:${R.metin} !important;text-shadow:none !important}
${T} .aciklamaS, ${T} .aciklamaS *, ${T} .rf, ${T} .soruRef, ${T} .soruRef *, ${T} .etik, ${T} .tAmac{
  color:${R.soluk} !important;text-shadow:none !important;opacity:1 !important}
${T} .aciklamaS b, ${T} .aciklamaS strong{color:${R.metin} !important}
${T} [style*="color:var(--altin)"], ${T} [style*="color: var(--altin)"], ${T} [style*="color:var(--ac)"],
${T} [style*="color:var(--amber)"]{color:${R.altinKoyu} !important}
${T} [style*="color:var(--yesil)"]{color:${R.yesil} !important}
${T} [style*="color:var(--kirmizi)"]{color:${R.kirmizi} !important}
${T} [style*="opacity:.6"], ${T} [style*="opacity:.5"], ${T} [style*="opacity:.75"]{opacity:1 !important}
${T} .soruRef{background:none !important;border:none !important;box-shadow:none !important;
  font-size:12px !important;font-weight:700 !important;letter-spacing:.02em !important;text-transform:none !important}
${T} .soruRef svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}

/* ===== kartlar (soru, kaynak, çivi, genel yüzeyler) ===== */
${T} .cumle, ${T} .kaynak, ${T} .civ, ${T} .terazi, ${T} .sonuc, ${T} .kilitKart, ${T} .ipKart, ${T} .siraGorev,
${T} .siraSat, ${T} .dyKart, ${T} .asKelime, ${T} .asUst, ${T} .merdiven, ${T} .haritaUst, ${T} .duello,
${T} #hedef .hs, ${T} .sinavRozet, ${T} .premSat, ${T} .grupKart, ${T} .tanitim, ${T} .gkart{
  background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;
  border-radius:16px !important;box-shadow:0 1px 3px rgba(31,42,34,.06) !important;color:${R.metin} !important;
  backdrop-filter:none !important;-webkit-backdrop-filter:none !important}
${T} .cumle{font-size:17px !important;line-height:1.5 !important;font-weight:600 !important;padding:16px !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .cumle::before, ${T} .cumle::after, ${T} .kaynak::before, ${T} .civ::before{background:none !important;display:none !important}
${T} .kaynak .rf{color:${R.altinKoyu} !important;font-weight:800 !important}
${T} .kaynak .mt{color:${R.metin} !important}
${T} .civ{border-color:${R.altin} !important;background:${R.altinZemin} !important}
${T} .civ .e{color:${R.altinKoyu} !important;font-weight:800 !important;opacity:1 !important}
${T} .civ .c{color:${R.metin} !important}
${T} .civ svg, ${T} .rf svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${T} .ipKart .ipBas{color:${R.altinKoyu} !important}
${T} .ipKart .ipGovde{color:${R.metin} !important}
${T} .siraGorev .sgEt{background:${R.altinZemin} !important;color:${R.altinKoyu} !important}

/* ===== düğmeler: ana düğme koyu yeşil, ikincil beyaz çerçeveli ===== */
${T} .btn, ${T} button.btn{background:${R.kart} !important;background-image:none !important;
  border:1.5px solid ${R.kenar} !important;color:${R.koyuYesil} !important;border-radius:14px !important;
  box-shadow:none !important;text-shadow:none !important;font-weight:800 !important;letter-spacing:.02em !important;
  min-height:46px;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .btn.ana, ${T} .btn.altin, ${T} button.btn.ana, ${T} button.btn.altin, ${T} #kPrem, ${T} #tKapat,
${T} #rumuzKaydet, ${T} #bY, ${T} #bI{background:${R.koyuYesil} !important;background-image:none !important;
  border:1.5px solid ${R.altin} !important;color:#FFFFFF !important;
  box-shadow:0 2px 6px rgba(23,63,42,.18) !important}
${T} .btn.hafif, ${T} #bPaylas, ${T} #bH, ${T} #kGeri, ${T} #rumuzAtla, ${T} #a2{background:${R.kart} !important;
  color:${R.koyuYesil} !important;border:1.5px solid ${R.kenar} !important;box-shadow:none !important}
${T} .btn:disabled{opacity:.5 !important}
${T} .btn svg{color:currentColor !important;stroke:currentColor !important}

/* ===== haritanın ilerleme kartı ===== */
${T} .haritaUst{background:${R.kart} !important;margin:10px 12px 8px !important;padding:12px 12px 10px !important;border-radius:16px !important}
${T} #ilerlemeOzet{gap:8px !important}
${T} #ilerlemeOzet .kutu{background:${R.krem} !important;border:1px solid ${R.kenar} !important;border-radius:12px !important;
  box-shadow:none !important;color:${R.koyuYesil} !important}
${T} #ilerlemeOzet .kutu b{color:${R.koyuYesil} !important;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} #ilerlemeOzet .kutu span{color:${R.soluk} !important;letter-spacing:.04em !important;opacity:1 !important}
${T} .siraBtn{background:${R.kart} !important;background-image:none !important;border:1.5px solid ${R.kenar} !important;
  color:${R.koyuYesil} !important;box-shadow:none !important;border-radius:12px !important;font-weight:700 !important;min-height:44px}
${T} .siraBtn svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${T} .haritaUst .aciklamaS{color:${R.soluk} !important}
${T} .haritaUst::before{content:"";position:absolute;left:-14px;right:-14px;top:-30px;height:30px;background:${R.krem}}
${T} #harita{background:none !important}
${T} .bolgeBas{background:none !important;border:none !important;color:${R.soluk} !important;
  letter-spacing:.12em !important;text-shadow:none !important;opacity:1 !important}
${T} .bolgeBas::before, ${T} .bolgeBas::after{background:${R.kenar} !important}
${T} #yolCizgi path:first-child{stroke:#E2D6B8 !important;stroke-dasharray:none !important;stroke-width:6 !important}
${T} #yolCizgi path:last-child{stroke:${R.altin} !important;stroke-width:6 !important}

/* ===== bölüm düğümleri: beyaz yuvarlak; sıradaki altın çerçeveli ===== */
${T} .dugum{background:${R.kart} !important;background-image:none !important;border:1.5px solid ${R.kenar} !important;
  color:${R.koyuYesil} !important;box-shadow:0 2px 5px rgba(31,42,34,.10) !important;text-shadow:none !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important;opacity:1 !important}
${T} .dugum .no{color:inherit !important;background:none !important;border:none !important;font-weight:800 !important;font-size:21px !important}
${T} .dugum.simdi{background:${R.altinZemin} !important;border:3px solid ${R.altin} !important;color:${R.koyuYesil} !important;
  box-shadow:0 3px 10px rgba(201,162,39,.30) !important}
${T} .dugum.bitti{background:${R.kart} !important;border:1.5px solid ${R.kenar} !important;color:${R.koyuYesil} !important}
${T} .dugum.acik:not(.simdi){background:${R.kart} !important;border:1.5px solid ${R.altin} !important;color:${R.koyuYesil} !important}
${T} .dugum.kilit{background:#F0E8D6 !important;border:1.5px solid ${R.kenar} !important;color:${R.soluk} !important;box-shadow:none !important}
${T} .dugum.kilit .no{color:${R.soluk} !important}
${T} .dugum.para{background:#F0E8D6 !important;border:1.5px dashed ${R.altinKoyu} !important;color:${R.altinKoyu} !important;box-shadow:none !important}
${T} .dugum.para .no{color:${R.altinKoyu} !important}
${T} .dugum .yildiz{bottom:-14px !important}
${T} .dugum .yildiz .d{color:${R.altin} !important;text-shadow:none !important}
${T} .dugum .yildiz .b{color:#D9CDB0 !important}
${T} .dugum .sure{color:${R.soluk} !important;background:${R.krem} !important;text-shadow:none !important}
${T} .dugum .kilitRozet{background:${R.kart} !important;color:${R.soluk} !important;border:1px solid ${R.kenar} !important}
${T} .dugum.para .kilitRozet svg{display:none !important}
${T} .dugum.para .kilitRozet{display:none !important}

/* ===== şıklar: beyaz kart, altın ince kenar; doğru yeşil, yanlış kırmızı ===== */
${T} .sik, ${T} .cip, ${T} .ymKart, ${T} .ek, ${T} .hk, ${T} .jk, ${T} .mSat{
  background:${R.kart} !important;background-image:none !important;border:1.5px solid ${R.kenar} !important;
  color:${R.metin} !important;box-shadow:0 1px 3px rgba(31,42,34,.06) !important;text-shadow:none !important;
  border-radius:14px !important;opacity:1 !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .sik .h, ${T} .sik span:first-child{color:${R.altinKoyu} !important}
${T} .sik .h{background:${R.altinZemin} !important;border:1px solid ${R.altin} !important;border-radius:50% !important}
${T} .sik.ok, ${T} .cip.ok, ${T} .ymKart.ok, ${T} .ek.ok, ${T} .hk.ok{background:${R.yesilAcik} !important;
  border-color:${R.yesil} !important;color:${R.koyuYesil} !important}
${T} .sik.ok .h{background:${R.yesil} !important;border-color:${R.yesil} !important;color:#fff !important}
${T} .sik.ok span, ${T} .sik.hata span{color:inherit !important}
${T} .sik.hata, ${T} .cip.hata, ${T} .ymKart.hata{background:${R.kirmiziAcik} !important;border-color:${R.kirmizi} !important;
  color:${R.kirmizi} !important}
${T} .sik.hata .h{background:${R.kirmizi} !important;border-color:${R.kirmizi} !important;color:#fff !important}
${T} .sik.sil{opacity:.45 !important;text-decoration:line-through}
${T} .ek.secili{background:${R.altinZemin} !important;border-color:${R.altin} !important;color:${R.metin} !important}
${T} .ek .ekRef, ${T} .ek .sm, ${T} .hk .et{color:${R.altinKoyu} !important}
${T} #makamSerit{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;box-shadow:none !important}
${T} .bosluk{background:${R.altinZemin} !important;border-bottom:2px solid ${R.altin} !important;color:${R.altinKoyu} !important;
  border-radius:6px !important}
${T} .bosluk.ok{background:${R.yesilAcik} !important;border-color:${R.yesil} !important;color:${R.yesil} !important}
${T} .bosluk.hata{background:${R.kirmiziAcik} !important;border-color:${R.kirmizi} !important;color:${R.kirmizi} !important}

/* ===== sonuç ve mesaj kartları ===== */
${T} .sonuc{background:${R.kart} !important;padding:18px 14px !important}
${T} .sonuc .puanS{color:${R.koyuYesil} !important;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important;text-shadow:none !important}
${T} .sonuc .bs{color:${R.metin} !important;text-shadow:none !important}
${T} .sonuc .al, ${T} .al{color:${R.soluk} !important}
${T} .sonuc .al b{color:${R.altinKoyu} !important}
${T} .duello .dSat, ${T} .duello .dSonuc{color:${R.metin} !important}
${T} #aySA, ${T} #bSA, ${T} #hSA, ${T} #ySA, ${T} #tSA, ${T} #mSA, ${T} #eSA, ${T} #cSA{background:none !important;background-image:none !important}

/* ===== doğru/yanlış oyunu ===== */
${T} .sayacBar{background:#E8DEC8 !important;border-radius:999px !important}
${T} .sayacBar i{background:${R.altin} !important;background-image:none !important}
${T} #dSar .dyKart{font-size:19px !important;line-height:1.5 !important;font-weight:600 !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important;color:${R.metin} !important}
${T} #dSar .dyKart.dogru{border-color:${R.yesil} !important;background:${R.yesilAcik} !important}
${T} #dSar .dyKart.yanlis{border-color:${R.kirmizi} !important;background:${R.kirmiziAcik} !important}
${T} #dSar::before, ${T} #dSar::after{background:none !important}
${T} .dyDamga{color:${R.metin} !important;text-shadow:none !important}
${T} .dyDamga.dogru{color:${R.yesil} !important}
${T} .dyDamga.yanlis{color:${R.kirmizi} !important}
${T} #dYes.btn, ${T} .btn.dogruB{background:${R.yesilAcik} !important;border:2px solid ${R.yesil} !important;color:${R.yesil} !important}
${T} #dNo.btn, ${T} .btn.yanlisB{background:${R.kirmiziAcik} !important;border:2px solid ${R.kirmizi} !important;color:${R.kirmizi} !important}
${T} #dYes::before, ${T} #dNo::before{filter:none !important}
${T} .dySatir, ${T} .dySatir *{color:${R.metin} !important}
${T} .dySatir .rozetD{color:${R.koyuYesil} !important}

/* ===== rütbe merdiveni ===== */
${T} .merdiven{padding:8px !important}
${T} .mSat{background:${R.krem} !important;box-shadow:none !important;color:${R.soluk} !important}
${T} .mSat.akt{background:${R.altinZemin} !important;border-color:${R.altin} !important;color:${R.metin} !important}
${T} .mSat.gec{background:${R.yesilAcik} !important;border-color:${R.yesil} !important;color:${R.yesil} !important}
${T} .mSat .n{color:inherit !important;background:none !important}
${T} .jk{color:${R.koyuYesil} !important;font-weight:700 !important}
${T} .jk .ji, ${T} .jk svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${T} .jk:disabled{opacity:.45 !important}
${T} #mJok, ${T} #mJok *{color:${R.metin} !important}

/* ===== sıraya diz, süre şeridi ===== */
${T} #hedef{background:none !important}
${T} #hedef .hs{background:${R.kart} !important;color:${R.metin} !important}
${T} #hedef .hs .no{background:${R.koyuYesil} !important;background-image:none !important;color:#fff !important}
${T} #hedef .hs b{color:${R.altinKoyu} !important}
${T} .havuz .hk{color:${R.metin} !important}

/* ===== ceza terazisi ===== */
${T} .terazi{padding:14px !important}
${T} .slotSat label{color:${R.metin} !important}
${T} .slotSat b{color:${R.koyuYesil} !important}
${T} .tBar{background:#E8DEC8 !important;border-radius:999px !important}
${T} .tBar .tahmin{background:${R.altin} !important;background-image:none !important}
${T} .tBar .gercek{background:${R.yesil} !important;background-image:none !important}
${T} input[type=range]{accent-color:${R.yesil} !important;background:none !important}

/* ===== adam asmaca: doğru harf yeşil, yanlış soluk ===== */
${T} .asUst, ${T} .asKelime{padding:10px !important}
${T} .asAdam, ${T} .asAdam *{stroke:${R.koyuYesil} !important}
${T} .asHak, ${T} .asHak b{color:${R.koyuYesil} !important}
${T} .asHaklarBas{color:${R.soluk} !important}
${T} .asHaklarNo{color:${R.koyuYesil} !important;text-shadow:none !important}
${T} .asNasil, ${T} .asNasil span{color:${R.koyuYesil} !important;background:${R.kart} !important;border-color:${R.kenar} !important}
${T} .asNasil svg{stroke:${R.koyuYesil} !important;color:${R.koyuYesil} !important}
${T} .asNokta i{background:#E8DEC8 !important;border-color:${R.kenar} !important;box-shadow:none !important}
${T} .asNokta i.k, ${T} .asNokta i.on, ${T} .asNokta i.dolu{background:${R.kirmizi} !important}
${T} .asH{background:${R.kart} !important;background-image:none !important;border:1.5px solid ${R.altin} !important;
  color:${R.koyuYesil} !important;box-shadow:0 1px 3px rgba(31,42,34,.08) !important;text-shadow:none !important;border-radius:10px !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .asH.yanlis, ${T} .asH.kayip{color:${R.kirmizi} !important;border-color:${R.kirmizi} !important}
${T} #altSabit{background:${R.krem} !important;background-image:none !important;box-shadow:none !important;border-top:1px solid ${R.kenar} !important}
${T} .tus{background:${R.kart} !important;background-image:none !important;
  border:1px solid ${R.kenar} !important;color:${R.koyuYesil} !important;box-shadow:0 1px 2px rgba(31,42,34,.10) !important;
  text-shadow:none !important;opacity:1 !important;border-radius:9px !important;font-weight:800 !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .kr .tus.yok, ${T} .tus.yok{background:#EFE8D8 !important;color:#8A8470 !important;border-color:#E4DAC2 !important}
${T} .kr .tus.var, ${T} .tus.var{background:${R.yesil} !important;border-color:${R.yesil} !important;color:#fff !important}
${T} .kr .tus.yer, ${T} .tus.yer{background:${R.koyuYesil} !important;border-color:${R.koyuYesil} !important;color:#fff !important}
${T} .kr .tus.dogru, ${T} .tus.ok{background:${R.yesil} !important;border-color:${R.yesil} !important;color:#fff !important}
${T} .kr .tus.yanlis, ${T} .tus.hata{background:#EFE8D8 !important;color:#8A8470 !important}
${T} .kr .tus.kullanildi, ${T} .tus:disabled{background:#EFE8D8 !important;color:#8A8470 !important}

/* ===== günün maddesi ızgarası ===== */
${T} .hc{background:${R.kart} !important;background-image:none !important;border:1.5px solid ${R.kenar} !important;
  color:${R.koyuYesil} !important;box-shadow:none !important;text-shadow:none !important;
  font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .hc.var{background:${R.altinZemin} !important;border-color:${R.altin} !important;color:${R.altinKoyu} !important}
${T} .hc.yer{background:${R.yesil} !important;border-color:${R.yesil} !important;color:#fff !important}
${T} .hc.yok{background:#EFE8D8 !important;color:#6B6554 !important;border-color:#E4DAC2 !important}
${T} .hc.blok{background:${R.krem} !important;border-color:${R.krem} !important}

/* ===== çengel bulmaca ===== */
${T} #cengel td.ac, ${T} #cengel td.ac.vurgu{background:${R.kart} !important;background-image:none !important;
  border:1px solid ${R.kenar} !important;color:${R.koyuYesil} !important;box-shadow:none !important;text-shadow:none !important}
${T} #cengel td.ac.vurgu{background:${R.altinZemin} !important}
${T} #cengel td.ac.imlec{background:${R.altin} !important;background-image:none !important;border-color:${R.altinKoyu} !important;color:${R.metin} !important}
${T} #cengel td.ac .hf, ${T} #cengel td .hf{color:${R.koyuYesil} !important;text-shadow:none !important}
${T} #cengel td.ac.imlec .hf{color:${R.metin} !important}
${T} #cengel td.blok{background:#E2D8C0 !important;background-image:none !important;border-color:#E2D8C0 !important}
${T} #cengel td .no, ${T} #cengel td .nm{color:${R.altinKoyu} !important}
${T} #cengel td.ac.dogru .hf, ${T} #cengel td.dogru .hf{color:${R.yesil} !important}
${T} #cengel td.ac.hata .hf, ${T} #cengel td.hata .hf{color:${R.kirmizi} !important}
${T} .ipAcik{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;color:${R.metin} !important;
  box-shadow:none !important;border-radius:14px !important}
${T} .ipAcik b, ${T} .ipAcik span{color:${R.metin} !important;text-shadow:none !important}
${T} .ipAcik .ipKunye, ${T} .ipAcik .ipKunye *{color:${R.soluk} !important}
${T} .turRozet, ${T} .cRozet{background:${R.altinZemin} !important;background-image:none !important;color:${R.altinKoyu} !important;
  border:1px solid ${R.altin} !important}
${T} .cBas, ${T} .cBasAd, ${T} .cBasAlt{color:${R.koyuYesil} !important}
${T} #cSA .aciklamaS{background:${R.kart} !important;border:1.5px solid ${R.kenar} !important;color:${R.metin} !important}
${T} #cSA .aciklamaS[style*="yesil"]{border-color:${R.yesil} !important;color:${R.yesil} !important}
${T} #cSA .aciklamaS[style*="kirmizi"]{border-color:${R.kirmizi} !important;color:${R.kirmizi} !important}
${T} .ipNo{background:${R.kart} !important;color:${R.koyuYesil} !important;border:1px solid ${R.kenar} !important}
${T} .ipNo.akt{background:${R.altin} !important;color:${R.metin} !important}
${T} .ipNo.bitti{background:${R.yesilAcik} !important;color:${R.yesil} !important;border-color:${R.yesil} !important}

/* ===== kilit perdesi, nasıl oynanır, rumuz, sıralama ===== */
${T} .kilitKart{padding:18px !important;text-align:center}
${T} .kIk, ${T} .kIk svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${T} .kListe, ${T} .kListe *{color:${R.metin} !important}
${T} .kBas{color:${R.koyuYesil} !important;font-family:Georgia,serif !important}
${O}{background:rgba(31,42,34,.45) !important;backdrop-filter:none !important}
${O} .tanitim{background:${R.kart} !important;border:1px solid ${R.kenar} !important;color:${R.metin} !important;border-radius:20px !important}
${O} .tAd{color:${R.koyuYesil} !important;font-family:Georgia,serif !important;font-weight:700 !important}
${O} .tAmac, ${O} .tAdim, ${O} .tAdim li{color:${R.metin} !important}
${O} .tAdim li::marker{color:${R.altinKoyu} !important}
${O} .tPuan, ${O} .tPuan *{color:${R.metin} !important;background:${R.altinZemin} !important;border-radius:12px}
${O} .tIk, ${O} .tIk svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${O} #tKapat{background:${R.koyuYesil} !important;color:#fff !important;border:1.5px solid ${R.altin} !important}
${T} #rumuzGirdi{background:${R.kart} !important;color:${R.metin} !important;border:1.5px solid ${R.kenar} !important}
${T} .siraSat{color:${R.metin} !important}
${T} .siraSat .kim, ${T} .siraSat .deger{color:${R.metin} !important}
${T} .siraSat .alt{color:${R.soluk} !important}
${T} .siraSat.ben{background:${R.altinZemin} !important;border-color:${R.altin} !important}
${T} .siraSat .sira{color:${R.koyuYesil} !important;background:none !important}

/* ===== menü (uygulamanın kendi menüsü önde olsa da arkada kalır) ===== */
${T} .tile, ${T} .katBtn, ${T} .sinavRozet, ${T} .premSat{background:${R.kart} !important;background-image:none !important;
  border:1px solid ${R.kenar} !important;color:${R.metin} !important;box-shadow:0 1px 3px rgba(31,42,34,.06) !important;
  backdrop-filter:none !important;text-shadow:none !important}
${T} .tile *, ${T} .katBtn *, ${T} .sinavRozet *{color:${R.metin} !important;text-shadow:none !important}
${T} .tile .ad{color:${R.koyuYesil} !important;font-family:Georgia,serif !important;font-weight:700 !important}
${T} .tile .ikon, ${T} .tile .ikon *{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important;background:none !important}
${T} .katBtn.ac{background:${R.koyuYesil} !important;color:#fff !important}
${T} .katBtn.ac *{color:#fff !important}
${T} .grupBas{color:${R.soluk} !important;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important;letter-spacing:.1em !important}
${T} .tile::before{background:${R.altin} !important}

/* ===== ikinci tur düzeltmeler ===== */
${T} #bar{flex-wrap:nowrap !important}
${T} #barBas{min-width:0 !important;overflow:hidden !important;text-overflow:ellipsis !important}
${T} #bar *{text-transform:none !important}
${T} #bar .cBas, ${T} #bar .cBas *{color:${R.koyuYesil} !important;font-family:Georgia,"Times New Roman",serif !important}
${T} #cengelSar, ${T} #cengelSar::before, ${T} #cengelSar::after{background:none !important;background-image:none !important;box-shadow:none !important}
${T} .dugum .yildiz .d{color:${R.altinKoyu} !important}
${T} .dugum .yildiz .b{color:${R.soluk} !important}
${T} .sonuc span[style*="var(--altin)"]{color:${R.altinKoyu} !important}
${T} .sonuc span[style*="var(--track)"]{color:${R.soluk} !important}
${T} .al b, ${T} .aciklamaS b[style]{color:${R.altinKoyu} !important}

/* doğru / yanlış */
${T} .dySkor{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;box-shadow:none !important}
${T} .dySkor>div+div{border-left-color:${R.kenar} !important}
${T} .dySkor .orta .dySkorUst, ${T} .dySkor .orta .dySkorUst small{color:${R.metin} !important}
${T} .dySkor .iyi .dySkorUst, ${T} .dySkor .iyi .dySkorAlt{color:${R.yesil} !important}
${T} .dySkor .kotu .dySkorUst, ${T} .dySkor .kotu .dySkorAlt{color:${R.kirmizi} !important}
${T} .dySkor .dySkorAlt{color:${R.soluk} !important}
${T} .dySkor .iyi .dySkorAlt{color:${R.yesil} !important}
${T} .dySkor .kotu .dySkorAlt{color:${R.kirmizi} !important}
${T} .dySkorIk{color:currentColor !important;stroke:currentColor !important}
${T} .dySure, ${T} .dySure *{text-shadow:none !important}
${T} .dySureIk{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${T} .dySureNo{color:${R.koyuYesil} !important;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif !important}
${T} .dySureIz{background:#E8DEC8 !important}
${T} .dySureIz i{background:${R.altin} !important;background-image:none !important}
${T} .dySureNot{color:${R.soluk} !important}
${T} #dSar{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;box-shadow:0 1px 3px rgba(31,42,34,.06) !important}
${T} #dSar::before{background:${R.altin} !important;background-image:none !important;color:${R.metin} !important;box-shadow:none !important}
${T} #dRef, ${T} #dRef *{color:${R.altinKoyu} !important;opacity:1 !important}
${T} #dRef b{color:${R.metin} !important}
${T} #dRef span[style*="yesil"]{color:${R.yesil} !important}
${T} #dRef span[style*="kirmizi"]{color:${R.kirmizi} !important}
${T} #dK, ${T} #dK.ok, ${T} #dK.hata{background:none !important;background-image:none !important;border-color:${R.kenar} !important;box-shadow:none !important;
  font-family:Georgia,"Times New Roman",serif !important;color:${R.metin} !important}
${T} #dK.ok{color:${R.yesil} !important}
${T} #dK.hata{color:${R.kirmizi} !important}
${T} .dyDamga.ok{background:${R.yesil} !important;color:#FFFFFF !important;border-color:#fff !important;text-shadow:none !important}
${T} .dyDamga.hata{background:${R.kirmizi} !important;color:#FFFFFF !important;border-color:#fff !important;text-shadow:none !important}
${T} .dySat .btn .dyAd{color:inherit !important}
${T} .dySat .btn .dyAlt{color:inherit !important;opacity:1 !important}
${T} #dYes.btn .dyAd, ${T} #dYes.btn .dyAlt{color:${R.yesil} !important}
${T} #dNo.btn .dyAd, ${T} #dNo.btn .dyAlt{color:${R.kirmizi} !important}
${T} #dYes::before{color:${R.yesil} !important;background-color:transparent !important}
${T} #dNo::before{color:${R.kirmizi} !important;background-color:transparent !important}

/* süre şeridi / sıraya diz */
${T} .hk .et, ${T} .havuz .hk .et{background:${R.altinZemin} !important;background-image:none !important;color:${R.altinKoyu} !important;
  border:1px solid ${R.altin} !important;text-shadow:none !important}
${T} .siraGorev, ${T} .siraGorev span, ${T} .siraGorev span *{color:${R.metin} !important}
${T} .siraGorev .sgEt{color:${R.altinKoyu} !important}
${T} .siraGorev b{color:${R.koyuYesil} !important}
${T} #hedef::before{color:${R.soluk} !important}
${T} .havuz::before{color:${R.soluk} !important}
${T} .baslikS{font-family:Georgia,"Times New Roman",serif !important;color:${R.koyuYesil} !important}
${T} #hedef .hs{background:${R.kart} !important;border:1px solid ${R.altin} !important;box-shadow:none !important}
${T} #hedef .hs .no{background:${R.koyuYesil} !important;color:#fff !important}
${T} #hedef .hs span[style*="opacity"]{color:${R.soluk} !important;opacity:1 !important}

/* ceza terazisi */
${T} .slotSat{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;box-shadow:none !important}
${T} .slotSat label, ${T} .slotSat label *{color:${R.soluk} !important;text-shadow:none !important}
${T} .slotSat b{color:${R.koyuYesil} !important}
${T} .tBar .etik{color:${R.soluk} !important}
${T} #tOk:disabled{opacity:1 !important;background:#5A665B !important;border-color:#5A665B !important}

/* adam asmaca */
${T} .asHaklar{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;box-shadow:none !important}
${T} .asHaklarBas{color:${R.soluk} !important}
${T} .asHaklarNo{color:${R.koyuYesil} !important;text-shadow:none !important}
${T} .asNokta i{background:${R.koyuYesil} !important}
${T} .asNokta i.bos{background:#E2D8C0 !important}
${T} .asH.ac{background:${R.kart} !important;border-color:${R.altin} !important;color:${R.koyuYesil} !important}
${T} .asH.kacan{background:${R.kirmiziAcik} !important;border-color:${R.kirmizi} !important;color:${R.kirmizi} !important}
${T} .asYanlis, ${T} .asYanlis *{color:${R.soluk} !important}
${T} #asKlavye .tus.kul{background:#EFE8D8 !important;border-color:#E4DAC2 !important;color:#6B6554 !important;opacity:1 !important}
${T} #asKlavye .tus.kul.yt-dogru{background:${R.yesil} !important;border-color:${R.yesil} !important;color:#FFFFFF !important}
${T} #asKlavye .tus.kul.yt-yanlis{background:#EFE8D8 !important;color:#6B6554 !important;text-decoration:line-through}

/* çengel hücreleri: doğru yeşil, yanlış kırmızı */
${T} #cengel td.ac.dogru .hf{color:${R.yesil} !important}
${T} #cengel td.ac.yanlis{background:${R.kirmiziAcik} !important;border-color:${R.kirmizi} !important}
${T} #cengel td.ac.yanlis .hf{color:${R.kirmizi} !important}
${T} #cengel td.ac.imlec .nm, ${T} #cengel td .nm{color:${R.altinKoyu} !important}
${T} #cengel td.ac.imlec .nm{color:${R.metin} !important}
${T} #cengel td.ac.imlec{background:${R.altin} !important}
${T} #cengel td.ac.imlec.yanlis{background:${R.kirmiziAcik} !important;border-color:${R.kirmizi} !important}
${T} #cengel td.ac.imlec.yanlis .nm{color:${R.kirmizi} !important}
${T} #cengel td.ac.imlec.yanlis .hf{color:${R.kirmizi} !important}

/* günün maddesi: arkadaş ligi */
${T} .lig .sr{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;color:${R.metin} !important}
${T} .lig .sr .ad, ${T} .lig .sr .sk{color:${R.metin} !important}
${T} .lig .sr .no{color:${R.altinKoyu} !important;background:none !important}
${T} .lig .sr.ben{background:${R.altinZemin} !important;border-color:${R.altin} !important}
${T} .lig .sr.ben .ad, ${T} .lig .sr.ben .no, ${T} .lig .sr.ben .sk{color:${R.metin} !important}

/* şık işaretleri (A B C D ve noktalar) */
${T} #cipler .cip::before, ${T} .cip::before{background:${R.altinZemin} !important;background-image:none !important;
  color:${R.altinKoyu} !important;border:1px solid ${R.altin} !important}
${T} .cip.ok::before{background:${R.yesil} !important;border-color:${R.yesil} !important;color:#fff !important}
${T} .cip.hata::before{background:${R.kirmizi} !important;border-color:${R.kirmizi} !important;color:#fff !important}
${T} .cip::after{color:${R.soluk} !important}
${T} .aciklamaS::before{display:none !important}
${T} .sik .h{color:${R.altinKoyu} !important;font-weight:800 !important}
${T} .sik.ok .h, ${T} .sik.hata .h{color:#fff !important}

/* kim yapar: işlem kartları ve makam çipleri */
${T} #isListe .ek::after{color:${R.altinKoyu} !important;background:${R.altinZemin} !important;background-image:none !important;border-color:${R.altin} !important}
${T} #isListe .ek.secili{background:${R.altinZemin} !important;border-color:${R.altin} !important;box-shadow:none !important}
${T} #isListe .ek.secili::after{background:${R.altin} !important;color:${R.metin} !important;border-color:${R.altinKoyu} !important}
${T} #isListe .ek.ok{background:${R.yesilAcik} !important;border-color:${R.yesil} !important;opacity:1 !important}
${T} #isListe .ek.ok::after{color:${R.yesil} !important;background:${R.yesilAcik} !important;border-color:${R.yesil} !important}
${T} #makamSerit .ek{background:${R.kart} !important;background-image:none !important;border:1.5px solid ${R.kenar} !important;color:${R.metin} !important}
${T} #makamSerit .ek::before{background:${R.altin} !important;box-shadow:none !important}
${T} #makamSerit .ek.ok{background:${R.yesilAcik} !important;border-color:${R.yesil} !important;color:${R.yesil} !important;opacity:1 !important}
${T} #makamSerit .ek.ok::before{background:${R.yesil} !important}
${T} #makamSerit .ek.secili{background:${R.altinZemin} !important;border-color:${R.altin} !important}
${T} #isListe .ek .ekRef{background:${R.altinZemin} !important;color:${R.altinKoyu} !important;border:1px solid ${R.altin} !important}

/* rütbe merdiveni üst kartı */
${T} .mKart{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;box-shadow:0 1px 3px rgba(31,42,34,.06) !important}
${T} .mNisan{background:${R.altinZemin} !important;background-image:none !important;border:1px solid ${R.altin} !important;color:${R.altinKoyu} !important}
${T} .mNisan svg{color:${R.altinKoyu} !important;stroke:${R.altinKoyu} !important}
${T} .mRutbe{color:${R.koyuYesil} !important;font-family:Georgia,"Times New Roman",serif !important}
${T} .mKartNot, ${T} .mKalan, ${T} .mSay{color:${R.soluk} !important}
${T} .mKalan b{color:${R.altinKoyu} !important}
${T} .mKart hr{border-top-color:${R.kenar} !important}
${T} .mIz{background:#E8DEC8 !important}
${T} .mIz i{background:${R.altin} !important;background-image:none !important}

/* emoji ile başlayan düğme ve yazılar: ilk karakter gizlenir */
${T} #bPaylas::first-letter, ${T} #kPrem::first-letter, ${T} .duello .dSonuc::first-letter{font-size:0 !important;line-height:0 !important}

/* doğru/yanlış sonuç listesi ve menü başlıkları */
${T} .dySatir{background:${R.kart} !important;background-image:none !important;border:1px solid ${R.kenar} !important;
  border-left:4px solid ${R.kirmizi} !important;box-shadow:none !important}
${T} .dySatir.dogru{border-left-color:${R.yesil} !important}
${T} .dySatir .dyIf{color:${R.metin} !important}
${T} .dySatir .dyRef{color:${R.soluk} !important}
${T} .dySatir .rozetY{background:${R.kirmiziAcik} !important;color:${R.kirmizi} !important;border:1px solid ${R.kirmizi} !important}
${T} .dySatir .rozetD{background:${R.yesilAcik} !important;color:${R.yesil} !important;border:1px solid ${R.yesil} !important}
${T} .bolumBas, ${T} .grupBas{color:${R.soluk} !important;text-shadow:none !important}
${T} .bolumBas::after, ${T} .grupBas::after{background:${R.kenar} !important;background-image:none !important}
${T} .hc.dolu, ${T} .hc.aktif{background:${R.kart} !important;border-color:${R.altin} !important;color:${R.koyuYesil} !important}

/* koordinatör düzeltmeleri */
${T} .hk .et, ${T} .havuz .hk .et{padding:2px 8px !important}
${T} #makamSerit::before, ${T} #isListe::before, ${T} #makamSerit > :first-child:not(.ek), ${T} #makamSerit .mBas{color:${R.altinKoyu} !important;opacity:1 !important}
${T} .dyKart, ${T} #dK{background:none !important;background-image:none !important;border:none !important;box-shadow:none !important;padding-left:0 !important;padding-right:0 !important}
${T} .slotSat{padding:12px 14px !important}
${T} #dNo::before{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237A1F16' stroke-width='3' stroke-linecap='round'><path d='M6.5 6.5l11 11M17.5 6.5l-11 11'/></svg>") !important;border-color:${R.kirmizi} !important}
${T} #dYes::before{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23123F29' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12.6l4.3 4.4L19 7.6'/></svg>") !important;border-color:${R.yesil} !important}

/* 16 Ara: oyun adı her yerde aynı yazılsın (betik --yt-ad verir); uzun ad iki satıra iner, kesilmez */
${B}.yt-adli #tel #barBas .okAd, ${B}.yt-adli #tel #barBas .mAd, ${B}.yt-adli #tel #barBas .asBasAd, ${B}.yt-adli #tel #barBas .ayAd{font-size:0 !important;line-height:0 !important;overflow:visible !important;white-space:normal !important}
${B}.yt-adli #tel #barBas .okAd::after, ${B}.yt-adli #tel #barBas .mAd::after, ${B}.yt-adli #tel #barBas .asBasAd::after, ${B}.yt-adli #tel #barBas .ayAd::after{content:var(--yt-ad);font-size:17px;line-height:1.15;white-space:normal}
${T} #barBas{white-space:normal !important;line-height:1.15 !important}
${B}.yt-uzun #tel#tel #barBas{font-size:16px !important}
${B}.yt-uzun #tel#tel #barBas .okAd::after, ${B}.yt-uzun #tel#tel #barBas .mAd::after, ${B}.yt-uzun #tel#tel #barBas .asBasAd::after, ${B}.yt-uzun #tel#tel #barBas .ayAd::after{font-size:15.5px}
/* adam asmaca: kanunun adı okunur, üst kutu kenardan taşmaz */
${T} .asKunyeAlt{color:${R.soluk} !important;opacity:1 !important;text-shadow:none !important}
${T} .asUst{margin-left:0 !important;margin-right:0 !important;max-width:100% !important;box-sizing:border-box !important}
/* çengel: oyun adı diğerleri gibi, bölüm altında; ipucunun kaynağı harf sayısının üstüne binmez */
${T} #barBas .cBas{display:flex !important;flex-direction:column !important;align-items:flex-start !important;gap:0 !important}
${T} #barBas .cBasAd{font-size:0 !important}
${T} #barBas .cBasAd > *{display:none !important}
${T} #barBas .cBasAd{white-space:normal !important;overflow:visible !important}
${T} #barBas .cBasAd::after{content:"Çengel Bulmaca";font-size:16px;line-height:1.1;white-space:normal}
/* dar telefonda şık oku yazının üstüne binmesin */
body.boDeri:not(#ya):not(#yb) #tel .sik::after{display:none !important}
body.boDeri:not(#ya):not(#yb) #tel .sik{min-width:0 !important;overflow-wrap:anywhere}
${T} .ipAcik{flex-wrap:wrap !important;column-gap:10px !important}
${T} .ipAcik b{flex:none !important;white-space:nowrap !important}
${T} .ipAcik .ipKunye{flex:0 1 auto !important;max-width:100% !important;text-transform:none !important;letter-spacing:0 !important;white-space:normal !important}
/* iki satıra bölünen kanun etiketinin kenarı kopmasın */
${T} .hk .et, ${T} .ek .ekRef{display:inline-block !important;max-width:100%;box-sizing:border-box}
/* Boşluk Doldurma: başlıkta oyunun adı da yazar; şıklar dar telefonda kesilmez */
${B}.yt-adli.boDeri #tel #barBas{display:flex !important;flex-direction:column;font-size:12px !important;line-height:1.1 !important}
${B}.yt-adli.boDeri #tel #barBas::before{content:var(--yt-ad);font-size:17px;line-height:1.15;white-space:normal}
${B}.boDeri #tel #cipler{grid-template-columns:minmax(0,1fr) minmax(0,1fr) !important}
${B}.boDeri #tel #cipler .cip{min-width:0 !important;padding:10px !important;gap:8px !important;overflow-wrap:anywhere}
${B}.boDeri #tel #cipler .cip::before{width:32px !important;height:32px !important}
${B}.boDeri #tel #cipler .cip::after{display:none !important}
/* şık harfinin ya da noktasının yuvarlakta tam ortada durması */
${T} .sik .h{display:inline-flex !important;align-items:center !important;justify-content:center !important;line-height:1 !important}
`;

// Enjekte edilecek betik: dizeyi sayfaya <style id="yeni-tema"> olarak, sayfanın kendi
// stillerinden SONRA ekler. Güvenli: hata atmaz; birden çok çağrıldığında tek kopya tutar.
export const OYUN_TEMA_JS =
  '(function(){try{' +
  'var CSS=' + JSON.stringify(OYUN_TEMA_CSS) + ';' +
  'function yerles(){try{' +
  'var s=document.getElementById("yeni-tema");' +
  'if(!s){s=document.createElement("style");s.id="yeni-tema";s.textContent=CSS;}' +
  'var ana=document.body||document.documentElement;' +
  'if(!ana)return;' +
  'if(s.parentNode!==ana||ana.lastElementChild!==s)ana.appendChild(s);' +
  '}catch(e){}}' +
  // Adam Asmaca klavyesi: kullanılan DOĞRU harf yeşil, yanlış harf soluk görünsün (yalnız sınıf işareti).
  'function asIsaret(){try{' +
  'var k=document.querySelectorAll("#asKlavye .tus.kul");' +
  'if(!k.length||typeof asBulunan==="undefined")return;' +
  'for(var i=0;i<k.length;i++){var h=k[i].getAttribute("data-h");var d=asBulunan.has(h);' +
  'k[i].classList.toggle("yt-dogru",d);k[i].classList.toggle("yt-yanlis",!d);}' +
  '}catch(e){}}' +
  // Oyun adı: sayfa kimi oyunda büyük harfe çeviriyor; doğru yazımı CSS değişkeniyle veririz (yazıya dokunmadan).
  'function adYaz(){try{' +
  'var id=typeof acikOyun==="undefined"?null:acikOyun,o=id&&OYUNLAR.find(function(x){return x.id===id});' +
  'var ad=o?o.ad:"",b=document.body;if(b.getAttribute("data-yt-ad")===ad)return;' +
  'b.setAttribute("data-yt-ad",ad);b.style.setProperty("--yt-ad",JSON.stringify(ad));' +
  'b.classList.toggle("yt-adli",!!ad);b.classList.toggle("yt-uzun",ad.length>15);' +
  '}catch(e){}}' +
  // Bölüme girilince ekran en baştan başlar (haritanın kaydırması taşınıyordu).
  // Bölüm haritası: yol dairelerin yerine göre yeniden çizilir (yerleşim sonradan değişebilir) ve harita
  // bir kez, sıradaki bölüm üstteki kartın altında kalmayacak şekilde kaydırılır.
  'function harita(){try{' +
  'var h=document.getElementById("harita");if(!h){if(window.__ytHarita){window.__ytHarita=0;var k=document.getElementById("govde");if(k)k.scrollTop=0;}return;}' +
  'if(h.__yt||typeof yolCiz!=="function")return;h.__yt=1;window.__ytHarita=1;' +
  'function ciz(){try{if(h.isConnected)yolCiz();}catch(e){}}' +
  'if(window.ResizeObserver)new ResizeObserver(ciz).observe(h);' +
  '[60,300,900].forEach(function(t){setTimeout(ciz,t);});' +
  'setTimeout(function(){try{var g=document.getElementById("govde"),d=h.querySelector(".dugum.simdi"),u=document.querySelector(".haritaUst");' +
  'if(!g||!d)return;var a=g.getBoundingClientRect().top+(u?u.offsetHeight+20:0);' +
  'var bos=g.getBoundingClientRect().bottom-a,r=d.getBoundingClientRect();' +
  'g.scrollTop+=r.top+r.height/2-(a+bos*0.4);}catch(e){}},60);' +
  '}catch(e){}}' +
  'function gozle(){try{' +
  'if(window.__ytGozcu||!document.body||!window.MutationObserver)return;' +
  'window.__ytGozcu=new MutationObserver(function(){asIsaret();adYaz();harita();});' +
  'window.__ytGozcu.observe(document.body,{subtree:true,attributes:true,attributeFilter:["class"],childList:true});' +
  '}catch(e){}}' +
  'yerles();' +
  'document.addEventListener("DOMContentLoaded",function(){yerles();gozle();});' +
  'window.addEventListener("load",function(){yerles();gozle();setTimeout(yerles,400);setTimeout(yerles,1500);});' +
  '}catch(e){}})(); true;';
