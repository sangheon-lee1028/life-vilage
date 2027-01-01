/* ===== 🎪 축제 야시장 사장님 (20살 공통 미니게임) =====
 * W A S D : 걷기 / K : 만들기 · 뒤집기 · 집기 · 건네기 · 천막 치기 · 고양이 쫓기
 * 손님 12명에게 솜사탕 · 닭꼬치 · 슬러시를 판다. 손님은 오래 못 기다린다.
 * 방해: 소나기 · 꼬치 도둑 고양이. 시간 제한 없음.
 * 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgMkt{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgMkt canvas{display:block;height:100%}
#mgMkt .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgMkt .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #e85a9a;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgMkt .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgMkt .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgMkt .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgMkt .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgMkt .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgMkt .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgMkt .msg.on{opacity:1}
#mgMkt .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgMkt .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgMkt .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgMkt .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgMkt .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMktCss')){const s=document.createElement('style');s.id='mgMktCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgMkt';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a1c3a);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xfff6ea,0x605868,.72));
  const sun=new THREE.DirectionalLight(0xfff0d8,.45);sun.position.set(-5,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const put=(m,x,y,z,par)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const BX=(w,h,d,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c),x,y,z,par);
  const CY=(rt,rb,h,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,18),typeof c==='number'?M(c):c),x,y,z,par);
  const SP=(r,c,x,y,z,par,s)=>{const m=put(new THREE.Mesh(new THREE.SphereGeometry(r,12,9),typeof c==='number'?M(c):c),x,y,z,par);if(s)m.scale.set(s[0],s[1],s[2]);return m};
  const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  const label=(s,x,y,z,par,wd,bg,fg)=>{const c=document.createElement('canvas');c.width=384;c.height=72;const g=c.getContext('2d');
    const paint=(t,b,f)=>{g.clearRect(0,0,384,72);g.fillStyle=b||'rgba(255,250,236,.96)';g.fillRect(6,8,372,56);g.fillStyle=f||'#2a1a24';g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,192,38,356)};
    paint(s,bg,fg);const tx=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));const w=wd||2;sp.scale.set(w,w*.1875,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);
    sp.set=(t,b,f)=>{paint(t,b,f);tx.needsUpdate=true};return sp};
  const person=(o,h)=>{let p=null;try{p=W3.person(Object.assign({noProp:true,age:28},o))}catch(e){}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,(o.outfit||{}).top||0x5a6a8a,0,.65,0,g);BX(.4,.4,.4,0xffdcc0,0,1.35,0,g);scene.add(g);return{g}}
    const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar((h||2.05)/Math.max(1,b.max.y-b.min.y));scene.add(p.g);return p};
  const pose=(p,n,t)=>{if(W3.pose&&p.g.children.length)try{W3.pose(p,n,t)}catch(e){}};



  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,4),MB(0xffd447,{depthTest:false}));aim.rotation.x=Math.PI;aim.renderOrder=8;aim.visible=false;scene.add(aim);
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),side=el('side'),legend=el('legend'),msg=el('msg');const goalEl=document.createElement('div'),holdEl=document.createElement('div');goalEl.className=holdEl.className='card';side.append(goalEl,holdEl);
  let fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,msgT=0;
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  const miss=(s,sec)=>{fails++;say(s,sec||2);draw()};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}
  const hero=o=>person({male,age:20,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:LK,outfit:Object.assign({jacket:null,tie:null,ribbon:null,skirt:false,hood:null,cap:null,hat:0,bag:null,costume:null},o)});
  const folk=(m,age,top,bottom,h)=>person({male:!!m,age,outfit:{top,jacket:null,tie:null,ribbon:null,bottom,skirt:false}},h||1.95);
  const board=(w,h,px,x,y,z,paint)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);const tx=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);scene.add(m);m.set=f=>{const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);f(g,c.width,c.height);tx.needsUpdate=true};m.set(paint);return m};
  const txt=(g,s,x,y,px,col,max)=>{g.fillStyle=col;g.font="900 "+px+"px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,max)};

  legend.textContent='W A S D 걷기 · K 만들기 / 뒤집기 / 집기 / 건네기 / 천막 / 고양이 쫓기';
  const GOAL=12,TZ=-.5,WZ=1.0,FZ=4.4;
  const FOOD={candy:['솜사탕',3000],kkochi:['닭꼬치',4000],straw:['딸기 슬러시',2500],soda:['소다 슬러시',2500]};
  /* ---- 야시장 ---- */
  const glow=(r,col,op)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:op||1,blending:THREE.AdditiveBlending,depthWrite:false}));sp.scale.set(r,r,1);scene.add(sp);return sp};
  /* 돌바닥과 우리 가게 깔개 */
  BX(24,.2,18,0x4a4254,0,-.11,-1.4);{const tones=[0x6a5e70,0x736678,0x625669];for(let i=0;i<19;i++)for(let j=0;j<13;j++){const m=BX(1.16,.03,1.16,tones[(i*7+j*3)%3],-10.8+i*1.2+(j%2)*.3,-.005,-8.4+j*1.2);m.castShadow=false}}
  {const a=BX(16.6,.03,4.3,0x8a3a4a,0,.015,2.7),b=BX(16.2,.032,3.9,0xa84a58,0,.016,2.7);a.castShadow=b.castShadow=false}
  /* 뒤쪽 노점: 붕어빵 · 뽑기 · 타코야키 · 풍선 */
  [[-7.4,0xe85a5a,'붕어빵'],[-2.5,0x4a9ae8,'뽑기'],[2.5,0xf0c040,'타코야키'],[7.4,0x5ac87a,'풍선']].forEach(([x,c,nm],k)=>{BX(3.3,.95,1,0x8a5a3a,x,.47,-5.6);BX(3.4,.1,1.1,0xe8c898,x,.99,-5.6);for(const a of[-1.55,1.55])CY(.06,.06,2.9,0xd8c8a8,x+a,1.45,-5.6);
    for(let i=0;i<7;i++){const col=i%2?0xfff4e0:c;BX(.49,.14,1.5,col,x-1.47+i*.49,2.95,-5.45).rotation.x=.18;SP(.22,col,x-1.47+i*.49,2.74,-4.74,null,[1,.8,.25])}
    label(nm,x,2.4,-4.9,null,1.7,'#fff4d8','#8a2a1a');
    for(let i=0;i<5;i++){const gx=x-1.1+i*.55;if(k===0){const f=SP(.17,0xd89a4a,gx,1.17,-5.5,null,[1.3,.55,.7])}else if(k===1){BX(.36,.36,.36,[0xff8ab0,0x8ae8c8,0xffd447,0x8ab8ff,0xc89aff][i],gx,1.22,-5.5)}else if(k===2){for(let j=0;j<2;j++)SP(.13,0xc88a4a,gx,1.15,-5.72+j*.34)}else{CY(.008,.008,.9,0xd8d8d8,gx,1.5,-5.5);SP(.24,[0xff5a6a,0x5ac8ff,0xffd447,0x8ae86a,0xd88aff][i],gx,2.05+(i%2)*.2,-5.5,null,[1,1.2,1])}}
    const g=glow(3.4,'rgba(255,200,120,.55)');g.position.set(x,1.9,-5.1)});
  /* 밤하늘: 달 · 별 · 대관람차 · 불꽃놀이 */
  SP(.9,MB(0xfff2c0,{fog:false}),8.6,7.4,-13);glow(4.6,'rgba(255,240,180,.45)').position.set(8.6,7.4,-13.2);
  for(let i=0;i<70;i++){const m=SP(.035+(i%3)*.015,MB(0xffffff),-15+((i*97)%300)/10,3.6+((i*53)%60)/10,-14);m.castShadow=false}
  const wheel=G(null,-6.4,4.6,-11);{const T=new THREE.Mesh(new THREE.TorusGeometry(3.2,.07,8,48),MB(0xff8ac0));wheel.add(T);wheel.add(new THREE.Mesh(new THREE.TorusGeometry(2.3,.04,8,40),MB(0x8ae8ff)));for(let i=0;i<10;i++){const a=i*Math.PI/5;const sp=BX(.05,3.2,.05,MB(0xc8b8e8),Math.cos(a)*1.6,Math.sin(a)*1.6,0,wheel);sp.rotation.z=a-Math.PI/2}}
  const cabins=Array.from({length:10},(_,i)=>BX(.55,.45,.3,MB([0xffd447,0xff6a6a,0x6ae8a8,0x6ab8ff,0xd88aff][i%5]),0,0,-10.9));
  for(const a of[-1.6,1.6]){const l=BX(.16,5.4,.16,0x5a5270,-6.4+a*.55,2.2,-11.2);l.rotation.z=a*.16}
  const sparks=Array.from({length:3},()=>({t:rnd(0,3),x:0,y:0,p:Array.from({length:22},()=>{const m=SP(.07,MB(0xffffff),0,-9,-12);m.castShadow=false;return m})}));
  /* 만국기와 청사초롱 */
  for(const [z,y0] of[[-4.5,4.1],[-6.4,4.5]])for(let i=0;i<30;i++){const x=-10+i*.69,y=y0+Math.sin(i*.6)*.22;if(i%3){const f=CY(0,.19,.36,[0xff5a6a,0xffd447,0x5ac8ff,0x8ae86a][i%4],x,y-.16,z);f.rotation.x=Math.PI;f.scale.z=.15}else{SP(.17,MB(i%2?0xff6a5a:0x6a8aff),x,y-.22,z,null,[1,1.25,1]);glow(.9,'rgba(255,190,110,.6)').position.set(x,y-.22,z+.1)}}
  for(const [x,c] of[[-4.5,0xffb060],[4.5,0xff80b0],[0,0xfff0c0]]){const l=new THREE.PointLight(c,.55,9);l.position.set(x,3.2,x?2.4:-1);scene.add(l)}
  /* 옆 노점과 먹는 자리 · 나무 상자와 통 · 알전구 줄 · 깔개 무늬 */
  {for(let x=-7.6;x<=7.7;x+=.95)for(const z of[.75,4.65]){const m=BX(.3,.012,.3,0xf0c860,x,.036,z);m.rotation.y=Math.PI/4;m.castShadow=false}
    for(const s of[-1,1]){for(const [z,r] of[[-2.6,0],[.4,1]]){const x=s*10.2;CY(.62,.62,.08,r?0xc8945a:0xb8804a,x,.72,z);CY(.07,.09,.7,0x6a4a34,x,.36,z);for(const a of[-1,1]){CY(.24,.24,.1,0xd85a4a,x+a*.86,.45,z);CY(.05,.06,.42,0x6a4a34,x+a*.86,.21,z)}CY(.12,.09,.2,0xfff4e0,x-.15,.86,z);CY(.12,.09,.2,0xff8a8a,x+.22,.86,z+.15)}
      for(const [dx,dz,h] of[[0,0,.62],[.75,.1,.5],[.3,-.05,1.05]]){BX(.68,.06,.68,0xc89a62,s*9.3+dx*s,h,4.4+dz);BX(.64,.5,.64,0x9a6a40,s*9.3+dx*s,h-.27,4.4+dz)}
      for(const dz of[0,.85]){CY(.38,.34,.9,0x8a5a36,s*8.9,.45,-3.3+dz);CY(.4,.4,.07,0x4a3a34,s*8.9,.72,-3.3+dz);CY(.4,.4,.07,0x4a3a34,s*8.9,.2,-3.3+dz)}
      CY(.07,.09,3.4,0x5a5270,s*9.4,1.7,-4.2);CY(.07,.09,3.4,0x5a5270,s*9.4,1.7,2.4);
      for(let i=0;i<=16;i++){const z=-4.2+i*6.6/16,y=3.35-Math.sin(i/16*Math.PI)*.5;BX(.025,.025,.43,0x2a2430,s*9.4,y+.1,z);const b=SP(.1,MB([0xffe8a0,0xffb0a0,0xa0e0ff][i%3]),s*9.4,y,z);b.castShadow=false}}}
  /* 구경꾼 */
  const crowd=[[0xd86a8a,1],[0x5a9a8a,0],[0xc8a04a,1],[0x6a6ac8,0]].map(([c,m],i)=>({x:-9+i*5.4,d:i%2?1:-1,z:-3.5-(i%2)*.5,v:.7+i*.12,p:folk(m,24+i*6,c,0x34344a,1.7)}));
  BX(10.4,.55,.9,0xb8603a,0,.27,TZ);BX(10.6,.08,1.0,0xf0d8a8,0,.59,TZ);
  board(3.0,.44,512,0,.3,TZ+.46,(g,w,h)=>{g.fillStyle='#fff4d8';g.fillRect(0,0,w,h);txt(g,'스무 살네 간식',w/2,h/2+2,58,'#c83a2a',w-20)});
  /* 앞쪽 조리대 */
  const itemMesh=(k,par,x,y,z)=>{const g=G(par,x,y,z);
    if(k==='candy'){CY(.025,.025,.45,0xe8d8b8,0,.22,0,g);for(const [a,b,r] of[[0,.6,.25],[-.14,.52,.17],[.15,.54,.18],[0,.8,.17]])SP(r,0xffb0d0,a,b,0,g)}
    else if(k==='kkochi'){CY(.018,.018,.7,0xe8d8b8,0,.3,0,g);for(let i=0;i<4;i++)BX(.17,.13,.15,i%2?0xc86a2a:0x6ab04a,0,.14+i*.14,0,g)}
    else{CY(.14,.1,.36,k==='straw'?0xff5a7a:0x4ac8f0,0,.18,0,g);SP(.14,k==='straw'?0xff8aa0:0x8ae0ff,0,.37,0,g);CY(.014,.014,.32,0xf8f8f8,.05,.55,0,g).rotation.z=-.25}
    return g};
  const stand=(x,w,c)=>{BX(w,.75,.9,c,x,.37,FZ);BX(w+.1,.08,1.0,0xf0d8a8,x,.79,FZ)};
  stand(-6,2,0xd86a9a);CY(.75,.6,.35,0xc8ccd4,-6,1.0,FZ);CY(.62,.62,.03,0x8a8a92,-6,1.18,FZ);CY(.14,.14,.3,0xe8a0c0,-6,1.25,FZ);{const rim=new THREE.Mesh(new THREE.TorusGeometry(.76,.07,8,28),M(0xff8ab8));rim.rotation.x=-Math.PI/2;rim.position.set(-6,1.18,FZ);scene.add(rim);for(const [a,c] of[[-.82,0xff8ab8],[.82,0x8ad8ff]]){CY(.05,.05,.4,0xe8d8b8,-6+a,1.02,FZ+.3);SP(.2,c,-6+a,1.4,FZ+.3)}}
  const cotton=G(null,-6,1.32,FZ);for(const [a,b,c,r] of[[0,.25,0,.3],[-.2,.14,.05,.22],[.2,.16,-.05,.23],[0,.48,0,.2]])SP(r,new THREE.MeshLambertMaterial({color:0xffc0da,emissive:0x501830}),a,b,c,cotton);cotton.visible=false;
  label('솜사탕 기계',-6,.4,FZ+.62,null,2.2);
  stand(-1.9,3,0x8a4a3a);label('닭꼬치 불판',-1.9,.4,FZ+.62,null,2.2);
  stand(2.7,3,0x3a6a9a);for(const [x,c] of[[1.9,0xff5a7a],[3.5,0x4ac8f0]]){BX(.9,.75,.6,0xe8e8f0,x,1.2,FZ+.1);CY(.26,.26,.5,new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.8}),x,1.82,FZ+.1)}
  const paddles=[1.9,3.5].map(x=>{CY(.29,.29,.08,0xf8f8f8,x,2.11,FZ+.1);SP(.07,0xf0c040,x,2.2,FZ+.1);const g=G(null,x,1.82,FZ+.1);BX(.44,.07,.07,MB(0xffffff),0,.1,0,g);BX(.07,.07,.44,MB(0xffffff),0,-.1,0,g);BX(.12,.18,.1,0x8a8a92,x,1.45,FZ+.44);return g});
  const smoke=Array.from({length:10},()=>{const m=SP(.13,new THREE.MeshLambertMaterial({color:0xd8d0c8,transparent:true,opacity:.35,depthWrite:false}),0,-9,0);m.castShadow=false;return m});
  label('딸기',1.9,2.6,FZ,null,1.3,'#ff5a7a','#fff');label('소다',3.5,2.6,FZ,null,1.3,'#2aa8d8','#fff');
  CY(.45,.36,.8,0x5a6a5a,6,.4,FZ);label('🗑 버리기',6,1.6,FZ,null,1.8);
  /* 천막 줄 */
  CY(.08,.1,3.0,0x8a8a92,-7.6,1.5,1.4);BX(.3,.5,.3,0xe84a3a,-7.6,1.0,1.55);const leverTag=label('⛱ 천막 줄',-7.6,3.3,1.4,null,2);
  const tent=G(null,0,0,0);for(let i=0;i<16;i++)BX(.9,.1,2.2,new THREE.MeshLambertMaterial({color:i%2?0xf8f4ec:0xe85a5a,transparent:true,opacity:.42,depthWrite:false}),-6.75+i*.9,3.5,3.4,tent);tent.visible=false;
  const drops=Array.from({length:90},()=>{const m=BX(.025,.45,.025,MB(0xbfe4ff),rnd(-9,9),rnd(0,6),rnd(-4,6));m.castShadow=false;m.visible=false;return m});

  /* ---- 닭꼬치 불판: 0 빔 · 1 앞면 · 2 뒤집기 · 3 뒷면 · 4 다 익음 · 5 탐 ---- */
  const COOK=4,WIN=5;
  const grills=[-2.6,-1.2].map(x=>{BX(1.0,.14,.75,0x2a2a32,x,.9,FZ);for(let i=-3;i<=3;i++)BX(.025,.02,.68,0x6a6a72,x+i*.13,.99,FZ);
    const meat=G(null,x,1.08,FZ);const mt=M(0xe8a08a);for(const a of[-.18,.18]){BX(.015,.015,.75,0xe8d8b8,a,0,0,meat);for(let i=0;i<4;i++)BX(.15,.11,.13,mt,a,0,-.22+i*.15,meat)}meat.visible=false;
    const tag=label('',x,1.35,FZ+.15,null,1.35);tag.visible=false;return{x,meat,mt,tag,st:0,t:0}});
  const gSet=(g,st)=>{g.st=st;g.t=0;g.meat.visible=st>0;g.tag.visible=st>0;g.mt.color.set([0,0xe8a08a,0xe89a6a,0xc87a3a,0xa85a20,0x241c18][st]||0xe8a08a);
    if(st===1||st===3)g.tag.set('지글지글','rgba(255,250,236,.9)','#7a5a4a');else if(st===2)g.tag.set('🔄 뒤집어!','#ffd447','#2a1a08');else if(st===4)g.tag.set('✅ 꺼내!','#3ac86a','#fff');else if(st===5)g.tag.set('🔥 탔다','#e84a3a','#fff')};

  /* ---- 손님 ---- */
  const SLOT=[-3.6,0,3.6],COL=[0xe85a7a,0x5a9ad8,0x7ab85a,0xf0a040,0x9a7ac8,0x4ab8a8];
  let came=0,sold=0,money=0,gone=0,combo=0;
  const bars=SLOT.map(x=>{const c=document.createElement('canvas');c.width=160;c.height=22;const tx=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));sp.scale.set(1.7,.23,1);sp.position.set(x,2.55,TZ-1.2);sp.renderOrder=5;sp.visible=false;scene.add(sp);
    sp.set=k=>{const g=c.getContext('2d');g.fillStyle='#1a1224';g.fillRect(0,0,160,22);g.fillStyle=k>.55?'#4ae87a':k>.3?'#ffd447':'#ff5a4a';g.fillRect(3,3,154*Math.max(0,k),16);tx.needsUpdate=true};return sp});
  const pops=[];const pop=(str,col,x,y,z,w)=>{const c=document.createElement('canvas');c.width=320;c.height=80;const g=c.getContext('2d');g.font="900 46px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.strokeStyle='#1a1020';g.strokeText(str,160,42,300);g.fillStyle=col;g.fillText(str,160,42,300);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,transparent:true}));sp.scale.set(w||2.6,(w||2.6)/4,1);sp.position.set(x,y,z);sp.renderOrder=9;scene.add(sp);pops.push({sp,t:1.3})};
  const slots=SLOT.map((x,i)=>({x,c:null,wait:1+i*1.6,tag:label('',x,2.9,TZ-1.2,null,2.9)}));slots.forEach(s=>s.tag.visible=false);
  const folks=Array.from({length:6},(_,i)=>{const p=folk(i%2,[9,22,35,62,17,28][i],COL[i],0x3a3a4a,i===0?1.5:1.95);p.g.visible=false;return{p,busy:false}});
  function arrive(s){const f=pick(folks.filter(f=>!f.busy));if(!f)return;f.busy=true;f.p.g.visible=true;came++;s.c={f,want:pick(Object.keys(FOOD)),left:26,z:-4.6,out:0};}
  function leave(s,happy){const c=s.c;s.tag.visible=false;bars[slots.indexOf(s)].visible=false;c.happy=happy?.9:0;c.out=1.1;if(!happy){combo=0;pop('💢','#ff6a5a',s.x,2.4,c.z,1.8)}}

  /* ---- 방해: 고양이 · 소나기 ---- */
  const cat={x:-11,z:3.0,st:0,t:14,g:G(null,-11,0,3)};BX(.75,.34,.34,0x3a3a42,0,.36,0,cat.g);BX(.34,.32,.32,0x3a3a42,.45,.62,0,cat.g);for(const s of[-.1,.1]){CY(0,.08,.16,0x3a3a42,.45,.85,s,cat.g);SP(.035,MB(0xffe04a),.63,.66,s,cat.g);for(const a of[-.26,.26])BX(.09,.22,.09,0x2a2a30,a,.11,s,cat.g)}BX(.09,.55,.09,0x3a3a42,-.45,.7,0,cat.g).rotation.z=.5;cat.g.visible=false;
  let rain=0,rainT=24,covered=false;
  /* ---- 나 ---- */
  const me=hero({top:0xffd447,bottom:0x3a4a6a,shoe:0xf4f4f4});
  const P={x:0,z:2.4,yaw:0,stun:0,hold:null,spin:0};
  let held=null;const setHold=k=>{P.hold=k;if(held){scene.remove(held);held=null}if(k)held=itemMesh(k,null,0,0,0)};
  const candyFx=G(null,-6,1.2,FZ);
  function draw(){hud.innerHTML=`<span>🎪 축제 야시장 사장님</span><span>💥 실수 ${fails}</span>`;
    goalEl.innerHTML=`<b>💰 오늘 장사</b><div style="font-size:30px">${money.toLocaleString()}원</div><div>손님 ${sold+gone}/${GOAL} · 판 것 ${sold}</div><small>솜사탕: 기계에서 K 4번<br>닭꼬치: K 올리기 → 뒤집기 → 꺼내기<br>슬러시: 색 맞춰 K</small>`;
    holdEl.innerHTML='<b>✋ 손에 든 것</b>'+(P.hold?FOOD[P.hold][0]:'없음')};
  const near=()=>{let best=null,bd=9;const see=(x,z,lim,o)=>{const d=Math.hypot(P.x-x,P.z-z);if(d<lim&&d<bd){bd=d;best=o}};
    if(cat.st===1||cat.st===2)see(cat.x,cat.z,1.3,{kind:'cat',x:cat.x,z:cat.z,y:1.8});if(best)return best;
    if(rain>0&&!covered)see(-7.2,1.5,1.3,{kind:'tent',x:-7.6,z:1.4,y:4.2});
    see(-6,FZ-1,1.3,{kind:'candy',x:-6,z:FZ,y:2.9});grills.forEach(g=>see(g.x,FZ-1,.75,{kind:'grill',g,x:g.x,z:FZ,y:2.3}));
    see(1.9,FZ-1,.85,{kind:'straw',x:1.9,z:FZ,y:3.2});see(3.5,FZ-1,.85,{kind:'soda',x:3.5,z:FZ,y:3.2});see(6,FZ-1,1.0,{kind:'bin',x:6,z:FZ,y:2.2});
    slots.forEach(s=>{if(s.c&&!s.c.out&&s.c.z>-1.8)see(s.x,WZ-.2,1.3,{kind:'give',s,x:s.x,z:TZ-1.2,y:3.55})});
    return best};
  function act(){if(state!=='play'||P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='cat'){cat.st=3;say('"훠이! 저리 가!"',1.2)}
    else if(n.kind==='tent'){covered=true;tent.visible=true;say('천막을 쳤다! 손님들이 안 젖는다',1.6)}
    else if(n.kind==='candy'){if(P.hold){say('손이 비어야 해',1);return}P.spin++;if(P.spin<4)say(`빙글빙글… (${P.spin}/4)`,.8);else{P.spin=0;setHold('candy');say('폭신한 솜사탕 완성!',1.1)}}
    else if(n.kind==='grill'){const g=n.g;
      if(g.st===0){gSet(g,1);say('치이익—',.8)}else if(g.st===2){gSet(g,3);say('뒤집었다!',.8)}
      else if(g.st===4){if(P.hold){say('손이 비어야 해',1);return}gSet(g,0);setHold('kkochi');say('노릇한 닭꼬치!',1)}
      else if(g.st===5){gSet(g,0);say('탄 꼬치를 버렸다',1)}else say('아직 덜 익었다',.8)}
    else if(n.kind==='straw'||n.kind==='soda'){if(P.hold){say('손이 비어야 해',1);return}setHold(n.kind);say(FOOD[n.kind][0],.9)}
    else if(n.kind==='bin'){if(P.hold){say(FOOD[P.hold][0]+' 버렸다',1);setHold(null)}}
    else if(n.kind==='give'){const c=n.s.c;if(!P.hold){say(`손님: "${FOOD[c.want][0]} 하나요!"`,1.3);return}
      if(P.hold!==c.want){miss(`손님: "저는 ${FOOD[c.want][0]} 시켰는데요?"`)}
      else{const fast=c.left>15;combo=fast?combo+1:0;const tip=fast?500*Math.min(3,combo):0,got=FOOD[c.want][1]+tip;money+=got;sold++;setHold(null);leave(n.s,true);pop(`+${got.toLocaleString()}원`,'#ffe04a',n.s.x,3.0,TZ-.8);pop('💗','#ff7aa8',n.s.x-.8,2.2,TZ-.8,1.6);if(tip)pop(`빨라요! 팁 +${tip}`,'#8affc0',n.s.x,3.55,TZ-.8,3);say(pick(['손님: "맛있겠다!"','손님: "많이 파세요~"','손님: "또 올게요!"']),1.3)}}
    draw()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails,money}};draw();
    overlay(`<h2>🎪 오늘 장사 끝!</h2><div class="g">${g}</div><p>매출 ${money.toLocaleString()}원 · ${fails?`실수 ${fails}번. `:'실수 하나 없이. '}${g==='S'?'야시장에 줄 서는 맛집이 생겼다!':g==='A'?'지갑이 두둑하다. 장사에 소질이 있는걸?':g==='B'?'재료값은 건졌다.':'남은 꼬치가 오늘 저녁밥이다…'}</p>`,'정리하기',()=>end(result))}
    /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;cam.fov=clamp(2*Math.atan(.53/cam.aspect)*180/Math.PI,40,78);cam.updateProjectionMatrix()}
  addEventListener('resize',rs);


  const clampP=(x,z)=>[clamp(x,-8.6,8.6),clamp(z,WZ-.3,FZ-.85)];
  function world(dt){
    slots.forEach(s=>{const c=s.c;
      if(!c){if(came<GOAL){s.wait-=dt;if(s.wait<=0)arrive(s)}return}
      if(c.out){c.out-=dt;if(c.happy>0){c.happy-=dt}else c.z-=3*dt;if(c.out<=0){c.f.busy=false;c.f.p.g.visible=false;s.c=null;s.wait=rnd(1.2,2.6);if(sold+gone>=GOAL)finish()}return}
      if(c.z<-1.75){c.z+=3*dt;if(c.z>=-1.75){c.z=-1.75;s.tag.visible=true;s.tag.set(`${({candy:'🍭',kkochi:'🍢',straw:'🍓',soda:'🥤'})[c.want]} ${FOOD[c.want][0]}!`,'#fff4c8','#2a1a24');bars[slots.indexOf(s)].visible=true;bars[slots.indexOf(s)].set(1)}return}
      if(rain>0&&!covered)return;
      c.left-=dt;bars[slots.indexOf(s)].set(c.left/26);if(c.left<8&&c.left+dt>=8)s.tag.set(`💢 ${FOOD[c.want][0]}…!`,'#e84a3a','#fff');
      if(c.left<=0){gone++;leave(s);miss('손님: "에이, 그냥 갈래요."')}});
    grills.forEach(g=>{if(!g.st||g.st===5)return;g.t+=dt;if((g.st===1||g.st===3)&&g.t>=COOK)gSet(g,g.st+1);else if((g.st===2||g.st===4)&&g.t>=WIN){gSet(g,5);miss('🔥 닭꼬치가 탔다!')}});
    /* 고양이: 불판의 꼬치를 노린다 */
    cat.t-=dt;
    if(cat.st===0){if(cat.t<=0){const g=grills.find(g=>g.st>0&&g.st<5);if(g){cat.st=1;cat.g1=g;cat.x=-9;cat.z=FZ-1.1;say('🐈 고양이가 꼬치를 노린다!',2)}else cat.t=2}}
    else if(cat.st===1){const tx=cat.g1.x;cat.x+=Math.sign(tx-cat.x)*1.7*dt;if(Math.abs(cat.x-tx)<.1){cat.st=2;cat.wait=1.4}}
    else if(cat.st===2){cat.wait-=dt;if(cat.wait<=0){if(cat.g1.st>0){gSet(cat.g1,0);miss('🐈 냥! 꼬치를 물고 갔다')}cat.st=3}}
    else{cat.x-=6*dt;if(cat.x<-10){cat.st=0;cat.t=rnd(13,20)}}
    /* 소나기 */
    if(rain>0){rain-=dt;if(!covered){coverT-=dt;if(coverT<=0){covered=true;tent.visible=true;miss('쫄딱 젖은 뒤에야 천막이 펴졌다…')}else if(msgT<.2)say(`☔ 소나기! 천막 줄을 당겨! (${Math.ceil(coverT)})`,.3)}if(rain<=0){rain=0;tent.visible=false;covered=false;say('비가 그쳤다',1.4)}}
    else{rainT-=dt;if(rainT<=0){rain=9;coverT=6;rainT=rnd(20,28);say('☔ 소나기! 천막 줄을 당겨!',2)}}}
  let coverT=0;
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;
    if(state==='play'&&P.stun<=0){let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;[P.x,P.z]=clampP(P.x+ix*5*dt,P.z+iz*5*dt);P.yaw=Math.atan2(ix,iz)}}
    if(state==='play')world(dt);
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;pose(me,moving?'walk':'idle',t);
    if(P.hold&&me.arms){me.arms[0].rotation.set(-1.25,0,-.12);me.arms[1].rotation.set(-1.25,0,.12)}
    if(held){held.position.set(P.x+Math.sin(P.yaw)*.6,.95,P.z+Math.cos(P.yaw)*.6);held.rotation.y=P.yaw}
    slots.forEach((s,i)=>{const c=s.c;if(!c)return;const g=c.f.p.g;const jump=c.happy>0?Math.abs(Math.sin(c.happy*11))*.3:0;g.position.set(s.x,.3+jump,c.z);g.rotation.y=c.out&&!(c.happy>0)?Math.PI:0;pose(c.f.p,(c.out&&!(c.happy>0))||c.z<-1.76?'walk':'idle',t+i);if(c.happy>0&&c.f.p.arms){c.f.p.arms[0].rotation.x=c.f.p.arms[1].rotation.x=-2.7}});
    for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t-=dt;q.sp.position.y+=dt*.8;q.sp.material.opacity=Math.min(1,q.t*2);if(q.t<=0){scene.remove(q.sp);q.sp.material.map.dispose();q.sp.material.dispose();pops.splice(i,1)}}
    wheel.rotation.z=t*.14;cabins.forEach((c,i)=>{const a=t*.14+i*Math.PI/5;c.position.set(-6.4+Math.cos(a)*3.2,4.6+Math.sin(a)*3.2-.25,-10.9)});
    sparks.forEach((f,k)=>{f.t-=dt;if(f.t<=-1.4){f.t=rnd(.4,3);f.x=rnd(-9,7);f.y=rnd(5,7.2);const col=pick([0xff6a8a,0xffd447,0x6ae8ff,0x9aff7a,0xd89aff]);f.p.forEach(m=>m.material.color.set(col))}
      const a=-f.t/1.4;f.p.forEach((m,i)=>{const on=f.t<=0&&!(rain>0);m.visible=on;if(!on)return;const g=i*Math.PI*2/f.p.length,r=(i%2?1.5:1)*Math.sin(a*1.57);m.position.set(f.x+Math.cos(g)*r,f.y+Math.sin(g)*r-a*a*.6,-12);m.scale.setScalar(1.3*(1-a))})});
    crowd.forEach((c,i)=>{c.x+=c.d*c.v*dt;if(c.x>11)c.d=-1;if(c.x<-11)c.d=1;c.p.g.position.set(c.x,0,c.z);c.p.g.rotation.y=c.d*Math.PI/2;pose(c.p,'walk',t*.8+i)});
    cotton.visible=P.spin>0;cotton.scale.setScalar(.35+P.spin*.28);cotton.rotation.y=t*9;
    paddles.forEach((g,i)=>g.rotation.y=t*(i?-4:4));
    smoke.forEach((m,i)=>{const g=grills[i%2],k=(t*.6+i/10)%1;m.visible=g.st>0;if(!m.visible)return;m.position.set(g.x+Math.sin(i*2+t*2)*.2,1.15+k*1.0,FZ-.1);m.scale.setScalar(.4+k);m.material.opacity=(g.st===5?.75:.3)*(1-k);m.material.color.set(g.st===5?0x2a2626:0xe8e0d8)});
    cat.g.visible=cat.st>0;cat.g.position.set(cat.x,0,cat.z);cat.g.rotation.y=cat.st===3?Math.PI:0;
    drops.forEach(m=>{m.visible=rain>0;if(rain>0){m.position.y-=11*dt;if(m.position.y<0)m.position.y+=6}});
    leverTag.set(rain>0&&!covered?'❗ 천막 줄!':'⛱ 천막 줄',rain>0&&!covered?'#e84a3a':null,rain>0&&!covered?'#fff':null);
    scene.background.set(rain>0?0x141c2a:0x1c1436);
    ring.position.set(P.x,.06,P.z);const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    cam.position.set(P.x*.1,10.6,14.4);cam.lookAt(P.x*.1,.9,-.6)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[야시장]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();rs();
  overlay(`<h2>🎪 축제 야시장 사장님</h2><p>스무 살, 축제 야시장에 내 가게를 열었다! 손님 12명의 주문을 만들어 건네자.<br>솜사탕은 K 4번, 닭꼬치는 타기 전에 뒤집고 꺼내기, 슬러시는 색을 맞춰서.</p><p>W A S D 걷기 · K 만들기 / 건네기 / 천막 / 고양이 쫓기<br>갑작스런 소나기와 꼬치 도둑 고양이 조심!</p>`,'시작하기',()=>{state='play';say('"어서 오세요~!"',1.8)});
  window.__mktDbg={P,keys,act,step,grills,slots,cat,setHold,get state(){return state},get fails(){return fails},get rain(){return rain},set rainT(v){rainT=v},get covered(){return covered},get sold(){return sold},get gone(){return gone},get money(){return money}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c3_market={title:'축제 야시장 사장님',run};
})();
