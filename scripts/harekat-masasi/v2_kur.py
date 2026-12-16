# python v2_kur.py <calisma_dir>: masa-app-*.html -> v2/ altına 'tarama-v2' açık kopya (yayındaki sayfalara dokunmaz)
import glob, os, sys

C = sys.argv[1]
H = os.path.join(C, 'v2')
os.makedirs(H, exist_ok=True)
for f in glob.glob(os.path.join(C, 'masa-app-*.html')):
    t = open(f, encoding='utf8', newline='').read()
    a = "const YAYIN=['rontgen-yanlis'"
    assert t.count(a) == 1, f
    with open(os.path.join(H, os.path.basename(f)), 'w', encoding='utf8', newline='') as y:
        y.write(t.replace(a, a + ",'tarama-v2'"))
    print(os.path.basename(f), len(t) // 1024, 'KB')
