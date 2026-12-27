HEAD='<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sucre Glace · Barthélémy Vielle</title><meta name="description" content="Identité visuelle, packaging et applications Sucre Glace."><meta property="og:title" content="Sucre Glace · Barthélémy Vielle"><meta property="og:image" content="https://barthelemyvielle.com/assets/sucre-glace/sac.webp"><meta property="og:description" content="Identité, packaging et communication."><link rel="canonical" href="https://barthelemyvielle.com/projects/sucre-glace"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/project-pages.css?v=20261122-vt2"><link rel="stylesheet" href="/assets/window-system.css?v=20261122-vt2"><link rel="stylesheet" href="/assets/terrain-layout.css?v=20261211-crit"><link rel="stylesheet" href="/assets/private-access.css?v=t56-1"><link rel="stylesheet" href="/assets/sucre-glace.css?v=t65-hd-1"><script defer src="/assets/sucre-glace.js?v=t65-hd-1"></script></head><body class="original-colour sg-page"><a class="skip" href="#content">Aller au projet</a><header class="sitebar"><a class="signature" href="/main.html">Barthélémy Vielle <span>CLVSTR</span></a><nav class="portfolio-nav" aria-label="Portfolio"><a href="/projects/" aria-current="location">Work</a><a href="/projects/studies.html">Studies</a><a href="/main.html#about">Information</a><span class="private-destinations" role="group" aria-label="Private projects"><a href="/projects/hospitality.html">Hospitality ↗</a><a href="/editions/rockaedron/">Rockaedron ↗</a><a href="/projects/nikoichi.html">Nikoichi ↗</a></span></nav></header>'
from pathlib import Path
import html,json,re
ROOT=Path(__file__).resolve().parents[1]
d=json.loads((ROOT/'assets/project-drafts/sucre-glace.json').read_text());images=[x for x in d['images'] if x['id'] != 'pots'];images.insert(5,images.pop(0));byid={x['id']:x for x in images};e=lambda s:html.escape(str(s),quote=True)
def figure(id,eager=False):
 x=byid[id];index=images.index(x)
 return f'''<figure class="sg-figure"><button class="sg-open" type="button" data-sg-index="{index}" aria-label="Voir en grand : {e(x['title'])}"><img src="/assets/sucre-glace/{e(x['file'])}" width="{x['width']}" height="{x['height']}" alt="{e(x['alt'])}" loading="{'eager' if eager else 'lazy'}" decoding="async"{' fetchpriority="high"' if eager else ''}></button></figure>'''
def tile(id):
 s=figure(id)
 s=re.sub(r"<figcaption>.*?</figcaption>","",s)
 return s.replace('','')
def heading(n,title):return f'<div class="sg-section-title"><span>{n}</span><h2>{title}.</h2></div>'

def fruit_print(name, label, w, h):
 return f'''<button type="button" class="sg-print" aria-pressed="false" aria-label="Gros plan sur la trame du sorbet {name}">
 <img src="/assets/sucre-glace/trame-{name}.jpg" width="{w}" height="{h}" alt="{label}" loading="eager">
 <span aria-hidden="true">Voir la trame ＋</span></button>'''

def fruit_stamp(name):
 return f'''<div class="sg-stamp" role="img" aria-label="{name.capitalize()}">
 <img class="sg-repeat" src="/assets/sucre-glace/motif-{name}.png" alt="" loading="lazy">
 <span><img src="/assets/sucre-glace/macaron-{name}.png" alt="" loading="lazy"></span></div>'''

terrazzo='''<section id="terrazzo" aria-labelledby="sg-terra-title">
<div class="sg-story"><h2 id="sg-terra-title">Le terrazzo.</h2>
<p>Le logo et les couleurs étaient imposés. J’ai repris la palette en éclats de terrazzo. Pour les sorbets, la framboise se dessine en points noirs, le citron en réserve sur fond noir.</p></div>
<div class="sg-pair">''' + fruit_print('framboise','Sorbet framboise, trame noire sur éclats pastel',1420,520) + fruit_print('citron','Sorbet citron, trame claire sur fond noir',1120,405) + '''</div>
<div class="sg-choices" role="group" aria-label="Présentation des parfums">
<button type="button" data-fruit="ensemble" aria-pressed="true">Ensemble</button>
<button type="button" data-fruit="motifs" aria-pressed="false">Motifs</button>
<button type="button" data-fruit="macarons" aria-pressed="false">Macarons</button>
</div><div class="sg-stamps" data-mode="ensemble">''' + ''.join(fruit_stamp(n) for n in ('fraise','framboise','myrtille')) + '</div></section>'

