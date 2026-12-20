"""Render the current group-house study from its dedicated source."""
import html,json
def render(data):
 e=lambda x:html.escape(str(x),quote=True)
 base='../assets/en-creux/'
 images=data['images']
 def photo(key,hero=False,source=None):
  im=images[key];full=images[source or key]
  return f'<figure><button class="photo-button" type="button" data-full="{base+e(full["file"])}" aria-label="Enlarge image"><img src="{base+e(im["file"])}" width="{im["width"]}" height="{im["height"]}" alt="{e(im["alt"])}" loading="{"eager" if hero else "lazy"}" decoding="async"'+(' fetchpriority="high"' if hero else '')+'></button></figure>'
 gallery=json.dumps([{'src':base+images[k]['file'],'alt':images[k]['alt']} for k in ['hero','courtyard','primary','sauna','secondary']],ensure_ascii=False).replace('<','\\u003c')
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
<link rel="stylesheet" href="../assets/en-creux.css?v=t40-1"><link rel="stylesheet" href="../assets/en-creux-group.css?v=t43-1"><script src="../assets/en-creux.js?v=t40-1" defer></script></head>
<body class="group-house"><a class="skip" href="#content">Skip to content</a>
<header class="sitebar"><a class="signature" href="../main.html">Barthélémy Vielle <span>CLVSTR</span></a><a href="hospitality.html">← Hospitality studies</a></header>
<main id="content">
<section class="group-hero" aria-labelledby="project-title">{photo('hero',True)}</section>
<div class="group-intro"><div><h1 id="project-title">en creux</h1><p class="group-status">Private group house &amp; baths · Pyrenees</p></div><p class="group-credit">Spatial direction &amp; visual identity<br>Concept study — unbuilt</p><nav aria-label="Project chapters"><a href="#courtyard">Courtyard</a><a href="#baths">Baths</a><a href="#identity">Identity</a></nav></div>
<section id="courtyard" class="group-arrival" aria-label="Courtyard and main hammam"><div class="group-court">{photo('courtyard')}</div><div class="group-main-heat">{photo('primary')}</div></section>
<section id="baths" class="group-baths" aria-label="Separate sauna and secondary hammam study"><div>{photo('sauna')}</div><div>{photo('secondary')}</div></section>
<section class="group-material" aria-label="Slate construction detail and visual identity"><div>{photo('material',source='primary')}</div><div class="group-material-type"><img class="group-small-mark" src="../assets/en-creux/group-mark.svg" width="72" height="72" alt="En creux courtyard mark"><img class="group-material-wordmark" src="../assets/en-creux/group-wordmark.svg" width="720" height="160" alt="en creux"><span>Private house &amp; baths</span><span>Identity / working study</span></div></section>
<section id="identity" class="group-identity" aria-label="Identity and applications"><img src="../assets/en-creux/group-identity.svg" width="1440" height="1340" alt="En creux working identity: mark, wordmark, entrance plaque, arrival card and slate-brick pattern." loading="lazy" decoding="async"></section>
<details class="study-fold group-programme"><summary><span>Programme &amp; study notes</span><span class="fold-label">Open +</span></summary><div class="group-notes"><p>One private house for a group: three bedrooms, shared living, an enclosed entrance courtyard, separate sauna and low hammam, and an outdoor hot bath within the building footprint.</p><p>Courtyard joinery and the outer hammam screen vary across the studies; their exact connection to the exterior and plan is still being developed. The smaller hammam is an additional room under study; its position remains open.</p><p>En creux is a working title. The architecture, images and identity are a concept study, not a completed building.</p><a href="en-creux-lodges.html">Earlier lodge study ↗</a></div></details>
<footer class="project-end"><div><a href="mailto:barthelemy.vielle@gmail.com">Discuss a project</a><p>Barthélémy Vielle / CLVSTR</p></div><p>Independent hospitality study — unbuilt.<br>En creux is a working title.</p><a href="#content">Back to top ↑</a></footer>
</main>
<script type="application/json" id="en-creux-gallery">{gallery}</script>
<dialog class="image-viewer" aria-label="Project image"><div class="viewer-bar"><span>EN CREUX / CONCEPT STUDY</span><button class="viewer-close" type="button" aria-label="Close image viewer">Close ×</button></div><img class="viewer-image" alt="" draggable="false"><div class="viewer-bottom"><div class="viewer-navigation" aria-label="Image navigation"><button class="viewer-prev" type="button" aria-label="Previous image">←</button><span class="viewer-count" role="status" aria-live="polite"></span><button class="viewer-next" type="button" aria-label="Next image">→</button></div></div></dialog></body></html>'''
