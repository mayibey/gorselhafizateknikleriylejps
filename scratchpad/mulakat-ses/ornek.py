import os; os.chdir(os.path.dirname(os.path.abspath(__file__)))
from el import uret
A=[('belma','KbaseEXyT9EE0CQLEfbB'),('mia','PdYVUd1CAGSXsTvZZTNn'),('mehmet','LCHGt3rsPMP50Vs28amI'),('ahmet','ZsYcqahfiS2dy4J6XYC5'),('muhammer','GLHtjkeLJ9Rxcv9JhLmh')]
m='Asker olmayı, bu mesleği neden seçtin?'
for a,i in A: print(a,len(m),uret(i,m,f'ornek/{a}.mp3'))
