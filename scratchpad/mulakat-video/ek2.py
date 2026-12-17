# Colab: eksik 2 video (eski ayar) + 4 video güçlü dudak ayarıyla (kıyas). Çıktı tek zip, kovaya yüklenir.
import io,zipfile,subprocess,os,glob,urllib.request,time
def sh(c): r=subprocess.run(c,shell=True,capture_output=True,text=True); print((r.stdout+r.stderr)[-800:],flush=True)
zipfile.ZipFile(io.BytesIO(urllib.request.urlopen('__SES__').read())).extractall('/content/ek2')
from PIL import Image
Image.open('/content/ek2/uye.png').convert('RGB').save('/content/uye.jpg',quality=95)
print(subprocess.run('nvidia-smi --query-gpu=name,memory.total --format=csv,noheader',shell=True,capture_output=True,text=True).stdout,flush=True)
if not os.path.exists('/content/echomimic_v3'):
    sh('cd /content && git clone -q --depth 1 https://github.com/antgroup/echomimic_v3')
    sh('pip -q install "moviepy==2.2.1" pyloudnorm librosa decord omegaconf ftfy func_timeout torchdiffeq torchsde tomesd timm einops sentencepiece "imageio[ffmpeg]" "diffusers==0.33.1" "transformers==4.51.3" accelerate')
from huggingface_hub import snapshot_download as d
d('alibaba-pai/Wan2.1-Fun-V1.1-1.3B-InP',local_dir='/content/m/wan')
d('TencentGameMate/chinese-wav2vec2-base',local_dir='/content/m/w2v',ignore_patterns=['*fairseq*'])
d('BadToBest/EchoMimicV3',local_dir='/content/m/flash',allow_patterns=['echomimicv3-flash-pro/*'])
print('MODELLER TAMAM',flush=True)
s=open('/content/echomimic_v3/infer_flash.py').read()
def r(a,b):
    global s
    assert a in s,a; s=s.replace(a,b)
r("low_cpu_mem_usage=True if not fsdp_dit else False","low_cpu_mem_usage=False"); s=s.replace("low_cpu_mem_usage=True","low_cpu_mem_usage=False")
r("text_encoder = text_encoder.eval()","text_encoder = text_encoder.to(weight_dtype).eval()"); r("    # Get Vae\n","    transformer = transformer.to(weight_dtype)\n")
r("    pipeline.to(device=device)\n","    pipeline.enable_model_cpu_offload(device=device)\n")
r("    with torch.no_grad():\n        # Process single","    import glob,time\n    for audio_path in sorted(glob.glob(args.audio_path+'/*.mp3')):\n     t0=time.time(); generator = torch.Generator(device=device).manual_seed(seed)\n     with torch.no_grad():\n        # Process single")
r("image_name = os.path.basename(image_path)","image_name = os.path.basename(audio_path)")
r("already exists.\")\n            return","already exists.\")\n            continue")
r("        print(f\"Saved output to: {output_video_path}\")","        print('BITTI',image_name,video_length_actual,round(time.time()-t0),flush=True)")
open('/content/echomimic_v3/toplu.py','w').write(s)
P="A senior male official in a suit sits still in an office chair, looks at the camera and calmly asks a question. Natural lip movement, subtle head motion, occasional blink. Static camera."
def uret(kl,cik,adim,ag):
    os.makedirs(cik,exist_ok=True)
    sh(f"cd /content/echomimic_v3 && python toplu.py --image_path /content/uye.jpg --audio_path {kl} --prompt '{P}' --num_inference_steps {adim} --config_path config/config.yaml --model_name /content/m/wan --transformer_path /content/m/flash/echomimicv3-flash-pro/diffusion_pytorch_model.safetensors --save_path {cik} --wav2vec_model_dir /content/m/w2v --sampler_name Flow_Unipc --video_length 301 --guidance_scale 6.0 --audio_guidance_scale {ag} --seed 43 --weight_dtype bfloat16 --sample_size 768 768 --fps 25 --shift 5.0 > /content/log_{os.path.basename(cik)}.txt 2>&1; grep -a BITTI /content/log_{os.path.basename(cik)}.txt; tail -c 500 /content/log_{os.path.basename(cik)}.txt")
t=time.time(); uret('/content/ek2/a','/content/cik_a',8,3.0); print('A',round(time.time()-t),flush=True)
t=time.time(); uret('/content/ek2/b','/content/cik_b',20,5.0); print('B',round(time.time()-t),flush=True)
with zipfile.ZipFile('/content/ek2-cikti.zip','w') as z:
    for f in glob.glob('/content/cik_a/*_output.mp4'): z.write(f,'a/'+os.path.basename(f))
    for f in glob.glob('/content/cik_b/*_output.mp4'): z.write(f,'b/'+os.path.basename(f))
print(subprocess.run(['curl','-s','-o','/dev/null','-w','YUKLEME %{http_code}','-X','PUT','-H','Content-Type: application/zip','--data-binary','@/content/ek2-cikti.zip','__CIK__'],capture_output=True,text=True).stdout)
print('HEPSI BITTI')
