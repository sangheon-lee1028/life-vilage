"""src/ 를 합쳐 결과물을 만든다.   사용법:  python build.py
                                   (로딩 시간 측정용:  PROF=1 python build.py → 파일마다 실행 시각을 window.__PT 에 남긴다)

 [신의 관전]  (참고용으로 그대로 둔다)
   src/style.css · src/body.html · src/js/NN-*.js  → index.html, publish-god-view.html

 [인생 마을]  3D 마을이 중심인 새 게임. 같은 게임 엔진(src/js)을 쓰고 화면만 다르다.
   src/style.css + src3d/style.css · src3d/body.html · src/js/*.js + src3d/js/*.js + world3d/src(3D)
   → village.html (로컬), publish-village.html (Artifact 게시용, doctype/html/head/body 래퍼 없음)
"""
import glob, os, sys, base64
ROOT = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
PROF = bool(os.environ.get('PROF'))
mark = lambda name: ("window.__PT&&__PT.push(['%s',performance.now()]);\n" % name) if PROF else ''

W3D_BLOCKS = []   # ⚡ 미룬 장면 코드: 본체 뒤의 글자 덩어리로 뺀다(인생 마을만). 첫 화면까지 받는 양이 줄어든다.
def w3d_defer(name, code, fi, out_split):
    if not out_split:
        return "__W3DEFER.push(['%s',function(){\n%s\n},%d]);" % (name, code, fi)
    i = len(W3D_BLOCKS)
    W3D_BLOCKS.append('(function(){\n%s\n})()\n//# sourceURL=w3d/%s' % (code, name))
    return "__W3DEFER.push(['%s',__w3dB(%d),%d]);" % (name, i, fi)

def w3d_js(out_split=False):
    W3D_BLOCKS.clear()
    """world3d/src 의 3D 월드 모듈(01~06, 08)을 하나의 함수로 감싸서 붙인다. 07(시안 화면)은 제외."""
    d = os.path.join(ROOT, 'world3d', 'src')
    if not os.path.isdir(d):
        return ''
    parts = []
    for fi, f in enumerate(sorted(glob.glob(os.path.join(d, '[0-9]*.js')))):
        name = os.path.basename(f)
        if name.startswith('07'):
            continue
        src = open(f, encoding='utf-8').read()
        if is_deferrable(name, src):
            # ⚡ 장면 하나(또는 여럿)를 만드는 독립 묶음은 화면이 뜬 뒤 틈틈이 실행한다(아래 DEFER_TAIL)
            src = w3d_defer(name, src, fi, out_split)
        elif name.startswith('05') and os.environ.get('W3D_SPLIT', '1') == '1':
            # ⚡ 도우미(함수·상수 선언)와 장면 만들기가 섞인 파일: 선언은 바로 읽고, 장면을 만드는 문장 덩어리만 미룬다
            src = split_defer(name, src, fi, out_split)
        # W3POS: 지금 실행 중인 코드가 몇 번째 파일인지 (같은 장면을 여러 파일이 만들면 뒤 파일 것이 남게 하려고)
        parts.append(mark(name[-34:]) + 'W3POS=%d;\n' % fi + src)
    head = ("\n/* ===== 3D 월드 (world3d/src) ===== */\n(function(){'use strict';\n"
            "const HOST=document.getElementById('stage3d');\nif(!HOST)return;\nconst __W3DEFER=[];\nlet W3POS=0;\n"
            "const w3dReady=i=>{const el=document.getElementById('__w3d:'+i);return !!el&&(document.readyState!=='loading'||!!el.nextSibling)};\n"
            "const __w3dB=i=>{const f=function(){eval(document.getElementById('__w3d:'+i).textContent)};f.b=i;return f};\n")
    smap = json.dumps(scene_map_fresh(), ensure_ascii=False, separators=(',', ':'))
    # 장면마다 '처음 쓰이는 인생 단계'(0 중학교 · 1 고등학교 · 2 대학·군대·방황 · 3 직장). 무작위 인생 288판으로 잰 표.
    # 지금 단계 +1 까지의 장면만 미리 만들고 나머지는 그 단계가 가까워지거나 필요할 때 만든다(w3dLazy).
    sp = os.path.join(ROOT, 'world3d', 'scene_stage.json')
    sstage = open(sp, encoding='utf-8').read().strip() if os.path.exists(sp) else '{}'
    tp = os.path.join(ROOT, 'world3d', 'tidy_bake.json')   # 정리 규칙의 저장된 결과(tools/tidy_bake.js 로 만든다)
    stidy = open(tp, encoding='utf-8').read().strip() if os.path.exists(tp) else '{}'
    return head + "\n".join(parts) + "\nconst __W3TIDY=" + stidy + ";\nconst __W3DMAP=" + smap + ";\nconst __W3DSTAGE=" + sstage + ";\n" + DEFER_TAIL + mark('w3d-end') + "})();\n"

