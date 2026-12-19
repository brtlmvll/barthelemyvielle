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
<meta property="og:image" content="https://barthelemyvielle.com/assets/en-creux/patio.webp">
<meta property="og:image:width" content="1584"><meta property="og:image:height" content="993">
<meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preload" href="../assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/en-creux.css?v=t31-1">
<script src="../assets/en-creux.js?v=t31-1" defer></script>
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
<div class="details"><div>{crop('eaves')}</div><div class="detail-wide"><h3>Light enters<br>through the void.</h3>{crop('water')}</div></div></section>
<section class="living" id="living" aria-labelledby="living-title"><div class="living-head"><h2 id="living-title">Quiet, lived-in matter.</h2><p>Timber, linen and wool.<br>A red stone, used sparingly.</p></div>{figure('living','02 — The living room, facing open ground.')}</section>
<section class="baths" id="baths" aria-labelledby="baths-title"><div class="bath-figure">{figure('baths','03 — Private hammam, sauna and shower.')}</div><div class="baths-copy"><p class="eyebrow">03 / Private baths</p><h2 id="baths-title">Dry heat.<br>Steam.<br>High light.</h2><p>Two enclosed climates, linked by a view through glass. Mineral surfaces meet timber where the body rests. A shower occupies the threshold.</p><span class="small-note">A study of space and atmosphere. Glazing, ventilation and thermal separation remain to be engineered.</span><div class="bath-detail">{crop('steam')}</div></div></section>
<section class="identity" id="identity" aria-labelledby="identity-title"><div><p class="eyebrow">04 / Identity study</p><h2 id="identity-title">The courtyard<br>becomes a sign.</h2><p class="identity-copy">An open square and an inner stone. The identity takes its measure from the architecture: quiet type, mineral colours and a single warm accent.</p></div><div class="identity-proof">{sign}<div><p class="wordmark">en creux</p><p class="brand-description">Lodges &amp; baths</p><div class="palette" aria-hidden="true"><i></i><i></i><i></i></div></div></div></section>
<footer class="project-end"><div><p>Independent hospitality study — unbuilt.<br>Concept visualisations. En creux is a working title.</p></div><div class="end-meta"><span>SPATIAL CONCEPT<br>MATERIALS / VISUAL IDENTITY</span><a href="studies.html">Back to Studies ↗</a></div></footer>
</main>
<dialog class="image-viewer" aria-label="Project image"><div class="viewer-bar"><span>EN CREUX / CONCEPT STUDY</span><button type="button" aria-label="Close image viewer">Close ×</button></div><img class="viewer-image" alt=""><p class="viewer-caption"></p></dialog>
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
