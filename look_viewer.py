# -*- coding: utf-8 -*-
"""외형 확인 도구 만들기: python look_viewer.py → look-viewer.html
게임(인생 마을)과 별개인 한 장짜리 페이지. 캐릭터 코드는 게임 원본을 그대로 읽어 넣어서
02-person.js 를 고친 뒤 다시 실행하면 같은 모습이 반영된다."""
import os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

core = rd('world3d/src/01-core.js')
helpers = core[core.index('const matCache={},geoCache={};'):]
helpers = helpers[:helpers.index('\n', helpers.index('const glow=')) + 1]
person = rd('world3d/src/02-person.js') + '\n' + rd('world3d/src/02b-costumes.js')
tal = rd('src3d/js/97-talent.js')
talents = tal[tal.index('const TALENTS=['):]
talents = talents[:talents.index('\n];') + 3]
looks = rd('src/js/37-look.js')
styles = '\n'.join(re.search(r'^const %s=\[.*$' % n, looks, re.M).group(0) for n in ('LOOK_STYLE_M', 'LOOK_STYLE_F'))
salon = re.search(r'^const SALON_COLORS=\[.*$', rd('src/js/68-salon.js'), re.M).group(0)

PAGE = r'''<meta charset="utf-8">
<title>캐릭터 외형 확인실</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="claude:viewport-fit-sides" content="cover">
<style>
:root{--bg:#efeaf8;--panel:#fff;--ink:#2e2447;--sub:#6f6390;--line:#d8d0ec;--on:#5b3fb8;--onink:#fff}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#17132a;--panel:#241e3d;--ink:#efeaff;--sub:#b3a8d4;--line:#3d3461;--on:#a48cff;--onink:#17132a;color-scheme:dark}}
:root[data-theme="dark"]{--bg:#17132a;--panel:#241e3d;--ink:#efeaff;--sub:#b3a8d4;--line:#3d3461;--on:#a48cff;--onink:#17132a;color-scheme:dark}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.45 'Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif}
#app{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;padding-block:12px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
#view{flex:3 1 340px;min-width:0;position:sticky;top:env(safe-area-inset-top,0px);background:var(--bg);z-index:2}
#view h1{font-size:18px;margin:0 0 8px}
canvas{display:block;width:100%;height:min(62vh,560px);border-radius:12px;background:#6a5aa0;cursor:grab;touch-action:none}
@media (max-width:700px){#view{flex-basis:100%}canvas{height:42vh}}
#tags{display:flex;justify-content:space-around;gap:4px;margin-top:6px;color:var(--sub);text-align:center;font-size:13px}
#tags span{flex:1;min-width:0}
#panel{flex:2 1 300px;min-width:0;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 14px}
fieldset{border:0;padding:0;margin:0 0 12px;min-width:0}
legend{font-weight:700;margin-bottom:6px;padding:0}
.row{display:flex;flex-wrap:wrap;gap:6px}
select{font:inherit;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:5px 8px;flex:1;min-width:0}
button{font:inherit;color:var(--ink);background:transparent;border:1px solid var(--line);border-radius:8px;padding:5px 10px;cursor:pointer}
button[aria-pressed="true"]{background:var(--on);border-color:var(--on);color:var(--onink)}
button:focus-visible,input:focus-visible{outline:3px solid var(--on);outline-offset:2px}
.sw{width:30px;height:30px;padding:0;border-radius:50%}
.sw[aria-pressed="true"]{outline:3px solid var(--on);outline-offset:2px}
small{color:var(--sub)}
input[type=range]{width:100%}
#err{padding:16px}
</style>
<div id="app">
  <div id="view">
    <h1>캐릭터 외형 확인실</h1>
    <canvas id="cv" aria-label="캐릭터 미리 보기. 끌면 돌아갑니다."></canvas>
    <div id="tags"></div>
    <p id="err" hidden>3D 라이브러리를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>
    <small>캐릭터를 좌우로 끌면 돌려 볼 수 있어요.</small>
  </div>
  <div id="panel"></div>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
(()=>{
if(!window.THREE){document.getElementById('err').hidden=false;return}
var S={scene:'',hist:[]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a);
const sphG={},sphOf=r=>sphG[r]||(sphG[r]=new THREE.SphereGeometry(r,14,10));
/*HELPERS*/
/*PERSON*/
/*STYLES*/
/*SALON*/
/*TALENTS*/
const OPP=['지역의 왕','교주','장기매매 브로커','로맨스 스캠 사기꾼','승부조작 브로커','불법 용병','보이스피싱 총책','사이버 렉카','도굴·밀렵꾼','가짜 식품업자'];
const JOBS=TALENTS.map(t=>[t.ico+' '+t.field,t.jobs.map(j=>j.split(' (')[0])]).concat([['🕳️ 반대 직업 (잘 안 풀린 길)',OPP]]);
const ALL=JOBS.flatMap(g=>g[1]);
const BODIES=[['obese','운동 0~20 · 초고도비만'],['fat','운동 20~40 · 비만'],['normal','운동 40~60 · 보통'],['fit','운동 60~80 · 탄탄'],['elite','운동 80~100 · 몸짱']];
const GRADES=[['S','최상 (조각 미남·인형 미녀)'],['A','잘생김·예쁨'],['B','보통'],['C','못생김']];
const NATURAL=[['검은',0x15151a],['짙은 갈색',0x2b1d14],['갈색',0x5a3a22],['남색',0x2c3856]];
const DYES=SALON_COLORS.filter(x=>!NATURAL.some(n=>n[1]===x.c)).map(x=>[x.n,x.c]);
const POSES=[['idle','서기'],['walk','걷기'],['run','뛰기'],['sit','앉기'],['wave','손 흔들기']];
const st={male:true,age:24,body:'normal',grade:'B',style:'short',hair:0x2b1d14,dyed:false,glasses:false,pose:'idle',cmp:'none',view:'full',job:'',expr:'neutral'};
const $=id=>document.getElementById(id),cv=$('cv');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));
const scene=new THREE.Scene();scene.background=new THREE.Color(0x6a5aa0);
scene.add(new THREE.HemisphereLight(0xffffff,0x8899aa,.85));
const sun=new THREE.DirectionalLight(0xfff1dc,.85);sun.position.set(3,6,5);scene.add(sun);
const floor=new THREE.Mesh(new THREE.CircleGeometry(9,48),new THREE.MeshLambertMaterial({color:0x8a78c8}));floor.rotation.x=-Math.PI/2;scene.add(floor);
const cam=new THREE.PerspectiveCamera(18,1,.1,100);
let people=[],yaw=.35;
function variants(){
  if(st.cmp==='expr')return EXPR_LIST.map(([k,n])=>({expr:k,tag:n}));
  if(st.cmp==='body')return BODIES.map(([k,n])=>({body:k,tag:n.split(' · ')[1]}));
  if(st.cmp==='grade')return GRADES.map(([k,n])=>({grade:k,tag:n.split(' (')[0]}));
  if(st.cmp==='hair')return NATURAL.map(([n,c])=>({hair:c,dyed:false,tag:n}));
  if(st.cmp==='jobs'&&st.job){const g=JOBS.find(g=>g[1].includes(st.job));return g[1].map(j=>({job:j,tag:j}))}
  return [{tag:st.job}];
}
function make(v){
  const o={...st,...v},key=o.body;
  const look={style:o.style,grade:o.grade,body:key==='obese'?'fat':key==='elite'?'fit':key,tier:key,glasses:o.glasses,dyed:o.dyed,
    faceShape:'oval',noseShape:'normal',mouthShape:'normal',eyeTilt:'flat',eyeGap:'normal',browShape:'straight',ears:'normal',eyeShape:'round',brow:'normal',frame:0x2a2a30};
  const p=buildPerson({male:o.male,age:o.job?Math.max(22,o.age):o.age,hair:o.hair,look,costume:o.job||undefined,expr:o.expr});p.lifeSeed=.5;return p;
}
function rebuild(){
  people.forEach(p=>scene.remove(p.g));
  const list=variants();people=list.map((v,i)=>{const p=make(v);p.g.position.x=(i-(list.length-1)/2)*1.15;scene.add(p.g);return p});
  $('tags').replaceChildren(...list.map(v=>{const e=document.createElement('span');e.textContent=v.tag;return e}));
  frame();
}
function frame(){
  const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
  R.setSize(w,h,false);cam.aspect=w/h;
  const face=st.view==='face',gap=face?.62:people.length>6?.95:1.15,cols=st.cmp==='expr'&&w<700?4:people.length,rows=Math.ceil(people.length/cols)||1;
  const solo=st.cmp==='expr'&&face;people.forEach(p=>p.body.children.forEach(c=>{if(c!==p.head)c.visible=!solo}));   // 표정 비교는 머리만
  const tg=$('tags');tg.style.flexWrap=rows>1?'wrap':'';tg.style.justifyContent='center';[...tg.children].forEach(e=>e.style.flex=rows>1?'0 0 24%':'');   // 두 줄이면 이름표도 두 줄
  people.forEach((p,i)=>{const r=Math.floor(i/cols),n=Math.min(cols,people.length-r*cols);p.g.position.x=(i%cols-(n-1)/2)*gap;p.g.position.y=(rows-1-r)*(face?.78:2.1)});
  const top=people.length?Math.max(...people.map(p=>{p.g.updateMatrixWorld(true);return new THREE.Box3().setFromObject(p.head).max.y})):1.8;
  const t=Math.tan(cam.fov*Math.PI/360),d=Math.max((face?.95+(rows-1)*.78:2.55+(rows-1)*2.1)/(2*t),(Math.min(cols,people.length)*gap+.1)/(2*t*cam.aspect)),mid=face?top-.27-(rows-1)*.39:.9+(rows-1)*1.05;
  cam.position.set(0,mid+d*(face?.02:.08),d);cam.lookAt(0,mid,0);cam.updateProjectionMatrix();
}
function loop(ms){
  const t=st.pose==='idle'?0:ms/1000;
  people.forEach(p=>{poseTick(p,st.pose,t);p.g.rotation.y=yaw});
  R.render(scene,cam);requestAnimationFrame(loop);
}
let drag=null;
cv.addEventListener('pointerdown',e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(drag!==null){yaw+=(e.clientX-drag)*.012;drag=e.clientX}});
cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
function group(title,items,isOn,pick,sw){
  const f=document.createElement('fieldset'),l=document.createElement('legend'),row=document.createElement('div');l.textContent=title;row.className='row';f.append(l,row);
  for(const [val,name] of items){const b=document.createElement('button');b.type='button';
    if(sw){b.className='sw';b.style.background='#'+val.toString(16).padStart(6,'0');b.title=name;b.setAttribute('aria-label',name)}else b.textContent=name;
    b.setAttribute('aria-pressed',!!isOn(val));b.onclick=()=>{pick(val);render()};row.append(b)}
  return f;
}
function render(){
  const styleList=st.male?LOOK_STYLE_M:LOOK_STYLE_F;
  if(!styleList.some(x=>x.id===st.style))st.style=styleList[0].id;
  const age=document.createElement('fieldset');
  age.innerHTML='<legend>나이 <small></small></legend><input type="range" min="13" max="26" step="1" aria-label="나이">';
  const rg=age.querySelector('input'),lab=age.querySelector('small'),show=()=>lab.textContent=st.age+'세 · '+ageLabel(st.age);
  rg.value=st.age;show();rg.oninput=()=>{st.age=+rg.value;show();rebuild()};
  const jf=document.createElement('fieldset');
  jf.innerHTML='<legend>직업 전용 옷 <small></small></legend><div class="row"><button type="button">◀ 이전</button><select aria-label="직업 전용 옷"></select><button type="button">다음 ▶</button></div>';
  const sel=jf.querySelector('select'),[pv,nx]=jf.querySelectorAll('button');
  jf.querySelector('small').textContent=st.job?(ALL.indexOf(st.job)+1)+' / '+ALL.length:ALL.length+'벌';
  sel.add(new Option('— 평소 옷 —',''));
  for(const [g,list] of JOBS){const og=document.createElement('optgroup');og.label=g;for(const j of list)og.append(new Option(j,j));sel.append(og)}
  sel.value=st.job;sel.onchange=()=>{st.job=sel.value;render()};
  const step=d=>{const i=ALL.indexOf(st.job);st.job=ALL[i<0?(d>0?0:ALL.length-1):(i+d+ALL.length)%ALL.length];render()};
  pv.onclick=()=>step(-1);nx.onclick=()=>step(1);
  $('panel').replaceChildren(
    group('표정',EXPR_LIST,v=>st.expr===v,v=>{st.expr=v;if(st.cmp==='expr')st.cmp='none'}),
    jf,
    group('보기',[['full','전신'],['face','얼굴 가까이']],v=>st.view===v,v=>st.view=v),
    group('나란히 비교',[['none','한 명'],['expr','표정 7가지'],['jobs','같은 분야 옷'],['body','운동 단계'],['grade','외모 등급'],['hair','자연 머리색']],v=>st.cmp===v,v=>{st.cmp=v;if(v==='expr')st.view='face'}),
    group('성별',[[true,'남자'],[false,'여자']],v=>st.male===v,v=>st.male=v),
    age,
    group('운동 상태',BODIES,v=>st.body===v,v=>st.body=v),
    group('외모',GRADES,v=>st.grade===v,v=>st.grade=v),
    group('머리 스타일 ('+styleList.length+'가지)',styleList.map(x=>[x.id,x.n]),v=>st.style===v,v=>st.style=v),
    group('자연 머리색 (태어날 때)',NATURAL.map(([n,c])=>[c,n]),v=>!st.dyed&&st.hair===v,v=>{st.hair=v;st.dyed=false},true),
    group('염색 (미용실)',DYES.map(([n,c])=>[c,n]),v=>st.dyed&&st.hair===v,v=>{st.hair=v;st.dyed=true},true),
    group('안경',[[false,'안 씀'],[true,'씀']],v=>st.glasses===v,v=>st.glasses=v),
    group('자세',POSES,v=>st.pose===v,v=>st.pose=v));
  rebuild();
}
new ResizeObserver(frame).observe(cv);
render();requestAnimationFrame(loop);
})();
</script>
'''

out = PAGE
for tag, code in (('/*HELPERS*/', helpers), ('/*PERSON*/', person), ('/*STYLES*/', styles), ('/*SALON*/', salon), ('/*TALENTS*/', talents)):
    out = out.replace(tag, code, 1)
open(os.path.join(ROOT, 'look-viewer.html'), 'w', encoding='utf-8', newline='\n').write(out)
print('look-viewer.html', len(out))