import json, hashlib
# ===== 🗺️ 3D 장면 지도 (world3d/scene_map.json) =====
# 장면 묶음마다 '만드는 장면(r) · 손대는 장면(a)'을 적은 지도. 직업 장면을 필요할 때만 만들려고 쓴다.
# 지도는 tools/make_scene_map.py 가 헤드리스 Edge 로 페이지를 열어 만든다. 만들 때 world3d/src 파일마다 지문(md5)을
# world3d/scene_map_src.json 에 적어 두고, 빌드할 때 지문이 달라진 파일이 있으면:
#   ① 그 파일의 지도 항목은 빼서(→ 그 파일은 늘 미리 만든다: 느려질 뿐 깨지지 않는다)
#   ② 빌드가 끝난 뒤 지도를 자동으로 다시 만들고 한 번 더 빌드한다 (NO_W3DMAP=1 이면 건너뜀).
W3D_SRC = os.path.join(ROOT, 'world3d', 'src')
def w3d_src_hashes():
    out = {}
    for f in sorted(glob.glob(os.path.join(W3D_SRC, '[0-9]*.js'))):
        out[os.path.basename(f)] = hashlib.md5(open(f, 'rb').read()).hexdigest()
    return out
def tidy_bake_stale():
    """정리 결과 저장본(world3d/tidy_bake.json)을 만든 뒤 바뀐 장면 파일 이름들. 저장본은 장면 좌표를 그대로 덮어쓰니, 장면을 고치면 다시 만들어야 한다"""
    hp = os.path.join(ROOT, 'world3d', 'tidy_bake_src.json')
    old = json.load(open(hp, encoding='utf-8')) if os.path.exists(hp) else {}
    new = w3d_src_hashes()
    return sorted(k for k in set(old) | set(new) if old.get(k) != new.get(k) and k[:2] in ('01', '02', '05', '08'))
def scene_map_stale():
    """지도를 만든 뒤 바뀐(또는 새로 생긴·지운) 장면 파일 이름들"""
    hp = os.path.join(ROOT, 'world3d', 'scene_map_src.json')
    old = json.load(open(hp, encoding='utf-8')) if os.path.exists(hp) else {}
    now = w3d_src_hashes()
    return sorted(k for k in set(old) | set(now) if old.get(k) != now.get(k) and not k.startswith('07'))
def scene_map_fresh():
    mp = os.path.join(ROOT, 'world3d', 'scene_map.json')
    m = json.load(open(mp, encoding='utf-8')) if os.path.exists(mp) else {}
    stale = set(scene_map_stale())
    if not os.path.exists(os.path.join(ROOT, 'world3d', 'scene_map_src.json')):
        return m   # 지문을 처음 적기 전(예전 지도): 그대로 쓴다
    return {k: v for k, v in m.items() if k.split('#')[0] not in stale}

import re
def js_top_chunks(src):
    """JS 소스를 맨 바깥(깊이 0) 문장 덩어리로 나눈다. 문자열·주석·정규식·템플릿 리터럴 안의 괄호는 세지 않는다.
       새 덩어리는 '깊이 0에서 줄이 바뀌고, 다음 줄이 0열에서 새 문장으로 시작하며, 앞 문장이 ; } ) 로 끝났을 때' 시작한다."""
    chunks, start, i, n = [], 0, 0, len(src)
    depth, stack, last = 0, [], '\n'
    PRE = set('(,=:[!&|?{};+-*%<>~^\n')
    while i < n:
        c = src[i]
        if stack and stack[-1] == 'tpl':
            if c == '\\': i += 2; continue
            if c == '`': stack.pop(); last = '`'; i += 1; continue
            if c == '$' and i + 1 < n and src[i+1] == '{': stack.append(depth); depth += 1; i += 2; continue
            i += 1; continue
        if c in '"\'':
            q = c; i += 1
            while i < n and src[i] != q:
                if src[i] == '\\': i += 1
                elif src[i] == '\n': break
                i += 1
            i += 1; last = q; continue
        if c == '`': stack.append('tpl'); i += 1; continue
        if c == '/' and i + 1 < n and src[i+1] == '/':
            j = src.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i + 1 < n and src[i+1] == '*':
            j = src.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c == '/' and (last in PRE or re.search(r'(return|typeof|case)\s*$', src[max(0, i-8):i])):
            i += 1; cls = False
            while i < n and src[i] != '\n':
                if src[i] == '\\': i += 2; continue
                if src[i] == '[': cls = True
                elif src[i] == ']': cls = False
                elif src[i] == '/' and not cls: break
                i += 1
            i += 1; last = 'r'; continue
        if c in '([{': depth += 1
        elif c in ')]}':
            depth -= 1
            if stack and stack[-1] != 'tpl' and stack[-1] == depth:
                stack.pop(); i += 1; continue   # 템플릿 ${ … } 끝 → 다시 템플릿 안으로
        if c == '\n' and depth == 0 and last in ';})' and i + 1 < n and re.match(r'[A-Za-z_$(\[]', src[i+1]):
            chunks.append(src[start:i+1]); start = i + 1
        if not c.isspace(): last = c
        elif c == '\n' and last not in ';})': pass
        i += 1
    chunks.append(src[start:])
    return chunks

