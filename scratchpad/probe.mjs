import { geriAtifAc, kaynakMadde, siraEki } from '../scripts/soru-standart.mjs';
const s = "2803 sayılı Kanun'a göre, aşağıdakilerden hangisi bu maddede YER ALMAZ?";
console.log('kaynakMadde:', JSON.stringify(kaynakMadde('2803 m.19')));
console.log('siraEki:', siraEki(19));
console.log('sonuc  :', geriAtifAc(s, '2803 m.19'));
console.log('sonuc2 :', geriAtifAc(s, '2803 m.19'));
