# 엔진(engine.js)을 신호등 소스 12개에 넣고 버전 +1 (파일 안 버전, index.json 버전·주소 ?v= 같이)
# 사용: python3 putengine.py <레포 폴더>
import json, re, sys, os
repo = sys.argv[1]; M = os.path.join(repo, 'mangayomi')
engine = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'engine.js'), encoding='utf-8').read().strip('\n') + '\n'
idx_path = os.path.join(M, 'index.json'); idx = json.load(open(idx_path, encoding='utf-8'))
def bump(v): a = v.split('.'); a[-1] = str(int(a[-1]) + 1); return '.'.join(a)
def fileof(e): return re.search(r'/mangayomi/(\w+/\w+)\.js', e['sourceCodeUrl']).group(1)
files = sorted({fileof(e) for e in idx})
for f in files:
    p = os.path.join(M, f + '.js'); s = open(p, encoding='utf-8').read()
    i = s.find('/* RR-Jo 신호등 엔진')
    if i < 0: continue
    j = s.index('RRJO.install(DefaultExtension);', i)
    s = s[:i] + engine + s[j:]
    vers = set(re.findall(r'version:"([\d.]+)"', s.split('\n', 1)[0]))
    new = bump(max(vers, key=lambda v: [int(x) for x in v.split('.')]))
    head, rest = s.split('\n', 1) if '\n' in s else (s, '')
    head = re.sub(r'version:"[\d.]+"', f'version:"{new}"', head)
    open(p, 'w', encoding='utf-8').write(head + '\n' + rest)
    for e in idx:
        if fileof(e) == f: e['version'] = new; e['sourceCodeUrl'] = re.sub(r'\?v=[\d.]+', f'?v={new}', e['sourceCodeUrl'])
    print(f, '->', new)
open(idx_path, 'w', encoding='utf-8').write(json.dumps(idx, ensure_ascii=False, indent=2) + '\n')
