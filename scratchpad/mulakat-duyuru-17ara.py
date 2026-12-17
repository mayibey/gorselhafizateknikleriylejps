# 17 Ara 2026: Mülakat Hazırlık duyurusu (başkan: "herkese bildirim, duyuru, Telegram"). Kip: kuru (varsayılan) | baskan | herkes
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
PUSH_BASLIK = 'Mülakat Hazırlık açıldı'
PUSH_METIN = 'Merhaba komutanım, komisyon soruyu sesli soruyor, sen konuşarak cevap veriyorsun. Eksiklerini ve puanını hemen görüyorsun. Uygulamayı güncelleyip dene.'
DUYURU_BASLIK = 'Mülakat Hazırlık açıldı'
DUYURU_METIN = ('Merhaba komutanım, uygulamaya Mülakat Hazırlık bölümü eklendi. Komisyon soruyu sesli soruyor, sen konuşarak cevap veriyorsun. '
                'Sistem cevabını puanlıyor, güçlü ve zayıf yönlerini, eksiklerini gösteriyor. Her sorunun örnek cevabını da dinleyebilirsin. '
                "Bölümü görmek için uygulamayı App Store ya da Google Play'den güncelle.")
TG_METIN = ('<b>MÜJDE! Mülakat Hazırlık açıldı</b>\n\n'
            'Komisyon soruyu sesli soruyor, siz konuşarak cevap veriyorsunuz. Sistem cevabınızı puanlıyor; güçlü ve zayıf yönlerinizi, eksiklerinizi tek tek gösteriyor. Her sorunun örnek cevabı da var.\n\n'
            'Görmek için uygulamayı güncelleyin:\n'
            'Google Play: https://play.google.com/store/apps/details?id=app.mevzujsps.android\n'
            'App Store: https://apps.apple.com/tr/app/id6787908212')
for ad, m in [('PUSH_BASLIK', PUSH_BASLIK), ('PUSH_METIN', PUSH_METIN), ('DUYURU_BASLIK', DUYURU_BASLIK), ('DUYURU_METIN', DUYURU_METIN), ('TG_METIN', TG_METIN)]:
    print(ad, ascii(m)[:80], '...', len(m))
kosul = "pt.user_id = '98be2c62-4309-4960-9ef3-0a2e032d2f4a'" if KIP != 'herkes' else 'true'
toks = [x['token'] for x in sql(f"""select distinct pt.token from push_token pt left join profiles p on p.id=pt.user_id
where pt.token like 'ExponentPushToken%' and (p.id is null or p.silme_talep_tarihi is null) and {kosul}""")]
print('KIP', KIP, 'token', len(toks))
if KIP == 'kuru': sys.exit(0)
ok = hata = 0; hatalar = collections.Counter()
for i in range(0, len(toks), 100):
    m = [{'to': t, 'title': PUSH_BASLIK, 'body': PUSH_METIN, 'sound': 'default'} for t in toks[i:i + 100]]
    try:
        res = json.load(urllib.request.urlopen(urllib.request.Request('https://exp.host/--/api/v2/push/send', data=json.dumps(m).encode(), headers={'Content-Type': 'application/json'}, method='POST'), timeout=60))
        for d in res['data']:
            if d.get('status') == 'ok': ok += 1
            else: hata += 1; hatalar[(d.get('details') or {}).get('error') or 'diger'] += 1
    except Exception as e: hata += len(m); hatalar[str(e)[:40]] += len(m)
print(f'PUSH ok {ok} hata {hata} {dict(hatalar)}')
if KIP != 'herkes': sys.exit(0)
print('DUYURU', sql(f"insert into duyurular (baslik, metin, hedef, aktif) values ('{esc(DUYURU_BASLIK)}', '{esc(DUYURU_METIN)}', 'herkes', true) returning id"))
import uuid
sinir = uuid.uuid4().hex; foto = open('scratchpad/hikaye/mulakat-hikaye-gpt3.png', 'rb').read()
alan = lambda k, v: f'--{sinir}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
govde = alan('chat_id', '-1004313917480') + alan('message_thread_id', '139') + alan('caption', TG_METIN) + alan('parse_mode', 'HTML') + \
        f'--{sinir}\r\nContent-Disposition: form-data; name="photo"; filename="mulakat.png"\r\nContent-Type: image/png\r\n\r\n'.encode() + foto + f'\r\n--{sinir}--\r\n'.encode()
r = json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.telegram.org/bot{bot['TELEGRAM_BOT_TOKEN'].strip()}/sendPhoto", data=govde,
      headers={'Content-Type': f'multipart/form-data; boundary={sinir}'}, method='POST'), timeout=120))
print('TELEGRAM', r.get('ok'), (r.get('result') or {}).get('message_id'), r.get('description', ''))
