# Colab (17 Ara): ASKERİ HEYET, 163 soru, InfiniteTalk (başkan: "3 numara iyi"). Model BİR kez yüklenir, sorular döngüde.
# Hız: FusionX LoRA ile 8 adım (yoksa 40 adım). Videolar 10 dk'da bir parca-NN.zip olarak kovaya gider (yollar.json bağlantıları).
import io,zipfile,subprocess,os,glob,urllib.request as u,time,json
def sh(c,son=1500): r=subprocess.run(c,shell=True,capture_output=True,text=True); print((r.stdout+r.stderr)[-son:],flush=True); return r.returncode
zipfile.ZipFile(io.BytesIO(u.urlopen('__SES__').read())).extractall('/content/ek6')
print(subprocess.run('nvidia-smi --query-gpu=name,memory.total --format=csv,noheader',shell=True,capture_output=True,text=True).stdout,flush=True)
from huggingface_hub import snapshot_download as d, hf_hub_download as h
# ---- 1) InfiniteTalk
if True:
    t=time.time()
    sh('cd /content && git clone -q --depth 1 https://github.com/MeiGen-AI/InfiniteTalk')
    sh('pip -q install "xfuser==0.4.1" xformers misaki easydict ftfy dashscope imageio-ffmpeg scikit-image loguru pyloudnorm "optimum-quanto==0.2.6" decord librosa soundfile "diffusers==0.32.2" "transformers==4.49.0" accelerate einops sentencepiece',3000)
    W='/content/InfiniteTalk/weights'
    sh("sed -i 's/^from inspect import ArgSpec/#/' /content/InfiniteTalk/wan/multitalk.py")
    sh('python -c "import torch;print(torch.__version__, torch.version.cuda)"')
    import subprocess as _sp
    _cu=_sp.run(['python','-c','import torch;print((torch.version.cuda or "13.0").replace(".",""))'],capture_output=True,text=True).stdout.strip() or '130'
    sh(f'pip -q install -U mslk --index-url https://download.pytorch.org/whl/cu{_cu}',600)
    sh('python -c "import xformers.ops as o;print(o.memory_efficient_attention)"')
    _f='/content/InfiniteTalk/wan/modules/attention.py'
    _s=open(_f).read()
    if 'SDPA_YAMA' not in _s:
        _s=_s.replace('def flash_attention(','def _flash_attention_orig(',1)
        _s+=("\n\n# SDPA_YAMA\n"
             "def flash_attention(q, k, v, *a, **kw):\n"
             "    if FLASH_ATTN_2_AVAILABLE or globals().get('FLASH_ATTN_3_AVAILABLE', False):\n"
             "        return _flash_attention_orig(q, k, v, *a, **kw)\n"
             "    import torch.nn.functional as _F\n"
             "    _od = q.dtype\n"
             "    _dt = kw.get('dtype', torch.bfloat16)\n"
             "    _o = _F.scaled_dot_product_attention(q.transpose(1,2).to(_dt), k.transpose(1,2).to(_dt), v.transpose(1,2).to(_dt), is_causal=kw.get('causal', False))\n"
             "    return _o.transpose(1,2).contiguous().to(_od)\n")
        open(_f,'w').write(_s); print('attention yamasi tamam', flush=True)
    sh("sed -i 's/^from diffusers.models.modeling_utils import no_init_weights, ContextManagers/from transformers.modeling_utils import no_init_weights\\nfrom transformers.utils import ContextManagers/' /content/InfiniteTalk/wan/multitalk.py")
    for p in ['num2words','moviepy==1.0.3','scenedetect','phonemizer','espeakng_loader','misaki[en]']: sh(f'pip -q install "{p}"',400)
    sh('python -c "import num2words;print(123)"')
    d('Wan-AI/Wan2.1-I2V-14B-480P',local_dir=W+'/Wan2.1-I2V-14B-480P')
    d('TencentGameMate/chinese-wav2vec2-base',local_dir=W+'/chinese-wav2vec2-base',ignore_patterns=['*fairseq*'])
    h('TencentGameMate/chinese-wav2vec2-base','model.safetensors',revision='refs/pr/1',local_dir=W+'/chinese-wav2vec2-base')
    d('MeiGen-AI/InfiniteTalk',local_dir=W+'/InfiniteTalk',allow_patterns=['single/*'])
    print('INFINITETALK MODELLER',round(time.time()-t),flush=True)