body='<main id="content"><section class="sg-intro"><div><p class="sg-kicker">Identité / Simulations d’application</p><h1>Sucre Glace.</h1></div><nav aria-label="Sucre Glace"><a href="#identite">Identité ↓</a><a href="#communication">Communication ↓</a><a href="#boutique">Boutique ↓</a></nav></section>'
bag='<section id="packaging" class="sg-hero" aria-label="Simulation de sac">'+figure('sac')+'</section>'
a,b=terrazzo.split('<div class="sg-pair">');pair,rest=b.split('<div class="sg-choices"');body+=a.split('<div class="sg-story">')[0]+'<div class="sg-pair">'+pair+'<div class="sg-story">'+a.split('<div class="sg-story">')[1]+'<div class="sg-choices"'+rest
body+='<section id="identite" class="sg-section">'+heading('01','Identité')+'<div class="sg-native"><div class="sg-identity-logo">'+figure('identity-logo')+'</div><div class="sg-vocabulary">'+figure('identity-glyphs')+'<div class="sg-seals">'+figure('identity-sorbet')+figure('identity-militant')+'</div></div></div>'+'<div id="stylescape" class="sg-board"><div class="sg-board-tools"><span>Stylescape</span><button class="sg-board-enlarge" type="button" data-sg-id="stylescape" aria-label="Agrandir le stylescape">Agrandir</button></div><div class="sg-board-pan" aria-label="Stylescape entier">'+figure('stylescape')+'</div></div></section>'
body+='<section id="communication" class="sg-section">'+heading('02','Communication')+bag+'<div id="affiche" class="sg-poster">'+figure('local-cooling')+'</div><div class="sg-social" aria-label="Six propositions de publications">'+''.join(tile('social-'+str(i)) for i in range(1,7))+'</div></section>'
body+='<section id="boutique" class="sg-section">'+heading('03','Boutique')+figure('boutique')+'<div class="sg-shop-options"><div>'+figure('boutique-variante')+'</div><div>'+figure('mur-composition')+'</div></div></section>'
body+='<footer class="sg-footer"><a href="/projects/">← Work</a><span>Sucre Glace / Identité et applications</span><a href="#content">Retour en haut ↑</a></footer></main>'
body+='''<dialog id="sg-viewer" aria-label="Visuels Sucre Glace"><div class="sg-viewer-tools"><button type="button" id="sg-prev" aria-label="Image précédente">←</button><output id="sg-position"></output><button type="button" id="sg-zoom" aria-pressed="false" hidden>Zoom +</button><button type="button" id="sg-next" aria-label="Image suivante">→</button><a id="sg-source" target="_blank" rel="noopener">Ouvrir l’image ↗</a><button type="button" id="sg-close">Fermer ×</button></div><div id="sg-stage" tabindex="0" aria-label="Image agrandie"><img id="sg-large" alt=""></div><p id="sg-caption"></p></dialog>'''
gallery=json.dumps(images,ensure_ascii=False).replace('<','\\u003c');page=HEAD+body+'<script id="sg-gallery" type="application/json">'+gallery+'</script></body></html>'
(ROOT/'projects/sucre-glace.html').write_text(page+'\n');print('Built Sucre Glace: bag, identity, shop proposals, poster and six square posts.')

cat_path=ROOT/'assets/project-catalogue.json'
if cat_path.exists():
 catalogue=json.loads(cat_path.read_text())
 for entry in catalogue:
  if entry.get('slug')=='sucre-glace':entry['images']=['assets/sucre-glace/'+x['file'] for x in images]
 cat_path.write_text(json.dumps(catalogue,ensure_ascii=False,indent=2)+'\n')
