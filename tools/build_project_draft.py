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
assert data['visibility'] in ('unlisted','locked-work')
esc = lambda value: html.escape(str(value), quote=True)
base = '../assets/en-creux/'
sign = '<svg class="patio-sign" viewBox="0 0 64 64" aria-hidden="true"><path d="M0 0H64V64H43V56H56V8H8V56H29V64H0Z" fill="currentColor"/><path d="M21 21H43V43H21Z" fill="currentColor"/></svg>'
icons = {
 'courtyard':'<path d="M6 18V6H42V18M6 30V42H42V30M17 17H31V31H17Z"/>',
 'baths':'<path d="M6 40H42M6 40V31H18V23H30V15H42M10 19C5 14 15 11 10 6M22 14C17 9 27 6 22 2"/>',
 'living':'<path d="M6 42V6H42V42M6 13H42M15 42V29H36V42M15 35H36M6 42H42"/>'
}
def icon(key):
 return '<svg class="space-icon" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter">'+icons[key]+'</g></svg>'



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
    return f'''<figure><button class="photo-button" type="button" data-full="{esc(src)}" data-alt="{esc(source['alt'])}" data-caption="{esc(item['caption'])} — detail from the same view" aria-label="View source image: {esc(item['caption'])}"><svg class="crop" preserveAspectRatio="xMidYMid slice" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="{esc(item['caption'])} — detail"><image href="{esc(src)}" width="{source['width']}" height="{source['height']}"/></svg></button><figcaption>{esc(item['caption'])}</figcaption></figure>'''


