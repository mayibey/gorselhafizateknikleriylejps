# Genel Kültür konularını src/assets/konular.ts dosyasına yazar. Görsel webp/ klasöründe varsa bağlanır.
import importlib,json,os,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); os.chdir(os.path.dirname(os.path.abspath(__file__)))
KODLAR=sys.argv[1:] or ['tur1','tur2','tur3','tur4','tur5','ata1','ata2','ata3','ata4','ata5','ata6','any1','any2','any3','any4','any5','muh1','muh2','tar1','tar2','tar3','tar4','cog1','cog2','cog3','gun1','gun2','gun3']
konular=[]
def paragraf(c):
    # Uzun anlatım 3-4 cümlelik parçalara bölünür, son parça tek cümle kalmaz.
    n=max(1,round(len(c)/3.6)); b=[c[i*len(c)//n:(i+1)*len(c)//n] for i in range(n)]
    return '\n'.join(' '.join(x) for x in b)
for kod in KODLAR:
    M=importlib.import_module(kod); kart=[]
    for i,(b,t,metin,civi,_g) in enumerate(M.KART,1):
        g=f'webp/{kod}_{i}.webp'
        c=[x for x in re.split(r'(?<=[.!?])(?<!\b\d\d\.)(?<!\b\d\.)\s+',metin) if x]
        assert c[0].startswith('Komutanım, bu kartın konusu')
        kart.append(dict(no=i,baslik=b,tarih=t.replace('–','-'),metin=paragraf(c[1:]),civi=civi,gorsel=f'tck/gk/{kod}_{i}.webp' if os.path.exists(g) else None))
    sor=[]
    for i,(k,q,d,y,h,a,*m) in enumerate(M.SORU,1):
        s=list(y); s.insert('ABCDE'.index(h),d); assert len(set(s))==5
        sor.append(dict(id=f'GK-{kod.upper()}-{i:03d}',kart=k,soru=q,siklar=s,dogru='ABCDE'.index(h),aciklama=a,kaynak=f'Anayasa madde {m[0]}' if m else M.KART[k-1][0],zorluk='orta'))
    konular.append(dict(kod=kod,ad=M.AD,grup=M.GRUP,kartlar=kart,karisan=[list(x) for x in M.KARISAN],sorular=sor))
open('../../src/assets/konular.ts','w',encoding='utf8',newline='\n').write(
"// ÜRETİLİR: scratchpad/gk/uret.py (elle düzenleme). Genel Kültür konuları; Anayasa'nın kaynağı mevzuat.gov.tr 2709.\n"
"import type { KartSoru } from './kart-sorulari';\n\n"
"export type MetinKart = { no: number; baslik: string; tarih: string; metin: string; civi: string; /** Kovadaki yol; yoksa kart yazıyla gösterilir. */ gorsel: string | null };\n"
"export type GenelKonu = { kod: string; ad: string; grup: string; kartlar: MetinKart[]; /** Konu, doğru cevap, karıştırılan. */ karisan: [string, string, string][]; sorular: (KartSoru & { kart: number })[] };\n\n"
f"export const GENEL_KONU_LISTESI: GenelKonu[] = {json.dumps(konular,ensure_ascii=False,indent=1).replace('“',chr(92)+'"').replace('”',chr(92)+'"')};\n")
print([(k['ad'],len(k['kartlar']),len(k['sorular']),sum(bool(x['gorsel']) for x in k['kartlar'])) for k in konular])
