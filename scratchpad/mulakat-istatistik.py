# Mülakat bölümü istatistiği: python -X utf8 scratchpad/mulakat-istatistik.py  (ekip ayrı, diğer kullanıcılar ayrı)
import json,urllib.request
env=dict(l.split('=',1) for l in open('.env',encoding='utf-8').read().splitlines() if '=' in l and not l.startswith('#'))
def sql(q):
    r=urllib.request.Request('https://api.supabase.com/v1/projects/vwmjrvolkbiofpkzzwef/database/query',data=json.dumps({'query':q}).encode(),headers={'Authorization':'Bearer '+env['SUPABASE_ACCESS_TOKEN'].strip(),'Content-Type':'application/json'},method='POST')
    return json.load(urllib.request.urlopen(r))
m=json.loads(sql("select deger from uygulama_ayar where anahtar='ozellik_kisi'")[0]['deger'])
EKIP={u for u,l in m.items() if 'mulakat' in l}|{'4fd74524-7650-4695-bd7f-5c0f10da9827'}
R={}
PR={}
for x in sql("select user_id,veri,guncelleme,public.premium_mi(user_id) prem from mulakat_ilerleme"): R[x['user_id']]=x['veri']; PR[x['user_id']]=x['prem']
Y={x['user_id']:x for x in sql("select user_id,count(*) n,to_char(min(zaman) at time zone 'Europe/Istanbul','DD.MM HH24:MI') ilk,to_char(max(zaman) at time zone 'Europe/Istanbul','DD.MM HH24:MI') son from icerik_erisim_log where yol='mulakat' group by 1")}
ids=set(R)|set(Y)
P={x['id']:x for x in sql("select * from profiles where id in (%s)"%','.join("'%s'"%i for i in ids))} if ids else {}
for ad,k in (('KULLANICILAR',[i for i in ids if i not in EKIP]),('EKİP',[i for i in ids if i in EKIP])):
    print(f'== {ad}: {len(k)} kişi')
    for i in sorted(k,key=lambda i:-(Y.get(i,{}).get('n',0))):
        p=P.get(i,{}); v=R.get(i); y=Y.get(i)
        isim=' '.join(str(p.get(a) or '') for a in ('ad','soyad')).strip() or p.get('email') or i
        s=f"- {isim} {'(premium)' if PR.get(i) else '(premium DEĞİL)' if i in PR else ''} | yapay zekâya dinletilen cevap {y['n'] if y else 0}"+(f" ({y['ilk']} - {y['son']})" if y else '')
        if v:
            pr=v.get('provalar',[]); s+=f" | örnek cevabını açtığı soru {len(v['acilan'])} | çalıştığı soru {len(v['calisilan'])} | başlattığı mülakat {v['normal']} normal, {v['zor']} zor | bitirdiği {len([q for q in pr if not q.get('zor')])} normal, {len([q for q in pr if q.get('zor')])} zor | puanlar {[q['puan'] for q in pr][:8]} | süre {round(v['sn']/60)} dk | {v.get('gecis')}/{v.get('brans')}" + (f" | ücretsiz deneme {v.get('deneme',0)} | premium sayfasına gitti {v.get('kilit')}" if v.get('kilit') or not PR.get(i) else '')
        else: s+=' | telefon kaydı henüz gelmedi'
        print(s)
