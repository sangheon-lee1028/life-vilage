# 고고학자 게임 단독 페이지(publish-arch-game.html) 만들기: 인생 마을 캐릭터(02-person.js) + 게임(minigames/t2_arch.js)
import io, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: io.open(os.path.join(R, p), encoding='utf-8').read()
person = rd('world3d/src/02-person.js')
game = rd('minigames/t2_arch.js')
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
page = """<title>고고학자 게임</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap">
<style>
:root{--bg:#120c08;--fg:#fff;--gold:#ffd447}
body{background:var(--bg);color:var(--fg);margin:0;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif}
#game{position:fixed;inset:0}
#pick{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center;padding:20px;background:radial-gradient(circle at 50% 30%,#3a2412,#120c08 70%)}
#pick h1{margin:0;font-size:40px;color:var(--gold)}#pick p{margin:0;opacity:.9;line-height:1.6;max-width:420px}
#pick .row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
#pick button{font:inherit;font-size:22px;padding:14px 30px;border-radius:14px;border:0;background:var(--gold);color:#2a1a08;cursor:pointer}
#res{font-size:18px;color:#ffe9a8}
</style>
<div id="game"></div>
<div id="pick"><h1>🏺 고고학자 게임</h1><p>피라미드 깊은 곳의 보석을 집어 들고, 깨어난 미라들을 피해 입구까지 도망쳐라!<br>인생 마을의 내 캐릭터가 직접 달린다.</p>
<div id="res"></div><p>캐릭터를 고르세요</p><div class="row"><button data-m="1">🧑 남자 캐릭터</button><button data-m="0">👩 여자 캐릭터</button></div></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
""" + shim + person + boot + game + """
document.querySelectorAll('#pick button').forEach(b=>b.onclick=async()=>{
  const male=b.dataset.m==='1',pk=document.getElementById('pick');pk.style.display='none';
  const root=document.getElementById('game');root.style.position='fixed';root.innerHTML='';
  const r=await MINIGAMES.t2_arch.run(root,{male,look:null});
  pk.style.display='flex';
  document.getElementById('res').textContent=r?('지난 결과: '+r.grade+'등급 · '+r.score+'점 '+(r.stats.escaped?'(탈출 성공!)':'(실패)')):'';
});
</script>
"""
io.open(os.path.join(R, 'publish-arch-game.html'), 'w', encoding='utf-8', newline='\n').write(page)
print('publish-arch-game.html', len(page))
