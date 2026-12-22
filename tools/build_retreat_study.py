"""Build only Cour, the third hospitality study, with the established private shell."""
from pathlib import Path
import json,html,re
from build_private_entries import decorate_lodge
from hospitality_shell import site_header,project_switcher
ROOT=Path(__file__).resolve().parents[1]
def build():
 d=json.loads((ROOT/'assets/project-drafts/cour-retreat.json').read_text()); assets={a['name']:a for a in d['assets']};e=html.escape
 alts={'exterior':'Deep reclaimed-timber entrance under a bevelled mineral roof, with aligned thresholds.','court':'Covered timber gallery around a square sunken court and small warm bath.','living':'Shared living room with a large woodland window and an opening toward the court.','sas':'Sports-return entrance with a timber bench and equipment storage.','hammam':'Low mineral hammam, integrated benches and sandblasted glass facing close vegetation.','sauna':'Separate mineral sauna with removable timber seats and a high window.','bedroom-double':'Double bedroom with a solid-timber bed and a large window toward the wooded rock bank.','bedroom-twin':'Two separate timber beds beside the covered courtyard gallery.'}
 def photo(name,hero=False):
  a=assets[name];w,h=a['size'];return f'<figure><img src="../assets/cour-retreat/{e(a["file"])}" width="{w}" height="{h}" alt="{e(alts[name])}" decoding="async"'+(' fetchpriority="high"' if hero else ' loading="lazy"')+'></figure>'
 pairs=[('cover',('exterior','court')),('living',('living','sas')),('baths',('hammam','sauna')),('bedrooms',('bedroom-double','bedroom-twin'))]
 gallery=''.join('<div class="retreat-pair retreat-pair-'+kind+'">'+''.join(photo(n,kind=='cover') for n in names)+'</div>' for kind,names in pairs)
 page=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive, noimageindex"><title>Cour · Hospitality study · Barthélémy Vielle</title><link rel="canonical" href="https://barthelemyvielle.com/projects/cour-retreat.html"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="preload" href="../assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="../assets/en-creux.css?v=t51-1"><link rel="stylesheet" href="../assets/cour-retreat/page.css?v=t54-1"></head><body class="retreat-page"><a class="skip" href="#content">Skip to content</a>{site_header()}<main id="content"><section class="retreat-intro"><div class="retreat-title"><img src="../assets/cour-retreat/sign.svg" width="70" height="70" alt=""><div><p>Working title · Unbuilt study</p><h1>{e(d['title'])}</h1></div></div><div class="retreat-description"><p>{e(d['descriptor'])}</p><p>{e(d['description'])}</p></div></section><section class="retreat-photos" aria-label="Cour architectural study">{gallery}</section><details class="retreat-plan"><summary>Plan & levels <span>Proposed dimensions ↗</span></summary><img src="../assets/cour-retreat/plan.svg" width="1450" height="1060" loading="lazy" alt="Proposed square plan for two bedrooms, a central court with stepped edges, a warm bath, separate sauna and hammam, and a sports-return entrance."><p>Independent spatial and image study. Dimensions, site, construction and image continuity remain proposals.</p></details><footer class="retreat-footer"><a href="hospitality.html">← Hospitality studies</a><a href="index.html">All work ↗</a></footer></main></body></html>'''
 page=decorate_lodge(page,subtitle='Two bedrooms. One court.\nSport & private baths.\nAn unbuilt hospitality study.')
 page=page.replace('<h1>en creux</h1>','<h1>Cour</h1>',1)
 page=re.sub(r'<!-- hospitality-nav:start -->[\s\S]*?<!-- hospitality-nav:end -->',project_switcher('retreat'),page)
 (ROOT/'projects/cour-retreat.html').write_text(page)
 print('Built Cour only; established access scope and verifier unchanged')
if __name__=='__main__':build()
