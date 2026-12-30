"""Assemble one offline HTML from source modules and local art. Python 3.9+, no packages."""
import base64,re,json,sys,shutil
from pathlib import Path
root=Path(__file__).resolve().parent
src=root/'src'
online=len(sys.argv)>1
if online:
    dest=Path(sys.argv[1])
    dest.mkdir(parents=True,exist_ok=True)
    if dest.resolve()!=root:shutil.copytree(root/'art',dest/'art',dirs_exist_ok=True)
def read(name):return (src/name).read_text(encoding='utf-8')
def image(m):
    name=m[1]
    if online:return 'art/'+Path(name).stem+'.webp'
    data=(root/'art'/(Path(name).stem+'.webp')).read_bytes()
    kind='webp'
    return 'data:image/'+kind+';base64,'+base64.b64encode(data).decode('ascii')
scripts='\n;\n'.join(p.read_text(encoding='utf-8') for p in sorted(src.glob('[0-9][0-9]-*.js')))
html=read('layout.html').replace('@@style@@',read('theme.css')).replace('@@scripts@@',scripts)
optional={}
for p in sorted((root/'art/extra').glob('*.webp')):
    optional[p.stem]='art/extra/'+p.name if online else 'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
html=html.replace('@@optional@@',json.dumps(optional))
html=re.sub(r'@@([a-zA-Z0-9-]+\.(?:png|jpg))@@',image,html)
assert not re.search('@@[A-Za-z0-9.-]+@@',html)
target=dest/'index.html' if online else root/'Pham-Lo-Truong-Sinh-v35.0.html'
if not online and len(html.encode('utf-8')) > 10_000_000:
    raise SystemExit('Bản HTML offline vượt quá 10 MB.')
target.write_text(html,encoding='utf-8')
print(target)
