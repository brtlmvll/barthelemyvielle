"""Targeted private-entry renderer. Never rebuild unrelated project pages."""
from pathlib import Path
import json,re,html,sys
from hospitality_shell import site_header, project_switcher
ROOT=Path(__file__).resolve().parents[1]
CONFIG=ROOT/'assets/private-entries.json'
esc=lambda s:html.escape(str(s),quote=True)
LOCK='<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
def form(scope,uid):
 return f'''<form class="private-form" data-private-form="{scope}"><label for="{uid}">Access code</label><div class="private-input-row"><input id="{uid}" name="password" type="password" required autocomplete="current-password" aria-describedby="{uid}-error"><button type="submit" aria-label="Unlock {esc('en creux' if scope=='en-creux' else 'Rockaedron')}">Open</button></div><p class="private-error" id="{uid}-error" role="status" aria-live="polite"></p></form><a class="private-open" data-private-open="{scope}" href="{'/projects/hospitality.html' if scope=='en-creux' else '/editions/rockaedron/'}" hidden>Open {'project' if scope=='en-creux' else 'section'} ↗</a>'''
def section_entry(uid):
 return '<span class="private-destinations" role="group" aria-label="Private projects"><a href="/projects/hospitality.html">Hospitality <span aria-hidden="true">↗</span></a><a href="/editions/rockaedron/">Rockaedron <span aria-hidden="true">↗</span></a><a href="/projects/nikoichi.html">Nikoichi <span aria-hidden="true">↗</span></a></span>'
def asset_tags(s):
 tags='<link rel="stylesheet" href="/assets/private-access.css?v=t56-1"><script src="/assets/private-access.js?v=t56-1" defer></script>'
 s=re.sub(r'<link rel="stylesheet" href="/assets/private-access.css[^>]*><script src="/assets/private-access.js[^>]*></script>','',s)
 s=re.sub(r'(en-creux(?:-group)?|hospitality-menu)\.css\?v=[^\"]+',lambda m:m.group(1)+'.css?v=t51-1',s)
 if 'data-private-page="en-creux"' in s:
  # Reuse the actual portfolio typography layers, then the scoped hospitality layout.
  common='<link rel="stylesheet" href="/assets/project-pages.css?v=20261122-vt2"><link rel="stylesheet" href="/assets/window-system.css?v=20261122-vt2"><link rel="stylesheet" href="/assets/terrain-layout.css?v=20261211-crit">'
  if '/assets/project-pages.css' not in s:s=s.replace('<head>','<head>'+common,1)
  s=re.sub(r'<link rel="stylesheet" href="/assets/hospitality-portfolio.css[^>]*>','',s)
  tags+='<link rel="stylesheet" href="/assets/hospitality-portfolio.css?v=t53-1">'
  def body_classes(m):
   attrs=m.group(1);found=re.search(r'class="([^"]*)"',attrs)
   current=found.group(1).split() if found else []
   classes=list(dict.fromkeys(current+['hospitality-page','original-colour']))
   attrs=re.sub(r' class="[^"]*"','',attrs)
   return '<body'+attrs+' class="'+' '.join(classes)+'">'
  s=re.sub(r'<body([^>]*)>',body_classes,s,count=1)
 return s.replace('</head>',tags+'</head>')
def decorate_lodge(s, subtitle=None):
 s=re.sub(r'<!-- private-page:start -->[\s\S]*?<!-- private-page:end -->','',s)
 # Same shell on the two studies and their choice page.
 s=re.sub(r'<header class="sitebar">[\s\S]*?</header>',site_header(),s,count=1)
 s=re.sub(r'<!-- hospitality-nav:start -->[\s\S]*?<!-- hospitality-nav:end -->','',s)
 if 'class="hospitality-menu"' not in s:
  active='group' if 'class="group-house"' in s else 'lodges'
  s=s.replace('<main id="content">','<main id="content">'+project_switcher(active),1)
 # Omitted subtitle deliberately retains the original lodge gate for archives.
 subtitle_html='Lodges &amp; private baths.<br>An unbuilt hospitality study.' if subtitle is None else '<br>'.join(esc(line) for line in subtitle.splitlines())
 s=re.sub(r'<!-- private-page:start -->[\s\S]*?<!-- private-page:end -->','',s)
 s=re.sub(r'<html([^>]*)>',lambda m:'<html'+re.sub(r' data-private-(?:page|state)="[^"]*"','',m.group(1))+' data-private-page="en-creux" data-private-state="locked">',s,count=1)
 gate='''<!-- private-page:start --><section class="private-page-gate" aria-label="Private project">'''+site_header()+'''<div class="private-page-copy"><p class="private-status">'''+LOCK+''' Locked project</p><h1>en creux</h1><p>'''+subtitle_html+'''</p>'''+form('en-creux','lodge-direct-code')+'''<noscript>Enable JavaScript to enter the access code.</noscript></div></section><!-- private-page:end -->'''
 return asset_tags(re.sub(r'<body([^>]*)>',lambda m:'<body'+m.group(1)+'>'+gate,s,count=1))
def lodge_source():
 return json.loads((ROOT/'assets/project-drafts/en-creux.json').read_text())

