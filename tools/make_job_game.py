# 직업 게임 단독 페이지 만들기: 인생 마을 캐릭터(02-person.js) + 게임(minigames/<id>.js)
# 사용: python tools/make_job_game.py t2_king "지역의 왕 게임" 👑 "소개문" publish-king-game.html
import io, os, sys
GID, TITLE, EMO, INTRO, OUT = sys.argv[1:6]
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: io.open(os.path.join(R, p), encoding='utf-8').read()
person = rd('world3d/src/02-person.js') + '\n' + rd('world3d/src/02b-costumes.js')
game = rd('minigames/%s.js' % GID)
talk = rd('minigames/_talk.js') if os.path.exists(os.path.join(R,'minigames/_talk.js')) else ''
shim = """
var S={};const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const lerp=(a,b,t)=>a+(b-a)*t;const rand=(a,b)=>a+Math.random()*(b-a);
const matCache={},geoCache={};
const mat=c=>matCache[c]||(matCache[c]=new THREE.MeshLambertMaterial({color:c}));
const bas=c=>matCache['b'+c]||(matCache['b'+c]=new THREE.MeshBasicMaterial({color:c}));
const geo=(w,h,d)=>{const k=w+'_'+h+'_'+d;return geoCache[k]||(geoCache[k]=new THREE.BoxGeometry(w,h,d))};
function box(w,h,d,c,x,y,z,parent,opt){const m=new THREE.Mesh(geo(w,h,d),typeof c==='number'?mat(c):c);m.position.set(x||0,y||0,z||0);
  if(!(opt&&opt.ns)){m.castShadow=true;m.receiveShadow=true}else m.receiveShadow=true;if(parent)parent.add(m);return m}
const glow=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),bas(c));m.position.set(x,y,z);if(p)p.add(m);return m};
"""
boot = """
window.W3D={person:o=>buildPerson(o),pose:(p,n,t)=>poseTick(p,n,t)};
"""
page = """<meta charset="utf-8"><title>"""+TITLE+"""</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap">
<style>
:root{--bg:#120c08;--fg:#fff;--gold:#ffd447}
body{background:var(--bg);color:var(--fg);margin:0;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif}
#game{position:fixed;inset:0}
#pick{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:20px;background:radial-gradient(circle at 50% 30%,#3a2412,#120c08 70%)}
#pick h1{margin:0;font-size:40px;color:var(--gold)}#pick p{margin:0;line-height:1.65;max-width:420px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:500;font-size:18px;word-break:keep-all}
#pick .row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
#pick button{font:inherit;font-size:22px;padding:14px 30px;border-radius:14px;border:0;background:var(--gold);color:#2a1a08;cursor:pointer}
#res{font-size:18px;color:#ffe9a8}
</style>
<div id="game"></div>
<div id="pick"><h1>"""+EMO+" "+TITLE+"""</h1><p>"""+INTRO+"""<br>인생 마을의 내 캐릭터가 직접 뛴다.</p>
<div id="res"></div><div class="row"><button data-m="1">▶ 게임 시작</button></div></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
""" + shim + person + boot + game + chr(10) + talk + """
document.querySelectorAll('#pick button').forEach(b=>b.onclick=async()=>{
  const male=b.dataset.m==='1',pk=document.getElementById('pick');pk.style.display='none';
  const root=document.getElementById('game');root.style.position='fixed';root.innerHTML='';
  try{if(MINIGAMES._talk)await MINIGAMES._talk.play(root,'"""+GID+"""',{male,look:null})}catch(e){}root.innerHTML='';
  const r=await MINIGAMES['"""+GID+"""'].run(root,{male,look:null});
  pk.style.display='flex';
  document.getElementById('res').textContent=r?('지난 결과: '+r.grade+'등급 · '+r.score+'점 '+(r.stats.escaped?'(탈출 성공!)':'(실패)')):'';
});
</script>
"""
io.open(os.path.join(R, OUT), 'w', encoding='utf-8', newline='\n').write(page)
print(OUT, len(page))