hero = data['hero']
share = data['share_image']
gallery = [dict(src=base+data[key]['file'], alt=data[key]['alt'], caption=caption) for key,caption in [
    ('hero','Three lodges in the landscape.'),
    ('courtyard','The entrance courtyard / dedicated view.'),
    ('baths49','Resting in the private hammam.'),
    ('living49','Living beside the courtyard.'),
    ('patio','The entrance courtyard.'),
    ('living','A quiet exchange at the courtyard.'),
    ('baths','The private hammam.'),
    ('sauna','The separate sauna.'),
    ('fresh','A pause in the open air.'),
    ('opening','A glazed opening / alternative study.'),
    ('threshold52','At the courtyard threshold.'),
    ('contact52','Wet stone / translucent glass.'),
    ('wood52','Dry heat / timber at hand.')
]]
gallery_json = json.dumps(gallery, ensure_ascii=False).replace('<', '\\u003c')
zone_keys = {'01':'baths', '02':'courtyard', '03':'living'}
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
<link rel="stylesheet" href="../assets/en-creux.css?v=t39-1">
<script src="../assets/en-creux.js?v=t37-1" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="sitebar"><a class="signature" href="../main.html">Barthélémy Vielle <span>CLVSTR</span></a><a href="index.html">All work</a></header>
<main id="content">
<section class="project-hero" aria-labelledby="project-title">
<button class="hero-photo photo-button" type="button" data-full="{base+hero['file']}" data-alt="{esc(hero['alt'])}" data-caption="Three lodges in an open landscape." aria-label="Enlarge the landscape view"><img src="{base+hero['file']}" width="{hero['width']}" height="{hero['height']}" alt="{esc(hero['alt'])}" fetchpriority="high" decoding="async"></button>
</section>
<div class="project-line"><h1 id="project-title">en creux</h1><p>Three secluded lodges. A courtyard and private baths for each.</p><nav aria-label="Project chapters"><a href="#courtyard">Courtyard</a><a href="#baths">Baths</a><a href="#living">Living</a><a href="#identity">Study</a></nav></div>
<section class="image-run" id="courtyard" aria-label="The entrance courtyard"><div class="courtyard-sequence"><div class="patio-dedicated">{figure('courtyard','The entrance courtyard / open sky, sheltered edges.')}</div><div class="courtyard-side"><div class="court-architecture">{figure('patio','Living around the courtyard.')}</div><div class="court-moment">{figure('fresh','A pause at the courtyard threshold.')}</div></div></div></section>
<section class="image-run" aria-label="A moment beside the courtyard"><div class="threshold-exchange"><div class="threshold-detail">{figure('threshold52','At the courtyard threshold.')}</div><div class="exchange-context">{figure('living','A quiet exchange beside the courtyard.')}</div></div></section>
<section class="image-run" id="baths" aria-label="Private baths and open air"><div class="image-pair heat-air"><div class="hammam">{figure('baths49','Resting in the private hammam.')}</div><div class="sauna">{figure('sauna','Separate sauna / dry heat.')}</div></div></section>
<section class="image-run" aria-label="Bathing material details"><div class="bath-details"><div>{figure('contact52','Wet stone / translucent glass.')}</div><div>{figure('wood52','Dry heat / timber at hand.')}</div></div></section>
<section class="image-run" id="living" aria-label="Living and material details"><div class="image-pair material-pair"><div class="living-scene">{figure('living49','The courtyard, from the living room.')}</div><div class="material">{crop('living-touch')}</div></div></section>
<details class="study-fold" id="identity"><summary><span>Spatial concept &amp; identity</span><span class="fold-label">Open study +</span></summary>
<div class="study-content">{sequence}<section class="spatial-alternative"><p>Alternative opening / spatial study</p>{figure('opening','Alternative opening / not a reconstruction of the retained room.')}</section>
<section class="identity" aria-labelledby="identity-title"><div class="identity-top"><h2 id="identity-title">An open square.<br>An inner stone.</h2><p>An identity drawn from the courtyard.<br>En creux is a working title.</p></div><div class="brand-field"><div class="brand-lockup">{sign}<p class="wordmark">en creux</p><p class="brand-description">Lodges &amp; baths — Pyrenees</p></div><div class="brand-objects"><div class="door-sign">{sign}<span class="room-number">01</span><span>EN CREUX<br>PRIVATE LODGE</span></div><div class="arrival-card"><span class="card-head">en creux</span><div class="card-frame">{sign}</div><span class="card-foot">A PATCH OF SKY<br>FOR EACH.</span></div></div><div class="brand-caption"><span>Identity / working study</span><span>Mark, wayfinding &amp; printed matter</span></div></div><div class="icon-line"><div>{icon('courtyard')}<span>Courtyard</span></div><div>{icon('baths')}<span>Baths</span></div><div>{icon('living')}<span>Living</span></div><a href="../assets/en-creux/identity.svg" target="_blank" rel="noopener">SVG identity</a></div></section></div></details>
<footer class="project-end"><div><a href="mailto:barthelemy.vielle@gmail.com">Discuss a project</a><p>Barthélémy Vielle / CLVSTR</p></div><p>Independent hospitality study — unbuilt.<br>Concept visualisations. En creux is a working title.</p><a href="#content">Back to top ↑</a></footer>
</main>
<script type="application/json" id="en-creux-gallery">{gallery_json}</script>
<dialog class="image-viewer" aria-label="Project image"><div class="viewer-bar"><span>EN CREUX / CONCEPT STUDY</span><button class="viewer-close" type="button" aria-label="Close image viewer">Close ×</button></div><img class="viewer-image" alt="" draggable="false"><div class="viewer-bottom"><p class="viewer-caption"></p><div class="viewer-navigation" aria-label="Image navigation"><button class="viewer-prev" type="button" aria-label="Previous image">←</button><span class="viewer-count" role="status" aria-live="polite"></span><button class="viewer-next" type="button" aria-label="Next image">→</button></div></div></dialog>
</body>
</html>
'''
target = ROOT / 'projects' / (args.slug + '.html')
target.parent.mkdir(exist_ok=True)
from build_private_entries import decorate_lodge
target.write_text(decorate_lodge(page))
thumb = next(c for c in data['crops'] if c['id'] == 'thumbnail')
x,y,w,h = thumb['box']
thumb_source=data[thumb["source"]]
(ROOT/'assets/en-creux/thumbnail.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="En creux landscape thumbnail"><image href="{thumb_source["file"]}" width="{thumb_source["width"]}" height="{thumb_source["height"]}"/></svg>\n')
print('Built one unlisted draft:', target.relative_to(ROOT))
