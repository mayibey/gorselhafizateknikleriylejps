"""Birbirinin aynısı çıkan resimleri bulur (üst bant hariç)."""
import glob,os
from PIL import Image
import numpy as np
V={os.path.basename(f)[:-5]:np.asarray(Image.open(f).convert('L').crop((0,300,1024,1536)).resize((24,28))).astype(float) for f in glob.glob('ham/*-*.webp')}
K=sorted(V); print([(a,b) for i,a in enumerate(K) for b in K[i+1:] if abs(V[a]-V[b]).mean()<6] or 'aynısı yok')
