"""배치 저장본(world3d/tidy_bake.json)을 만들고, 게임 상태로 검사해서, 틀린 장면은 저장본에서 뺀다. (뺀 장면은 게임이 직접 계산한다)
   python tools/tidy_bake_all.py                 전체 장면(world3d/scene_map.json). 30분 안팎
   python tools/tidy_bake_all.py 장면1,장면2     적은 장면만
장면마다 저장 → 빌드 → 저장본을 쓰는 상태로 scene_audit → 두 번 다 걸리면 제외 → 다시 빌드. Chrome 이 있어야 한다."""
import http.server, json, os, shutil, subprocess, sys, tempfile, threading, time

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, ROOT)
from build import w3d_src_hashes

BAKE = os.path.join(ROOT, 'world3d', 'tidy_bake.json')
PAGE = os.path.join(ROOT, '_tidy.html')
CHROME = next((p for p in [r'C:\Program Files\Google\Chrome\Application\chrome.exe',
                           r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe'] if os.path.exists(p)), None)

# 창 없는 Chrome 에서는 화면 갱신(rAF)이 거의 안 돌아 늦게 놓이는 소품이 빠진다: 타이머로 대신 돌린다
HOOK = """<script>(()=>{const q=new Map();let id=0;const c=new MessageChannel();c.port1.onmessage=()=>{const n=performance.now();for(const [k,v] of [...q]){if(n>=v.t){q.delete(k);try{v.f(n)}catch(e){console.error(e)}}}if(q.size)c.port2.postMessage(0)};const add=(f,d)=>{const i=++id;const e=!q.size;q.set(i,{f,t:performance.now()+d});if(e)c.port2.postMessage(0);return i+1e9};window.requestAnimationFrame=f=>add(f,30);window.cancelAnimationFrame=i=>q.delete(i-1e9);const st=window.setTimeout.bind(window),ct=window.clearTimeout.bind(window);window.setTimeout=(f,d,...a)=>(typeof f==='function'&&(d||0)<1000)?add(()=>f(...a),d||0):st(f,d,...a);window.clearTimeout=i=>i>1e9?q.delete(i-1e9):ct(i)})();</script>"""
RUNNER = """<script>setTimeout(async()=>{const post=(p,o)=>fetch(p,{method:'POST',body:JSON.stringify(o)});try{
const job=await (await fetch('/job',{cache:'no-store'})).json();
for(const f of ['scene_audit','tidy_bake'])(0,eval)(await (await fetch('tools/'+f+'.js',{cache:'no-store'})).text());
window.__TIDY_LIVE=false;W3D.coverStop();document.querySelectorAll('#opening').forEach(e=>e.remove());routeEnsure();await new Promise(r=>setTimeout(r,3000));newLife();__setup();
for(const k of job.names){const R={k};try{if(job.mode==='bake'){await __bake([k],'/bake')}else{window.__TIDY_LIVE=false;const x=await __audit([k]);if(x[k])R.bad=x[k][0]}}catch(e){R.bad=String(e.message).slice(0,80)}await post('/r',R)}
await post('/r',{done:1})}catch(e){await post('/r',{done:1,fatal:String(e.message)})}},6000);</script>"""

state = {'job': None, 'results': {}, 'done': False, 'last': 0.0}


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def do_GET(self):
        if self.path == '/job':
            body = json.dumps(state['job']).encode()
            self.send_response(200); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
        else:
            super().do_GET()

    def do_POST(self):
        d = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        state['last'] = time.time()
        if self.path == '/bake':
            cur = load(); cur.update(d); save(cur)
        elif d.get('done'):
            state['done'] = True
            if d.get('fatal'):
                print('페이지 오류:', d['fatal'])
        else:
            state['results'][d['k']] = d.get('bad')
        self.send_response(200); self.send_header('Content-Length', '0'); self.end_headers()


def load():
    with open(BAKE, encoding='utf-8') as f:
        return json.load(f)


def save(d):
    with open(BAKE, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))


def build():
    """저장본 기준 시점을 적고 다시 빌드한 뒤, 검사용 페이지를 새로 만든다"""
    with open(os.path.join(ROOT, 'world3d', 'tidy_bake_src.json'), 'w', encoding='utf-8') as f:
        json.dump(w3d_src_hashes(), f, ensure_ascii=False, indent=0)
    subprocess.run([sys.executable, os.path.join(ROOT, 'build.py')], cwd=ROOT, check=True, capture_output=True,
                   env=dict(os.environ, NO_VERIFY='1', PYTHONUTF8='1'))
    with open(os.path.join(ROOT, 'village.html'), encoding='utf-8') as f:
        s = f.read()
    i = s.index('<script')
    with open(PAGE, 'w', encoding='utf-8') as f:
        f.write('<!doctype html><meta charset="utf-8">' + s[:i] + HOOK + s[i:] + RUNNER)


def run(mode, names, port):
    """장면을 60개씩 나눠 Chrome 을 껐다 켜며 돌린다(메모리를 돌려받는다). 결과는 {장면: 문제 또는 None}"""
    state['results'] = {}
    for a in range(0, len(names), 60):
        state.update(job={'mode': mode, 'names': names[a:a + 60]}, done=False, last=time.time())
        prof = tempfile.mkdtemp(prefix='w3dtidy_')
        p = subprocess.Popen([CHROME, '--headless=new', '--user-data-dir=' + prof, '--no-first-run', '--mute-audio',
                              '--ignore-gpu-blocklist', '--window-size=1440,810', 'http://127.0.0.1:%d/_tidy.html' % port],
                             stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        while not state['done'] and time.time() - state['last'] < 180:
            time.sleep(2)
        subprocess.run(['taskkill', '/PID', str(p.pid), '/T', '/F'], capture_output=True)
        time.sleep(2)
        shutil.rmtree(prof, ignore_errors=True)
        print(mode, min(a + 60, len(names)), '/', len(names), '' if state['done'] else '(멈춤)', flush=True)
    return dict(state['results'])


def main():
    if not CHROME:
        sys.exit('Chrome 을 찾지 못했어요')
    if len(sys.argv) > 1:
        names = [n for n in sys.argv[1].split(',') if n]
    else:
        with open(os.path.join(ROOT, 'world3d', 'scene_map.json'), encoding='utf-8') as f:
            names = sorted({k for v in json.load(f).values() for k in v['r']})
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_address[1]
    try:
        build()
        run('bake', names, port)
        build()
        first = run('check', names, port)
        again = [k for k, v in first.items() if v]
        second = run('check', again, port) if again else {}
        drop = [k for k in again if second.get(k, '확인 못 함')]   # 두 번 다 걸린 것(움직이는 인물 때문에 가끔 걸리는 것은 남긴다)
        unchecked = [k for k in names if k not in first]
        cur = load()
        for k in drop + unchecked:
            cur.pop(k, None)
        save(cur)
        build()
        print('저장본 장면', len(cur), '· 검사', len(first), '· 저장본에서 뺀 장면', len(drop + unchecked))
        for k in drop:
            print('  ', k, second.get(k))
        if unchecked:
            print('  확인 못 해서 뺀 장면:', ','.join(unchecked))
    finally:
        srv.shutdown()
        if os.path.exists(PAGE):
            os.remove(PAGE)


if __name__ == '__main__':
    main()
