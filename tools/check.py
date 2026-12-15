"""자동 점검: 게시할 게임(publish-village.html)을 화면 없는 Chrome 에서 돌려 보고 문제를 알려 준다.

    python tools/check.py              빌드한 뒤 전부 점검 (몇 분)
    python tools/check.py --no-build   이미 빌드한 것을 점검
    python tools/check.py --quick      빠른 점검(약 1~2분): 3D 장면 화면 올리기를 빼고, 3D 장면 만들기·화면 올리기와 옛 인생 돌리기를 빼고 이벤트 정적 검사(2초) + life_audit 60판. build.py 가 빌드 끝에 자동으로 부른다
    python tools/check.py --lives 6    재능마다 인생을 6번씩 (기본 2번)
    python tools/check.py --seed 123   같은 인생을 다시 돌려 보기 (결과 맨 위에 적힌 번호)

점검하는 것
  1) 페이지를 열 때 나는 오류   2) 재능별 코드 묶음이 다 불러와지는지
  3) 3D 장면이 전부 만들어지고 화면에 올라가는지, 직업 장면 목록에 적힌 장면이 실제로 있는지
  4) 재능마다 인생을 끝까지 돌리며 예외, 막히는 선택창   5) 미니게임 파일이 열리는지
점검하지 않는 것: 화면 모양(겹침·가림·글자), 미니게임 조작, 휴대폰 화면, 실제 게시 주소.
문제가 있으면 끝에 목록을 적고 종료 번호 1, 없으면 0."""
import http.server, json, os, random, shutil, subprocess, sys, tempfile, threading, time

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
BROWSERS = [p for p in [r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
                        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"] if os.path.exists(p)]
LIMIT = 1500   # 초 (메모리 8GB 컴퓨터에서 10분 안팎 걸린다)

# 게임보다 먼저 실행: 경고·오류를 모으고, 난수를 번호(seed)로 고정한다
HEAD = r"""<script>
(function(){
  let a=__SEED__>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const P=window.__chk={phase:'페이지 열기',bad:{},note:{}};
  /* 알고 있는 것: 이 컴퓨터에 그림 파일이 없을 때의 알림, 3D 재질 알림 */
  const KNOWN=/이미지 없음|flatShading|Failed to load resource/;
  P.add=(m)=>{m=String(m).slice(0,300);const box=KNOWN.test(m)?P.note:P.bad,k=P.phase+' │ '+m;box[k]=(box[k]||0)+1};
  const txt=x=>x instanceof Error?(x.stack||x.message):typeof x==='object'?(()=>{try{return JSON.stringify(x)}catch(e){return String(x)}})():String(x);
  addEventListener('error',e=>{if(e.message)P.add('오류: '+e.message+' @'+String(e.filename).split('/').pop()+':'+e.lineno)});
  addEventListener('unhandledrejection',e=>P.add('처리 안 된 오류: '+txt(e.reason)));
  for(const n of ['warn','error']){const o=console[n].bind(console);console[n]=(...x)=>{P.add(x.map(txt).join(' '));o(...x)}}
})();
</script>
"""

# 게임 뒤에 실행: 실제 점검
TAIL = r"""
<script>
(async function(){
  const P=window.__chk,wait=ms=>new Promise(r=>setTimeout(r,ms)),stat={};
  const send=(path,o)=>fetch(path,{method:'POST',body:JSON.stringify(o)}).catch(()=>{});
  const phase=async n=>{P.phase=n;await send('/progress',n);await wait(0)};
  const step=async(n,fn)=>{await phase(n);try{await fn()}catch(e){P.add('점검 단계가 멈춤: '+(e.stack||e))}};
  if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r));
  await wait(2000);
  window.save=()=>{};
  await step('시작',async()=>{if(typeof newLife!=='function')throw new Error('게임이 열리지 않음');(window.__bootErrs||[]).forEach(e=>P.add('시작 오류: '+e))});
  await step('재능별 코드',async()=>{await routeLoadAll();const st=__routeStat();
    (window.__tickCheck?__tickCheck():[]).forEach(m=>P.add('tick 단계 순서 규칙 위반: '+m));stat['코드 묶음']=st.loaded.length+'/'+st.mods.length;
    st.mods.filter(m=>!st.loaded.includes(m)).forEach(m=>P.add('묶음을 불러오지 못함: '+m));
    if(window.__hookStray)__hookStray().forEach(h=>P.add('덧붙인 코드가 연결되지 않음: '+h))});
  if(!__QUICK__)await step('3D 장면 만들기',async()=>{__w3dFlushAll();await wait(50);stat['3D 장면']=Object.keys(W3D.scenes()).length;
    const have=new Set(Object.keys(W3D.scenes()));
    const need={};
    if(typeof SL_WORK!=='undefined')for(const [job,l] of Object.entries(SL_WORK))l.forEach(k=>need[k]=job);
    if(typeof SL_STAGE_PLAN!=='undefined')for(const [job,p] of Object.entries(SL_STAGE_PLAN))Object.keys(p).forEach(k=>need[k]=job);
    for(const k in need)if(!have.has(k)&&k!=='home'&&k!=='village')P.add('직업 장면 목록에는 있는데 장면이 없음: '+k+' ('+need[k]+')')});
  if(!__QUICK__)await step('3D 장면 화면에 올리기',async()=>{
    const names=Object.keys(W3D.scenes()),dummy=W3D.person({male:true,age:25});let n=0;
    /* 게임이 스스로 장면을 바꾸던 중이면 끝날 때까지 기다린다(바쁜 동안 부탁한 장면은 뒤로 밀린다) */
    /* 화면 그리기를 멈춘다: 소프트웨어 GL 로 계속 그리면 장면 4천여 개를 올리다 제한 시간을 넘긴다. 장면을 놓고 움직이는 코드(sync·tick)는 그대로 돈다.
     * 다음 단계(인생 돌리기)는 게임이 함수를 직접 불러서 돌리므로 그리기가 없어도 된다 */
    window.requestAnimationFrame=()=>0;
    /* 첫 화면의 움직이는 표지가 켜져 있으면 게임의 장면 요청을 받지 않으므로 먼저 끈다 */
    W3D.coverStop&&W3D.coverStop();
    const idle=async()=>{await wait(0);for(let i=0;i<100&&W3D.busy();i++)await wait(50);if(W3D.busy())P.add('장면 전환이 5초 넘게 끝나지 않음')};
    await idle();
    for(const k of names){
      try{W3D.sync(null);W3D.sync({scene:k,pose:'idle',male:true,age:25,season:0,wealth:1,label:''});
        if(W3D.S.scene!==k){P.add('장면이 화면에 안 올라감: '+k);continue}
        const o=W3D.scenes()[k];if(o&&o.tick){o.tick(1,'idle',dummy);o.tick(7.3,'idle',dummy)}n++;
      }catch(e){P.add('장면 오류: '+k+' '+(e.message||e))}
      if(n%100===0){await phase('3D 장면 화면에 올리기: '+n+'/'+names.length);await idle()}
    }
    stat['화면에 올린 장면']=n+'/'+names.length;W3D.sync(null)});
  if(!__QUICK__)await step('인생 돌리기',async()=>{
    let talents=Object.keys(TALENT_BY);if(__QUICK__){talents=talents.sort(()=>Math.random()-.5).slice(0,10)}let lives=0,months=0,popups=0,ended=0;const seen=new Set();
    for(const tal of talents){for(let n=0;n<__LIVES__;n++){
      await phase('인생 돌리기: '+tal+' '+(n+1));
      newLife();S.talent=tal;lives++;
      for(let i=0;i<600&&!S.over&&!S.dead;i++){
        const at=S.pending?'선택창 '+S.pending:'한 달 보내기';
        try{
          if(S.pending){
            const p=S.pending;
            if(p==='salon_ui'){S.pending=null;continue}
            const c=CH[p];
            if(!c){P.add('없는 선택창을 부름: '+p);S.pending=null;continue}
            let o=typeof c.opts==='function'?c.opts(S):c.opts;
            o=o.filter(x=>!(x.lock&&(typeof x.lock==='function'?x.lock(S):x.lock)));
            if(!o.length){P.add('고를 수 있는 선택지가 없어 막힘: '+p);S.pending=null;continue}
            const x=o[Math.floor(Math.random()*o.length)];popups++;seen.add(p);
            S.pending=null;
            const f=APPLY[p]&&APPLY[p][x.id];
            if(!f)P.add('선택지를 눌러도 아무 일이 없음: '+p+' → '+x.id);else f();
          }else{tick();months++}
          if(!__QUICK__&&i%5===0)render();
        }catch(e){P.add(tal+' · '+at+': '+(e.message||e)+' '+String(e.stack||'').split('\n').slice(1,2).join('').trim());S.pending=null}
      }
      if(S.over||S.dead)ended++;
    }}
    stat['인생']=lives+'번 ('+talents.length+'가지 재능, 끝까지 간 것 '+ended+')';stat['지난 달 수']=months;stat['고른 선택']=popups+'번 (선택창 '+seen.size+'가지)'});
  await step('미니게임 파일',async()=>{let ok=0;const ids=__MINIGAMES__;
    for(const id of ids){try{__inlineMod('minigames/'+id+'.js');if(window.MINIGAMES[id])ok++;else P.add('미니게임이 열리지 않음: '+id)}catch(e){P.add('미니게임 오류: '+id+' '+(e.message||e))}}
    stat['미니게임']=ok+'/'+ids.length});
  if(__QUICK__)await step('이벤트 정적 검사',async()=>{
    const r=__eventLint();stat['이벤트 정적 검사']=r.events+'개 · '+r.cells+'칸';
    for(const [k,v] of Object.entries(r.bad))P.add('이벤트가 안 맞는 때에도 나올 수 있음: '+k+' · '+v)});
  if(__QUICK__)await step('인생 점검(life_audit)',async()=>{
    await __life({lives:60,seed0:__SEED__});const R=__lifeReport();stat['인생 점검']=R.lives+'판 · '+R.ticks+'달';
    for(const [k,v] of Object.entries(R.stepErrs||{}))P.add('tick 단계 오류 '+k+' ('+v.n+'번): '+v.first);
    for(const [k,n] of Object.entries(R.errs))P.add('인생 점검 오류('+n+'번): '+k+' · 씨앗 '+JSON.stringify((R.errSeeds[k]||[]).map(x=>x.seed)));
    for(const r of R.rows){if(/^글\|군인 아닌데 군대말\|bootcamp/.test(r.k))continue;P.add('인생 점검 위반('+r.n+'번): '+r.k+' · '+(r.ex||[]).join(' // ').slice(0,120))}});
  await send('/report',{stat,bad:P.bad,note:P.note});
})();
</script>
"""

def group(bad):
    """같은 종류('…: 이름')가 많으면 한 줄로 묶는다."""
    kinds = {}
    for k, n in bad.items():
        kinds.setdefault(k.split(': ')[0], []).append((k, n))
    out = []
    for head, l in sorted(kinds.items(), key=lambda x: -len(x[1])):
        if len(l) > 5:
            names = ', '.join(k[len(head) + 2:][:60] for k, _ in l[:5])
            out.append(f'{head} ({len(l)}가지): {names} …')
        else:
            out += [k + (f'  ({n}번)' if n > 1 else '') for k, n in l]
    return out

def main():
    args = sys.argv[1:]
    opt = lambda name, d: int(args[args.index(name) + 1]) if name in args else d
    lives, seed = opt('--lives', 2), opt('--seed', random.randrange(1, 10 ** 6))
    if '--no-build' not in args:
        print('빌드하는 중…', flush=True)
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'build.py')], cwd=ROOT, capture_output=True, env=dict(os.environ, PYTHONUTF8='1'))
        if r.returncode:
            print((r.stdout + r.stderr).decode('utf-8', 'replace')[-3000:]); print('✗ 빌드가 실패했어요'); return 1
    if not BROWSERS:
        print('✗ Chrome 이나 Edge 를 찾지 못했어요'); return 1
    page = open(os.path.join(ROOT, 'publish-village.html'), encoding='utf-8').read()
    ids = sorted(f[:-3] for f in os.listdir(os.path.join(ROOT, 'minigames')) if f.endswith('.js') and not f.startswith('_') and not f.endswith('_src.js'))   # _src 는 게시본에 안 넣는 원본 사본
    quick = '--quick' in args
    audit = (open(os.path.join(ROOT, 'tools', 'life_audit.js'), encoding='utf-8').read() + '\n' + open(os.path.join(ROOT, 'tools', 'event_lint.js'), encoding='utf-8').read()) if quick else ''
    tail = ('<script>' + audit + '</script>' if quick else '') + TAIL.replace('__QUICK__', 'true' if quick else 'false').replace('__SEED__', str(seed)).replace('__LIVES__', str(lives)).replace('__MINIGAMES__', json.dumps(ids))
    body = ('<!doctype html><meta charset="utf-8">' + HEAD.replace('__SEED__', str(seed)) + page + tail).encode('utf-8')
    got = {'report': None, 'phase': '브라우저 켜기', 'at': time.time()}
    done = threading.Event()

    class H(http.server.BaseHTTPRequestHandler):
        def log_message(self, *a): pass
        def do_GET(self):
            if self.path.split('?')[0] != '/':
                self.send_response(404); self.end_headers(); return
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body))); self.end_headers()
            self.wfile.write(body)
        def do_POST(self):
            data = json.loads(self.rfile.read(int(self.headers['Content-Length'])).decode('utf-8'))
            self.send_response(204); self.end_headers()
            if self.path == '/report':
                got['report'] = data; done.set()
            else:
                name = data.split(':')[0]
                if name != got['phase'].split(':')[0]:
                    print('  …', name, f'({round(time.time() - t0)}초)', flush=True)
                got['phase'], got['at'] = data, time.time()

    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    prof = tempfile.mkdtemp(prefix='check_')   # 따로 쓰는 프로필: 내 브라우저의 저장 기록을 건드리지 않는다
    print(f'점검 시작 (번호 {seed}, ' + ('빠른 점검' if quick else f'재능마다 인생 {lives}번') + ')', flush=True)
    t0 = time.time()
    br = subprocess.Popen([BROWSERS[0], '--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
                           '--mute-audio', '--no-first-run', '--window-size=1200,800', '--user-data-dir=' + prof,
                           f'http://127.0.0.1:{srv.server_address[1]}/'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        while not done.wait(1):
            if time.time() - t0 > LIMIT or time.time() - got['at'] > 240:
                break
    finally:
        # 내가 켠 브라우저만 끈다(딸린 프로세스까지)
        subprocess.run(['taskkill', '/T', '/F', '/PID', str(br.pid)], capture_output=True)
        srv.shutdown(); time.sleep(1); shutil.rmtree(prof, ignore_errors=True)

    rep = got['report']
    if not rep:
        print(f'✗ 점검이 끝나지 않았어요. 마지막으로 하던 일: {got["phase"]} (게임이 멈췄거나 아주 느려졌을 수 있어요)'); return 1
    print(f'\n점검 {round(time.time() - t0)}초 · 번호 {seed}')
    for k, v in rep['stat'].items():
        print(f'  {k}: {v}')
    if rep['note']:
        print(f'  알고 있는 알림(문제 아님): {sum(rep["note"].values())}건')
    if not rep['bad']:
        print('\n✓ 문제 없음'); return 0
    lines = group(rep['bad'])
    print(f'\n✗ 문제 {len(lines)}가지')
    for line in lines[:40]:
        print('  - ' + line)
    if len(lines) > 40:
        print(f'  … 그 밖에 {len(lines) - 40}가지')
    return 1

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    sys.exit(main())