def update_work(source, include_rock=False):
 p=ROOT/'projects/index.html';s=p.read_text()
 s=re.sub(r'<!-- private-card:start -->[\s\S]*?<!-- private-card:end -->','',s)
 thumbnail=source.get('thumbnail',{})
 hero=source.get('images',{}).get('hero',source.get('hero',{}))
 poster='../assets/en-creux/'+thumbnail.get('poster','share-exterior-35.jpg')
 animated=thumbnail.get('animated')
 motion_attrs=f' data-en-creux-motion data-poster="{esc(poster)}" data-animated="{esc("../assets/en-creux/"+animated)}"' if animated else ''
 image=f'<img src="{esc(poster)}"{motion_attrs} alt="{esc(hero.get("alt","Three secluded lodges in the Pyrenean landscape"))}" width="{int(thumbnail.get("width",1200))}" height="{int(thumbnail.get("height",630))}" loading="eager" decoding="async">'
 card='''<!-- private-card:start --><article class="project-card terrain-stone private-project" data-private-scope="en-creux"><div class="card-image private-thumbnail" style="--preview-ratio:1.6" data-cycle="[]">'''+image+''' <div class="private-thumbnail-panel"><p class="private-status">'''+LOCK+'''<span data-private-label="en-creux">Locked project</span></p>'''+form('en-creux','lodge-work-code')+'''</div></div><div class="card-caption"><span><a href="hospitality.html">en creux ↗</a></span><span>Hospitality studies / Concept</span></div></article><!-- private-card:end -->'''
 pattern=r'(<div class="project-grid terrain-cluster work-featured"[^>]*>)';assert re.search(pattern,s)
 s=re.sub(pattern,lambda m:re.sub(r'data-count="\d+"','data-count="7"',m.group(1))+card,s,count=1)
 s=re.sub(r'\d+ selected / \d+ projects','7 selected / 22 projects',s,count=1)
 s=re.sub(r'<!-- private-work-row:start -->[\s\S]*?<!-- private-work-row:end -->','',s)
 row='''<!-- private-work-row:start --><a class="work-row" href="hospitality.html" data-category="Spatial direction" data-selected="true" hidden><span class="work-row-number" aria-hidden="true"></span><span class="work-row-name">en creux / Locked</span><span class="work-row-category">Spatial direction</span><span class="work-row-arrow" aria-hidden="true">↗</span></a><!-- private-work-row:end -->'''
 s=s.replace('<div class="work-list">','<div class="work-list">'+row,1)
 if 'data-work-filter="Spatial direction"' not in s:s=s.replace('</nav><div class="work-list">','<a href="index.html?filter=Spatial%20direction#work-index-title" data-work-filter="Spatial direction">Spatial direction</a></nav><div class="work-list">',1)
 if include_rock:
  s=re.sub(r'<!-- private-section:start -->[\s\S]*?<!-- private-section:end -->','',s)
  s=s.replace('</nav></header>','<!-- private-section:start -->'+section_entry('rock-work-code')+'<!-- private-section:end --></nav></header>',1)
 s=asset_tags(s)
 s=re.sub(r'<script src="/assets/en-creux-thumb-motion.js[^>]*></script>','',s)
 if animated:s=s.replace('</head>','<script src="/assets/en-creux-thumb-motion.js?v=t41-1" defer></script></head>')
 p.write_text(s)

def update_catalogue(source):
 p=ROOT/'assets/project-catalogue.json'
 catalogue=json.loads(p.read_text())
 entry={'name':source.get('name','en creux'),'slug':'en-creux','category':'Spatial direction','kind':'private-project','description':source.get('description','Unbuilt hospitality study. Spatial concept, materials and image direction. Working title.'),'images':['assets/en-creux/'+source.get('images',{}).get('hero',source.get('hero',{}))['file']],'previews':['assets/en-creux/'+source.get('thumbnail',{}).get('poster','thumbnail.svg')],'locked':True}
 matches=[i for i,x in enumerate(catalogue) if x.get('slug')=='en-creux']
 if len(matches)>1:raise ValueError('Duplicate en-creux catalogue entries')
 if matches:catalogue[matches[0]]=entry
 else:catalogue.append(entry)
 p.write_text(json.dumps(catalogue,ensure_ascii=False,indent=2)+'\n')

def build_lodge_only():
 source=lodge_source()
 update_work(source)
 update_catalogue(source)
 print('Updated only En creux in Work and its private catalogue record')

def build():
 data=json.loads(CONFIG.read_text());js=ROOT/'assets/private-access.js';js.write_text(re.sub(r"const digest='[0-9a-f]{64}'","const digest='"+data['digest']+"'",js.read_text()))
 source=lodge_source()
 update_work(source,include_rock=True)
 update_catalogue(source)
 p=ROOT/'main.html';s=p.read_text();s=re.sub(r'<!-- private-section:start -->[\s\S]*?<!-- private-section:end -->','',s)
 rock=r'<a class="rock-entry"[^>]*>[\s\S]*?</a>'
 replacement='<!-- private-section:start -->'+section_entry('rock-home-code')+'<!-- private-section:end -->'
 if re.search(rock,s):s=re.sub(rock,replacement,s,count=1)
 else:s=re.sub(r'(<nav id="topnav">)([\s\S]*?)(</nav>)',lambda m:m.group(1)+m.group(2)+replacement+m.group(3),s,count=1)
 p.write_text(asset_tags(s))
 p=ROOT/'projects/en-creux.html';subtitle=source['descriptor']+'.\nAn unbuilt hospitality study.' if source.get('layout')=='group-house' else None;p.write_text(decorate_lodge(p.read_text(),subtitle=subtitle))
 p=ROOT/'_headers';s=p.read_text().replace('# Unlisted hospitality concept. No links from the public indices.','# Hospitality concept: visible as a locked Work entry; content stays noindex.');p.write_text(s)
 print('Updated only Work, home entry, lodge access and private catalogue record')
if __name__=='__main__':
 if '--lodge-only' in sys.argv[1:]:build_lodge_only()
 else:build()

