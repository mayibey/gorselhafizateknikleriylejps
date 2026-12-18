# 18 Ara 2026 10:00: "Mülakata hazır mısın?" bildirimi (başkan seçti: 1. seçenek). Yalnız push. Kip: kuru | baskan | herkes
import collections, json, sys, urllib.request
sys.stdout.reconfigure(encoding='utf-8', line_buffering=True)
KIP = sys.argv[1] if len(sys.argv) > 1 else 'kuru'
env = dict(l.split('=', 1) for l in open('.env', encoding='utf-8').read().splitlines() if '=' in l and not l.startswith('#'))
bot = dict(l.split('=', 1) for l in open('D:/Mevzu/JSPS/telegram-bot/.env', encoding='utf-8').read().splitlines() if '=' in l and not l.startswith('#'))
def sql(q):
    r = urllib.request.Request('https://api.supabase.com/v1/projects/vwmjrvolkbiofpkzzwef/database/query', data=json.dumps({'query': q}).encode(),
                               headers={'Authorization': 'Bearer ' + env['SUPABASE_ACCESS_TOKEN'].strip(), 'Content-Type': 'application/json'}, method='POST')
    return json.load(urllib.request.urlopen(r, timeout=60))
esc = lambda t: t.replace("'", "''")
PUSH_BASLIK = 'Komisyonun karşısına ilk kez orada çıkma'
PUSH_METIN = 'Merhaba komutanım, gerçek mülakattan önce komisyonun karşısına bir kez de burada çıkın. Sorular sesli soruluyor, siz konuşarak cevap veriyorsunuz; puanınızı ve eksiklerinizi hemen görüyorsunuz. Mülakat Hazırlık bölümünde sizi bekliyoruz.'
for ad, m in [('PUSH_BASLIK', PUSH_BASLIK), ('PUSH_METIN', PUSH_METIN)]:
    print(ad, ascii(m), len(m))
kosul = "pt.user_id = '98be2c62-4309-4960-9ef3-0a2e032d2f4a'" if KIP != 'herkes' else 'true'
toks = [x['token'] for x in sql(f"""select distinct pt.token from push_token pt left join profiles p on p.id=pt.user_id
where pt.token like 'ExponentPushToken%' and (p.id is null or p.silme_talep_tarihi is null) and {kosul}""")]
print('KIP', KIP, 'token', len(toks))
if KIP == 'kuru': sys.exit(0)
ok = hata = 0; hatalar = collections.Counter()
for i in range(0, len(toks), 100):
    m = [{'to': t, 'title': PUSH_BASLIK, 'body': PUSH_METIN, 'sound': 'default'} for t in toks[i:i + 100]]
    try:
        # 18 Ara: 10:00'da 500 cihaz 503 aldı; her parti 4 kez denenir.
        import time
        for deneme in range(4):
            try:
                res = json.load(urllib.request.urlopen(urllib.request.Request('https://exp.host/--/api/v2/push/send', data=json.dumps(m).encode(), headers={'Content-Type': 'application/json'}, method='POST'), timeout=60)); break
            except Exception as e:
                if deneme == 3: raise
                time.sleep(5 * (deneme + 1))
        for d in res['data']:
            if d.get('status') == 'ok': ok += 1
            else: hata += 1; hatalar[(d.get('details') or {}).get('error') or 'diger'] += 1
    except Exception as e: hata += len(m); hatalar[str(e)[:40]] += len(m)
print(f'PUSH ok {ok} hata {hata} {dict(hatalar)}')