DECL = re.compile(r'^\s*(?:/\*.*?\*/\s*|//[^\n]*\n\s*)*(?:async\s+)?(function|const|let|var|class)\b', re.S)
def split_defer(name, src, fi=0, out_split=False):
    try:
        chunks = js_top_chunks(src)
    except Exception:
        return src
    if ''.join(chunks) != src or len(chunks) < 2:
        return src
    out, k = [], 0
    for ch in chunks:
        body = ch.strip()
        while True:   # 덩어리 끝에 붙은 주석은 떼고 본다
            b2 = re.sub(r'(/\*(?:(?!/\*).)*?\*/|//[^\n]*)\s*$', '', body, flags=re.S).rstrip()
            if b2 == body: break
            body = b2
        if not body or DECL.match(ch) or re.search(r'\b(window|globalThis)\.[A-Za-z_$][\w$]*\s*=(?!=)', ch) or not re.search(r'[;})]\s*$', body):
            out.append(ch)
        else:
            out.append(w3d_defer('%s#%d' % (name, k), ch, fi, out_split) + '\n'); k += 1
    return ''.join(out)

def is_deferrable(name, src):
    """05로 시작하고, 파일 전체가 (function(){ ... })(); 하나뿐인 장면 묶음이면 나중에 실행해도 된다(전역 이름을 만들지 않으므로)."""
    if not name.startswith('05'):
        return False
    body = re.sub(r'^\s*(/\*.*?\*/\s*|//[^\n]*\n\s*)*', '', src, flags=re.S)
    if not (body.startswith('(function(){') and src.rstrip().endswith('})();')):
        return False
    # window.X = … 처럼 다른 파일이 쓸 이름을 내보내는 묶음은 바로 실행해야 한다
    if re.search(r'\b(window|globalThis)\.[A-Za-z_$][\w$]*\s*=(?!=)', src):
        return False
    return True

