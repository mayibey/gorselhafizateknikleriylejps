import io,sys
F='scripts/harekat-masasi/masa4.js'; t=io.open(F,encoding='utf8',newline='').read(); crlf='\r\n' in t; t=t.replace('\r\n','\n')
def d(a,b):
    global t
    if t.count(a)!=1: sys.exit(f'ESLESME {t.count(a)}: {a[:90]}')
    t=t.replace(a,b)
d("a:`Röntgende ${z.n} sorunun ${z.n-z.d} tanesini yanlış yaptın · ","a:`${z.n===1?'Röntgende bu kanundan gelen soruyu yanlış yaptın':`Röntgende bu kanundan ${z.n} soru geldi, ${z.n-z.d} yanlışın var`} · ")
d("'Temel henüz oturmamış. Kritik kanunları check-up ile tek tek kapat.'","V2?'Temelin henüz oturmamış. Sınavda en çok soru çıkan kanunlardan başlayıp her birine check-up yap.':'Temel henüz oturmamış. Kritik kanunları check-up ile tek tek kapat.'")
d("function giris(){\n","function giris(){\n  if(V2)document.body.classList.add('v2');\n")
io.open(F,'w',encoding='utf8',newline='').write(t.replace('\n','\r\n') if crlf else t)
