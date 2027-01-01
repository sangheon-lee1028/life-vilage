/* ===== 🏛️ 살아난 역사관 (중학교 → 고등학교 공통 미니게임) =====
 * 3D 게임. 한국사 현장학습 날, 밤이 되자 유물들에 다리가 돋아 달아난다. 쫓아가 붙잡아 맞는 시대 받침대에 올려놓는다.
 * W A S D : 걷기 / K : 유물 붙잡기 · 받침대에 올리기 · 내려놓기
 * 유물은 다가가면 도망치다가 지치면 잠깐 쉰다. 방해: 돌짐승 해태가 빨간 줄을 따라 돌진한다.
 * 시간 제한 없음. 실수 = 틀린 받침대 · 해태에 부딪힘. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgMus{position:absolute;inset:0;background:#1a1420;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgMus canvas{display:block;width:100%;height:100%}
#mgMus .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgMus .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgMus .msg{position:absolute;left:0;right:0;top:12%;text-align:center;font-size:30px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}
#mgMus .msg.on{opacity:1}
#mgMus .ov{position:absolute;inset:0;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgMus .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgMus .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgMus .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgMus .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

const ERAS=['고조선','삼국','통일신라','고려','조선'];
/* [이름, 시대 번호, 모양] — 전시실 두 곳, 한 곳에 시대마다 하나씩 */
const ROUNDS=[[['고인돌',0,'dolmen'],['첨성대',1,'star'],['석가탑',2,'pagoda'],['고려청자',3,'celadon'],['훈민정음',4,'book']],
  [['비파형 동검',0,'sword'],['금동대향로',1,'incense'],['성덕대왕신종',2,'bell'],['팔만대장경',3,'woodblock'],['거북선',4,'ship']]];