DEFER_TAIL = r"""
/* ⚡ 장면 묶음은 '필요할 때만' 만든다.
 *  - __W3DMAP (world3d/scene_map.json, tools/make_scene_map.py 로 만든다): 묶음마다 만드는 장면(r)과 손대는 장면(a)
 *  - 일상 장면 묶음은 화면이 뜬 뒤 틈틈이 미리 만든다.
 *  - 직업 장면만 담은 묶음은 지금 키우는 아이의 재능에 맞는 것만 미리 만들고(window.__w3dWant), 나머지는 그 장면을 찾는 순간에만 만든다.
 *  - 앞 묶음이 만든 장면을 덮어쓰는 묶음, 지도에 없는 새 묶음은 늘 미리 만든다(안전). */
const W3E=__W3DEFER.map(([n,f,fi],i)=>{const m=__W3DMAP[n];return {n,f,i,fi,done:false,known:!!m,r:new Set(m?m.r:[]),a:new Set(m?m.a:[])}});
const W3K={};W3E.forEach(e=>{for(const k of new Set([...e.r,...e.a]))(W3K[k]=W3K[k]||[]).push(e)});
{const seen=new Set();W3E.forEach(e=>{e.over=[...e.r].some(k=>seen.has(k));e.r.forEach(k=>seen.add(k))})}
let W3JOB=null;
function w3dJobSet(){if(W3JOB)return W3JOB;const s=new Set();try{if(typeof SL_WORK!=='undefined')Object.values(SL_WORK).forEach(l=>l.forEach(k=>s.add(k)))}catch(e){}try{if(typeof SL_STAGE_PLAN!=='undefined')Object.values(SL_STAGE_PLAN).forEach(p=>Object.keys(p).forEach(k=>s.add(k)))}catch(e){}return W3JOB=s}
function w3dLazy(e){if(!e.known||e.over||(!e.r.size&&!e.a.size))return false;
  if(e.r.size){const J=w3dJobSet();let job=true;for(const k of e.r)if(!J.has(k)){job=false;break}if(job)for(const k of e.a)if(!J.has(k)){job=false;break}if(job)return true}
  /* ⚡ 단계: 이 묶음이 만들거나 꾸미는 장면이 처음 쓰이는 단계가 '지금 단계 +1' 보다 뒤면 미룬다(대학·군대·직장 장면을 중학생 때 만들지 않는다).
   *    꾸미기 묶음(남의 장면을 고치는 a)은 그 장면을 처음 꺼낼 때 W3DTOUCH 가 먼저 실행한다. 표에 없는 장면은 필요할 때 만든다. */
  if(typeof __W3DSTAGE==='undefined')return false;
  const cur=window.__w3dStageNow?window.__w3dStageNow():0;let m=9;for(const k of e.r){const v=__W3DSTAGE[k];if(v!=null&&v<m)m=v}for(const k of e.a){const v=__W3DSTAGE[k];if(v!=null&&v<m)m=v}
  return m>cur+1}
function w3dWanted(e){const w=window.__w3dWant;if(!w)return false;for(const k of e.r)if(w.has(k))return true;return false}
let W3CUR=null;
function w3dRun(e){if(e.done)return;if(e.f.b!=null&&!w3dReady(e.f.b))return;w3dSeed(e.n);   /* 덩어리가 아직 오는 중 */
  e.done=true;const prev=W3CUR,pp=W3POS;W3CUR=e;W3POS=e.fi;const t0=performance.now();try{e.f()}catch(err){console.warn('w3d defer',e.n,err)}
  /* 이 묶음이 만든 장면에 기다리던 꾸미기(aug)를 붙인다 */
  for(const k in W3AUGQ.q)if(k in SCENES_RAW){const q=W3AUGQ.q[k];delete W3AUGQ.q[k];for(const f of q){try{augApply(k,f)}catch(err){console.warn('w3d aug',k,err)}}}
  e.ms=performance.now()-t0;e.at=t0;W3CUR=prev;W3POS=pp}
function w3dEnsure(k){const l=W3K[k];if(!l)return false;let ran=false;for(const e of l)if(!e.done){e.released=false;w3dRun(e);if(e.done)ran=true}if(ran&&typeof vxRegister==='function')vxRegister();return ran}
/* 아직 안 한 꾸미기 묶음이 손댈 장면들: 그 장면을 꺼내면(이미 있어도) 꾸미기부터 한다 */
const W3PEND=new Set();function w3dPendSync(){W3PEND.clear();for(const e of W3E)if(!e.done&&e.a.size)for(const k of e.a)W3PEND.add(k)}
W3DTOUCH=function(k){if(W3DREC||!W3PEND.has(k))return;w3dEnsure(k);w3dPendSync()};
W3DNEED=function(k){if(W3DREC)return;if(w3dEnsure(k))return;
  if(typeof EVV!=='undefined'){const v=EVV.find(x=>x.key===k);if(v){if(!(v.base in SCENES_RAW))w3dEnsure(v.base);if(!(k in SCENES_RAW)&&typeof vxRegister==='function')vxRegister()}}};   /* 바탕은 있는데 변형이 빠진 경우(비운 뒤 다시 만든 장면)에도 다시 등록 */
function w3dRunOne(){const e=W3E.find(x=>!x.done&&!x.released&&(!w3dLazy(x)||w3dWanted(x)));if(!e)return false;w3dRun(e);if(!e.done)return false;if(e.a.size)w3dPendSync();return true}
w3dPendSync();
if(!/[?&]w3dmap/.test(location.search))W3AUGQ.on=true;   /* 지도 만들 때는 예전처럼 바로 꾸며야 손대는 장면(a)이 기록된다 */
function w3dFlushAll(){let n=0;for(const e of W3E)if(!e.done){w3dRun(e);n++}if(n&&typeof vxRegister==='function')vxRegister();return n>0}
/* 🧹 다 쓴 장면 비우기: 학교를 마치면 중·고등학교 장면을 장면 목록·메모리에서 뺀다. 다시 찾으면 W3DNEED 가 다시 만든다.
 *   - 그 장면을 만드는/꾸미는 묶음이 '비울 장면'만 다루는 경우에만 비운다(다른 장면까지 다시 만들어지지 않게).
 *   - 지도에 없는(처음부터 만든) 장면, 지금 보고 있는 장면, keep 에 든 장면은 그대로 둔다. */
const W3_SCHOOL_EXTRA=['anger_class','scout_gym','scholarship_hall','teen_runway','sportsday','school'];
function w3dFreeObj(o){const tex=new Set();
  if(o.root){o.root.traverse(m=>{const mt=m.material;if(mt&&mt.map&&mt.map.image&&mt.map.image.tagName==='CANVAS'){tex.add(mt.map);mt.map.dispose();mt.dispose()}});if(o.root.parent)o.root.parent.remove(o.root)}
  if(o.npcs)o.npcs.forEach(n=>{if(n.p&&n.p.g&&n.p.g.parent)n.p.g.parent.remove(n.p.g)});
  for(let i=WALKERS2.length-1;i>=0;i--)if(WALKERS2[i].o===o){const w=WALKERS2[i];if(w.p&&w.p.g&&w.p.g.parent)w.p.g.parent.remove(w.p.g);WALKERS2.splice(i,1)}
  if(tex.size)for(let i=CPS.length-1;i>=0;i--)if(tex.has(CPS[i].tex))CPS.splice(i,1)}
/* 다시 만들 수 있는 장면인가: 그 장면을 '만드는' 미룬 묶음이 있어야 한다(처음부터 만든 장면은 비우면 되살릴 수 없다) */
const w3dCanRebuild=k=>!!(W3K[k]&&W3K[k].some(e=>e.r.has(k)));
window.__w3dRelease=function(keep){
  const cand=new Set(Object.keys(SCENES_RAW).filter(k=>(/^(school_|club_)/.test(k)||W3_SCHOOL_EXTRA.includes(k))&&!(keep&&keep.has(k))&&k!==S.scene&&W3K[k]));
  return w3dReleaseSet(cand)};
function w3dReleaseSet(cand){
  for(const k of[...cand])if(!w3dCanRebuild(k)||k===S.scene)cand.delete(k);
  let ch=true;while(ch){ch=false;for(const k of[...cand]){for(const e of W3K[k]){if([...e.r,...e.a].some(x=>!cand.has(x))){cand.delete(k);ch=true;break}}}}
  for(const k of cand){const o=SCENES_RAW[k];if(!o)continue;w3dFreeObj(o);delete SCENES_RAW[k];
    if(typeof EVV!=='undefined')for(const v of EVV)if(v.base===k&&SCENES_RAW[v.key]){const vo=SCENES_RAW[v.key];try{if(vo.built&&typeof vxDispose==='function')vxDispose(vo)}catch(e){}const li=VX.lru.indexOf(vo);if(li>=0)VX.lru.splice(li,1);if(vo.root&&vo.root.parent)vo.root.parent.remove(vo.root);delete SCENES_RAW[v.key];VX_DONE.delete(v.key)}
    for(const e of W3K[k]){e.done=false;e.released=true}}
  return[...cand]}
/* 🧹 오래 안 간 장면 비우기(LRU): 다녀온 장면 묶음을 최근 W3_KEEP 개만 남기고, 더 오래된 것은 비운다.
 *   - '묶음'은 같은 파일 덩어리로 함께 만들어지는 장면들(함께 비우고 함께 다시 만든다).
 *   - 지금 보는 장면, 재능 장면(window.__w3dWant), 다시 만들 수 없는 장면, 너무 큰 묶음(30개 넘게 엮인 것)은 비우지 않는다. */
const W3_KEEP=30,W3GRP={},W3SEEN=new Map();
function w3dGroup(k){if(W3GRP[k])return W3GRP[k];const g=new Set([k]),q=[k];while(q.length&&g.size<=40){const x=q.pop();for(const e of(W3K[x]||[]))for(const y of[...e.r,...e.a])if(!g.has(y)){g.add(y);q.push(y)}}const arr=[...g];arr.forEach(y=>{if(!W3GRP[y])W3GRP[y]=arr});return arr}
function w3dBaseOf(k){if(typeof EVV!=='undefined'){const v=EVV.find(x=>x.key===k);if(v)return v.base}return k}
let w3dLastScene='';
function w3dLruTick(force){
  const cur=w3dBaseOf(force||S.scene||'');
  if(cur&&cur!==w3dLastScene&&W3K[cur]){w3dLastScene=cur;const g=w3dGroup(cur);W3SEEN.set(g,performance.now())}
  if(W3SEEN.size<=W3_KEEP)return;
  const want=window.__w3dWant||new Set(),old=[...W3SEEN.entries()].sort((a,b)=>a[1]-b[1]);
  for(const [g] of old){if(W3SEEN.size<=W3_KEEP)break;
    if(g.length>30||g.includes(cur)||g.some(x=>want.has(x))){W3SEEN.delete(g);continue}
    const r=w3dReleaseSet(new Set(g));W3SEEN.delete(g);if(r.length)console.info('[w3d] 오래 안 간 장면 비움',r)}
}
setInterval(()=>{try{w3dLruTick()}catch(e){}},2000);
window.__w3dLruVisit=k=>{w3dLruTick(k);return W3SEEN.size};   /* 시험용: 장면 k 에 다녀온 것으로 친다 */
window.__w3dAllNames=()=>{const s=new Set(Object.keys(SCENES_RAW));for(const m of Object.values(__W3DMAP))(m.r||[]).forEach(x=>s.add(x));for(const e of W3E)e.r.forEach(x=>s.add(x));return [...s]};   /* 자동 점검: 아직 안 만든 장면까지 모든 장면 이름 */
window.__w3dChunks=()=>W3E.map(e=>({n:e.n,r:[...e.r],a:[...e.a],done:e.done,lazy:w3dLazy(e),over:e.over,known:e.known,ms:e.ms||0,at:e.at||0}));   /* 점검: 묶음마다 만든 장면·걸린 시간 */
window.__w3dFlushAll=()=>w3dFlushAll();   /* 자동 점검: 모든 장면을 한 번에 만들어 본다 */
window.__w3dStat=()=>({files:W3E.length,built:W3E.filter(e=>e.done).length,waiting:W3E.filter(e=>!e.done).length,scenes:Object.keys(SCENES_RAW).length});
if(/[?&]w3dbake/.test(location.search))setTimeout(async()=>{try{   /* 개발 전용: 정리 결과 저장(tools/tidy_bake.js). 창 없이 헤드리스로도 돈다 */
  try{W3D.coverStop()}catch(e){}window.__userPaused=false;
  for(const f of['scene_audit','tidy_bake'])(0,eval)(await (await fetch('tools/'+f+'.js',{cache:'no-store'})).text());
  const names=(await (await fetch('tools/_names.txt',{cache:'no-store'})).text()).trim().split(',');window.__w3dFlushAll();
  for(let i=0;i<names.length;i+=10){await __bake(names.slice(i,i+10),'http://localhost:8799');document.title='bake '+(i+10)}document.title='bake DONE'}catch(e){document.title='bake ERR '+e.message}},6000);
if(/[?&]w3dmap/.test(location.search)){
  document.addEventListener('DOMContentLoaded',()=>{
  /* 지도 만들기: 묶음을 차례로 실행하며 어떤 장면을 만들고(r) 건드리는지(a) 적는다 */
  const out={};W3DREC=(k,isSet)=>{if(!W3CUR)return;const m=out[W3CUR.n]=out[W3CUR.n]||{r:[],a:[]};const L=isSet?m.r:m.a;if(!L.includes(k))L.push(k)};
  for(const e of W3E){W3CUR=null;w3dRun(e)}W3DREC=null;
  for(const n in out){const m=out[n];m.a=m.a.filter(k=>!m.r.includes(k)&&/^[a-z][a-z0-9_]*$/.test(k)&&k in SCENES_RAW)}
  const pre=document.createElement('pre');pre.id='w3dmap';pre.textContent=JSON.stringify(out);document.body.appendChild(pre);window.__W3DMAPOUT=out;
  });
}else{
  let wantV=0;
  setTimeout(function w3dPump(){const t=performance.now();let ran=false;while(performance.now()-t<22&&w3dRunOne())ran=true;
    if(ran&&typeof vxRegister==='function')vxRegister();
    if(W3E.some(e=>!e.done&&!e.released&&(!w3dLazy(e)||w3dWanted(e))))setTimeout(w3dPump,ran?12:120);
    else{const check=()=>{if((window.__w3dWantV||0)!==wantV){wantV=window.__w3dWantV||0;setTimeout(w3dPump,12)}else setTimeout(check,1500)};check()}},250);
}
"""

