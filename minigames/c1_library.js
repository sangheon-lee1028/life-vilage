/* ===== 🔤 한밤의 도서관 (중학교 → 고등학교 공통 미니게임) =====
 * 3D 게임. 영어 단어장을 두고 와서 밤에 몰래 도서관에 들어갔다. 흩어진 알파벳 카드를 순서대로 모아 단어 5개를 완성한다.
 * W A S D : 걷기 / K : 카드 줍기
 * 방해: 사서 선생님이 가끔 돌아본다. 그때 움직이거나 줍다가 보이면 들킨다. 책장 뒤(파란 그늘)에 있으면 안 보인다.
 * 시간 제한 없음. 실수 = 들킴 · 순서가 틀린 카드. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgLib{position:absolute;inset:0;background:#0c1024;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgLib canvas{display:block;width:100%;height:100%}
#mgLib .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgLib .word{position:absolute;left:14px;top:52px;max-width:60%;background:rgba(8,12,30,.82);border-radius:16px;padding:8px 20px 10px;text-align:center;pointer-events:none}
#mgLib .word small{display:block;font-size:18px;color:#ffd447}
#mgLib .word b{display:inline-block;width:30px;margin:4px 3px 0;border-bottom:3px solid #fff8;font-weight:400;font-size:30px;line-height:1.2}
#mgLib .word b.ok{color:#8affc8;border-color:#8affc8}#mgLib .word b.hint{color:#fff6}
#mgLib .state{position:absolute;right:14px;top:52px;border-radius:999px;padding:5px 14px;background:rgba(8,12,30,.82);font-size:17px;pointer-events:none}
#mgLib .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(8,12,30,.8);text-align:center;font-size:16px;pointer-events:none}
#mgLib .msg{position:absolute;left:0;right:0;top:26%;text-align:center;font-size:32px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}
#mgLib .msg.on{opacity:1}
#mgLib .red{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 30px rgba(255,50,40,.55);opacity:0;transition:opacity .25s}
#mgLib .ov{position:absolute;inset:0;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgLib .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgLib .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgLib .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgLib .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

const WORDS=[['HOPE','희망'],['BOOK','책'],['DREAM','꿈'],['LIGHT','빛'],['STUDY','공부하다'],['SMILE','미소'],['BRAVE','용감한'],['NIGHT','밤'],['SCHOOL','학교'],['FRIEND','친구'],['FUTURE','미래'],['ANSWER','정답']];
/* 책장 [가운데 x, 가운데 z, 가로, 세로] */
const SHELVES=[[-5.6,-1.8,2.8,.7],[5.6,-1.8,2.8,.7],[0,-.4,2.8,.7],[-3.6,1.9,2.4,.7],[3.6,1.9,2.4,.7],[-6.8,3.6,1.8,.7],[6.8,3.6,1.8,.7],[0,3.5,2.0,.7]];
const L={x:0,z:-4.9},START={x:0,z:5.4},ROOM={x:8.6,z0:-3.2,z1:5.8};
/* 눈(L)에서 점까지 가는 선이 책장에 걸리면 안 보인다 */
function cut(x0,z0,x1,z1,s){const [cx,cz,w,d]=s;let a=0,b=1;const dx=x1-x0,dz=z1-z0;
  for(const [p,q] of[[-dx,x0-(cx-w/2)],[dx,cx+w/2-x0],[-dz,z0-(cz-d/2)],[dz,cz+d/2-z0]]){if(p===0){if(q<0)return false}else{const r=q/p;if(p<0){if(r>a)a=r}else if(r<b)b=r}}
  return a<=b}
