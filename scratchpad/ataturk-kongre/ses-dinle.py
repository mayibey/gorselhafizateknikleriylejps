import glob,re,difflib
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
def s(x): return re.sub(r"[^\w ]","",x.replace('İ','i').replace('I','ı').lower().replace('î','i').replace('â','a').replace('û','u').replace("'",'').replace('-',' ')).split()
for f in sorted(glob.glob('ses/*.mp3')):
    g,i=m.transcribe(f,language='tr'); h=s(' '.join(x.text for x in g)); a=s(open(f.replace('kongre_','').replace('mp3','txt'),encoding='utf8').read())
    print(f,round(i.duration),'sn')
    for t,b,c,d,e in difflib.SequenceMatcher(None,a,h,autojunk=False).get_opcodes():
        if t!='equal': print('   ',' '.join(a[b:c]),'=>',' '.join(h[d:e]))