import json, hashlib
def route_modules():
    """tools/route_modules.json 을 읽는다 ('_' 로 시작하는 키는 설명). 파일이 없으면 빈 묶음."""
    p = os.path.join(ROOT, 'tools', 'route_modules.json')
    if not os.path.exists(p):
        return {}
    if os.environ.get('ROUTES_OFF') == '1':   # 비교·시험용: 묶음을 나누지 않고 예전처럼 한 파일로
        return {}
    d = json.load(open(p, encoding='utf-8'))
    return {k: v for k, v in d.items() if not k.startswith('_')}

def route_picks(mods):
    """'파일::직업1,직업2' 항목 처리. 파일을 맨 바깥 문장 덩어리로 나눈 뒤,
       - 선언(function·const·let)이 아닌 문장이면서
       - 적힌 직업 이름('직업')만 나오고 다른 직업 이름은 하나도 나오지 않는 덩어리만 그 묶음으로 옮긴다.
       나머지(도우미 선언, 여러 직업이 같이 나오는 목록 등)는 본 파일에 원래 순서대로 남는다.
       반환: {파일: {'core': 남은 코드, 'mods': {묶음: 옮긴 코드}}}"""
    known = set()
    for m in mods.values():
        known |= set(m.get('jobs', []))
        for p in m['files']:
            if '::' in p:
                known |= set(p.split('::')[1].split(','))
    by_file = {}
    for mid, m in mods.items():
        for p in m['files']:
            if '::' in p:
                f, js = p.split('::')
                by_file.setdefault(f, []).append((mid, set(js.split(','))))
    out = {}
    for f, lst in by_file.items():
        src = rd(f)
        chunks = js_top_chunks(src)
        if ''.join(chunks) != src:
            raise SystemExit('route_picks: %s 를 덩어리로 나누지 못했어요' % f)
        core, mod_code = [], {mid: [] for mid, _ in lst}
        for ch in chunks:
            hit = {j for j in known if ("'%s'" % j) in ch or ('"%s"' % j) in ch}
            dest = None
            if hit and not DECL.match(ch):
                for mid, jobs in lst:
                    if hit <= jobs:
                        dest = mid; break
            (mod_code[dest] if dest else core).append(ch)
        out[f] = {'core': ''.join(core), 'mods': {k: ''.join(v) for k, v in mod_code.items()}}
    return out

