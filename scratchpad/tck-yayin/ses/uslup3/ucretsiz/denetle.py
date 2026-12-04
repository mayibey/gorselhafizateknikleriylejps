# Ses metni denetimi: doğrudan aktarım, yer tarifi, yasak kalıplar, cümle uzunluğu
import json, re, sys
sys.stdout.reconfigure(encoding="utf-8")
YASAK = [(r':\s', 'iki nokta (doğrudan aktarım)'), (r'["“”«»]', 'tırnak'), (r'\bdiye\b', '"diye" (söz aktarımı)'),
         (r'\bdiyen\b', '"diyen"'), (r'şunu söyl', '"şunu söyler"'), (r'\byazısı\b', 'yazı okuma'),
         (r'\b(sağdaki|soldaki|üstteki|alttaki|sağda|solda)\b', 'yer tarifi'), (r'[Uu]nutmayın', '"Unutmayın"'),
         (r'\b[Yy]ani\b', '"yani"'), (r'\b[Çç]ünkü\b', '"çünkü"')]
m = json.load(open(sys.argv[1], encoding='utf-8'))
hata = 0
for k, v in m.items():
    for desen, ad in YASAK:
        for x in re.finditer(desen, v):
            hata += 1; print(k, ad, '→', v[max(0, x.start()-40):x.end()+30])
    for s in re.split(r'(?<=[.!?])\s+', v):
        if len(s.split()) > 25: hata += 1; print(k, 'uzun cümle', len(s.split()), s[:60])
    print(k, len(v.split()), 'kelime')
print('BULGU', hata)