const STANDS=[-6.4,-3.2,0,3.2,6.4],SZ=-4.3;
const PILLARS=[[-4.6,0],[4.6,0],[-4.6,3.2],[4.6,3.2]];
const ROOM={x:8.6,z0:-3.3,z1:5.6};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMusCss')){const s=document.createElement('style');s.id='mgMusCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgMus';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a1420);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xfff2e0,0x503c48,.8));
  const sun=new THREE.DirectionalLight(0xfff0d8,.55);sun.position.set(-5,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const label=(s,x,y,z,par,bg,fg,wd)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(320,72,g=>{g.fillStyle=bg||'rgba(255,255,255,.94)';g.fillRect(6,8,308,56);g.fillStyle=fg||'#2a1a2a';g.font="900 34px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,160,38)}),depthTest:false}));const w=wd||1.8;sp.scale.set(w,w*.225,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);return sp};

  /* ---- 전시실 ---- */
  BX(20,.2,14,0xb89a78,0,-.1,0);
  for(let i=-9;i<=9;i+=2)for(let j=-6;j<=6;j+=2)if((i+j+15)%4===0)BX(1.96,.02,1.96,0xa88866,i,.004,j);
  BX(20,5,.3,0x7a3a44,0,2.4,-6.3);BX(.3,5,13,0x683240,-10,2.4,.2);BX(.3,5,13,0x683240,10,2.4,.2);
  BX(16.4,.02,1.5,0x8a2a34,0,.012,-2.9);
  label('우리 역사관',0,3.9,-6,null,'#f0d890','#4a2a14',4.6);
  for(const x of[-6.8,6.8]){BX(2.2,1.7,.1,0xd8a840,x,2.5,-6.1);BX(1.9,1.4,.06,0xf0e4c8,x,2.5,-6.04);BX(1.3,.12,.04,0x4a6a4a,x,2.3,-5.99);const h=new THREE.Mesh(new THREE.ConeGeometry(.55,.8,3),M(0x6a8a6a));h.position.set(x-.2,2.65,-5.99);h.scale.z=.1;scene.add(h)}
  /* 시대 받침대 */
  STANDS.forEach((x,i)=>{BX(2.1,.14,1.3,0xf0e4c8,x,.93,SZ);BX(1.8,.86,1.05,0x5a3a2a,x,.43,SZ);BX(2.3,.1,1.5,0x3a2418,x,.05,SZ);
    label(ERAS[i],x,.55,SZ+.75,null,'#f0d890','#4a2a14',2.5);if(i<4){const a=new THREE.Mesh(new THREE.ConeGeometry(.18,.4,3),MB(0xf0d890));a.rotation.z=-Math.PI/2;a.position.set(x+1.6,.06,SZ+.2);scene.add(a)}});
  PILLARS.forEach(([x,z])=>{BX(1.1,.2,1.1,0xd8cbb0,x,.1,z);CY(.34,.4,1.3,0xe8dcc0,x,.85,z);BX(.9,.2,.9,0xd8cbb0,x,1.6,z)});

  /* 족자 · 걸개 천 · 벽등 · 융단 테두리 · 옆벽 장식장 · 단청 띠 */
  {const pl=(w,h,map,x,y,z,ry)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map}));p.position.set(x,y,z);p.rotation.y=ry||0;scene.add(p)};
    const scroll=k=>tex(128,256,g=>{g.fillStyle='#6a3a2a';g.fillRect(0,0,128,256);g.fillStyle='#f0e4c8';g.fillRect(12,24,104,208);if(k===0){g.fillStyle='#3a4a4a';for(const [x,y,s] of[[40,150,34],[84,130,46]]){g.beginPath();g.moveTo(x-s,y+50);g.lineTo(x,y-s);g.lineTo(x+s,y+50);g.fill()}g.fillStyle='#c83a2a';g.beginPath();g.arc(90,64,16,0,7);g.fill()}else if(k===1){g.strokeStyle='#2a1a10';g.lineWidth=7;g.beginPath();g.moveTo(34,220);g.quadraticCurveTo(70,150,56,80);g.stroke();for(let i=0;i<14;i++){g.fillStyle=i%3?'#e0708a':'#c83a4a';g.beginPath();g.arc(36+(i*23)%60,60+(i*37)%90,8,0,7);g.fill()}}else{g.fillStyle='#1a140c';g.font='900 44px serif';g.textAlign='center';['溫','故','知','新'].forEach((t,i)=>g.fillText(t,64,72+i*46))}g.fillStyle='#3a2418';g.fillRect(4,10,120,12);g.fillRect(4,234,120,12)});
    for(const s of[-1,1])[-4,0,4].forEach((z,i)=>pl(1.4,2.8,scroll((i+(s>0?1:0))%3),s*9.83,2.5,z,-s*Math.PI/2));
    const ban=tex(96,240,g=>{g.fillStyle='#1a4a4a';g.beginPath();g.moveTo(0,0);g.lineTo(96,0);g.lineTo(96,210);g.lineTo(48,240);g.lineTo(0,210);g.fill();g.strokeStyle='#e8c060';g.lineWidth=6;g.strokeRect(8,8,80,190);g.fillStyle='#f0d890';g.font="900 40px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';['역','사','관'].forEach((t,i)=>g.fillText(t,48,62+i*54))});
    for(const x of[-4.2,4.2]){const p=new THREE.Mesh(new THREE.PlaneGeometry(1,2.5),new THREE.MeshLambertMaterial({map:ban,transparent:true}));p.position.set(x,3.1,-6.12);scene.add(p)}
    for(const x of[-8.7,-2.9,2.9,8.7]){BX(.22,.34,.2,0xd8a840,x,3.2,-6.08);SP(.17,MB(0xffe8a8),x,3.48,-6.02)}
    for(let x=-9.6,i=0;x<=9.6;x+=.6,i++)BX(.5,.22,.06,[0x2a7a6a,0xc8402a,0xe8b030,0x2a5a9a][i%4],x,4.75,-6.12);
    for(const s of[-1,1])for(let z=-5.8,i=0;z<=6.4;z+=.6,i++)BX(.06,.22,.5,[0x2a7a6a,0xc8402a,0xe8b030,0x2a5a9a][i%4],s*9.82,4.75,z);
    for(const z of[-3.72,-2.08])BX(16.4,.026,.12,0xd8a840,0,.016,z);
    for(const s of[-1,1]){BX(.8,.8,2.2,0x5a3a2a,s*9.35,.4,6);BX(.86,.08,2.26,0xf0e4c8,s*9.35,.84,6);for(const dz of[-.6,.5]){CY(.16,.28,.4,0x7ab0a0,s*9.35,1.08,6+dz);CY(.24,.14,.22,0x7ab0a0,s*9.35,1.38,6+dz);CY(.18,.18,.05,0x5a8a7a,s*9.35,1.5,6+dz)}}}

  /* ---- 유물 모양 (바닥이 y=0) ---- */
  const lathe=(pts,col,par)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),24),M(col,{side:THREE.DoubleSide}));m.castShadow=true;par.add(m);return m};
  const SHAPE={
    dolmen(g){BX(.24,.55,.6,0x8a8a86,-.3,.275,0,g);BX(.24,.55,.6,0x8a8a86,.3,.275,0,g);BX(1.15,.24,.85,0x9c9c96,0,.67,0,g).rotation.z=.04;return .55},
    star(g){lathe([[.02,0],[.46,0],[.4,.25],[.29,.55],[.27,.8],[.3,.98],[.02,.98]],0xc8b898,g);BX(.66,.08,.66,0xa89878,0,1.03,0,g);BX(.52,.1,.52,0xc8b898,0,1.12,0,g);BX(.16,.16,.02,0x3a2a20,0,.62,.3,g);return .55},
    pagoda(g){BX(.8,.2,.8,0xb0aca0,0,.1,0,g);[[.5,.3,.2],[.4,.22,.55],[.32,.18,.83]].forEach(([w,h,y])=>{BX(w,h,w,0xc4c0b4,0,y+h/2,0,g);BX(w+.28,.08,w+.28,0x8a867a,0,y+h+.03,0,g)});CY(.03,.03,.3,0x8a867a,0,1.28,0,g);return .55},
    celadon(g){lathe([[.02,0],[.22,0],[.3,.12],[.46,.5],[.4,.78],[.2,.92],[.14,1.0],[.24,1.12],[.02,1.1]],0x7cbfa4,g);[[.2,.55],[-.22,.4]].forEach(([x,y])=>SP(.06,0xe8f4ec,x,y,.4,g));return .5},
    book(g){BX(.86,1.0,.22,0x8a3a2a,0,.5,0,g);BX(.76,.9,.02,0xf4ead0,0,.5,.12,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(.72,.86),new THREE.MeshBasicMaterial({map:tex(144,172,c=>{c.fillStyle='#f4ead0';c.fillRect(0,0,144,172);c.fillStyle='#2a1a14';c.font="900 40px 'Noto Sans KR','Malgun Gothic',sans-serif";c.textAlign='center';['훈','민','정','음'].forEach((s,i)=>c.fillText(s,100,42+i*38));c.fillText('ㄱㄴ',44,90)})}));p.position.set(0,.5,.135);g.add(p);return .6},
    sword(g){BX(.5,.18,.3,0x6a4a34,0,.09,0,g);const s=new THREE.Shape();[[0,0],[.1,0],[.1,.18],[.27,.42],[.12,.62],[.2,.82],[0,1.2],[-.2,.82],[-.12,.62],[-.27,.42],[-.1,.18],[-.1,0]].forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.09,bevelEnabled:false}),M(0x7a9a6a));m.position.set(0,.16,-.045);m.castShadow=true;g.add(m);BX(.04,1.0,.11,0x5a7a50,0,.66,0,g);return .5},
    incense(g){CY(.36,.42,.12,0xd8a830,0,.06,0,g);CY(.08,.14,.34,0xc89820,0,.29,0,g);lathe([[.02,.44],[.3,.48],[.42,.68],[.38,.72],[.3,.92],[.16,1.08],[.02,1.14]],0xe8bc40,g);SP(.09,0xf8d860,0,1.22,0,g);const w=new THREE.Mesh(new THREE.ConeGeometry(.09,.26,6),M(0xf8d860));w.position.set(0,1.38,0);g.add(w);return .55},
    bell(g){lathe([[.02,.02],[.5,0],[.46,.2],[.42,.6],[.34,.92],[.2,1.04],[.02,1.06]],0x5a7a6a,g);for(const y of[.16,.78]){const r=new THREE.Mesh(new THREE.TorusGeometry(y<.5?.475:.385,.035,8,28),M(0x8aaa90));r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)}const h=new THREE.Mesh(new THREE.TorusGeometry(.13,.05,8,16,Math.PI),M(0x8aaa90));h.position.y=1.05;g.add(h);SP(.09,0xc8b060,0,.42,.42,g);return .55},
    woodblock(g){BX(1.15,.66,.14,0x9a6a3a,0,.4,0,g);for(const s of[-1,1])BX(.14,.82,.2,0x5a3a20,s*.62,.41,0,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.58),new THREE.MeshBasicMaterial({map:tex(256,144,c=>{c.fillStyle='#b98a50';c.fillRect(0,0,256,144);c.fillStyle='#3a2410';c.font="700 22px serif";const h='般若波羅蜜多心經觀自在菩薩';for(let x=0;x<10;x++)for(let y=0;y<5;y++)c.fillText(h[(x*5+y)%h.length],10+x*24,28+y*26)})}));p.position.set(0,.4,.075);g.add(p);return .55},
    ship(body){
      const g=new THREE.Group();g.rotation.y=-.62;g.scale.setScalar(1.32);body.add(g);
      const WD=0x8a5a2e,DK=0x4a2e18,RD=0xa83a2a,IR=0x3a4a40,IR2=0x56685a;
      const ex=(pts,dep,col,y)=>{const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:false}),M(col));m.position.set(0,y||0,-dep/2);m.castShadow=true;g.add(m);return m};
      /* 배 밑판: 앞뒤가 들린 모양 */
      ex([[-.52,0],[.5,0],[.74,.26],[-.72,.26]],.5,WD);
      for(const y of[.08,.17])BX(1.2,.018,.52,DK,0,y,0,g);
      /* 갑판 난간과 방패판 · 총구멍 */
      BX(1.48,.07,.62,DK,0,.29,0,g);BX(1.36,.17,.58,RD,0,.41,0,g);BX(1.42,.04,.62,0xd8a840,0,.51,0,g);
      for(let i=-3;i<=3;i++)for(const s of[-1,1]){BX(.09,.09,.02,0x1a100a,i*.18,.41,s*.295,g);BX(.02,.17,.02,0xd8a840,i*.18+.09,.41,s*.293,g)}
      /* 노 */
      for(let i=-2;i<=2;i++)for(const s of[-1,1]){const o=new THREE.Group();o.position.set(i*.22,.24,s*.27);o.rotation.x=-s*.95;g.add(o);BX(.035,.035,.36,0xd0a060,0,0,s*.18,o);BX(.1,.02,.14,0xd0a060,0,0,s*.4,o)}
      /* 둥근 등판 + 육각 무늬 + 쇠못 */
      const dome=new THREE.Mesh(new THREE.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({map:tex(512,256,c=>{c.fillStyle='#3d5244';c.fillRect(0,0,512,256);c.strokeStyle='#a8b890';c.lineWidth=3;const r=22,h=r*Math.sqrt(3);for(let x=0,n=0;x<540;x+=r*1.5,n++)for(let y=(n%2)*h/2;y<280;y+=h){c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;c[k?'lineTo':'moveTo'](x+r*Math.cos(a),y+r*Math.sin(a))}c.closePath();c.stroke()}})}));
      dome.scale.set(.68,.36,.3);dome.position.y=.52;dome.castShadow=true;g.add(dome);
      for(let i=-3;i<=3;i++)for(let k=-2;k<=2;k++){const x=i*.16,z=k*.1,q=1-(x/.68)**2-(z/.3)**2;if(q<=.05)continue;const y=.52+.36*Math.sqrt(q);
        const sp=new THREE.Mesh(new THREE.ConeGeometry(.024,.11,6),M(0xe8e4d0));const n=new THREE.Vector3(x/.4624,(y-.52)/.1296,z/.09).normalize();sp.position.set(x,y,z).addScaledVector(n,.045);sp.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),n);g.add(sp)}
      BX(1.2,.03,.05,IR2,0,.875,0,g).visible=false;
      /* 용머리: 솟은 목 · 뿔 · 갈기 · 벌린 입 · 수염 · 연기 */
      const limb=(a,b,r1,r2,col)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),10),M(col));m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;g.add(m);SP(r2,col,...b,g)};
      limb([.66,.42,0],[.86,.58,0],.14,.115,0x3f8a5a);limb([.86,.58,0],[.92,.8,0],.115,.1,0x3f8a5a);
      for(let k=0;k<4;k++)SP(.06-k*.006,0xd8a840,.66+k*.055,.56+k*.085,0,g);
      SP(.155,0x4aa06a,.98,.86,0,g);
      BX(.27,.085,.21,0x4aa06a,1.14,.86,0,g);BX(.22,.05,.17,0x3f8a5a,1.11,.72,0,g).rotation.z=-.22;
      BX(.18,.04,.15,0xc82a22,1.1,.775,0,g);
      for(const s of[-1,1]){SP(.028,0x1a2a1a,1.27,.9,s*.05,g);
        for(const x of[1.13,1.23]){const f=new THREE.Mesh(new THREE.ConeGeometry(.018,.07,5),M(0xffffff));f.position.set(x,.8,s*.08);f.rotation.z=Math.PI;g.add(f)}
        limb([.96,.97,s*.08],[.84,1.14,s*.12],.035,.018,0xf0d890);limb([.88,1.08,s*.11],[.9,1.18,s*.16],.022,.01,0xf0d890);
        limb([1.24,.86,s*.1],[1.3,.7,s*.22],.012,.006,0xf0d890)}
      for(const [x,y,z,r] of[[1.38,.77,0,.055],[1.48,.82,.04,.075],[1.58,.9,-.02,.095]]){const m=SP(r,new THREE.MeshLambertMaterial({color:0xf0f0f0,transparent:true,opacity:.6}),x,y,z,g);m.castShadow=false}
      /* 꼬리와 깃발 */
      limb([-.66,.4,0],[-.88,.56,0],.1,.06,IR);limb([-.88,.56,0],[-.82,.74,0],.06,.02,IR);
      for(const [x,col] of[[-.34,0xd83a2a],[.1,0xe8c040]]){BX(.02,.42,.02,DK,x,1.04,0,g);BX(.2,.13,.012,col,x-.11,1.17,0,g);BX(.2,.025,.014,0xffffff,x-.11,1.1,0,g)}
      /* 살아난 유물의 눈은 용머리에 */
      body.userData.eyes=[-1,1].map(s=>{const v=new THREE.Vector3(1.05,.93,s*.12).multiplyScalar(1.32).applyAxisAngle(new THREE.Vector3(0,1,0),-.62);return[v.x,v.y,v.z]});
      return 1.2}};

  /* 유물 = 몸 + 눈 + 다리 + 이름표 */
  let relics=[];
  function makeRelic([name,era,shape],x,z){
    const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    const body=new THREE.Group();g.add(body);const eyeY=SHAPE[shape](body);
    const eyes=new THREE.Group();body.add(eyes);const fz={dolmen:.45,star:.36,pagoda:.32,celadon:.46,book:.15,sword:.1,incense:.42,bell:.47,woodblock:.1,ship:.36}[shape];
    if(body.userData.eyes)body.userData.eyes.forEach(([x,y,z])=>{SP(.085,MB(0xffffff),x,y,z,eyes);SP(.045,MB(0x15101a),x+.02,y,z+.07,eyes)});
    else for(const s of[-1,1]){SP(.11,MB(0xffffff),s*.14,eyeY,fz,eyes);SP(.055,MB(0x15101a),s*.14,eyeY,fz+.09,eyes)}
    const legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(s*.2,.36,0);g.add(l);CY(.055,.055,.32,0x3a2a2a,0,-.16,0,l);BX(.17,.09,.26,0xe8503a,0,-.32,.05,l);return l});
    const lb=label(name,0,2.0,0,g);
    return{name,era,g,body,eyes,legs,lb,x,z,st:'free',run:0,rest:0,dir:rnd(0,6.3),placed:false}}

  /* ---- 주인공 ---- */
  let me=null;try{me=W3.person({noProp:true,male:ctx.male!==false,age:16,look:ctx.look,outfit:Object.assign({},SS.outfit||{})})}catch(e){}
  if(!me){const g=new THREE.Group();BX(.5,.9,.34,0x2a3a6a,0,.65,0,g);BX(.42,.42,.42,0xffdcc0,0,1.35,0,g);me={g}}
  else{const hb=new THREE.Box3().setFromObject(me.g),H=Math.max(1,hb.max.y-hb.min.y);me.g.scale.multiplyScalar(2.1/H)}
  scene.add(me.g);
  const P={x:0,z:1.6,yaw:Math.PI,stun:0,safe:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.6,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.44,4),MB(0xffd447));aim.rotation.x=Math.PI;aim.renderOrder=6;aim.material.depthTest=false;aim.visible=false;scene.add(aim);

  /* ---- 해태 (돌진하는 돌짐승): 광화문 돌해태 — 큰 머리 · 부리부리한 눈 · 넓은 코 · 송곳니 · 소용돌이 갈기 · 방울 목걸이 · 비늘 · 불꽃 꼬리 ---- */
  const hae=new THREE.Group();scene.add(hae);hae.visible=false;const haeB=new THREE.Group();hae.add(haeB);const haeLegs=[];
  {const C=0xb4b2aa,D=0x8a8880,L=0xcfccc0,DK=0x55534e;
    const ov=(r,c,x,y,z,sx,sy,sz,par)=>{const m=SP(r,c,x,y,z,par||haeB);m.scale.set(sx,sy,sz);return m};
    /* 소용돌이 털 */
    const curl=(x,y,z,r,ry,rz)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(0,ry,rz||0);haeB.add(g);SP(r*.85,D,0,0,0,g).scale.z=.6;
      for(const [k,c] of[[1,L],[.52,D]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r*k*.82,r*.16,6,16,Math.PI*1.6),M(c));t.position.z=r*.52;t.rotation.z=k*3;g.add(t)}};
    /* 몸통과 비늘 */
    ov(.55,C,-.25,.93,0,1.45,.95,1.0);ov(.52,C,.3,1.05,0,1.0,1.08,1.05);ov(.48,C,-.8,.92,0,.95,1.0,1.02);
    for(let row=0;row<3;row++)for(let k=0;k<6;k++){const x=-.95+k*.24+(row%2)*.12,y=1.22-row*.19;for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.1,.02,5,10,Math.PI),M(D));t.position.set(x,y,s*(.545-Math.abs(y-.93)*.26-Math.max(0,-x-.6)*.22));t.rotation.set(0,s>0?0:Math.PI,Math.PI);haeB.add(t)}}
    for(let k=0;k<6;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(.07,.2,6),M(D));c.position.set(-.95+k*.22,1.45+Math.sin(k/5*Math.PI)*.06,0);c.rotation.z=.6;haeB.add(c)}
    /* 다리: 굵은 앞다리 · 발톱 · 어깨 털 */
    for(const x of[-.82,.42])for(const s of[-1,1]){const g=new THREE.Group();g.position.set(x,.82,s*.38);haeB.add(g);haeLegs.push({g,ph:(x>0?0:Math.PI)+(s>0?0:.5)});
      ov(.25,C,0,-.05,0,1,1.2,.85,g);CY(.14,.17,.6,C,0,-.42,0,g);ov(.2,L,.09,-.71,0,1.3,.55,1.05,g);
      for(const k of[-1,0,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(.035,.14,6),M(0xf4f0e0));c.position.set(.34,-.74,k*.1);c.rotation.z=-Math.PI/2;g.add(c)}}
    for(const s of[-1,1]){curl(.42,.98,s*.6,.17,s>0?0:Math.PI);curl(-.82,.96,s*.58,.19,s>0?0:Math.PI)}
    /* 머리 */
    ov(.52,C,.82,1.55,0,1.0,.95,1.12);ov(.34,L,1.14,1.37,0,1.05,.7,1.25);
    /* 코 */
    ov(.17,C,1.48,1.55,0,.9,.75,1.35);for(const s of[-1,1]){SP(.07,DK,1.59,1.54,s*.12,haeB);SP(.11,L,1.45,1.55,s*.19,haeB)}
    /* 입: 벌린 입 · 혀 · 이빨 · 아래턱 */
    ov(.25,0x8a2a24,1.18,1.21,0,1.3,.42,1.3);ov(.14,0xd85a50,1.34,1.17,0,1.3,.3,1.0);ov(.26,C,1.12,1.06,0,1.3,.45,1.25);
    for(let k=-3;k<=3;k++){const z=k*.075,x=1.47-Math.abs(k)*.022;BX(.04,.07,.055,0xfffaf0,x,1.265,z,haeB)}
    for(const s of[-1,1]){const up=new THREE.Mesh(new THREE.ConeGeometry(.045,.2,7),M(0xfffaf0));up.position.set(1.44,1.19,s*.24);up.rotation.z=Math.PI;haeB.add(up);const dn=new THREE.Mesh(new THREE.ConeGeometry(.04,.16,7),M(0xfffaf0));dn.position.set(1.43,1.2,s*.15);haeB.add(dn)}
    /* 눈과 굵은 눈썹 */
    for(const s of[-1,1]){SP(.17,L,1.18,1.74,s*.27,haeB);SP(.13,0xfffaf0,1.27,1.75,s*.28,haeB);SP(.078,0x1a1410,1.375,1.75,s*.29,haeB);SP(.022,MB(0xffffff),1.45,1.78,s*.27,haeB);
      for(let k=0;k<4;k++)SP(.085-k*.012,D,1.34-k*.11,1.91+k*.035,s*(.2+k*.085),haeB);
      /* 귀 */
      const e=new THREE.Mesh(new THREE.ConeGeometry(.14,.34,4),M(C));e.position.set(.68,1.99,s*.46);e.rotation.x=s*.65;haeB.add(e)}
    /* 이마의 뿔 */
    {const h=new THREE.Mesh(new THREE.ConeGeometry(.09,.32,10),M(0xe8c860));h.position.set(1.02,2.14,0);h.rotation.z=-.3;haeB.add(h)}
    /* 갈기 · 턱수염 */
    for(let i=0;i<11;i++){const a=-.55+i/10*(Math.PI+1.1),z=Math.cos(a)*.6,y=1.52+Math.sin(a)*.5;curl(.6,y,z,.145,Math.atan2(.5,z),0)}
    for(let i=0;i<9;i++){const a=i/8*Math.PI;curl(.3,1.46+Math.sin(a)*.36,Math.cos(a)*.46,.15,Math.atan2(.1,Math.cos(a)),0)}
    for(const [x,z] of[[1.18,0],[1.04,.22],[1.04,-.22]])SP(.1,D,x,.93,z,haeB);
    /* 방울 목걸이 */
    {const t=new THREE.Mesh(new THREE.TorusGeometry(.47,.055,8,28),M(0xb83a2a));t.position.set(.66,1.14,0);t.rotation.set(0,Math.PI/2,0);t.scale.set(1.12,.9,1);t.rotation.order='ZYX';t.rotation.z=.55;haeB.add(t);
      SP(.14,0xe8b830,1.02,.82,0,haeB);BX(.05,.03,.2,0x6a4a10,1.15,.79,0,haeB)}
    /* 불꽃처럼 말린 꼬리 */
    [[-1.18,1.12,.2],[-1.38,1.36,.19],[-1.42,1.66,.17],[-1.28,1.9,.14],[-1.08,1.94,.1]].forEach(([x,y,r])=>SP(r,C,x,y,0,haeB));
    for(const s of[-1,1]){curl(-1.4,1.42,s*.17,.14,s>0?0:Math.PI);curl(-1.34,1.82,s*.14,.11,s>0?0:Math.PI)}}
  const lane=new THREE.Mesh(new THREE.PlaneGeometry(19,1.5),MB(0xff3a2a,{transparent:true,opacity:.3,depthWrite:false}));lane.rotation.x=-Math.PI/2;lane.visible=false;scene.add(lane);
  const HX=8.1,H={st:'wait',t:9,z:0,dir:1,x:-8.1,hit:false};

  /* ---- 화면 글자 ---- */
  const el=(cls)=>{const d=document.createElement('div');d.className=cls;wrap.appendChild(d);return d};
  const hud=el('hud'),legend=el('legend'),msg=el('msg');
  legend.textContent='W A S D 걷기 · K 붙잡기 / 받침대에 올리기 · 빨간 줄은 해태가 돌진할 자리';
  let msgT=0;const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.8};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 진행 ---- */
  let ri=0,carry=null,fails=0,state='ready',wait=0,t=0,raf=0,last=performance.now(),done=false,result=null;
  const count=()=>relics.filter(r=>r.placed).length;
  function draw(){hud.innerHTML=`<span>🏛️ 전시실 ${ri+1} / ${ROUNDS.length} · 제자리 ${count()} / 5</span><span>💥 실수 ${fails}</span>`}
  function spawn(){relics.forEach(r=>scene.remove(r.g));
    const spots=shuffle([[-7,-1.8],[-2,-1.6],[2.4,-1.8],[7,-1.4],[-7,2],[7,2.2],[-2.4,4.4],[2.6,4.6],[-7,4.8],[7,4.8]]);
    relics=shuffle(ROUNDS[ri].slice()).map((d,i)=>makeRelic(d,spots[i][0],spots[i][1]));carry=null;draw()}
  const blocked=(x,z,r)=>PILLARS.some(([px,pz])=>Math.abs(x-px)<.55+r&&Math.abs(z-pz)<.55+r);
  /* 지금 K 를 누르면 무엇에 대고 하는가 */
  const near=()=>{let best=null,bd=1e9;
    if(carry){STANDS.forEach((x,i)=>{const d=Math.hypot(P.x-x,P.z-(SZ+1.1));if(d<1.6&&d<bd){bd=d;best={kind:'stand',i,x,z:SZ}}})}
    else relics.forEach(r=>{if(r.placed||r.st!=='free')return;const d=Math.hypot(P.x-r.x,P.z-r.z);if(d<1.4&&d<bd){bd=d;best={kind:'relic',o:r,x:r.x,z:r.z}}});
    return best};
  const release=(r,x,z)=>{r.st='free';r.x=clamp(x,-ROOM.x,ROOM.x);r.z=clamp(z,ROOM.z0+.6,ROOM.z1);if(blocked(r.x,r.z,.3))r.x+=1.3;r.rest=1.4;r.run=0;r.lb.visible=true};
  function act(){
    if(state!=='play'||P.stun>0)return;
    const n=near();
    if(!carry){if(n&&n.kind==='relic'){carry=n.o;carry.st='carry';say('잡았다! '+carry.name,1.2)}return}
    if(!n){const r=carry;carry=null;release(r,P.x+Math.sin(P.yaw)*1.1,P.z+Math.cos(P.yaw)*1.1);return}
    const r=carry;
    if(n.i===r.era){carry=null;r.placed=true;r.st='stand';r.x=STANDS[n.i];r.z=SZ;say(`⭕ ${r.name} — ${ERAS[r.era]}`,1.8);draw();
      if(count()===5){state='good';wait=2.4;H.st='wait';H.t=99;hae.visible=lane.visible=false;say(ri+1<ROUNDS.length?'✨ 첫 전시실 정리 끝! 다음 방으로':'✨ 모두 제자리!',2.3)}}
    else{fails++;carry=null;release(r,STANDS[n.i],SZ+2.4);r.rest=.5;say(`❌ ${r.name}은(는) ${ERAS[n.i]} 유물이 아니야`,2.2);draw()}}
  function finish(){
    state='over';hae.visible=lane.visible=false;
    const g=gradeOf(fails);result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🏛️ 역사관 정리 끝!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'실수 없이 완벽했다. '}${ERAS.map((e,i)=>e+': '+ROUNDS.map(r=>r[i][0]).join('·')).join(' / ')}</p>`,'계속하기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.3?66:48;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  /* 유물: 가까우면 도망(3초쯤 뛰면 지쳐서 쉼), 멀면 어슬렁 */
  function moveRelic(r,dt){
    let sp=0,dx=0,dz=0;const d=Math.hypot(r.x-P.x,r.z-P.z)||.01;
    if(r.rest>0)r.rest-=dt;
    else if(d<3.6){dx=(r.x-P.x)/d;dz=(r.z-P.z)/d;
      dx+=r.x>6.5?-(r.x-6.5)*.8:r.x<-6.5?(-6.5-r.x)*.8:0;dz+=r.z>3.8?-(r.z-3.8)*.8:r.z<-1.4?(-1.4-r.z)*.8:0;
      dx+=Math.cos(r.dir)*.35;dz+=Math.sin(r.dir)*.35;sp=ri?4:3.6;r.run+=dt;if(Math.random()<dt*1.5)r.dir=rnd(0,6.3);
      if(r.run>(ri?3:2.5)){r.run=0;r.rest=1.5}}
    else{dx=Math.cos(r.dir);dz=Math.sin(r.dir);sp=1;r.run=Math.max(0,r.run-dt);if(Math.random()<dt*.6)r.dir=rnd(0,6.3)}
    if(sp){const n=Math.hypot(dx,dz)||1;dx/=n;dz/=n;const nx=clamp(r.x+dx*sp*dt,-ROOM.x,ROOM.x),nz=clamp(r.z+dz*sp*dt,ROOM.z0+.4,ROOM.z1);
      let mv=false;if(!blocked(nx,r.z,.35)&&nx!==r.x){r.x=nx;mv=true}if(!blocked(r.x,nz,.35)&&nz!==r.z){r.z=nz;mv=true}if(!mv)r.dir=rnd(0,6.3)}
    return sp}
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;const nx=clamp(P.x+ix*5.4*dt,-ROOM.x,ROOM.x),nz=clamp(P.z+iz*5.4*dt,ROOM.z0,ROOM.z1);if(!blocked(nx,P.z,.3))P.x=nx;if(!blocked(P.x,nz,.3))P.z=nz;P.yaw=Math.atan2(ix,iz)}
    }
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*20)*.25:0;
    if(W3.pose&&me.g.children.length)try{W3.pose(me,moving?'walk':'idle',t)}catch(e){}
    ring.position.set(P.x,.06,P.z);
    relics.forEach((r,i)=>{
      let sp=0;
      if(r.st==='free'&&state==='play')sp=moveRelic(r,dt);
      const stand=r.st==='stand',held=r.st==='carry';
      r.legs.forEach((l,j)=>{l.visible=!stand;l.rotation.x=sp?Math.sin(t*(sp>2?17:7)+j*Math.PI)*.8:0});
      r.eyes.visible=!stand;
      if(held){r.x=P.x;r.z=P.z;r.g.position.set(P.x,2.0,P.z);r.body.position.y=.36;r.lb.visible=true}
      else if(stand){r.g.position.set(r.x,1.0,r.z);r.body.position.y=0}
      else{r.g.position.set(r.x,0,r.z);r.body.position.y=.34+(sp?Math.abs(Math.sin(t*(sp>2?17:7)+i))*.1:0)}
      r.body.rotation.z=r.rest>0&&r.st==='free'?Math.sin(t*9)*.05:0;
      r.lb.position.y=stand?1.7:2.05});
    const n=state==='play'?near():null;aim.visible=!!n;
    if(n)aim.position.set(n.x,(n.kind==='stand'?2.5:2.55)+Math.sin(t*7)*.12,n.z);
    /* 해태: 기다림 → 빨간 줄 예고 → 돌진 */
    if(state==='play'){
      if(H.st==='wait'){H.t-=dt;if(H.t<=0){H.st='warn';H.t=1.4;H.z=[-1.6,1.6,4.6].reduce((a,b)=>Math.abs(b-P.z)<Math.abs(a-P.z)?b:a);H.dir=Math.random()<.5?1:-1;lane.position.set(0,.04,H.z);lane.visible=true;
        H.x=-HX*H.dir;hae.position.set(H.x,0,H.z);hae.rotation.y=H.dir>0?0:Math.PI;hae.visible=true}}
      else if(H.st==='warn'){H.t-=dt;lane.material.opacity=.2+Math.abs(Math.sin(t*10))*.3;if(H.t<=0){H.st='dash';H.hit=false}
        const crouch=1-Math.max(0,H.t)/1.4;haeB.rotation.z=-.1*crouch;haeB.position.y=Math.abs(Math.sin(t*14))*.05*crouch;haeLegs.forEach(l=>l.g.rotation.z=0)}
      else{H.x+=H.dir*12*dt;hae.position.set(H.x,0,H.z);
        haeB.position.y=Math.abs(Math.sin(t*14))*.18;haeB.rotation.z=Math.sin(t*14)*.07;haeLegs.forEach(l=>l.g.rotation.z=Math.sin(t*14+l.ph)*.7);
        relics.forEach(r=>{if(r.st==='free'&&Math.abs(r.x-H.x)<1.9&&Math.abs(r.z-H.z)<1)r.z=H.z+(r.z<H.z?-1.05:1.05)});
        if(!H.hit&&P.safe<=0&&Math.abs(P.x-H.x)<1.3&&Math.abs(P.z-H.z)<.9){H.hit=true;fails++;P.stun=1;P.safe=2.5;if(carry){const r=carry;carry=null;release(r,P.x-1.6,P.z)}say('🦁 해태에게 치였다!');draw()}
        if(H.x*H.dir>=HX){H.st='wait';H.t=rnd(5,8)-ri*1.2;hae.visible=false;lane.visible=false}}
    }
    if(state==='good'){wait-=dt;if(wait<=0){if(ri+1>=ROUNDS.length)finish();else{ri++;spawn();state='play';H.st='wait';H.t=5}}}
    const cx=P.x*.18;cam.position.set(cx,13.4,12);cam.lookAt(cx,0,-.6);
  }
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[살아난 역사관]',e);end(null);return}raf=requestAnimationFrame(loop)}
  spawn();
  overlay(`<h2>🏛️ 살아난 역사관</h2><p>한국사 현장학습 날, 밤이 되자 유물들에게 다리가 돋아 달아나기 시작했다!<br>붙잡아서 맞는 시대 받침대에 올려놓아라. 전시실은 두 곳이다.</p><p>W A S D 걷기 · K 붙잡기 / 올리기 / 내려놓기<br>돌짐승 해태가 깨어났다. 빨간 줄에서 비켜라!</p>`,'시작하기',()=>{state='play'});
  window.__musDbg={P,H,hae,cam,keys,act,step,STANDS,SZ,get state(){return state},get fails(){return fails},get carry(){return carry},get relics(){return relics},get round(){return ri}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c1_museum={title:'살아난 역사관',run};
})();
