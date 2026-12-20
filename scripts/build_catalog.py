"""Build a factual card reference catalog from the public MLP Merch card index.
Artwork stays at the source; only source-hosted thumbnail URLs are recorded.
Run from the repository root. No account, cookies, private data, or image downloads.
"""
import json, time
from pathlib import Path
from urllib.parse import urljoin, urlparse
from collections import Counter
from urllib.request import Request, urlopen
from bs4 import BeautifulSoup

BASE = 'https://data.mlpmerch.com'
SUBSETS = ['series-1','series-2','series-3','series-4','applejack','bonus-pack',
           'discord!!!','fantasy-wonderland','fluttershy',"hearth's-warming-eve",
           'nightmare-night','pinkie-pie','rainbow-dash','rarity','twilight-sparkle']
EXPECTED = {'moon1':186,'moon2':189,'moon3':290,'moon4':162,'fun1':127,'fun2':136,
            'fun3':148,'fun4':287,'rainbow1':146,'rainbow2':170,'star1':105,
            'fb-applejack':21,'fb-fluttershy':21,'fb-pinkie':21,'fb-rainbowdash':21,
            'fb-rarity':21,'fb-twilight':21,'fb-bonus':68,'booster-fantasy':191,
            'booster-discord':191,'booster-nightmare':190,'booster-hearth':197}
TCG = {'Applejack':'fb-applejack','Fluttershy':'fb-fluttershy','Pinkie Pie':'fb-pinkie',
       'Rainbow Dash':'fb-rainbowdash','Rarity':'fb-rarity','Twilight Sparkle':'fb-twilight',
       'Bonus Pack':'fb-bonus','Fantasy Wonderland':'booster-fantasy','Discord!!!':'booster-discord',
       'Nightmare Night':'booster-nightmare',"Hearth's Warming Eve":'booster-hearth'}
SERIES = {'Moon Edition':'moon','Fun Moments Edition':'fun','Rainbow Edition':'rainbow','Star Edition':'star'}

def group(series, subset):
    if series in SERIES and subset.startswith('Series '):
        return SERIES[series]+subset.split()[-1]
    return TCG[subset]

def fetch(path):
    req = Request(BASE+path, headers={'User-Agent':'PonyCardVault/1.0 (noncommercial card catalog reference)'})
    with urlopen(req, timeout=40) as resp:
        if resp.status != 200: raise ValueError('Unexpected response: '+str(resp.status))
        return BeautifulSoup(resp.read(), 'html.parser')

def safe_url(href, host):
    url = urljoin(BASE, href)
    parsed = urlparse(url)
    if parsed.scheme != 'https' or parsed.hostname != host: raise ValueError('Unexpected URL host: '+url)
    return url

def parse(soup):
    for tile in soup.select('.data-item-long'):
        a = tile.select_one('.data-bottom b a[href*="/kayou-cards/details/"]')
        rarity = tile.select_one('.data-bottom a[href*="/rarity/"]')
        series = tile.select_one('.data-bottom a[href*="/series/"]')
        subset = tile.select_one('.data-bottom a[href*="/subset/"]')
        code = tile.select_one('.data-smallt')
        image = tile.select_one('.data-top img')
        if not all([a, rarity, series, subset, code, image]):
            raise ValueError('Incomplete card tile')
        detail = safe_url(a['href'], 'data.mlpmerch.com')
        preview = urljoin(BASE, (image.get('data-original') or image.get('src','')))
        # Blogger's source-hosted thumbnails; reject unrelated or non-HTTPS links.
        host = urlparse(preview).hostname or ''
        if urlparse(preview).scheme != 'https' or not (host == 'blogger.googleusercontent.com' or host.endswith('.bp.blogspot.com')):
            preview = ''
        yield {'id':detail.rstrip('/').split('/')[-1], 'group':group(series.get_text(strip=True),subset.get_text(strip=True)),
               'name':a.get_text(strip=True), 'rarity':rarity.get_text(strip=True),
               'code':code.get_text(strip=True),'url':detail,'preview':preview}

def main():
    rows = []
    for slug in SUBSETS:
        cards = list(parse(fetch('/kayou-cards/subset/'+slug+'/')))
        if not cards: raise ValueError('No records: '+slug)
        rows.extend(cards)
        print(slug, len(cards), flush=True)
        time.sleep(1.5)
    counts = Counter(card['group'] for card in rows)
    if counts != EXPECTED: raise ValueError('Group counts do not match the verified index: '+str(counts))
    if len({card['id'] for card in rows}) != len(rows): raise ValueError('Duplicate record IDs')
    if any(not card['name'] or not card['code'] for card in rows): raise ValueError('Missing card name or code')
    if any(not card['preview'] for card in rows):
        print('Unrecognized or unavailable preview URLs:', sum(not card['preview'] for card in rows), flush=True)
    output = {'source':BASE+'/kayou-cards/','cards':rows}
    Path('catalog.json').write_text(json.dumps(output,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    print(f'Wrote {len(rows)} card records; {sum(bool(card["preview"]) for card in rows)} source thumbnails.')

if __name__ == '__main__':
    main()
