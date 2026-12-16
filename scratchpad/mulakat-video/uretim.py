import time,glob,os,json,subprocess,zipfile,urllib.request as u
gon=set(); no=0; p=baslat('/content/ses'); t0=time.time()
def bag(n): return json.load(u.urlopen(LINK+'&t=%d'%time.time()))[n]
def yolla():
    global no
    y=[f for f in sorted(glob.glob('/content/cik/*_output.mp4')) if f not in gon and time.time()-os.path.getmtime(f)>20]
    if not y: return
    ad='parca-%02d.zip'%no; z='/content/'+ad
    with zipfile.ZipFile(z,'w') as q: [q.write(f,os.path.basename(f)) for f in y]
    r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','-X','PUT','-H','Content-Type: application/zip','--data-binary','@'+z,bag(ad)],capture_output=True,text=True).stdout
    print(ad,len(y),r,flush=True)
    if r=='200': gon.update(y); no+=1
dur=0
while True:
    bitti=p.poll() is not None
    try: yolla()
    except Exception as e: print('yukleme',e,flush=True)
    n=len(glob.glob('/content/cik/*_output.mp4')); print(n,'/ 163',round((time.time()-t0)/60),'dk',flush=True)
    if bitti:
        if n>=163 or dur>=4:
            time.sleep(25); yolla(); break
        dur+=1; print('yeniden',subprocess.run('tail -c 600 /content/log.txt',shell=True,capture_output=True,text=True).stdout,flush=True); p=baslat('/content/ses')
    time.sleep(480)
print('HEPSI BITTI',n)
