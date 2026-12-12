"""3D 장면 지도 만들기: 어떤 장면 묶음(world3d/src 파일)이 어떤 장면을 만들고(r) 건드리는지(a) 적어 world3d/scene_map.json 에 저장한다.
   보통은 손으로 돌릴 필요가 없다: python build.py 가 장면 파일이 바뀐 걸 알아채면 이 도구를 자동으로 부르고 한 번 더 빌드한다.
   직접 돌릴 때:  python tools/make_scene_map.py   (먼저 village.html 을 만들고 지도를 만든다. 그다음 python build.py)
   · 헤드리스 Chrome(없으면 Edge, --headless=new + SwiftShader WebGL)로 village.html?w3dmap=1 을 열어, 페이지가 적어 준 지도를 읽는다.
   · 함께 world3d/scene_map_src.json 에 장면 파일마다 지문(md5)을 적는다. build.py 는 지문이 달라진 파일을 '오래된 지도'로 본다.
   · 이벤트 변형 장면(ev123_0 같은 이름)은 게임 데이터 순서에 따라 번호가 바뀌므로 지도에 적지 않는다(그 묶음은 늘 미리 만든다).
   · 실패하면(브라우저가 없거나 WebGL 이 안 될 때): 미리보기 브라우저에서 village.html?w3dmap=1 을 열고
     콘솔에서 JSON.stringify(window.__W3DMAPOUT) 결과를 world3d/scene_map.json 에 저장한 뒤, 이 도구를 --hash-only 로 돌려 지문만 적는다.
   지도에 없는 파일은 늘 미리 만들어지므로 지도가 틀리거나 빠져도 게임은 깨지지 않는다(조금 느려질 뿐)."""
import os, subprocess, re, json, html, sys, tempfile, shutil
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, ROOT)
from build import w3d_src_hashes   # 지문 계산은 build.py 와 똑같이

def save_hashes():
    json.dump(w3d_src_hashes(), open(os.path.join(ROOT, 'world3d', 'scene_map_src.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)

if '--hash-only' in sys.argv:
    save_hashes(); print('지문만 적었어요'); sys.exit(0)

if '--no-build' not in sys.argv:   # 지도는 지금 소스로 만든 페이지에서 읽어야 한다
    subprocess.run([sys.executable, os.path.join(ROOT, 'build.py')], cwd=ROOT, env=dict(os.environ, NO_W3DMAP='1'), check=True, capture_output=True)

# Chrome 을 먼저 쓴다. (이 컴퓨터의 Edge 158 은 헤드리스로 켜면 아무것도 안 적고 바로 꺼졌다 — 2026-12)
BROWSERS = [p for p in [r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
                        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"] if os.path.exists(p)]
if not BROWSERS:
    print('Chrome 이나 Edge 를 찾지 못했어요'); sys.exit(1)
url = 'file:///' + os.path.abspath(os.path.join(ROOT, 'village.html')).replace(os.sep, '/') + '?w3dmap=1'
m = None
for exe in BROWSERS:
    prof = tempfile.mkdtemp(prefix='w3dmap_')   # 따로 쓰는 프로필: 열려 있는 브라우저와 섞이지 않게
    try:
        r = subprocess.run([exe, '--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
                            '--allow-file-access-from-files', '--no-first-run', '--user-data-dir=' + prof,
                            '--virtual-time-budget=90000', '--dump-dom', url], capture_output=True, timeout=300)
        m = re.search(r'<pre id="w3dmap">(.*?)</pre>', r.stdout.decode('utf-8', 'replace'), re.S)
    except subprocess.TimeoutExpired:
        print(os.path.basename(exe), '시간 초과')
    finally:
        shutil.rmtree(prof, ignore_errors=True)
    if m:
        break
    print(os.path.basename(exe), '로는 지도를 못 읽었어요')
if not m:
    print('지도를 못 만들었어요 (페이지에서 w3dmap 을 찾지 못함)'); sys.exit(1)
data = json.loads(html.unescape(m.group(1)))
DYN = re.compile(r'^ev\d+_\d+$')
for v in data.values():
    v['r'] = [k for k in v['r'] if not DYN.match(k)]
    v['a'] = [k for k in v['a'] if not DYN.match(k)]
json.dump(data, open(os.path.join(ROOT, 'world3d', 'scene_map.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
save_hashes()
print('[장면 지도] 묶음', len(data), '· 장면', sum(len(v['r']) for v in data.values()))
