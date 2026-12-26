"""Rebuild only Work's collection from the existing catalogue. No project is removed.

Run python3 tools/build_work_index.py after editing assets/work-selection.json.
The legacy build_projects.py reconstructs historical data and must not be used
to regenerate the current curated portfolio.
"""
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
items = [p for p in json.loads((ROOT / 'assets/project-catalogue.json').read_text()) if p['kind'] != 'study']
selection = json.loads((ROOT / 'assets/work-selection.json').read_text())
by_slug = {p['slug']: p for p in items}
assert len(selection) == len(set(selection)) and len(selection) > 0 and all(s in by_slug for s in selection)
metadata = json.loads((ROOT / 'assets/preview-metadata.json').read_text())
groups = [g for g in ['Identity', 'Print & Surface', 'Artwork & Print', 'Treatments', '3D & Motion'] if any(p['category'] == g for p in items)]
e = escape

parts = [f'<section class="index-intro"><div><p class="eyebrow">CLVSTR / Selected projects</p><h1>Work.</h1></div><div><p class="lede">Identities, printed matter, images &amp; motion.</p><p class="index-count">{len(selection)} selected / {len(items)} projects</p></div></section>', '<div class="project-grid terrain-cluster work-featured" data-cluster="projects" data-count="{len(selection)}" aria-label="Selected projects">']
for i, slug in enumerate(selection):
    p = by_slug[slug]
    preview = p['previews'][0]
    ratio = max(.68, min(2.1, metadata.get(preview, {}).get('ratio', 1.25)))
    parts.append(f'<a class="project-card terrain-stone" href="{slug}.html"><div class="card-image" style="--preview-ratio:{ratio:.4f}" data-cycle="[]"><img src="../{e(preview)}" alt="" loading="{"eager" if i < 2 else "lazy"}" decoding="async"></div><div class="card-caption"><span>{e(p["name"])} <span class="entry-arrow" aria-hidden="true">↗︎</span></span><span>{e(p["category"])}</span></div></a>')
parts += ['</div>', f'<section class="work-index" aria-labelledby="work-index-title"><div class="work-index-head"><h2 id="work-index-title">Further work</h2><span class="work-index-count" aria-live="polite">{len(items)-len(selection)} projects</span></div><nav class="work-filters" aria-label="Filter work index">']
for group in ['All'] + groups:
    current = 'aria-current="page"' if group == 'All' else ''
    parts.append(f'<a href="index.html?filter={quote(group)}#work-index-title" data-work-filter="{e(group)}" {current}>{e(group)}</a>')
parts += ['</nav>', '<div class="work-list">']
remaining_rank = 0
for i, p in enumerate(sorted(items, key=lambda p: p['name'].casefold())):
    selected = p['slug'] in selection
    if not selected: remaining_rank += 1
    number = '' if selected else f'{remaining_rank:02}'
    parts.append(f'<a class="work-row" href="{p["slug"]}.html" data-category="{e(p["category"])}" data-selected="{str(selected).lower()}" {"hidden" if selected else ""}><span class="work-row-number" aria-hidden="true">{number}</span><span class="work-row-name">{e(p["name"])}</span><span class="work-row-category">{e(p["category"])}</span><span class="work-row-arrow" aria-hidden="true">↗︎</span></a>')
parts += ['</div></section>']
page = ROOT / 'projects/index.html'
s = page.read_text()
s, n = re.subn(r'(<main id="content">).*?(</main>)', lambda m: m[1]+''.join(parts)+m[2], s, count=1, flags=re.S)
assert n == 1
page.write_text(s)
print(f'Work: {len(selection)} selected, {len(items)-len(selection)} further, {len(items)} projects retained')
