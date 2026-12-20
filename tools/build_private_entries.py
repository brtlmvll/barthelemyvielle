"""Targeted private-entry renderer. Never rebuild unrelated project pages."""
from pathlib import Path
import json,re,html
ROOT=Path(__file__).resolve().parents[1]
CONFIG=ROOT/'assets/private-entries.json'
esc=lambda s:html.escape(str(s),quote=True)
LOCK='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
def form(scope,uid):
 return f'''<form class="private-form" data-private-form="{scope}"><label for="{uid}">Access code</label><div class="private-input-row"><input id="{uid}" name="password" type="password" required autocomplete="current-password" aria-describedby="{uid}-error"><button type="submit" aria-label="Unlock {esc('en creux' if scope=='en-creux' else 'Rockaedron')}">Open</button></div><p class="private-error" id="{uid}-error" role="status" aria-live="polite"></p></form><a class="private-open" data-private-open="{scope}" href="{'/projects/en-creux.html' if scope=='en-creux' else '/editions/rockaedron/'}" hidden>Open {'project' if scope=='en-creux' else 'section'} ↗</a>'''
def section_entry(uid):
 return f'''<details class="private-section" data-private-scope="rockaedron"><summary>Rockaedron {LOCK}<span data-private-label="rockaedron">Locked</span></summary><div class="private-section-panel"><p>Private section</p><button class="private-panel-close" type="button" data-private-close aria-label="Close private access">×</button>{form('rockaedron',uid)}</div></details>'''
def asset_tags(s):
 tags='<link rel="stylesheet" href="/assets/private-access.css?v=t40-1"><script src="/assets/private-access.js?v=t38-1" defer></script>'
 s=re.sub(r'<link rel="stylesheet" href="/assets/private-access.css[^>]*><script src="/assets/private-access.js[^>]*></script>','',s)
 return s.replace('</head>',tags+'</head>')
def decorate_lodge(s):
 s=re.sub(r'<!-- private-page:start -->[\s\S]*?<!-- private-page:end -->','',s)
 s=re.sub(r'<html([^>]*)>',lambda m:'<html'+re.sub(r' data-private-(?:page|state)="[^"]*"','',m.group(1))+' data-private-page="en-creux" data-private-state="locked">',s,count=1)
 gate='''<!-- private-page:start --><section class="private-page-gate" aria-label="Private project"><a class="private-back" href="/projects/index.html">Back to Work</a><div class="private-page-copy"><p class="private-status">'''+LOCK+''' Locked project</p><h1>en creux</h1><p>Lodges &amp; private baths.<br>An unbuilt hospitality study.</p>'''+form('en-creux','lodge-direct-code')+'''<noscript>Enable JavaScript to enter the access code.</noscript></div></section><!-- private-page:end -->'''
 return asset_tags(s.replace('<body>','<body>'+gate,1))
def build():
 data=json.loads(CONFIG.read_text());js=ROOT/'assets/private-access.js';js.write_text(re.sub(r"const digest='[0-9a-f]{64}'","const digest='"+data['digest']+"'",js.read_text()));p=ROOT/'projects/index.html';s=p.read_text()
 s=re.sub(r'<!-- private-card:start -->[\s\S]*?<!-- private-card:end -->','',s)
 card='''<!-- private-card:start --><article class="project-card terrain-stone private-project" data-private-scope="en-creux"><div class="card-image private-thumbnail" style="--preview-ratio:1.6" data-cycle="[]"><img src="../assets/en-creux/share-exterior-35.jpg" alt="Three secluded lodges in the Pyrenean landscape" width="1200" height="630" loading="eager" decoding="async"><div class="private-thumbnail-panel"><p class="private-status">'''+LOCK+'''<span data-private-label="en-creux">Locked project</span></p>'''+form('en-creux','lodge-work-code')+'''</div></div><div class="card-caption"><span>en creux</span><span>Spatial direction / Concept</span></div></article><!-- private-card:end -->'''
 pattern=r'(<div class="project-grid terrain-cluster work-featured"[^>]*>)';assert re.search(pattern,s)
 s=re.sub(pattern,lambda m:re.sub(r'data-count="\d+"','data-count="7"',m.group(1))+card,s,count=1)
 s=re.sub(r'\d+ selected / \d+ projects','7 selected / 22 projects',s,count=1)
 s=re.sub(r'<!-- private-work-row:start -->[\s\S]*?<!-- private-work-row:end -->','',s)
 row='''<!-- private-work-row:start --><a class="work-row" href="en-creux.html" data-category="Spatial direction" data-selected="true" hidden><span class="work-row-number" aria-hidden="true"></span><span class="work-row-name">en creux / Locked</span><span class="work-row-category">Spatial direction</span><span class="work-row-arrow" aria-hidden="true">↗</span></a><!-- private-work-row:end -->'''
 s=s.replace('<div class="work-list">','<div class="work-list">'+row,1)
 if 'data-work-filter="Spatial direction"' not in s:s=s.replace('</nav><div class="work-list">','<a href="index.html?filter=Spatial%20direction#work-index-title" data-work-filter="Spatial direction">Spatial direction</a></nav><div class="work-list">',1)
 s=re.sub(r'<!-- private-section:start -->[\s\S]*?<!-- private-section:end -->','',s)
 s=s.replace('</nav></header>','<!-- private-section:start -->'+section_entry('rock-work-code')+'<!-- private-section:end --></nav></header>',1)
 p.write_text(asset_tags(s))
 p=ROOT/'main.html';s=p.read_text();s=re.sub(r'<!-- private-section:start -->[\s\S]*?<!-- private-section:end -->','',s)
 rock=r'<a class="rock-entry"[^>]*>[\s\S]*?</a>'
 replacement='<!-- private-section:start -->'+section_entry('rock-home-code')+'<!-- private-section:end -->'
 if re.search(rock,s):s=re.sub(rock,replacement,s,count=1)
 else:s=re.sub(r'(<nav id="topnav">)([\s\S]*?)(</nav>)',lambda m:m.group(1)+m.group(2)+replacement+m.group(3),s,count=1)
 p.write_text(asset_tags(s))
 p=ROOT/'assets/project-catalogue.json';catalogue=json.loads(p.read_text());catalogue=[x for x in catalogue if x.get('slug')!='en-creux'];catalogue.append({'name':'en creux','slug':'en-creux','category':'Spatial direction','kind':'private-project','description':'Unbuilt hospitality study. Spatial concept, materials and image direction. Working title.','images':['assets/en-creux/exterior-38.webp'],'previews':['assets/en-creux/thumbnail.svg'],'locked':True});p.write_text(json.dumps(catalogue,ensure_ascii=False,indent=2)+'\n')
 p=ROOT/'projects/en-creux.html';p.write_text(decorate_lodge(p.read_text()))
 p=ROOT/'_headers';s=p.read_text().replace('# Unlisted hospitality concept. No links from the public indices.','# Hospitality concept: visible as a locked Work entry; content stays noindex.');p.write_text(s)
 print('Updated only Work, home entry, lodge access and private catalogue record')
if __name__=='__main__':build()
