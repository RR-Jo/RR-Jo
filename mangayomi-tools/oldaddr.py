# 옛 주소 목록 자동 추가 + 기본 주소 맞춤 검사
# 기본 주소(index.json baseUrl)가 바뀐 소스를 찾아서, 바로 전 기본 주소를 그 소스 파일의 "옛 주소 목록"에 넣는다.
# (옛 주소 목록 = 소스 파일 안의 ["https://…","https://…"] 묶음 중 같은 사이트 주소들이 들어 있는 것)
# 사용: python3 oldaddr.py <레포 폴더> [--base 비교할커밋] [--fix]
#   --base 생략하면 origin/main 과 비교. --fix 없으면 검사만 하고, 빠진 게 있으면 실패(종료코드 1).
#   --fix 면 목록에 넣고 그 파일 버전 +1 (파일 안 버전, index.json 버전, ?v=)
import json, re, sys, os, subprocess
args = sys.argv[1:]; repo = args[0]; fix = '--fix' in args
base = args[args.index('--base') + 1] if '--base' in args else 'origin/main'
M = os.path.join(repo, 'mangayomi'); idx_path = os.path.join(M, 'index.json')
def git(*a): return subprocess.run(['git', '-C', repo, *a], capture_output=True, text=True)
def host(u): return (re.match(r'https?://([^/:?#]+)', u or '') or [None, ''])[1].lower()
def stem(h): return re.sub(r'\d+', '', re.sub(r'^www\.', '', h))
def domain(h): return '.'.join(h.split('.')[-2:])
def same(a, b): ha, hb = host(a), host(b); return bool(ha and hb) and (stem(ha) == stem(hb) or domain(ha) == domain(hb))
def bump(v): a = v.split('.'); a[-1] = str(int(a[-1]) + 1); return '.'.join(a)
def fileof(e): return re.search(r'/mangayomi/(\w+/\w+)\.js', e['sourceCodeUrl']).group(1)
cur = json.load(open(idx_path, encoding='utf-8'))
old_txt = git('show', f'{base}:mangayomi/index.json')
if old_txt.returncode: print('비교할 예전 index.json을 못 찾음:', base, old_txt.stderr.strip()); old = []
else: old = json.loads(old_txt.stdout)
oldby = {e['id']: e for e in old}
ARR = re.compile(r'\[("https?://[^"\\]+"(?:\s*,\s*"https?://[^"\\]+")*)\]')
problems, changed = [], {}
# 1) 소스 파일 기본 주소와 index.json baseUrl 이 같은지
for e in cur:
    f = fileof(e); s = open(os.path.join(M, f + '.js'), encoding='utf-8').read()
    m = re.search(r'\{id:%d,[^{}]*?baseUrl:"([^"]*)"' % e['id'], s)
    if m and m.group(1) != e['baseUrl']: problems.append(f"{e['name']}: 소스 파일 기본 주소({m.group(1)})와 index.json({e['baseUrl']})이 다름")
# 2) 기본 주소가 바뀐 소스 → 옛 주소 목록에 예전 기본 주소 넣기
for e in cur:
    o = oldby.get(e['id'])
    if not o or not o['baseUrl'] or o['baseUrl'] == e['baseUrl']: continue
    prev, now, f = o['baseUrl'].rstrip('/'), e['baseUrl'].rstrip('/'), fileof(e)
    if not same(prev, now):
        print(f"참고: {e['name']} 주소 이름이 바뀜 {host(prev)} → {host(now)}. 번호만 바뀐 게 아니라서 자동으로 넣지 않음 (필요하면 직접 확인)"); continue
    p = os.path.join(M, f + '.js'); s = changed.get(f) or open(p, encoding='utf-8').read()
    lists = [m for m in ARR.finditer(s) if all(same(u, now) for u in re.findall(r'"([^"]+)"', m.group(1)))]
    if not lists:
        print(f"참고: {e['name']} {host(prev)} → {host(now)}. 옛 주소 목록이 없는 소스라 엔진의 번호 비교(낮은 번호 저장값은 새 기본으로)에 맡김"); continue
    if any(f'"{prev}"' in m.group(0) for m in lists): print(f"확인: {e['name']} 옛 주소 목록에 {host(prev)} 이미 있음"); continue
    if not fix: problems.append(f"{e['name']}: 기본 주소 {host(prev)} → {host(now)} 바뀌었는데 옛 주소 목록에 {host(prev)} 없음"); continue
    for m in reversed(lists): s = s[:m.end() - 1] + f',"{prev}"' + s[m.end() - 1:]
    changed[f] = s; print(f"추가: {e['name']} 옛 주소 목록에 {host(prev)} 넣음 ({len(lists)}곳)")
if fix and changed:
    for f, s in changed.items():
        head, rest = s.split('\n', 1) if '\n' in s else (s, '')
        new = bump(max(re.findall(r'version:"([\d.]+)"', head), key=lambda v: [int(x) for x in v.split('.')]))
        head = re.sub(r'version:"[\d.]+"', f'version:"{new}"', head)
        open(os.path.join(M, f + '.js'), 'w', encoding='utf-8').write(head + ('\n' + rest if rest or s.endswith('\n') else ''))
        for e in cur:
            if fileof(e) == f: e['version'] = new; e['sourceCodeUrl'] = re.sub(r'\?v=[\d.]+', f'?v={new}', e['sourceCodeUrl'])
        print(f'버전 올림: {f} -> {new}')
    open(idx_path, 'w', encoding='utf-8').write(json.dumps(cur, ensure_ascii=False, indent=2) + '\n')
for p in problems: print('문제:', p)
sys.exit(1 if problems else 0)
