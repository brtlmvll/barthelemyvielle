"""Build one unlisted project without rebuilding the curated public indices.

Usage: python3 tools/build_project_draft.py en-creux
Source: assets/project-drafts/<slug>.json
"""
import argparse
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('slug', choices=['en-creux'])
args = parser.parse_args()
data = json.loads((ROOT / 'assets/project-drafts' / (args.slug + '.json')).read_text())
assert data['visibility'] == 'unlisted'
esc = lambda value: html.escape(str(value), quote=True)
base = '../assets/en-creux/'
sign = '<svg class="patio-sign" viewBox="0 0 42 42" aria-hidden="true"><path d="M23 37H5V5H37V37H30M15 15H27V27H15Z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>'


def figure(key, caption, eager=False):
    image = data[key]
    src = base + image['file']
    return f'''<figure><button class="photo-button" type="button" data-full="{esc(src)}" data-alt="{esc(image['alt'])}" data-caption="{esc(caption)}" aria-label="Enlarge: {esc(caption)}"><span class="image-frame"><img src="{esc(src)}" width="{image['width']}" height="{image['height']}" alt="{esc(image['alt'])}" loading="{'eager' if eager else 'lazy'}" decoding="async"><span class="zoom-mark" aria-hidden="true">↗</span></span></button><figcaption>{esc(caption)}</figcaption></figure>'''


def crop(identifier):
    item = next(c for c in data['crops'] if c['id'] == identifier)
    source = data[item['source']]
    x, y, w, h = item['box']
    assert 0 <= x < x+w <= source['width'] and 0 <= y < y+h <= source['height']
    src = base + source['file']
    return f'''<figure><button class="photo-button" type="button" data-full="{esc(src)}" data-alt="{esc(source['alt'])}" data-caption="{esc(item['caption'])} — detail from the same view" aria-label="View source image: {esc(item['caption'])}"><svg class="crop" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="{esc(item['caption'])} — detail"><image href="{esc(src)}" width="{source['width']}" height="{source['height']}"/></svg></button><figcaption>{esc(item['caption'])}</figcaption></figure>'''


hero = data['hero']
share = data['share_image']
gallery = [dict(src=base+data[key]['file'], alt=data[key]['alt'], caption=caption) for key,caption in [
    ('hero','01 — Three lodges in the landscape.'),
    ('patio','02 — The entrance courtyard.'),
    ('living','03 — The living room.'),
    ('baths','04 — The private baths.')
]]
gallery_json = json.dumps(gallery, ensure_ascii=False).replace('<', '\\u003c')
zone_keys = {'01':'baths', '02':'patio', '03':'living'}
zone_legend = ''
for zone in data['spatial_sequence']['zones']:
    im = data[zone_keys[zone['number']]]
    zone_legend += f'<div><dt><button class="zone-link" type="button" data-full="{esc(base+im["file"])}" data-alt="{esc(im["alt"])}" data-caption="{esc(zone["name"])} — view linked to the spatial study" aria-label="View {esc(zone["name"].lower())}"><span>{esc(zone["number"])}</span>{esc(zone["name"])}</button></dt><dd>{esc(zone["detail"])}</dd></div>'
