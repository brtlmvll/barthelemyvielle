"""Build sitemap.xml and robots.txt from the published pages.

Run after any page change:  python3 tools/build_sitemap.py

Rule: a page enters the sitemap only if it is reachable by links from main.html,
is not a source of a redirect in _redirects, has no noindex, and lives outside
gc-shift/ (the game stays noindex). The URL written is the page's canonical.
Orphan pages (files left on disk but no longer linked) stay out on purpose:
the sitemap must never re-publish a project Bart removed.
"""
from datetime import date, datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://barthelemyvielle.com'
START = 'main.html'
EXCLUDE_PREFIXES = ('gc-shift/', 'tools/', 'docs/')


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.canonical, self.noindex = [], None, False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        elif tag == 'link' and a.get('rel') == 'canonical':
            self.canonical = a.get('href')
        elif tag == 'meta' and (a.get('name') or '').lower() == 'robots' and 'noindex' in (a.get('content') or '').lower():
            self.noindex = True


def redirected():
    out = set()
    for line in (ROOT / '_redirects').read_text().splitlines():
        parts = line.split()
        if len(parts) >= 2 and not line.lstrip().startswith('#') and parts[0] != '/':
            out.add(parts[0].lstrip('/'))
    return out


def lastmod(path):
    try:
        if subprocess.run(['git', 'status', '--porcelain', '--', path], cwd=ROOT,
                          capture_output=True, text=True, check=True).stdout.strip():
            return date.today().isoformat()
        stamp = subprocess.run(['git', 'log', '-1', '--format=%cI', '--', path], cwd=ROOT,
                               capture_output=True, text=True, check=True).stdout.strip()
        if stamp:
            return datetime.fromisoformat(stamp).astimezone(timezone.utc).date().isoformat()
    except (OSError, subprocess.CalledProcessError):
        pass
    return date.today().isoformat()


def local_target(base, href):
    url = urlsplit(urljoin(f'{SITE}/{base}', href))
    if url.netloc != urlsplit(SITE).netloc:
        return None
    path = url.path.lstrip('/')
    if path == '' or path.endswith('/'):
        path += 'index.html'
    elif not path.endswith('.html') and (ROOT / (path + '.html')).is_file():
        path += '.html'
    return path if path.endswith('.html') else None


skip = redirected()
seen, queue, entries = set(), [START], {}
while queue:
    rel = queue.pop(0)
    if rel in seen:
        continue
    seen.add(rel)
    file = ROOT / rel
    if rel in skip or rel.startswith(EXCLUDE_PREFIXES) or not file.is_file():
        continue
    page = Page()
    page.feed(file.read_text(encoding='utf-8'))
    if page.noindex:
        continue
    entries.setdefault(page.canonical or f'{SITE}/{rel}', rel)
    queue.extend(t for t in (local_target(rel, h) for h in page.links) if t and t not in seen)

urls = sorted(entries.items(), key=lambda kv: (kv[1] != START, kv[1] != 'projects/index.html', kv[0]))
xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for loc, rel in urls:
    xml.append(f'  <url><loc>{loc}</loc><lastmod>{lastmod(rel)}</lastmod></url>')
xml.append('</urlset>')
(ROOT / 'sitemap.xml').write_text('\n'.join(xml) + '\n')

(ROOT / 'robots.txt').write_text(
    'User-agent: *\n'
    'Allow: /\n'
    '\n'
    f'Sitemap: {SITE}/sitemap.xml\n'
)
print(f'{len(urls)} pages in sitemap.xml')
