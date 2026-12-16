import sys,subprocess,os; sys.path.insert(0,'../tck-yayin/ses')
from tts import uret
from ozet import OZET
for n,v in OZET.items():
    e=f'ses/ek_{n}.mp3'
    if not os.path.exists(e): uret(v['ses'],e)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'ses/kongre_{n}.mp3','-i',e,'-filter_complex','[0:a]aresample=44100,apad=pad_dur=0.7[a];[1:a]aresample=44100[b];[a][b]concat=n=2:v=0:a=1[o]','-map','[o]','-ac','1','-b:a','128k',f'ses/kongre_{n}_v2.mp3'],check=True)
    d=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    l=lambda f:[x for x in subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr.splitlines() if 'mean_volume' in x][0][-8:]
    print(n,round(d(e)),round(d(f'ses/kongre_{n}_v2.mp3')),'ses',l(f'ses/kongre_{n}.mp3'),l(e))
