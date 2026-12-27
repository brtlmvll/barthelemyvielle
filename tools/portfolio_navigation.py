"""Apply the existing three private destinations without rebuilding page content."""
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
GROUP = '<span class="private-destinations" role="group" aria-label="Private projects"><a href="/projects/hospitality.html">Hospitality ↗</a><a href="/editions/rockaedron/">Rockaedron ↗</a><a href="/projects/nikoichi.html">Nikoichi ↗</a></span>'
STYLE = '<link rel="stylesheet" href="/assets/portfolio-navigation.css?v=t63-1">'
SCRIPT = '<script src="/assets/portfolio-navigation.js?v=t63-1" defer></script>'

def add_assets(page):
    for path, tag in (('/assets/portfolio-navigation.css', STYLE), ('/assets/portfolio-navigation.js', SCRIPT)):
        if path not in page:
            page = page.replace('</head>', tag + '</head>', 1)
    return page

def decorate_page(page):
    header = re.search(r'<header\b[^>]*>[\s\S]*?</header>', page)
    if not header:
        raise ValueError('Portfolio header missing')
    markup = header.group()
    if 'private-destinations' in markup:
        return add_assets(page) if 'portfolio-header' in markup else page
    found = None
    for nav in re.finditer(r'<nav\b[^>]*>[\s\S]*?</nav>', markup):
        if all(re.search(r'>\s*' + label + r'\s*</a>', nav.group(), re.I) for label in ('Work', 'Studies', 'Information')):
            found = nav
            break
    if not found:
        raise ValueError('Recognized public portfolio navigation missing')
    navigation = found.group().replace('</nav>', GROUP + '</nav>')
    markup = markup[:found.start()] + navigation + markup[found.end():]
    first = re.match(r'<header\b[^>]*>', markup).group()
    if 'class="' in first:
        marked = first.replace('class="', 'class="portfolio-header ', 1)
    else:
        marked = first[:-1] + ' class="portfolio-header">'
    markup = marked + markup[len(first):]
    page = page[:header.start()] + markup + page[header.end():]
    return add_assets(page)

def main():
    catalogue = json.loads((ROOT / 'assets/project-catalogue.json').read_text())
    pending = []
    for project in catalogue:
        if project['kind'] == 'private-project':
            continue
        path = ROOT / 'projects' / (project['slug'] + '.html')
        before = path.read_text()
        after = decorate_page(before)
        if after != before:
            pending.append((path, after, project['slug']))
    for path, after, slug in pending:
        path.write_text(after)
    print(json.dumps({'updated': [slug for _, _, slug in pending], 'count': len(pending)}))

if __name__ == '__main__':
    main()
