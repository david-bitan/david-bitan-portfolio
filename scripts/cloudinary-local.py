#!/usr/bin/env python3
"""
cloudinary-local.py : copie sur le site les images que Cloudinary sert, sans rien recalculer (V20, S234).

À quoi il sert : le site ne doit plus charger aucune image depuis res.cloudinary.com. Ce programme
  1. scan     : relève dans dist/ (site construit) toutes les adresses res.cloudinary.com
                (src, srcset, data-lb-src, data-lb-srcset, og:image, scripts JSON-LD), plus les
                adresses que le script des pages Work fabrique dans le navigateur pour connaître
                la vraie largeur d'une image (« sonde » c_limit,w_9999,q_100,f_auto) ;
  2. download : télécharge UNE SEULE FOIS le fichier exact que Cloudinary sert pour chaque adresse
                (en-tête Accept de Chrome « image/avif,image/webp,*/* », puis « image/webp,*/* » ;
                image de partage : « */* » comme LinkedIn), au plus 4 à la fois ; reprend après
                une coupure (manifest.json) ; ne change jamais une adresse ;
  3. install  : contrôle chaque fichier (il s'ouvre, sa largeur est celle demandée), le range dans
                public/cld/<dossiers Cloudinary>/<nom>-<largeur>w-<8 caractères du sha256>.<ext>
                (« + » remplacé par « plus ») et écrit la table src/data/cldLocal.ts
                (clé = adresse Cloudinary exacte, valeur = fichier(s) local(aux)).
Quand une adresse change dans le code (nouvelle image, nouvelle largeur), relancer :
  npm run build  →  python3 scripts/cloudinary-local.py scan  →  download  →  install  →  npm run build
(la construction s'arrête avec un message clair si une adresse n'a pas de fichier local).
Il ne se connecte jamais à la console Cloudinary et ne supprime rien sur Cloudinary.
Besoin : Python 3, Pillow (avec AVIF et WebP).
"""
import collections, glob, hashlib, html, json, os, re, sys, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK = os.environ.get('CLD_WORK', os.path.join(ROOT, '..', '_a-supprimer', 'tmp-cp', 'v20', 'cloudinary'))
LIST = os.path.join(WORK, 'adresses.json')      # adresse -> [[page, attribut], ...]
PROBE = os.path.join(WORK, 'sondes.json')       # adresses fabriquées par le script des pages Work
MAN = os.path.join(WORK, 'manifest.json')       # ce qui a été reçu pour chaque (adresse, en-tête)
CLD = 'res.cloudinary.com'
UA_CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'
VARIANTS = {
    'avif': ('image/avif,image/webp,*/*', UA_CHROME),
    'webp': ('image/webp,*/*', UA_CHROME),
    'og': ('*/*', 'LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)'),
}
EXT = {'image/avif': 'avif', 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif'}
SHARE = {'content', 'script'}  # og:image / twitter:image et l'image du JSON-LD


# ---------- 1. scan ----------
def scan(dist):
    urls = collections.defaultdict(set)

    def add_srcset(v, page, attr):
        for part in re.split(r',\s+(?=https?://)|(?<=\dw),|(?<=\dx),', v):
            part = part.strip()
            if part and CLD in part.split()[0]:
                urls[part.split()[0]].add((page, attr))

    class P(HTMLParser):
        def __init__(s, page):
            super().__init__(convert_charrefs=True); s.page = page; s.inscript = False; s.stack = []; s.probe = []
        def handle_starttag(s, tag, attrs):
            a = dict(attrs)
            if tag == 'img' and any('data-desktop-item' in x for x in s.stack) and CLD in (a.get('src') or ''):
                s.probe.append(a['src'])
            if tag not in ('img', 'source', 'meta', 'link', 'br', 'input', 'hr'):
                s.stack.append(' '.join(k for k, _ in attrs))
            for k, v in attrs:
                if not v or CLD not in v: continue
                if 'srcset' in k: add_srcset(v, s.page, k)
                elif v.strip().startswith('http') and ' ' not in v.strip(): urls[v.strip()].add((s.page, k))
                else:
                    for u in re.findall(r'https?://res\.cloudinary\.com/\S+', v): urls[u.rstrip(',')].add((s.page, k))
            s.inscript = tag == 'script'
        def handle_endtag(s, tag):
            if tag == 'script': s.inscript = False
            if tag not in ('img', 'source', 'meta', 'link', 'br', 'input', 'hr') and s.stack: s.stack.pop()
        def handle_data(s, d):
            if CLD in d:
                for u in re.findall(r'https?://res\.cloudinary\.com/[^"\'\s<>`]+', d):
                    urls[u.rstrip(',;')].add((s.page, 'script' if s.inscript else 'texte'))

    probe = set()
    for f in glob.glob(os.path.join(dist, '**', '*'), recursive=True):
        rel = os.path.relpath(f, dist)
        if f.endswith('.html'):
            p = P(rel); p.feed(open(f, encoding='utf-8', errors='ignore').read())
            # same rule as probeSourceWidth() in src/pages/work/[slug].astro
            for src in p.probe:
                probe.add(re.sub(r'/upload/(c_[^/]+/)?', '/upload/c_limit,w_9999,q_100,f_auto/', src, count=1))
        elif re.search(r'\.(js|css|json|xml|txt|webmanifest)$', f):
            s = open(f, encoding='utf-8', errors='ignore').read()
            for u in re.findall(r'https?://res\.cloudinary\.com/[^"\'\s<>`]+', s):
                urls[u.rstrip(',;')].add((rel, 'fichier'))
    os.makedirs(WORK, exist_ok=True)
    json.dump({u: sorted(map(list, v)) for u, v in urls.items()}, open(LIST, 'w'), indent=0)
    json.dump(sorted(probe), open(PROBE, 'w'), indent=0)
    print('adresses', len(urls), '+ sondes', len(probe))


# ---------- 2. download ----------
def download():
    urls = json.load(open(LIST)); probe = json.load(open(PROBE))
    man = json.load(open(MAN)) if os.path.exists(MAN) else {}
    lock = threading.Lock()
    files = os.path.join(WORK, 'recus'); os.makedirs(files, exist_ok=True)
    jobs = []
    for u, uses in urls.items():
        attrs = {a for _, a in uses}
        if attrs & SHARE: jobs.append((u, 'og'))
        if attrs - SHARE: jobs += [(u, 'avif'), (u, 'webp')]
    jobs += [(u, v) for u in probe for v in ('avif', 'webp')]

    def job(u, v):
        k = v + '|' + u
        with lock:
            if man.get(k, {}).get('status') == 200: return 'déjà'
        acc, ua = VARIANTS[v]
        req = urllib.request.Request(u, headers={'Accept': acc, 'User-Agent': ua})
        for essai in range(3):
            try:
                with urllib.request.urlopen(req, timeout=120) as r:
                    data = r.read(); ct = r.headers.get('Content-Type', '').split(';')[0].strip(); st = r.status
                break
            except urllib.error.HTTPError as e:
                with lock: man[k] = {'url': u, 'variant': v, 'status': e.code, 'error': (e.headers.get('x-cld-error') if e.headers else '') or ''}
                return 'erreur %d' % e.code
            except Exception as e:
                if essai == 2:
                    with lock: man[k] = {'url': u, 'variant': v, 'status': 0, 'error': str(e)[:200]}
                    return 'erreur réseau'
                time.sleep(3)
        fn = '%s-%s.%s' % (hashlib.sha1(u.encode()).hexdigest()[:16], v, EXT.get(ct, 'bin'))
        open(os.path.join(files, fn), 'wb').write(data)
        with lock: man[k] = {'url': u, 'variant': v, 'status': st, 'ctype': ct, 'size': len(data), 'sha256': hashlib.sha256(data).hexdigest(), 'file': fn}
        return 'ok'

    res = collections.Counter()
    with ThreadPoolExecutor(max_workers=4) as ex:
        for n, r in enumerate(ex.map(lambda j: job(*j), jobs), 1):
            res[r] += 1
            if n % 100 == 0:
                with lock: json.dump(man, open(MAN, 'w'))
                print(n, dict(res), flush=True)
    json.dump(man, open(MAN, 'w')); print('fini', dict(res))


# ---------- 3. install ----------
def public_id(u):
    p = u.split('/upload/', 1)[1]
    p = re.sub(r'^(?:[a-z]{1,3}_[^/]+/)*', '', p)
    return re.sub(r'^v\d+/', '', p)


def requested_width(u):
    tr = [x for x in u.split('/upload/', 1)[1].split('/') if re.match(r'^[a-z]{1,3}_', x)]
    tr = [x for x in tr if not x.startswith('l_')]  # a layer's own width does not count
    ws = [int(m) for x in tr for m in re.findall(r'(?:^|,)w_(\d+)', x)]
    return ws[-1] if ws else None, any('c_limit' in x for x in tr)


def install():
    from PIL import Image
    man = json.load(open(MAN)); files = os.path.join(WORK, 'recus')
    bad = [v for v in man.values() if v.get('status') != 200]
    if bad:
        sys.exit('ARRÊT : %d adresse(s) en erreur, rien n\'est installé : %s' % (len(bad), [(b['url'], b['status']) for b in bad[:5]]))
    by = collections.defaultdict(dict)
    for v in man.values(): by[v['url']][v['variant']] = v
    out_dir = os.path.join(ROOT, 'public', 'cld')
    table, placed, problems = {}, {}, []

    def place(entry):
        src = os.path.join(files, entry['file'])
        im = Image.open(src); im.load(); w, h = im.size
        if entry['size'] < 200: problems.append(('fichier vide', entry['url']))
        W, lim = requested_width(entry['url'])
        if W and W != 9999 and w != W and not (lim and w < W): problems.append(('largeur %d au lieu de %d' % (w, W), entry['url']))
        pid = public_id(entry['url'])
        folder, base = os.path.split(pid)
        name = os.path.splitext(base)[0].replace('+', 'plus')
        rel = '%s/%s-%dw-%s.%s' % (folder, name, w, entry['sha256'][:8], EXT[entry['ctype']])
        dst = os.path.join(out_dir, rel)
        if rel not in placed:
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            data = open(src, 'rb').read()
            if not os.path.exists(dst) or open(dst, 'rb').read() != data: open(dst, 'wb').write(data)
            placed[rel] = entry['size']
        return '/cld/' + rel

    for u, d in sorted(by.items()):
        val = {}
        if 'webp' in d:
            val['file'] = place(d['webp'])
            if 'avif' in d and d['avif']['sha256'] != d['webp']['sha256']: val['avif'] = place(d['avif'])
        if 'og' in d: val['og'] = place(d['og'])
        table[u] = val
    if problems:
        sys.exit('ARRÊT : %d fichier(s) à contrôler : %s' % (len(problems), problems[:5]))
    lines = ['// Généré par scripts/cloudinary-local.py (V20, S234) : ne pas modifier à la main.',
             '// Clé = adresse Cloudinary exacte, telle que src/lib/cloudinary.ts la construit.',
             '// file = le fichier servi (WebP, ou PNG / JPEG quand Cloudinary sert ce format) ;',
             '// avif = seulement si Cloudinary sert un AVIF différent ; og = image de partage (Accept */*).',
             'export const CLD_LOCAL: Record<string, { file?: string; avif?: string; og?: string }> = {']
    for u, v in table.items():
        lines.append('\t%s: %s,' % (json.dumps(u), json.dumps(v, separators=(', ', ': '))))
    lines.append('};')
    open(os.path.join(ROOT, 'src', 'data', 'cldLocal.ts'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    print('adresses', len(table), 'fichiers dans public/cld', len(placed), 'poids', sum(placed.values()))


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'scan': scan(sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'dist'))
    elif cmd == 'download': download()
    elif cmd == 'install': install()
    else: print(__doc__)
