"""One portfolio shell for the two private hospitality studies."""

def site_header():
    return '''<header class="sitebar"><a class="signature" href="/main.html">Barthélémy Vielle <span>CLVSTR</span></a><nav class="portfolio-nav" aria-label="Portfolio"><a href="/projects/" aria-current="location">Work</a><a href="/projects/studies.html">Studies</a><a href="/main.html#about">Information</a><a href="/editions/rockaedron/">Rockaedron ↗</a></nav></header>'''

def project_switcher(active):
    links=[]
    for key,label,path in [('lodges','Private lodges','en-creux-lodges.html'),('group','Group house','en-creux.html'),('retreat','Cour','cour-retreat.html')]:
        current=' aria-current="page"' if key==active else ''
        links.append(f'<a href="{path}"{current}>{label}</a>')
    return '<!-- hospitality-nav:start --><nav class="hospitality-switcher" aria-label="Hospitality projects"><a class="hospitality-back" href="hospitality.html">← Hospitality</a><div>'+''.join(links)+'</div></nav><!-- hospitality-nav:end -->'
