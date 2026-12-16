import sys,glob,os
from faster_whisper import WhisperModel
w=WhisperModel('small',device='cpu',compute_type='int8')
for f in sys.argv[1:]:
    s,i=w.transcribe(f,language='tr'); print(os.path.basename(f),round(i.duration,1),' '.join(x.text.strip() for x in s),flush=True)