sequence = f'''<section class="spatial-sequence" aria-labelledby="sequence-title"><div class="sequence-heading"><p class="eyebrow">Spatial sequence</p><h2 id="sequence-title">One lodge.<br>Three thresholds.</h2></div><div><figure><svg class="sequence-drawing" viewBox="0 0 720 245" width="720" height="245" role="img" aria-labelledby="sequence-label sequence-description"><title id="sequence-label">One lodge, schematic</title><desc id="sequence-description">The entrance leads into a central open courtyard. Private hammam, sauna and shower lie to the left; living and sleeping space lie to the right. All baths belong to this lodge.</desc><g fill="currentColor" fill-opacity=".06"><path d="M20 30H315V190H20Z"/><path d="M435 30H700V190H435Z"/></g><g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 190V30H700V190M20 190H330M420 190H700M315 30V105M315 135V190M435 30V105M435 135V190"/><path d="M164 30V92M164 121V190M164 121H238M267 121H315" stroke-width="1.2"/><path d="M38 52H143V165H38ZM49 64H132V153H49ZM185 50H293V68H185ZM185 80H293V95H185ZM258 139H298V174H258Z" stroke-width="1"/><path d="M468 50H535V102H468ZM469 59H532M580 136H680V162H580M572 190H700" stroke-width="1"/><path d="M344 70H406V144H344ZM355 82H395V132H355ZM375 82V132M355 107H395" stroke-width="1"/><path d="M35 192H107M577 194H691M375 237V208M369 216L375 208L381 216" stroke-width="1"/></g><g fill="currentColor" font-family="Archivo,Arial,sans-serif" font-size="28"><text x="45" y="222">01</text><text x="357" y="57">02</text><text x="650" y="222">03</text></g></svg><figcaption>Spatial diagram / one lodge</figcaption></figure><dl class="zone-legend">{zone_legend}</dl></div></section>'''
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
<title>En creux — a hospitality study · Barthélémy Vielle</title>
<meta name="description" content="{esc(data['description'])}">
<link rel="canonical" href="https://barthelemyvielle.com/projects/en-creux.html">
<meta property="og:title" content="En creux — Lodges &amp; baths">
<meta property="og:description" content="An unbuilt hospitality concept by Barthélémy Vielle / CLVSTR.">
<meta property="og:image" content="https://barthelemyvielle.com/assets/en-creux/{esc(share['file'])}">
<meta property="og:image:width" content="{share['width']}"><meta property="og:image:height" content="{share['height']}">
<meta property="og:image:type" content="{esc(share['type'])}">
<meta property="og:image:alt" content="{esc(share['alt'])}">
<meta name="twitter:image" content="https://barthelemyvielle.com/assets/en-creux/{esc(share['file'])}">
<meta name="twitter:image:alt" content="{esc(share['alt'])}">
<meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preload" href="../assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/en-creux.css?v=t32-1">
<script src="../assets/en-creux.js?v=t32-1" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="sitebar"><a class="signature" href="../main.html">BARTHÉLÉMY VIELLE <span>CLVSTR</span></a><nav aria-label="Main navigation"><a href="index.html">WORK</a><a href="studies.html">STUDIES</a><a href="../main.html#about">INFORMATION</a></nav></header>
<main id="content">
<section class="project-hero" aria-labelledby="project-title">
<div class="hero-heading"><div class="hero-meta"><span>Architecture &amp; hospitality</span><span>Pyrenees / Concept study</span></div><div class="hero-name"><h1 id="project-title">en creux</h1>{sign}</div></div>
<div class="hero-photo"><img src="{base+hero['file']}" width="{hero['width']}" height="{hero['height']}" alt="{esc(hero['alt'])}" fetchpriority="high" decoding="async"></div>
<div class="hero-foot"><a href="#courtyard">Lodges &amp; baths <span aria-hidden="true">↓</span></a><p>Three retreats.<br>A patch of sky for each.</p></div>
</section>
<nav class="chapter-nav" aria-label="Project chapters"><a href="#courtyard"><span>01</span> Courtyard</a><a href="#living"><span>02</span> Living</a><a href="#baths"><span>03</span> Baths</a><a href="#identity"><span>04</span> Identity</a></nav>
<section class="intro"><p class="eyebrow">A place to withdraw</p><div><h2>Close to the ground.<br>Open to the sky.</h2><p class="intro-copy">Three low lodges find separate positions in the slope. Each gathers its rooms around a small courtyard: a threshold between the open landscape, the living space and the private baths.</p></div></section>
<section id="courtyard" aria-labelledby="courtyard-title"><div class="chapter-lead"><div class="chapter-label"><p class="eyebrow">01 / The threshold</p><h2 id="courtyard-title">A room<br>without a roof.</h2><p>Deep eaves hold the shade. Two doors lead away from the courtyard: one to the living space, one to the baths.</p></div>{figure('patio','01 — The courtyard connects two private worlds.')}</div>
{sequence}
<div class="details"><div>{crop('eaves')}</div><div class="detail-wide"><h3>Light enters<br>through the void.</h3>{crop('water')}</div></div></section>
<section class="living" id="living" aria-labelledby="living-title"><div class="living-head"><h2 id="living-title">Quiet, lived-in matter.</h2><p>Timber, linen and wool.<br>A red stone, used sparingly.</p></div>{figure('living','02 — The living room, facing open ground.')}</section>
<section class="baths" id="baths" aria-labelledby="baths-title"><div class="bath-figure">{figure('baths','03 — Private hammam, sauna and shower.')}</div><div class="baths-copy"><p class="eyebrow">03 / Private baths</p><h2 id="baths-title">Dry heat.<br>Steam.<br>High light.</h2><p>Two enclosed climates, linked by a view through glass. Mineral surfaces meet timber where the body rests. Light enters above the steam.</p><div class="bath-detail">{crop('steam')}</div></div></section>
<section class="identity" id="identity" aria-labelledby="identity-title"><div><p class="eyebrow">04 / Identity study</p><h2 id="identity-title">The courtyard<br>becomes a sign.</h2><p class="identity-copy">An open square and an inner stone. The identity takes its measure from the architecture: quiet type, mineral colours and a single warm accent.</p></div><div class="identity-proof">{sign}<div><p class="wordmark">en creux</p><p class="brand-description">Lodges &amp; baths</p><div class="palette" aria-hidden="true"><i></i><i></i><i></i></div></div></div></section>
<footer class="project-end"><div><p>Independent hospitality study — unbuilt.<br>Concept visualisations. En creux is a working title.</p></div><div class="end-meta"><span>SPATIAL CONCEPT<br>MATERIALS / VISUAL IDENTITY</span><div class="end-links"><a href="mailto:barthelemy.vielle@gmail.com">Discuss a hospitality project ↗</a><a href="studies.html">Back to Studies ↗</a></div></div></footer>
</main>
<script type="application/json" id="en-creux-gallery">{gallery_json}</script>
<dialog class="image-viewer" aria-label="Project image"><div class="viewer-bar"><span>EN CREUX / CONCEPT STUDY</span><button class="viewer-close" type="button" aria-label="Close image viewer">Close ×</button></div><img class="viewer-image" alt="" draggable="false"><div class="viewer-bottom"><p class="viewer-caption"></p><div class="viewer-navigation" aria-label="Image navigation"><button class="viewer-prev" type="button" aria-label="Previous image">←</button><span class="viewer-count" role="status" aria-live="polite"></span><button class="viewer-next" type="button" aria-label="Next image">→</button></div></div></dialog>
</body>
</html>
'''
target = ROOT / 'projects' / (args.slug + '.html')
target.parent.mkdir(exist_ok=True)
target.write_text(page)
thumb = next(c for c in data['crops'] if c['id'] == 'thumbnail')
x,y,w,h = thumb['box']
(ROOT/'assets/en-creux/thumbnail.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="En creux courtyard thumbnail"><image href="patio.webp" width="1584" height="993"/></svg>\n')
print('Built one unlisted draft:', target.relative_to(ROOT))