const hiddenAt=(x,z)=>SHELVES.some(s=>cut(L.x,L.z,x,z,s));

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgLibCss')){const s=document.createElement('style');s.id='mgLibCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgLib';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0c1024);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  const hemi=new THREE.HemisphereLight(0x9ab0ff,0x2a2038,.75);scene.add(hemi);
  const moon=new THREE.DirectionalLight(0xbcd0ff,.45);moon.position.set(-6,14,6);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);
  Object.assign(moon.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(moon);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};

  /* ---- 도서관 ---- */
  BX(20,.2,14,0x6a4a34,0,-.1,0);
  for(let z=-6.5;z<7;z+=1)BX(20,.012,.04,0x533a28,0,.006,z);
  BX(5,.02,8,0x7a2a3a,0,.012,1.6);
  BX(20,5,.3,0x34406a,0,2.4,-6.6);BX(.3,5,14,0x2c3658,-10,2.4,0);BX(.3,5,14,0x2c3658,10,2.4,0);
  /* 달이 보이는 창 */
  for(const x of[-6,6]){BX(2.8,2.8,.1,0xd8d0c0,x,2.8,-6.42);BX(2.5,2.5,.06,MB(0x1a2a5a),x,2.8,-6.36);const m=new THREE.Mesh(new THREE.CircleGeometry(.45,24),MB(0xfff2b8));m.position.set(x+.5,3.3,-6.31);scene.add(m);BX(.08,2.5,.06,0xd8d0c0,x,2.8,-6.3)}
  const bookCol=[0xd86a5a,0x5a9ad8,0xe8c050,0x6ab87a,0xa87ac8,0xe8e0d0];
  const books=(x,y,z,w,face)=>{for(let bx=-w/2+.14;bx<w/2-.1;bx+=.19){const h=rnd(.36,.52);BX(.15,h,.1,bookCol[Math.floor(Math.random()*6)],x+bx,y+h/2,z+face*.05)}};
  for(const x of[-2.7,2.7]){BX(2.6,3.4,.5,0x5a3a26,x,1.7,-6.2);for(const y of[.3,1.2,2.1])books(x,y,-5.93,2.4,1)}
  /* 책장 (앞뒤에 책) */
  SHELVES.forEach(([x,z,w,d])=>{BX(w,1.7,d-.16,0x6a4228,x,.85,z);BX(w+.1,.12,d,0x8a5a36,x,1.76,z);BX(.1,1.7,d,0x8a5a36,x-w/2,.85,z);BX(.1,1.7,d,0x8a5a36,x+w/2,.85,z);
    for(const f of[-1,1]){BX(w,.08,.1,0x8a5a36,x,.86,z+f*.29);books(x,.1,z+f*.27,w,f);books(x,.92,z+f*.27,w,f)}});
  /* 사서 책상과 스탠드 */
  BX(3.4,.14,1.1,0x8a5a36,0,.98,-3.95);BX(3.2,.9,.9,0x5a3a26,0,.45,-3.95);
  CY(.18,.22,.08,0x2a6a4a,-1.2,1.1,-3.95);CY(.035,.035,.55,0xc8a040,-1.2,1.38,-3.95);CY(.16,.3,.26,MB(0x8affc0),-1.2,1.72,-3.95);
  for(let i=0;i<3;i++)BX(.7-i*.06,.14,.5,bookCol[i],1.1,1.12+i*.14,-3.95);
  const lamp=new THREE.PointLight(0xffd890,.7,6);lamp.position.set(-1.2,2,-3.6);scene.add(lamp);

  /* 숨을 수 있는 곳: 사서 눈에서 책장 뒤로 생기는 그늘 */
  SHELVES.forEach(([cx,cz,w,d])=>{const cs=[[cx-w/2,cz-d/2],[cx+w/2,cz-d/2],[cx+w/2,cz+d/2],[cx-w/2,cz+d/2]];const ang=c=>Math.atan2(c[0]-L.x,c[1]-L.z);
    const lo=cs.reduce((a,c)=>ang(c)<ang(a)?c:a),hi=cs.reduce((a,c)=>ang(c)>ang(a)?c:a);
    const far=c=>{let k=(ROOM.z1+.4-L.z)/(c[1]-L.z);const x=L.x+(c[0]-L.x)*k;if(Math.abs(x)>9.8)k=(Math.sign(x)*9.8-L.x)/(c[0]-L.x);return[L.x+(c[0]-L.x)*k,L.z+(c[1]-L.z)*k]};
    const pts=[lo,far(lo),far(hi),hi];
    const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-p[1])));const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),MB(0x2a6aff,{transparent:true,opacity:.2,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.03;scene.add(m)});

  /* 옆벽 책장 · 초상화 · 바닥 별자리 융단 · 지구본과 사다리 · 책 더미 */
  {const wood=0x4a2e1e,trim=0x8a5a36;
    for(const s of[-1,1]){for(const z of[-3.6,.4,4.4]){BX(.4,3,2.6,wood,s*9.65,1.5,z);for(const y of[.35,1.25,2.15]){BX(.5,.08,2.7,trim,s*9.55,y-.05,z);for(let bz=-1.15;bz<1.15;bz+=.2){const h=rnd(.4,.56);BX(.14,h,.15,bookCol[Math.floor(Math.random()*6)],s*9.4,y+h/2,z+bz)}}BX(.52,.14,2.75,trim,s*9.55,3.05,z)}}
    const star=tex(512,800,g=>{g.fillStyle='#5a1e34';g.fillRect(0,0,512,800);g.strokeStyle='#d8b060';g.lineWidth=12;g.strokeRect(14,14,484,772);g.lineWidth=3;g.strokeRect(36,36,440,728);const P=[[120,140],[200,220],[330,180],[400,290],[290,360],[150,430],[230,540],[380,500],[320,660],[140,640]];g.strokeStyle='rgba(216,176,96,.6)';g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.fillStyle='#ffe2a0';P.forEach(([x,y],i)=>{g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?5:14+(i%3)*4;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()})});
    {const r=new THREE.Mesh(new THREE.PlaneGeometry(5,8),new THREE.MeshLambertMaterial({map:star}));r.rotation.x=-Math.PI/2;r.position.set(0,.028,1.6);r.receiveShadow=true;scene.add(r)}
    const port=k=>tex(96,120,g=>{g.fillStyle='#c8a050';g.fillRect(0,0,96,120);g.fillStyle=['#2a3a2a','#3a2a3a'][k];g.fillRect(8,8,80,104);g.fillStyle='#e8c4a0';g.beginPath();g.arc(48,50,18,0,7);g.fill();g.fillStyle='#14101a';g.fillRect(24,70,48,42);g.fillStyle=['#e8e4d8','#3a2a1a'][k];g.beginPath();g.arc(48,43,20,Math.PI,0);g.fill()});
    [[-8.6,0],[8.6,1]].forEach(([x,k])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.4),new THREE.MeshLambertMaterial({map:port(k)}));p.position.set(x,2.9,-6.42);scene.add(p)});
    CY(.2,.26,.1,0xc8a040,.2,1.1,-3.95);CY(.03,.03,.3,0xc8a040,.2,1.28,-3.95);{const e=new THREE.Mesh(new THREE.SphereGeometry(.3,16,12),M(0x3a7ac8));e.position.set(.2,1.62,-3.95);scene.add(e);const t=new THREE.Mesh(new THREE.TorusGeometry(.36,.025,6,24),M(0xd8a840));t.position.copy(e.position);t.rotation.z=.4;scene.add(t)}
    for(const x of[-4.6,-3.9]){const r=BX(.1,3.6,.1,trim,x,1.75,-6.1);r.rotation.x=.08}for(let y=.4;y<3.4;y+=.45)BX(.7,.07,.09,trim,-4.25,y,-6.1+(1.75-y)*.08);
    for(const [x,z,n] of[[-8.9,-5.7,5],[8.9,-5.7,4],[-8.9,6.2,3],[8.9,6.2,5]])for(let i=0;i<n;i++)BX(.8,.16,.6,bookCol[(i+n)%6],x,.08+i*.17,z).rotation.y=(i%3-1)*.22}

  /* ---- 사람 ---- */
  const person=(o,H,col)=>{let p=null;try{p=W3.person(o)}catch(e){}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,col,0,.65,0,g);BX(.42,.42,.42,0xffdcc0,0,1.35,0,g);p={g}}
    else{const hb=new THREE.Box3().setFromObject(p.g),h=Math.max(1,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(H/h)}
    scene.add(p.g);return p};
  const me=person({noProp:true,male:ctx.male!==false,age:16,look:ctx.look,outfit:Object.assign({},SS.outfit||{})},2.0,0x2a3a6a);
  const lib=person({noProp:true,male:true,age:52,outfit:{top:0xe8e0d0,jacket:0x6a3a5a,bottom:0x2a2a34}},2.9,0x6a3a5a);
  lib.g.position.set(L.x,0,L.z);
  const P={x:START.x,z:START.z,yaw:Math.PI,safe:0,stun:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.44,4),MB(0xffd447));aim.rotation.x=Math.PI;aim.renderOrder=6;aim.material.depthTest=false;aim.visible=false;scene.add(aim);
  /* 머리 위 ? ! */
  const markC=document.createElement('canvas');markC.width=markC.height=128;const markT=new THREE.CanvasTexture(markC);
  const mark=new THREE.Sprite(new THREE.SpriteMaterial({map:markT,depthTest:false}));mark.scale.set(1.3,1.3,1);mark.position.set(L.x,3.8,L.z);mark.renderOrder=8;scene.add(mark);
  const setMark=(s,col)=>{const g=markC.getContext('2d');g.clearRect(0,0,128,128);g.fillStyle=col;g.beginPath();g.arc(64,64,56,0,7);g.fill();g.fillStyle='#1a1020';g.font="900 76px 'Noto Sans KR',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,64,70);markT.needsUpdate=true};
  /* 손전등 빛 */
  const beam=new THREE.Mesh(new THREE.CircleGeometry(15,40,Math.PI*1.16,Math.PI*.68),MB(0xffe27a,{transparent:true,opacity:.14,depthWrite:false}));beam.rotation.x=-Math.PI/2;beam.position.set(L.x,.045,L.z);beam.visible=false;scene.add(beam);

  /* ---- 알파벳 카드 ---- */
  let cards=[];
  const freeSpots=()=>{const out=[];for(let x=-8;x<=8;x+=1.6)for(let z=-2.8;z<=5;z+=1.3){if(SHELVES.some(([cx,cz,w,d])=>Math.abs(x-cx)<w/2+.55&&Math.abs(z-cz)<d/2+.55))continue;if(Math.hypot(x-START.x,z-START.z)<1.8)continue;out.push([x,z])}return out};
  function makeCard(ch,x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    BX(.62,.14,.78,bookCol[Math.floor(Math.random()*5)],0,.09,0,g);BX(.56,.08,.72,0xfff6e0,0,.18,0,g);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(128,128,c=>{c.fillStyle='#fff6e0';c.strokeStyle='#e8a828';c.lineWidth=10;c.beginPath();c.rect(10,10,108,108);c.fill();c.stroke();c.fillStyle='#232048';c.font="900 84px 'Noto Sans KR','Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(ch,64,70)}),depthTest:false}));
    sp.scale.set(.8,.8,1);sp.position.y=.85;sp.renderOrder=5;g.add(sp);return{ch,g,sp,x,z}}
  const clearCards=()=>{cards.forEach(c=>scene.remove(c.g));cards=[]};
  function scatter(word){clearCards();const chars=word.split(''),abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(c=>!chars.includes(c));
    shuffle(abc).slice(0,3).forEach(c=>chars.push(c));
    const spots=shuffle(freeSpots()),used=[];
    chars.forEach(ch=>{const i=spots.findIndex(s=>used.every(u=>Math.hypot(u[0]-s[0],u[1]-s[1])>1.7));const s=i>=0?spots.splice(i,1)[0]:spots.pop();used.push(s);cards.push(makeCard(ch,s[0],s[1]))})}

  /* ---- 화면 글자 ---- */
  const el=(cls)=>{const d=document.createElement('div');d.className=cls;wrap.appendChild(d);return d};
  const red=el('red'),hud=el('hud'),wordEl=el('word'),stEl=el('state'),legend=el('legend'),msg=el('msg');
  legend.textContent='W A S D 걷기 · K 카드 줍기 · 사서가 돌아보면 멈추거나 파란 그늘에 숨기';
  let msgT=0;const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.8};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 진행 ---- */
  const list=shuffle(WORDS.slice()).slice(0,5).sort((a,b)=>a[0].length-b[0].length);
  let wi=0,got=0,hint=false,fails=0,state='ready',wait=0,t=0,raf=0,last=performance.now(),done=false,result=null;
  const G={st:'read',t:4};   /* 사서: read(등 돌림) → warn(?) → look(!) */
  function draw(){
    const [w,ko]=list[Math.min(wi,list.length-1)];
    hud.innerHTML=`<span>📚 단어 ${Math.min(wi+1,list.length)} / ${list.length}</span><span>🤫 실수 ${fails}</span>`;
    wordEl.innerHTML=`<small>${ko}</small>`+w.split('').map((c,i)=>i<got?`<b class="ok">${c}</b>`:i===got&&hint?`<b class="hint">${c}</b>`:'<b>&nbsp;</b>').join('')}
  function nextWord(){got=0;hint=false;scatter(list[wi][0]);draw()}
  function setG(st,sec){G.st=st;G.t=sec;beam.visible=st==='look';mark.visible=st!=='read';red.style.opacity=st==='look'?1:0;if(st==='warn')setMark('?','#ffd447');if(st==='look')setMark('!','#ff5a4a')}
  const readTime=()=>rnd(3.6,6)-wi*.3;
  function caught(){fails++;say('🔦 "거기 누구야!" 들켰다!',2.2);P.x=START.x;P.z=START.z;P.stun=1.2;P.yaw=Math.PI;setG('read',readTime()+1);draw()}
  const near=()=>{let best=null,bd=1.15;cards.forEach(c=>{const d=Math.hypot(P.x-c.x,P.z-c.z);if(d<bd){bd=d;best=c}});return best};
  function act(){
    if(state!=='play'||P.stun>0)return;
    const c=near();if(!c)return;
    if(G.st==='look'&&!hiddenAt(P.x,P.z)){caught();return}
    const word=list[wi][0];
    if(c.ch!==word[got]){fails++;hint=true;say('바스락! 지금 필요한 글자가 아니야',1.8);if(G.st==='read')setG('warn',1.1);draw();return}
    scene.remove(c.g);cards.splice(cards.indexOf(c),1);got++;hint=false;draw();
    if(got>=word.length){state='good';wait=2.2;setG('read',99);say(`⭕ ${word} = ${list[wi][1]}`,2.1)}}
  function finish(){
    state='over';setG('read',999);clearCards();
    const g=gradeOf(fails);result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>📚 단어장 완성!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 번도 안 들키고 완벽했다. '}${list.map(w=>w[0]+' '+w[1]).join(' · ')}</p>`,'계속하기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.3?66:48;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  const blocked=(x,z)=>SHELVES.some(([cx,cz,w,d])=>Math.abs(x-cx)<w/2+.3&&Math.abs(z-cz)<d/2+.25);
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;if(P.stun>0)P.stun-=dt;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;const nx=clamp(P.x+ix*4.8*dt,-ROOM.x,ROOM.x),nz=clamp(P.z+iz*4.8*dt,ROOM.z0,ROOM.z1);if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;P.yaw=Math.atan2(ix,iz)}
    }
    const hid=hiddenAt(P.x,P.z);
    if(state==='play'){
      G.t-=dt;
      if(G.st==='read'){if(G.t<=0)setG('warn',1.1)}
      else if(G.st==='warn'){if(G.t<=0)setG('look',rnd(1.8,3))}
      else{if(moving&&!hid)caught();else if(G.t<=0)setG('read',readTime())}
    }
    stEl.textContent=hid?'🌑 숨음':'👀 보이는 곳';stEl.style.color=hid?'#8affc8':'#ffd447';
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;
    if(W3.pose&&me.g.children.length)try{W3.pose(me,moving?'walk':'idle',t)}catch(e){}
    /* 사서: 책을 정리할 땐 등을 보이고, 돌아볼 땐 앞을 본다 */
    const want=G.st==='look'?0:G.st==='warn'?Math.PI*.55:Math.PI;lib.g.rotation.y+=(want-lib.g.rotation.y)*Math.min(1,dt*9);
    if(W3.pose&&lib.g.children.length)try{W3.pose(lib,'idle',t)}catch(e){}
    ring.position.set(P.x,.06,P.z);
    cards.forEach((c,i)=>{c.sp.position.y=.85+Math.sin(t*2.4+i)*.07});
    const c=state==='play'?near():null;aim.visible=!!c;if(c)aim.position.set(c.x,1.62+Math.sin(t*7)*.1,c.z);
    if(state==='good'){wait-=dt;if(wait<=0){wi++;if(wi>=list.length)finish();else{state='play';setG('read',readTime());nextWord()}}}
    const cx=P.x*.18;cam.position.set(cx,14.4,11.4);cam.lookAt(cx,0,-.6);
  }
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[한밤의 도서관]',e);end(null);return}raf=requestAnimationFrame(loop)}
  lib.g.rotation.y=Math.PI;setG('read',5);nextWord();
  overlay(`<h2>🔤 한밤의 도서관</h2><p>영어 단어장을 두고 왔다. 밤에 몰래 들어간 도서관에 알파벳 카드가 흩어져 있다.<br>뜻을 보고, 단어의 글자를 앞에서부터 순서대로 주워라.</p><p>W A S D 걷기 · K 카드 줍기<br>사서 선생님이 돌아보면 멈춰라. 책장 뒤 파란 그늘에서는 움직여도 안 보인다!</p>`,'시작하기',()=>{state='play'});
  window.__libDbg={P,G,keys,act,step,setG,hiddenAt,get state(){return state},get fails(){return fails},get got(){return got},get wi(){return wi},get word(){return list[Math.min(wi,4)][0]},get cards(){return cards},SHELVES};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c1_library={title:'한밤의 도서관',run};
})();
