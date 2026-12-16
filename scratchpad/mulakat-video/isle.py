# Ham videoları (baştaki 0,25 sn boşluk kesilir, ses dosyasıyla aynı anda başlar) sessiz, küçük ve hemen oynar hâle getirir; kontrol için ölçer.
import glob,os,subprocess,json
def sn(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout or 0)
t=0;kotu=[]
for f in sorted(glob.glob('ham/*_output.mp4')):
    k=os.path.basename(f)[:-11]; c=f'web/{k}.mp4'
    if not os.path.exists(c): subprocess.run(['ffmpeg','-v','error','-y','-ss','0.25','-i',f,'-an','-vf','scale=640:474','-c:v','libx264','-profile:v','main','-preset','slow','-crf','26','-pix_fmt','yuv420p','-g','50','-movflags','+faststart',c],check=True)
    t+=os.path.getsize(c); a=sn(f'../mulakat-ses/son3/{k}.mp3'); v=sn(c)
    if not 0.3<v-a<0.75: kotu.append((k,round(a,2),round(v,2)))
n=len(glob.glob('web/*.mp4')); print(n,'video, ortalama',round(t/max(n,1)/1024),'KB, süre farkı olan:',kotu)
