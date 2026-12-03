import sys, asyncio, json, os
from PIL import Image
import winrt.windows.media.ocr as ocr
import winrt.windows.graphics.imaging as gi
import winrt.windows.storage.streams as ss
import winrt.windows.globalization as glob
async def run(path, lang):
    im=Image.open(path).convert('RGBA'); w,h=im.size
    data=im.tobytes('raw','BGRA')
    sb=gi.SoftwareBitmap(gi.BitmapPixelFormat.BGRA8,w,h,gi.BitmapAlphaMode.PREMULTIPLIED)
    wr=ss.DataWriter(); wr.write_bytes(data); buf=wr.detach_buffer()
    sb.copy_from_buffer(buf)
    eng=ocr.OcrEngine.try_create_from_language(glob.Language(lang)) or ocr.OcrEngine.try_create_from_user_profile_languages()
    r=await eng.recognize_async(sb)
    out=[]
    for ln in r.lines:
        ws=[(x.text,x.bounding_rect) for x in ln.words]
        xs=[b.x for _,b in ws]; ys=[b.y for _,b in ws]
        x2=[b.x+b.width for _,b in ws]; y2=[b.y+b.height for _,b in ws]
        out.append((ln.text,int(min(xs)),int(min(ys)),int(max(x2)),int(max(y2))))
        if os.environ.get('KELIME'):
            for t,b in ws: out.append(('  '+t,int(b.x),int(b.y),int(b.x+b.width),int(b.y+b.height)))
    return out
import os
for t in asyncio.run(run(sys.argv[1], "tr")): print(t)
