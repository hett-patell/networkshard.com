"""Check the built portfolio without a server or external network requests."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path('dist')


class Links(HTMLParser):
    def __init__(self, source, feed=False):
        super().__init__()
        self.source = source
        self.in_feed = feed

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key not in ('href', 'src') or not value or not value.startswith('/'):
                continue
            if self.in_feed:
                raise ValueError(f'{self.source}: relative RSS URL {value}')
            if not value.startswith('//'):
                targets.add(unquote(urlsplit(value).path))


targets = {'/', '/blog/', '/projects/', '/research/', '/about/', '/card/'}
pages = list(ROOT.rglob('*.html'))
for page in pages:
    Links(page).feed(page.read_text(encoding='utf-8'))

posts = json.loads((ROOT / 'blog/search.json').read_text(encoding='utf-8'))
post_paths = {'/blog/' + post['slug'] + '/' for post in posts}
targets.update(post_paths)
channel = ElementTree.parse(ROOT / 'rss.xml').find('channel')
site = urlsplit(channel.findtext('link'))
items = channel.findall('item')
feed_paths = set()
for item in items:
    link = urlsplit(item.findtext('link'))
    if not site.netloc or site.scheme not in ('http', 'https') or (link.scheme, link.netloc) != (site.scheme, site.netloc):
        raise ValueError(f'RSS article URL must be absolute and on the site: {link.geturl()}')
    feed_paths.add(link.path)
    content = item.findtext('{http://purl.org/rss/1.0/modules/content/}encoded')
    if not content:
        raise ValueError(f'Missing RSS content for {item.findtext("title")}')
    Links(item.findtext('link'), feed=True).feed(content)

if not post_paths or feed_paths != post_paths or len(items) != len(posts):
    raise ValueError('RSS and search must list the same published posts exactly once')

for path in sorted(targets):
    target = ROOT / path.lstrip('/')
    if target.is_dir():
        target /= 'index.html'
    if not target.is_file() or not target.stat().st_size:
        raise ValueError(f'Missing or empty target: {path}')
print(f'Checked {len(pages)} HTML files, {len(targets)} local targets and {len(items)} RSS articles')
