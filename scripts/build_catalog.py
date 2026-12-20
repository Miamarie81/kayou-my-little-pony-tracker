"""Build a factual card reference catalog from the public MLP Merch card index.
Artwork stays at the source; only source-hosted thumbnail URLs are recorded.
Run from the repository root. No account, cookies, private data, or image downloads.
"""
import json, time, hashlib, re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urljoin, urlparse, quote, unquote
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
    if subset in TCG: return TCG[subset]
    return "series-"+hashlib.sha1((series+"|"+subset).encode()).hexdigest()[:14]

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
               'code':code.get_text(strip=True),'url':detail,'preview':preview,
               'series':series.get_text(strip=True),'subset':subset.get_text(strip=True),
               'collection_url':safe_url(subset['href'],'data.mlpmerch.com')}

def discover():
    slugs = set(SUBSETS)
    soup = fetch('/kayou-cards/subset/')
    for a in soup.select('a[href]'):
        p = urlparse(urljoin(BASE,a['href']))
        match = re.fullmatch(r'/kayou-cards/subset/([^/]+)/?',p.path)
        if p.hostname == 'data.mlpmerch.com' and match and unquote(match[1]).lower() not in ('all','index'):
            slugs.add(unquote(match[1]))
    return sorted(slugs)

def main():
    path = Path('catalog.json')
    previous = json.loads(path.read_text(encoding='utf-8')) if path.exists() else {'cards':[]}
    previous_ids = {r['id']:r for r in previous['cards']}
    fresh = {}
    for slug in discover():
        cards = list(parse(fetch('/kayou-cards/subset/'+quote(slug,safe="!'-")+'/')))
        if not cards: raise ValueError('No records: '+slug)
        for card in cards:
            if not card['name'] or not card['code']: raise ValueError('Missing card name or code')
            if card['id'] in previous_ids: card['group'] = previous_ids[card['id']]['group']
            if card['id'] in fresh and fresh[card['id']] != card: raise ValueError('Conflicting record: '+card['id'])
            fresh[card['id']] = card
        print(slug, len(cards), flush=True)
        time.sleep(1.5)
    counts = Counter(r['group'] for r in fresh.values())
    if any(counts[g] < n for g,n in EXPECTED.items()): raise ValueError('Existing group incomplete: '+str(counts))
    missing = set(previous_ids)-set(fresh)
    if missing: print('Retaining older IDs missing from current source:',len(missing),flush=True)
    rows = [fresh.get(r['id'],r) for r in previous['cards']]
    rows += [r for k,r in fresh.items() if k not in previous_ids]
    groups = {}
    for r in rows:
        if not r.get('series'): continue
        g = groups.setdefault(r['group'], {'id':r['group'],'name':r['series']+' · '+r['subset'],
            'group':'Trading Card Game' if r['group'].startswith(('fb-','booster-')) or 'trading card' in r['series'].lower() else 'Friendship Eternal',
            'url':r['collection_url'],'rarities':[]})
        if r['rarity'] not in g['rarities']: g['rarities'].append(r['rarity'])
    for g in groups.values(): g['rarities'].reverse()
    output = {'source':BASE+'/kayou-cards/','cards':rows,'groups':list(groups.values())}
    if all(previous.get(k)==v for k,v in output.items()):
        print('Catalog unchanged.'); return
    output['updated'] = datetime.now(timezone.utc).isoformat()
    path.write_text(json.dumps(output,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
    print(f'Wrote {len(rows)} card references; retained all previous IDs.')

if __name__ == '__main__':
    main()
