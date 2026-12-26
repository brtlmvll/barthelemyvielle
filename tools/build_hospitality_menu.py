"""Build the hospitality submenu without rebuilding unrelated pages."""
from pathlib import Path
import html,json
from build_private_entries import decorate_lodge
ROOT=Path(__file__).resolve().parents[1]
def build():
 data=json.loads((ROOT/'assets/project-drafts/hospitality-menu.json').read_text())
 e=lambda s:html.escape(str(s),quote=True)
 cards=''.join(f'''<a class="hospitality-choice" href="{e(x['url'])}"><span class="hospitality-thumbnail" data-shape="{e(x['thumbnail']['shape'])}" style="--thumb-position:{e(x['thumbnail']['position'])};--thumb-ratio:{e(x['thumbnail']['ratio'])}"><img src="../assets/en-creux/{e(x['image'])}" width="{x['width']}" height="{x['height']}" alt="{e(x['alt'])}" decoding="async"></span><div class="hospitality-choice-copy"><div><h2>{e(x['title'])}</h2><p>{e(x['description'])}</p></div><span class="arrow" aria-hidden="true">↗</span></div></a>''' for x in data['projects'])
 page=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive, noimageindex"><title>Hospitality studies · Barthélémy Vielle</title><link rel="canonical" href="https://barthelemyvielle.com/projects/hospitality.html"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="preload" href="../assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="../assets/en-creux.css?v=t40-1"><link rel="stylesheet" href="../assets/hospitality-menu.css?v=t49-1"><link rel="stylesheet" href="../assets/hospitality-blocks.css?v=t58-1"></head><body class="hospitality-menu"><a class="skip" href="#content">Skip to content</a><header class="sitebar"><a class="signature" href="../main.html">Barthélémy Vielle <span>CLVSTR</span></a><a href="index.html">← All work</a></header><main id="content"><div class="hospitality-intro"><p>en creux / Spatial direction</p><h1 id="project-title">{e(data['title'])}</h1></div><nav class="hospitality-choices" aria-label="Choose a hospitality project">{cards}</nav><footer class="hospitality-foot"><span>Independent concepts · Unbuilt studies</span><a href="index.html">← All work</a></footer></main></body></html>'''
 (ROOT/'projects/hospitality.html').write_text(decorate_lodge(page,subtitle='Three hospitality studies.\nPrivate lodges, group house & courtyard retreat.'))
 old=ROOT/'projects/en-creux-lodges.html'
 old.write_text(decorate_lodge(old.read_text()))
 print('Built hospitality submenu and refreshed archive navigation/access')
if __name__=='__main__':build()

