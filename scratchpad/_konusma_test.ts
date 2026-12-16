import { BOS_KONUSMA as B, kapat, konusmaMetni as m, sonucEkle as e } from '../src/lib/konusma-metni';
const t = (l: [string, boolean][]) => m(kapat(l.reduce((k, [x, f]) => e(k, x, f), B)));
console.log([
  t([['merhaba', false], ['merhaba ben', false], ['merhaba ben ali', true]]) === 'merhaba ben ali',
  t([['bir iki üç dört beş altı', false], ['yedi', false], ['yedi sekiz', true]]) === 'bir iki üç dört beş altı yedi sekiz',
  t([['ilk cümle', true], [' ikinci cümle', true]]) === 'ilk cümle ikinci cümle',
  t([['yarım kalan söz', false]]) === 'yarım kalan söz',
]);
