"""인생 사진 기능 적용 보조: body 버튼, 스타일, 대성공 저장 훅, 필요한 사진 목록 정리 (한 번만 실행)"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rw(p, fn):
    p = os.path.join(R, p)
    s = open(p, encoding='utf-8').read()
    s2 = fn(s)
    open(p, 'w', encoding='utf-8').write(s2)

def body(s):
    if 'id="bPics"' in s: return s
    a = '    <button id="bDex" class="tb"'
    assert a in s
    return s.replace(a, '    <button id="bPics" class="tb" type="button" aria-label="인생 사진">📷<span class="tl"> 인생 사진</span></button>\n' + a, 1)
rw('src3d/body.html', body)

CSS = """
/* 📷 인생 사진 */
#lpov{position:fixed;inset:0;z-index:60;background:rgba(8,6,16,.72);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(4px)}
#lpov[hidden]{display:none}
.lpbox{width:min(900px,100%);max-height:calc(100dvh - 24px);overflow:auto;border-radius:20px;background:radial-gradient(120% 80% at 50% 0%,rgba(60,44,96,.97),rgba(20,16,32,.98));border:2px solid rgba(240,192,64,.55);padding:16px 18px 20px;color:#f4eefc}
.lphd{display:flex;align-items:center;gap:12px}.lphd b{font-size:21px}.lphd span{flex:1;color:#f3d98b;font-weight:700;font-size:15px}
.lpnote{margin:6px 0 10px;font-size:12.5px;opacity:.75}
.lpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:12px}
.lpc{margin:0;border-radius:14px;overflow:hidden;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.16)}
.lpc.r3{border-color:#7ec8ff}.lpc.r4{border-color:#c88bff}.lpc.r5{border-color:#f0c040;box-shadow:0 0 14px rgba(240,192,64,.4)}
.lpimg{height:112px;display:grid;place-items:center;background:linear-gradient(135deg,#3a2e66,#6a3a5a);background-size:cover;background-position:center;font-size:44px}
.lpimg.has span{display:none}
.lpc figcaption{padding:8px 10px 10px}.lpc figcaption b{display:block;font-size:13.5px;line-height:1.35}.lpc figcaption small{display:block;margin-top:4px;opacity:.75;font-size:11.5px}
.lpempty{text-align:center;padding:36px 8px;opacity:.8;line-height:1.8}
@media (max-width:560px){.lpgrid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}.lpimg{height:92px}}
"""
rw('src3d/style.css', lambda s: s if '#lpov' in s else s + CSS)

def hook(s):
    if 'lifePic' in s: return s
    a = "    if(great&&fx){fx=Object.fromEntries("
    assert a in s
    h = "    if(great&&window.lifePic)try{lifePic('✨',(qtitle||'').replace(/^\\S+\\s/,'')+' 대성공',3,(typeof JOB_KEY!=='undefined'&&JOB_KEY[title])?[{kind:'jobs',id:'job_'+JOB_KEY[title]}]:[])}catch(e){}\n"
    return s.replace(a, h + a, 1)
rw('src/js/48-job-stories.js', hook)

def photos(s):
    i = s.index('const G=') + 8
    G, end = json.JSONDecoder().raw_decode(s[i:])
    G2 = [g for g in G if not (g[0].startswith('💼 직장 생활') or g[0].startswith('🏭 새 직업 일터'))]
    print(len(G), '->', len(G2))
    return s[:i] + json.dumps(G2, ensure_ascii=False) + s[i + end:]
rw('needed-photos.html', photos)
print('ok')
