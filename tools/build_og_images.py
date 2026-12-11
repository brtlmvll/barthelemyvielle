"""Replace SVG share images (not shown by LinkedIn, WhatsApp, Facebook) with
1200x630 JPGs in assets/og/. Run after build_sitemap.py:  python3 tools/build_og_images.py
The archive SVGs wrap a raster image; it is extracted, shown whole over a
blurred, darkened copy of itself. Pages are edited in place (og:image + size)."""
import base64, io, re
from pathlib import Path
from PIL import Image, ImageFilter, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://barthelemyvielle.com/'
W, H = 1200, 630

def raster(path):
    data = (ROOT / path).read_bytes()
    if path.endswith('.svg'):
        m = re.search(rb'href="data:image/[a-z]+;base64,([^"]+)"', data)
        if not m:
            return None
        data = base64.b64decode(m.group(1))
    return Image.open(io.BytesIO(data)).convert('RGB')

def card(img):
    bg = ImageOps.fit(img, (W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(40))
    bg = ImageEnhance.Brightness(bg).enhance(0.55)
    fg = ImageOps.contain(img, (W - 80, H - 80), Image.LANCZOS)
    bg.paste(fg, ((W - fg.width) // 2, (H - fg.height) // 2))
    return bg

pages = re.findall(r'<loc>' + re.escape(SITE) + r'([^<]+)</loc>', (ROOT / 'sitemap.xml').read_text())
out = ROOT / 'assets/og'; out.mkdir(exist_ok=True)
for rel in pages:
    f = ROOT / (rel if rel.endswith('.html') else rel + '.html')
    s = f.read_text()
    m = re.search(r'<meta property="og:image" content="' + re.escape(SITE) + r'([^"]+\.svg)">', s)
    if not m:
        continue
    img = raster(m.group(1))
    if img is None:
        print('skip (no raster inside):', rel); continue
    name = f'assets/og/{f.stem}.jpg'
    card(img).save(ROOT / name, quality=85, optimize=True, progressive=True)
    tag = (f'<meta property="og:image" content="{SITE}{name}">'
           f'<meta property="og:image:width" content="{W}"><meta property="og:image:height" content="{H}">')
    f.write_text(s.replace(m.group(0), tag, 1))
    print(rel, '->', name)
