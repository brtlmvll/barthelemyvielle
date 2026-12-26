#!/usr/bin/env python3
"""Build only TRENDT from its preserved page shell and image sequence."""
from pathlib import Path
import html
import json

ROOT = Path(__file__).resolve().parents[1]
source = json.loads((ROOT / 'assets/project-drafts/trendt.json').read_text())
images = source['images']
figures = []
for i, item in enumerate(images):
    src = '../' + item['src']
    label = html.escape(item['alt'], quote=True)
    classes = 'visual hero-visual' if i == 0 else 'visual'
    if item.get('layout') == 'wide':
        classes += ' motif-detail'
    priority = ' fetchpriority="high"' if i == 0 else ''
    loading = 'eager' if i == 0 else 'lazy'
    figures.append(f'<figure class="{classes}" data-sequence="{i}"><button class="image-open" aria-label="View {label} full size" data-full="{src}"><img src="{src}" alt="{label}" loading="{loading}" decoding="async"{priority} width="{item["width"]}" height="{item["height"]}"></button><figcaption><span>{i+1:02d} / {len(images):02d}</span><span>{label}</span></figcaption></figure>')
page = source['page_shell'].replace('{{TRENDT_IMAGES}}', '\n'.join(figures)).replace('{{TRENDT_COUNT}}', str(len(images)))
(ROOT / 'projects/trendt.html').write_text(page)
path = ROOT / 'assets/project-catalogue.json'
catalogue = json.loads(path.read_text())
project = next(p for p in catalogue if p['slug'] == 'trendt')
project['images'] = [item['src'] for item in images]
path.write_text(json.dumps(catalogue, ensure_ascii=False, indent=2) + '\n')
print(f'TRENDT: {len(images)} images; all other pages preserved.')
