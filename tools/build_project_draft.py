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
    return f'''<figure><button class="photo-button" type="button" data-full="{esc(src)}" data-alt="{esc(source['alt'])}" data-caption="{esc(item['caption'])} — detail from the same view" aria-label="View source image: {esc(item['caption'])}"><svg class="crop" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="{esc(item['caption'])} — detail"><image href="{esc(src)}" width="{source['width']}" height="{source['height']}"/></svg></button><figcaption>{esc(item['caption'])}</figcaption></figure>'''


hero = data['hero']
share = data['share_image']
gallery = [dict(src=base+data[key]['file'], alt=data[key]['alt'], caption=caption) for key,caption in [
    ('hero','01 — Three lodges in the landscape.'),
    ('patio','02 — The entrance courtyard.'),
    ('living','03 — A quiet exchange at the courtyard.'),
    ('baths','04 — The private hammam.'),
    ('sauna','05 — The separate sauna.'),
    ('fresh','06 — A pause in the open air.'),
    ('opening','07 — A glazed opening / alternative study.')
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
<link rel="stylesheet" href="../assets/en-creux.css?v=t35-1">
<script src="../assets/en-creux.js?v=t35-1" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="sitebar"><a class="signature" href="../main.html">BARTHÉLÉMY VIELLE <span>CLVSTR</span></a><a class="back-link" href="studies.html">All studies <span aria-hidden="true">↗</span></a></header>
<main id="content">
<section class="project-hero" aria-labelledby="project-title">
<button class="hero-photo photo-button" type="button" data-full="{base+hero['file']}" data-alt="{esc(hero['alt'])}" data-caption="Three lodges in an open landscape." aria-label="Enlarge the landscape view"><img src="{base+hero['file']}" width="{hero['width']}" height="{hero['height']}" alt="{esc(hero['alt'])}" fetchpriority="high" decoding="async"></button>
<div class="hero-heading"><p class="hero-kicker">LODGES &amp; BATHS / PYRENEES</p><h1 id="project-title">en creux</h1></div>
<div class="hero-foot"><span>Three retreats. <br>A patch of sky for each.</span><a href="#courtyard" aria-label="Explore the project">Explore <span aria-hidden="true">↓</span></a></div>
</section>
<nav class="chapter-nav" aria-label="Project chapters"><a href="#courtyard">{icon('courtyard')}<span><small>01</small> Courtyard</span></a><a href="#baths">{icon('baths')}<span><small>02</small> Baths</span></a><a href="#living">{icon('living')}<span><small>03</small> Living</span></a><a href="#identity" class="identity-nav">{sign}<span><small>04</small> Identity</span></a></nav>
<section class="intro"><p class="eyebrow">A hospitality study</p><div><h2>The landscape stays open.<br>The lodge turns inward.</h2><div class="intro-bottom"><p>Three low lodges take separate positions in the slope. Inside each, a small courtyard connects the living space and private baths. Stone, shadow and a square of sky hold the place together.</p><span class="intro-stamp">{sign}<span>SPATIAL CONCEPT<br>MATERIALS<br>VISUAL IDENTITY</span></span></div></div></section>
<section class="courtyard" id="courtyard" aria-labelledby="courtyard-title"><div class="chapter-head"><p class="eyebrow">01 / The threshold</p><h2 id="courtyard-title">A room<br>without a roof.</h2><p>Enter through the courtyard.<br>Baths to one side.<br>Living to the other.</p></div><div class="court-main">{figure('patio','01 — The courtyard, seen from the living room.')}</div>
<div class="courtyard-edit"><div class="eaves-detail">{crop('eaves')}</div><div class="water-detail"><p class="detail-heading">Open sky.<br>Deep shade.</p>{figure('fresh','A pause in the open air.')}<p class="detail-note">A small patch of open sky, a stone ledge, a climbing stem. The courtyard is a threshold to inhabit.</p></div></div>
<details class="spatial-fold"><summary><span>How the lodge connects</span><span class="fold-label">Spatial study</span></summary>{sequence}</details></section>
<section class="baths" id="baths" aria-labelledby="baths-title"><div class="chapter-head"><p class="eyebrow">02 / Private baths</p><h2 id="baths-title">The bathhouse,<br>inside the lodge.</h2><p>Hammam. Sauna. Shower.<br>Separate rooms.<br>One private sequence.</p></div><div class="bath-main">{figure('baths','02 — The private hammam. A frontal spatial study.')}</div><div class="bath-edit"><div class="steam-detail">{crop('hammam-room')}</div><div class="dry-detail"><p class="detail-heading">Light above.<br>Heat within.</p>{crop('sauna-room')}<p class="detail-note">Stone carries the room. Timber meets the body. The steam stays in the hammam.</p></div></div></section>
<section class="living" id="living" aria-labelledby="living-title"><div class="chapter-head"><p class="eyebrow">03 / Living &amp; sleeping</p><h2 id="living-title">Less to look at.<br>More to feel.</h2><p>A quiet exchange.<br>Recovered timber, flax and stone.<br>The courtyard beside you.</p></div><div class="living-main">{figure('living','03 — The living room, beside the courtyard.')}</div><div class="living-edit"><div class="living-touch">{crop('living-touch')}</div><div class="living-screen">{crop('living-screen')}</div></div></section>
<section class="identity" id="identity" aria-labelledby="identity-title"><div class="identity-top"><p class="eyebrow">04 / Identity study</p><h2 id="identity-title">A place.<br>A trace.</h2><p>The open square, the inner stone.<br>An identity drawn from the courtyard.</p></div><div class="brand-field"><div class="brand-lockup">{sign}<p class="wordmark">en creux</p><p class="brand-description">LODGES &amp; BATHS — PYRENEES</p></div><div class="brand-objects"><div class="door-sign">{sign}<span class="room-number">01</span><span>EN CREUX<br>PRIVATE LODGE</span></div><div class="arrival-card"><span class="card-head">en creux</span><div class="card-frame">{sign}</div><span class="card-foot">A PATCH OF SKY<br>FOR EACH.</span></div></div><div class="brand-caption"><span>Identity / working study</span><span>Mark, wayfinding &amp; printed matter</span></div></div><div class="icon-line"><span>A shared geometry.</span><div>{icon('courtyard')}<span>Courtyard</span></div><div>{icon('baths')}<span>Baths</span></div><div>{icon('living')}<span>Living</span></div><a href="../assets/en-creux/identity.svg" target="_blank" rel="noopener">SVG identity ↗</a></div></section>
<footer class="project-end"><div><p class="end-kicker">A study by Barthélémy Vielle / CLVSTR</p><a class="project-contact" href="mailto:barthelemy.vielle@gmail.com">Let’s make a place. <span aria-hidden="true">↗</span></a></div><div class="end-bottom"><p>Independent hospitality study — unbuilt.<br>Concept visualisations. En creux is a working title.</p><a href="studies.html">Back to Studies ↗</a><a href="#content">Back to top ↑</a></div></footer>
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
thumb_source=data[thumb["source"]]
(ROOT/'assets/en-creux/thumbnail.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w}" height="{h}" role="img" aria-label="En creux landscape thumbnail"><image href="{thumb_source["file"]}" width="{thumb_source["width"]}" height="{thumb_source["height"]}"/></svg>\n')
print('Built one unlisted draft:', target.relative_to(ROOT))
