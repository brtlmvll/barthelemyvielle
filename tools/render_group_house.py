"""Render the current group-house study from its dedicated source."""
import html,json
def render(data):
 e=lambda x:html.escape(str(x),quote=True)
 base='../assets/en-creux/'
 images=data['images']
 def photo(key,hero=False,source=None):
  im=images[key];full=images[source or key]
  return f'<figure><button class="photo-button" type="button" data-full="{base+e(full["file"])}" aria-label="Enlarge image"><img src="{base+e(im["file"])}" width="{im["width"]}" height="{im["height"]}" alt="{e(im["alt"])}" loading="{"eager" if hero else "lazy"}" decoding="async"'+(' fetchpriority="high"' if hero else '')+'></button></figure>'
 gallery=json.dumps([{'src':base+images[k]['file'],'alt':images[k]['alt']} for k in ['hero','living','courtyard','bedroom','rain','primary','sauna','bath','glass','exterior','bench','oak','secondary']],ensure_ascii=False).replace('<','\\u003c')
 share=data['share_image']
 return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive, noimageindex">
<title>En creux — private house &amp; baths · Barthélémy Vielle</title>
<meta name="description" content="{e(data['description'])}">
<link rel="canonical" href="https://barthelemyvielle.com/projects/en-creux.html">
<meta property="og:title" content="En creux — private house &amp; baths"><meta property="og:description" content="An independent hospitality concept by Barthélémy Vielle / CLVSTR. Unbuilt study.">
<meta property="og:image" content="https://barthelemyvielle.com/assets/en-creux/{e(share['file'])}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="{e(share['alt'])}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="preload" href="../assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/en-creux.css?v=t40-1"><link rel="stylesheet" href="../assets/en-creux-group.css?v=t49-1"><script src="../assets/en-creux.js?v=t40-1" defer></script></head>
<body class="group-house"><a class="skip" href="#content">Skip to content</a>
<header class="sitebar"><a class="signature" href="../main.html">Barthélémy Vielle <span>CLVSTR</span></a><a href="hospitality.html">← Hospitality studies</a></header>
<main id="content">
<section class="group-hero" aria-labelledby="project-title">{photo('hero',True)}</section>
<div class="group-intro"><div><h1 id="project-title">en creux</h1><p class="group-status">Private group house &amp; baths · Pyrenees</p></div><p class="group-credit">Spatial direction &amp; material studies<br>Concept study — unbuilt</p><nav aria-label="Project chapters"><a href="#living">Living</a><a href="#courtyard">Courtyard</a><a href="#baths">Baths</a><a href="#identity">Details</a></nav></div>
<section id="living" class="group-wide" aria-label="Shared living and dining room">{photo('living')}</section>
<section id="courtyard" class="group-arrival" aria-label="Courtyard and bedroom"><div class="group-court">{photo('courtyard')}</div><div class="group-bedroom">{photo('bedroom')}</div></section>
<section class="group-rain" aria-label="Rain and slate material study">{photo('rain')}</section>
<section id="baths" class="group-baths" aria-label="Main hammam and separate sauna"><div>{photo('primary')}</div><div>{photo('sauna')}</div></section>
<section class="group-water" aria-label="Outdoor hot bath and translucent glass"><div>{photo('bath')}</div><div>{photo('glass')}</div></section>
<section class="group-wide group-return" aria-label="Exterior and landscape">{photo('exterior')}</section>
<section id="identity" class="group-detail-section" aria-labelledby="material-title"><div class="group-detail-heading"><h2 id="material-title">Material studies</h2><span>Slate · oak · cast mineral</span></div><div class="group-detail-grid"><div>{photo('material',source='primary')}</div><div>{photo('joinery',source='courtyard')}</div><div>{photo('bench')}</div><div>{photo('oak')}</div></div></section>
<details class="study-fold group-programme"><summary><span>Programme &amp; study notes</span><span class="fold-label">Open +</span></summary><div class="group-notes"><p>One private house for a group: three bedrooms, shared living, an enclosed entrance courtyard, separate sauna and low hammam, and an outdoor hot bath within the building footprint.</p><p>The exterior, living and bedroom studies explore the same proposed house. The hot-bath entrance now has a masonry return and recessed doorway; the full vestibule and uphill sightlines remain to be checked. The latest exterior images vary in some facade and roof junctions. Window divisions, courtyard joinery and the bathing-room interfaces still need a measured architectural resolution. Daylight and service fittings for the other bedrooms remain to be developed.</p><p>The rain, condensed glass and oak close-ups are separate material and atmosphere studies, rather than additional surveyed views of the house. The bench detail comes from a separate object study. It explores the same materials, rather than documenting an installed piece. En creux is a working title; the visual identity remains in development. This is an unbuilt concept.</p><a href="en-creux-lodges.html">Earlier lodge study ↗</a></div><div class="group-alternative"><p>Earlier mineral hammam study · not placed in the current room sequence.</p>{photo('secondary')}</div></details>
<footer class="project-end"><div><a href="mailto:barthelemy.vielle@gmail.com">Discuss a project</a><p>Barthélémy Vielle / CLVSTR</p></div><p>Independent hospitality study — unbuilt.<br>En creux is a working title.</p><a href="#content">Back to top ↑</a></footer>
</main>
<script type="application/json" id="en-creux-gallery">{gallery}</script>
<dialog class="image-viewer" aria-label="Project image"><div class="viewer-bar"><span>EN CREUX / CONCEPT STUDY</span><button class="viewer-close" type="button" aria-label="Close image viewer">Close ×</button></div><img class="viewer-image" alt="" draggable="false"><div class="viewer-bottom"><div class="viewer-navigation" aria-label="Image navigation"><button class="viewer-prev" type="button" aria-label="Previous image">←</button><span class="viewer-count" role="status" aria-live="polite"></span><button class="viewer-next" type="button" aria-label="Next image">→</button></div></div></dialog></body></html>'''
