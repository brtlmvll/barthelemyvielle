import sys
from PIL import Image, ImageOps
root=sys.argv[1]
srcs=['assets/archive/99-cts-records/18.jpg','assets/stonefield/screens/mineral-alu.jpg','assets/stonefield/screens/anxiety.jpg','assets/studies-archives/vinyle-01.jpg']
W,H,g=1200,630,12
c=Image.new('RGB',(W,H),(11,11,11))
cols=[(g,  g, 520, H-2*g),(520+2*g, g, 280, H-2*g),(800+3*g, g, W-(800+4*g), (H-3*g)//2),(800+3*g, (H-3*g)//2+2*g, W-(800+4*g), (H-3*g)//2)]
for s,(x,y,w,h) in zip(srcs,cols):
  im=ImageOps.fit(Image.open(f'{root}/{s}').convert('RGB'),(w,h),Image.LANCZOS)
  c.paste(im,(x,y))
c.save(f'{root}/assets/og-stonefield.jpg',quality=86,optimize=True,progressive=True)