def asset_lists():
    """(로컬 이미지 목록, 게시본 이미지 목록). 'events/xxx.webp' 꼴. 게시 목록 파일이 없으면 게시본도 로컬 목록을 쓴다."""
    base = os.path.join(ROOT, 'assets')
    if not os.path.isdir(base):
        return None, None
    local = []
    for sub in ('events', 'jobs', 'endings'):
        d = os.path.join(base, sub)
        if os.path.isdir(d):
            local += sorted(sub + '/' + f for f in os.listdir(d) if f.lower().endswith(('.webp', '.png', '.jpg', '.jpeg')))
    pf = os.path.join(base, 'published.txt')
    if os.path.exists(pf):
        pub = [l.strip() for l in open(pf, encoding='utf-8') if l.strip() and not l.startswith('#')]
    else:
        pub = local
    return local, pub

def assemble(title, css_files, body_file, js_dirs, outs):
    css = ''.join(rd(f) for f in css_files)
    body = rd(body_file)
    files = []
    for d in js_dirs:
        files += sorted(glob.glob(os.path.join(ROOT, d, '*.js')))
    # ⚡ 재능별 게임 코드 묶음(tools/route_modules.json): 인생 마을에서는 본 묶음에서 빼고 routes/<묶음>.js 로 따로 둔다
    route_head = ''
    # 파일 위치: 각 파일 코드 앞에 __FILEPOS=n 을 적는다(묶음으로 옮긴 코드도 원래 위치 번호). 순서에 따라 결과가 갈리는 곳(64b 명성 이야기)이 쓴다
    fpos = {os.path.normcase(f): i for i, f in enumerate(files)}
    core_of = {}   # 파일::직업 으로 일부만 옮긴 파일의 남은 코드
    if title == '인생 마을':
        mods = route_modules()
        if mods:
            out_dir = os.path.join(ROOT, 'routes'); os.makedirs(out_dir, exist_ok=True)
            for old in glob.glob(os.path.join(out_dir, '*.js')):   # 목록에서 빠진 예전 묶음 파일은 지운다
                if os.path.splitext(os.path.basename(old))[0] not in mods:
                    os.remove(old)
            moved = set()
            meta = {}
            picks = route_picks(mods)   # 파일::직업 → 그 직업 이야기 덩어리만 묶음으로, 나머지는 본 파일에
            order = {os.path.normcase(os.path.join(ROOT, p)): i for i, p in enumerate(
                os.path.relpath(f, ROOT).replace(os.sep, '/') for f in files)}
            for mid, m in mods.items():
                parts = []
                for p in sorted(m['files'], key=lambda p: order.get(os.path.normcase(os.path.join(ROOT, p.split('::')[0])), 9999)):
                    pos = fpos.get(os.path.normcase(os.path.join(ROOT, p.split('::')[0])), 0)
                    if '::' in p:
                        parts.append('/* ===== %s ===== */\n__FILEPOS=%d;__FILENAME=%s;\n%s\n' % (p, pos, json.dumps(os.path.basename(p.split('::')[0])), picks[p.split('::')[0]]['mods'].get(mid, '')))
                    else:
                        parts.append('/* ===== %s ===== */\n__FILEPOS=%d;__FILENAME=%s;\n%s\n' % (p, pos, json.dumps(os.path.basename(p)), rd(p)))
                code = ''.join(parts)
                ver = hashlib.md5(code.encode('utf-8')).hexdigest()[:8]
                with open(os.path.join(out_dir, mid + '.js'), 'w', encoding='utf-8', newline='\n') as f:
                    f.write('/* 자동 생성: build.py (tools/route_modules.json) — 손으로 고치지 말고 원래 파일을 고친다 */\n' + code
                            + "\n;(window.__routeDone=window.__routeDone||{})[%s]=1;\n" % json.dumps(mid))
                moved |= {os.path.normcase(os.path.join(ROOT, p)) for p in m['files'] if '::' not in p}
                meta[mid] = {'tal': m.get('tal', []), 'jobs': m.get('jobs', []), 'flags': m.get('flags', []), 'v': ver}
            files = [f for f in files if os.path.normcase(f) not in moved]
            route_head = 'const __ROUTE_MODS=%s;\n' % json.dumps(meta, ensure_ascii=False)
            core_of = {os.path.normcase(os.path.join(ROOT, k)): v['core'] for k, v in picks.items()}
    src_of = lambda f: core_of.get(os.path.normcase(f)) if os.path.normcase(f) in core_of else open(f, encoding='utf-8').read()
    js = ("window.__PT=[['start',performance.now()]];\n" if PROF else '') + 'var __FILEPOS=0,__FILENAME="";\n' + route_head + ''.join(mark(os.path.basename(f)) + '__FILEPOS=%d;__FILENAME=%s;\n' % (fpos[os.path.normcase(f)], json.dumps(os.path.basename(f))) + src_of(f) for f in files) + w3d_js(title == '인생 마을') + mark('end')
    # 게임 표지: 표지/ 의 그림 이름만 넣는다. 첫 화면은 그 가운데 하나를 3D 로 움직여 보여 준다(src/js/71-opening.js).
    # 그림 자체(3.3MB)는 페이지에 넣지 않는다 — 표지/*.jpg 는 눈으로 확인하는 용도로만 남긴다.
    if title == '인생 마을':
        names = [os.path.splitext(os.path.basename(f))[0] for f in sorted(glob.glob(os.path.join(ROOT, '표지', '*.jpg')))]   # 표지별 제목 색(style.css)
        js = 'const __COVER_NAMES=%s;\n' % json.dumps(names) + js
    head = '<title>' + title + '</title>\n<style>\n' + css + '</style>\n'
    # ⚡ 있는 이미지 목록: 로컬(village.html)은 assets 폴더 그대로, 게시본(publish-*.html)은 assets/published.txt 에 적힌 것만
    have_local, have_pub = asset_lists() if title == '인생 마을' else (None, None)   # 신의 관전은 예전 그대로
    # 자동 점검(?selftest=1)이 '페이지 열기' 중 난 오류를 보여 줄 수 있게 맨 앞에서 모아 둔다
    BOOT_ERRS = ("window.__bootErrs=[];addEventListener('error',function(e){if(__bootErrs.length<50)"
                 "__bootErrs.push((e.message||e)+(e.filename?' @'+String(e.filename).split('/').pop()+':'+e.lineno:''))});\n")
    # 게시본은 따로 불러오던 js(routes/ · minigames/)를 페이지 안에 글자 덩어리로 넣는다 → Artifact에 js 파일이 따로 안 보인다
    INLINE_MOD = ("window.__inlineMod=function(p){var e=document.getElementById('__mod:'+p);if(!e)return false;"
                  "var s=document.createElement('script');s.textContent=e.textContent+'\\n//# sourceURL='+p;document.head.appendChild(s);return true};\n")
    def w3d_blocks():
        return ''.join('<script type="text/plain" id="__w3d:%d">\n%s\n</script>\n' % (i, re.sub(r'</(script)', r'<\\/\1', c, flags=re.I).replace('<!--', '<\\!--'))
                       for i, c in enumerate(W3D_BLOCKS))
    def inline_blocks():
        if title != '인생 마을': return ''
        out = []
        for d in ('routes', 'minigames'):
            for f in sorted(glob.glob(os.path.join(ROOT, d, '*.js'))):
                if f.endswith('_src.js'): continue   # 원본 보관용 사본(t2_soccer_src 등) — 어디서도 불러오지 않으니 게시본에 넣지 않는다
                code = open(f, encoding='utf-8').read()
                code = re.sub(r'</(script)', r'<\\/\1', code, flags=re.I).replace('<!--', '<\\!--')
                out.append('<script type="text/plain" id="__mod:%s/%s">\n%s\n</script>\n' % (d, os.path.basename(f), code))
        return ''.join(out)
    # ⚡ 첫 화면 먼저: 안내 문구 → 게임 본체 → 나중에 쓰는 글자 덩어리 순서. 덩어리(4MB 남짓)가 앞에 있으면 다 받을 때까지 게임이 안 뜬다.
    BOOT_MSG = '' if title != '인생 마을' else (
        '<div id="bootMsg" style="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;'
        'background:#1c2038;color:#ffe08a;font:700 20px sans-serif;text-align:center">🌱 인생 마을을 짓는 중이에요…</div>\n'
        # 첫 화면(#opening)이 준비되기 전에 지우면 게임 화면이 잠깐 비친다. 표지는 움직이기 시작할 때까지 data-hold 로 붙잡는다(71-opening.js). 12초가 지나면 무조건 지운다.
        "<script>(function(){var t0=Date.now(),id=setInterval(function(){var m=document.getElementById('bootMsg'),o=document.getElementById('opening');"
        "if(!m||(o&&!o.dataset.hold)||Date.now()-t0>12000){clearInterval(id);if(m)m.remove()}},50)})();</script>\n")
    BOOT_DONE = ''
    body_for = lambda have, blocks='': body.rstrip('\n') + '\n' + BOOT_MSG + '<script>\n' + BOOT_ERRS + INLINE_MOD + ('const __ASSET_HAVE=%s;\n' % json.dumps(have, ensure_ascii=False) if have is not None else '') + js.rstrip('\n') + BOOT_DONE + '\n</script>\n' + blocks
    full = ('<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            + head + '</head>\n<body>\n' + body_for(have_local, w3d_blocks()) + '</body>\n</html>\n')
    publish = head + body_for(have_pub, w3d_blocks() + inline_blocks())
    for name, text in zip(outs, (full, publish)):
        with open(os.path.join(ROOT, name), 'w', encoding='utf-8', newline='\n') as f:
            f.write(text)
    return len(files), len(full), len(publish)

def build():
    return assemble('신의 관전', ['src/style.css'], 'src/body.html', ['src/js'],
                    ['index.html', 'publish-god-view.html'])

def build_village():
    return assemble('인생 마을', ['src/style.css', 'src3d/style.css'], 'src3d/body.html',
                    [os.path.join('src', 'js'), os.path.join('src3d', 'js')],
                    ['village.html', 'publish-village.html'])

if __name__ == '__main__':
    # 신의 관전(index.html)은 더 쓰지 않아 기본으로는 만들지 않는다. 필요하면: BUILD_GOD=1 python build.py
    # (주의: 마을에서 뺀 직업 코드를 지웠으므로 신의 관전에서는 그 직업들이 빠진다. 지운 코드는 _archive/removed_jobs_20261130/)
    if os.environ.get('BUILD_GOD') == '1':
        n, a, b = build()
        print(f'[신의 관전] js {n}개 → index.html {a:,}자, publish-god-view.html {b:,}자')
    n, a, b = build_village()
    print(f'[인생 마을] js {n}개 → village.html {a:,}자, publish-village.html {b:,}자')
    ts = tidy_bake_stale()
    if ts and os.environ.get('NO_W3DMAP') != '1':
        print(f'⚠ [정리 저장본] 장면 파일 {len(ts)}개가 저장본을 만든 뒤 바뀌었어요 ({", ".join(ts[:5])}{" …" if len(ts) > 5 else ""}). 게임이 옛 정리 결과를 쓸 수 있으니 저장본을 다시 만드세요: python tools/tidy_stamp.py --help')
    stale = scene_map_stale()
    if stale and os.environ.get('NO_W3DMAP') != '1':
        print(f'[장면 지도] 바뀐 장면 파일 {len(stale)}개 ({", ".join(stale[:5])}{" …" if len(stale) > 5 else ""}) → 지도를 다시 만들어요 (1~2분)')
        import subprocess
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'make_scene_map.py'), '--no-build'], cwd=ROOT)
        if r.returncode == 0:
            n, a, b = build_village()
            print(f'[인생 마을] 새 지도로 다시 빌드 → village.html {a:,}자, publish-village.html {b:,}자')
        else:
            print('[장면 지도] 자동으로 못 만들었어요. 바뀐 파일의 장면은 늘 미리 만들어지니 게임은 그대로 돌아가요 (조금 느릴 수 있음).')
    # 빠른 자동 점검(tools/check.py --quick): 빌드가 끝나면 화면 없는 Chrome 으로 1~2분 돌려 오류·말이 안 되는 상황을 찾는다.
    # 문제가 있으면 종료 번호 1. 건너뛰려면: NO_VERIFY=1 python build.py   (전체 점검은 그대로 사용자가 시킬 때만)
    if os.environ.get('NO_VERIFY') != '1':
        import subprocess
        print('[빠른 점검] 시작…', flush=True)
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'check.py'), '--quick', '--no-build'], cwd=ROOT, env=dict(os.environ, PYTHONUTF8='1'))
        if r.returncode:
            print('[빠른 점검] ✗ 문제가 있어요. 위 목록을 보고 고친 뒤 다시 빌드하세요. (빌드 파일은 만들어져 있어요)')
            sys.exit(1)
