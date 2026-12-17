import { butunSorular, KONULAR } from '../src/assets/mulakat-sohbet';
import { writeFileSync } from 'fs';
const l = butunSorular('muv-sb' as any, 'mebs', 'MEBS');
const sec: any[] = [];
for (const k of KONULAR) { for (const x of l.filter((y) => y.konu === k.k && !y.parca)) { const o = x.ornek.replace(/\s*\([^)]*\)\s*/g, ' ').trim(); if (/\d/.test(o)) continue; sec.push({ id: x.id, soru: x.soru, ornek: o }); break; } }
writeFileSync('scratchpad/mulakat-ses/cevap10.json', JSON.stringify(sec.slice(0, 10), null, 1));
console.log(sec.length, sec.map((x) => x.ornek.length).reduce((a, b) => a + b, 0));
for (const x of sec) console.log(x.id, '|', x.soru);
