# web/ klasöründeki hazır videoların listesini uygulamaya yazar (yalnız kovaya yüklenenler listede olmalı).
import glob,os
k=sorted(os.path.basename(f)[:-4] for f in glob.glob('scratchpad/mulakat-video/web/*.mp4'))
open('src/assets/mulakat-videolari.ts','w',encoding='utf8',newline='\n').write("// OTOMATİK ÜRETİLDİ (scratchpad/mulakat-video/liste-uret.py). Konuşan videosu hazır sorular: kovada mulakat/<dosya>.mp4\nexport const MULAKAT_VIDEOLARI = new Set(\n  '"+' '.join(k)+"'.split(' '),\n);\n")
print(len(k))