LORA=''
try:
    LORA=h('vrgamedevgirl84/Wan14BT2VFusioniX','FusionX_LoRa/Wan2.1_I2V_14B_FusionX_LoRA.safetensors',local_dir=W+'/lora'); print('LORA TAMAM',flush=True)
except Exception as e: print('LORA YOK',e,flush=True)
# toplu çalıştırma yaması: input_json bir klasör, her json için video
f='/content/InfiniteTalk/generate_infinitetalk.py'; s=open(f).read()
if 'TOPLU_YAMA' not in s:
    L=s.split('\n'); i=L.index('    generated_list = []'); j=next(k for k,x in enumerate(L) if x.startswith('if __name__'))
    bas=['    # TOPLU_YAMA','    import glob as _g, time as _t','    _dir=args.input_json; _asd=args.audio_save_dir',
         '    for _js in sorted(_g.glob(_dir+"/*.json")):','        _out=_js[:-5]','        if os.path.exists(_out+".mp4"): continue',
         '        _t0=_t.time(); args.input_json=_js; args.save_file=_out; args.audio_save_dir=_asd']
    govde=[('    '+x if x.strip() else x) for x in L[i:j]]
    L=L[:i]+bas+govde+['        print("BITTI",os.path.basename(_out),round(_t.time()-_t0),flush=True)','']+L[j:]
    open(f,'w').write('\n'.join(L)); print('TOPLU YAMA TAMAM',flush=True)
os.makedirs('/content/is',exist_ok=True)
P='A senior male Turkish gendarmerie colonel in uniform sits at a desk, looks at the camera and calmly asks a question. Natural speaking, subtle head motion. Static camera.'
for m in sorted(glob.glob('/content/ek6/sesler/*.mp3')):
    ad=os.path.basename(m)[:-4]; w=f'/content/is/{ad}.wav'
    if not os.path.exists(w): subprocess.run(['ffmpeg','-v','error','-y','-i',m,'-ar','16000','-ac','1',w])
    json.dump({'prompt':P,'cond_video':'/content/ek6/albay.png','cond_audio':{'person1':w}},open(f'/content/is/{ad}.json','w'))
ek=(f'--lora_dir {LORA} --lora_scale 1.0 --sample_text_guide_scale 1.0 --sample_audio_guide_scale 2.0 --sample_steps 8 --sample_shift 2' if LORA else '--sample_steps 40')
def baslat(): return subprocess.Popen(f'cd /content/InfiniteTalk && python generate_infinitetalk.py --ckpt_dir {W}/Wan2.1-I2V-14B-480P --wav2vec_dir {W}/chinese-wav2vec2-base --infinitetalk_dir {W}/InfiniteTalk/single/infinitetalk.safetensors --input_json /content/is --size infinitetalk-480 {ek} --mode streaming --motion_frame 9 >> /content/log.txt 2>&1',shell=True)
N=len(glob.glob('/content/is/*.json'))
import time,glob,os,json,subprocess,zipfile,urllib.request as u
gon=set(); no=0; p=baslat(); t0=time.time()
def bag(n): return json.load(u.urlopen(LINK+'&t=%d'%time.time()))[n]
def yolla():
    global no
    y=[f for f in sorted(glob.glob('/content/is/*.mp4')) if f not in gon and time.time()-os.path.getmtime(f)>20]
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
    n=len(glob.glob('/content/is/*.mp4')); print(n,'/',N,round((time.time()-t0)/60),'dk',flush=True)
    if bitti:
        if n>=N or dur>=4:
            time.sleep(25); yolla(); break
        dur+=1; print('yeniden',subprocess.run('tail -c 600 /content/log.txt',shell=True,capture_output=True,text=True).stdout,flush=True); p=baslat()
    time.sleep(600)
print('HEPSI BITTI',n)
