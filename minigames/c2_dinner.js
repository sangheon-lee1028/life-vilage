/* ===== 🍻 첫 회식 생존기 (취업 공통 미니게임) =====
 * 3D 게임. 막내가 되어 고기를 굽고, 선배들 부탁을 들어주고, 건배사를 받고, 마지막에 2차를 피해 집에 간다.
 * W A S D : 걷기 / K : 집기 · 올리기 · 뒤집기 · 담기 · 건네기 · 건배
 * 시간 제한 없음. 실수 = 고기 태움 · 부탁 놓침 · 잘못 건넴 · 건배 놓침 · 부딪힘 · 2차에 붙잡힘
 * 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgDin{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgDin canvas{display:block;height:100%}
#mgDin .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgDin .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #e87a5a;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgDin .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgDin .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgDin .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgDin .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgDin .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgDin .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgDin .msg.on{opacity:1}
#mgDin .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgDin .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgDin .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgDin .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgDin .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDinCss')){const s=document.createElement('style');s.id='mgDinCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgDin';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a1c18);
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


  /* ---- 고깃집 ---- */
  BX(19,.2,12,0xa87a50,0,-.1,.3);for(let x=-9;x<9.5;x+=1.1)BX(.03,.012,12,0x8a603c,x,.006,.3);
  BX(19,4.6,.3,0xf0d8b0,0,2.2,-5.85);BX(19,1.2,.1,0x7a4a2a,0,.6,-5.65);BX(.3,4.6,12,0xe0c49c,-9.6,2.2,.3);BX(.3,4.6,12,0xe0c49c,9.6,2.2,.3);
  [['삼겹살 14,000',-6],['마을 숯불갈비',0],['냉면 8,000',6]].forEach(([s,x])=>{BX(3.4,.8,.08,0x5a2a1a,x,3.2,-5.68);const c=document.createElement('canvas');c.width=384;c.height=80;const g=c.getContext('2d');g.fillStyle='#fff4d8';g.fillRect(0,0,384,80);g.fillStyle='#a82a1a';g.font="900 40px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,192,42,360);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.66),MB(0xffffff,{map:new THREE.CanvasTexture(c)}));m.position.set(x,3.2,-5.63);scene.add(m)});
  /* 긴 상 */
  const TZ=-.2,WZ=1.25;   // 상 가운데 · 내가 일하는 줄
  BX(11.6,.12,1.6,0xc8945a,0,.86,TZ);for(const x of[-5.5,-1.9,1.9,5.5])for(const s of[-.6,.6])BX(.14,.82,.14,0x7a4a2a,x,.41,TZ+s);

  /* 불판 */
  const GX=[-2.8,0,2.8];
  const grills=GX.map(x=>{CY(.6,.55,.14,0x3a3a42,x,.99,TZ+.2);CY(.5,.5,.04,0x18181c,x,1.07,TZ+.2);for(let i=-3;i<=3;i++)BX(.025,.015,Math.sqrt(1-(i/3.4)**2)*.9,0x6a6a72,x+i*.13,1.095,TZ+.2);
    const meat=G(null,x,1.15,TZ+.2);const mt=M(0xe86a6a);for(const [a,b] of[[-.19,-.12],[.19,-.1],[0,.18]]){const m=BX(.3,.08,.2,mt,a,0,b,meat);BX(.3,.012,.04,0xfff0e8,0,.046,0,m)}meat.visible=false;
    const tag=label('',x,1.75,TZ+.7,null,1.9);tag.visible=false;
    return{x,meat,mt,tag,st:0,t:0,smoke:[0,1,2].map(()=>{const s=SP(.12,new THREE.MeshLambertMaterial({color:0xd8d8d8,transparent:true,opacity:.5,depthWrite:false}),x,1.3,TZ+.2);s.castShadow=false;s.visible=false;return s})}});
  /* 벽 차림표 · 술 냉장고 · 등불 · 신발 놓는 자리 */
  {
  const deco=(w,h,px,draw,x,y,z,ry,rx)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),transparent:true}));m.position.set(x,y,z);if(rx){m.rotation.x=-Math.PI/2;m.rotation.z=ry||0}else m.rotation.y=ry||0;m.receiveShadow=true;scene.add(m);return m};
    const F="'Noto Sans KR','Malgun Gothic',sans-serif";
    const menu=(g,w,h)=>{g.fillStyle='#5a2a1a';g.fillRect(0,0,w,h);g.fillStyle='#fff4d8';g.fillRect(10,10,w-20,h-20);g.fillStyle='#8a2a1a';g.textAlign='center';g.font='900 40px '+F;g.fillText('차 림 표',w/2,58);g.fillStyle='#3a2410';g.font='700 26px '+F;['삼겹살 14,000','목살 14,000','된장찌개 6,000','계란찜 4,000','공기밥 1,000'].forEach((t,i)=>g.fillText(t,w/2,110+i*40))};
    deco(2.4,2.4,320,menu,-9.43,2.5,-1.6,Math.PI/2);
    const soju=(g,w,h)=>{g.fillStyle='#fff4d8';g.fillRect(0,0,w,h);g.strokeStyle='#c8402a';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);g.fillStyle='#c8402a';g.textAlign='center';g.font='900 44px '+F;g.fillText('오늘도',w/2,70);g.fillText('수고했어!',w/2,128);g.fillStyle='#3a8a5a';g.fillRect(w/2-20,160,40,86);g.fillRect(w/2-9,138,18,30)};
    deco(1.7,2.2,256,soju,9.43,2.6,-2,-Math.PI/2);
    
    for(const x of[-8,-3,3,8]){BX(.03,.5,.03,0x3a2a1a,x,4.3,-5.4);SP(.34,MB(0xff8a4a),x,3.85,-5.4,null,[1,1.15,1]);CY(.18,.18,.08,0x5a2a1a,x,4.22,-5.4);CY(.18,.18,.08,0x5a2a1a,x,3.48,-5.4)}
    BX(.9,2.3,1.6,0xc8402a,-8.9,1.15,-4.4);BX(.06,1.7,1.35,MB(0xbfe4f4),-8.43,1.3,-4.4);for(const y of[.65,1.2,1.75])for(let i=0;i<5;i++){CY(.07,.07,.36,i%2?0x3a8a5a:0x8a5a2a,-8.36,y+.18,-4.9+i*.26)}
    for(const [x,z] of[[8.6,-4.6],[-8.6,4.4]]){CY(.5,.45,.9,0x8a5a36,x,.45,z);CY(.52,.52,.07,0x5a3a22,x,.7,z);CY(.52,.52,.07,0x5a3a22,x,.22,z)}
    BX(2.6,.06,1.5,0x6a4a30,7.8,.04,4.7);for(let i=0;i<4;i++)for(const s of[-.13,.13])BX(.2,.14,.5,[0x22222a,0x6a3a22,0xf4f0ea,0x3a4a6a][i],6.9+i*.6+s,.13,4.7)}

  /* 반찬 */
  for(const x of[-4.6,-1.4,1.4,4.6]){CY(.17,.13,.08,0xf8f4ec,x-.2,.96,TZ+.25);CY(.13,.13,.04,0x8ab84a,x-.2,1.0,TZ+.25);CY(.14,.1,.07,0xf8f4ec,x+.22,.955,TZ+.45);CY(.1,.1,.04,0xd8483a,x+.22,.99,TZ+.45);CY(.07,.07,.34,0x3a8a5a,x+.55,1.09,TZ-.2);CY(.03,.04,.12,0x3a8a5a,x+.55,1.32,TZ-.2)}

  /* ---- 선배들 (상 뒤에서 앞을 보고 앉는다) ---- */
  const SZ0=TZ-1.3;
  const PEOPLE=[['이 주임',0,0xe89ab0,28,-4.2],['김 대리',1,0x6a9ad8,33,-1.4],['부장님',1,0xf2f2f2,53,1.4],['최 과장',0,0xb89ad8,42,4.2]];
  const mates=PEOPLE.map(([nm,m,top,age,x])=>{BX(.85,.12,.7,0x8a3a2a,x,.7,SZ0-.05);BX(.85,.75,.12,0x8a3a2a,x,1.15,SZ0-.42);for(const a of[-.34,.34])for(const b of[-.32,.24])BX(.09,.66,.09,0x5a2a1a,x+a,.33,SZ0+b);
    const p=person({male:!!m,age,outfit:{top,jacket:nm==='부장님'?0x5a4a3a:null,tie:nm==='부장님'?0x8a2a2a:null,bottom:0x2e2e3a,skirt:false}},2.0);p.g.position.set(x,.2,SZ0);
    return{nm,p,x,req:null,wait:0,tag:label(nm,x,2.8,SZ0,null,2.4),name:nm}});

  /* ---- 셀프 코너 ---- */
  const CZ=4.6;
  const STATIONS=[['meat','생고기',-6.4],['water','물',-3.8],['spoon','수저',-1.2],['leaf','상추',1.4],['soda','사이다',4.0]];
  const NAME={meat:'생고기 접시',water:'물병',spoon:'수저',leaf:'상추 바구니',soda:'사이다'};
  BX(12.8,.7,.8,0x8a5a36,-1.2,.35,CZ);BX(13,.08,.9,0xe8d8b8,-1.2,.74,CZ);
  const itemMesh=(k,par,x,y,z)=>{const g=G(par,x,y,z);
    if(k==='meat'){CY(.3,.26,.06,0xf8f8f4,0,.03,0,g);for(const a of[-.12,.04,.18])BX(.12,.07,.34,0xe86a6a,a-.03,.1,0,g)}
    else if(k==='water'){CY(.13,.13,.42,new THREE.MeshLambertMaterial({color:0x8ac8f0,transparent:true,opacity:.75}),0,.21,0,g);CY(.07,.07,.08,0x3a78c8,0,.46,0,g)}
    else if(k==='spoon'){BX(.42,.05,.34,0xc8a070,0,.03,0,g);for(const a of[-.1,0,.1]){BX(.035,.03,.3,0xd0d4dc,a,.07,0,g);SP(.045,0xd0d4dc,a,.075,.13,g,[1,.35,1.2])}}
    else if(k==='leaf'){CY(.26,.18,.14,0xc8a060,0,.07,0,g);for(const [a,b] of[[-.1,-.05],[.1,0],[0,.1],[.02,-.11]])SP(.13,0x5aaa4a,a,.17,b,g,[1,.45,1])}
    else{CY(.1,.1,.38,0x4ab870,0,.19,0,g);CY(.101,.101,.12,0xf4f8f4,0,.2,0,g);CY(.04,.07,.1,0x4ab870,0,.43,0,g)}
    return g};
  STATIONS.forEach(([k,n,x])=>{for(const s of[-.42,.42])itemMesh(k,null,x+s,.78,CZ);label(n,x,1.75,CZ+.1,null,1.7)});
  /* 출입문 */
  BX(.2,2.8,1.9,0x6a3a22,9.42,1.4,2.6);BX(.06,1.6,1.4,MB(0xbfe4f4),9.3,1.65,2.6);const doorTag=label('🚪 출입문',8.7,3.2,2.6,null,2);

  /* ---- 방해 ---- */
  const aunt={x:-7,dir:1,z:2.9};aunt.p=person({male:false,age:55,outfit:{top:0xd86a5a,jacket:null,tie:null,ribbon:null,bottom:0x4a4a5a,skirt:false}},1.95);
  const pot=G(null,0,0,0);CY(.34,.26,.26,0x2a2a30,0,0,0,pot);CY(.3,.3,.03,0xd8583a,0,.14,0,pot);
  const drunk={x:6,z:2.2,on:false};drunk.p=person({male:true,age:45,outfit:{top:0xf2f2f2,jacket:null,tie:0x3a6ac8,bottom:0x3a3a4a,skirt:false}},2.1);drunk.p.g.visible=false;drunk.tag=label('술 취한 박 차장: 2차 가자~',0,2.9,0,null,3.2,'#e84a3a','#fff');drunk.tag.visible=false;

  /* ---- 나 ---- */
  const me=person({male,age:24,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:LK,outfit:{top:0xf2f2f2,jacket:null,tie:male?0x1c3a7a:null,ribbon:male?null:0x1c3a7a,bottom:0x2a2e3a,shoe:0x141418,skirt:false,hood:null,cap:null,hat:0,bag:null,costume:null}});
  const P={x:0,z:3,yaw:Math.PI,stun:0,safe:0,hold:null};
  let held=null;const setHold=k=>{P.hold=k;if(held){scene.remove(held);held=null}if(k)held=itemMesh(k,null,0,0,0)};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,4),MB(0xffd447,{depthTest:false}));aim.rotation.x=Math.PI;aim.renderOrder=8;aim.visible=false;scene.add(aim);

  /* ---- 화면 글자 ---- */
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),side=el('side'),legend=el('legend'),msg=el('msg');const goalEl=document.createElement('div'),holdEl=document.createElement('div');goalEl.className=holdEl.className='card';side.append(goalEl,holdEl);
  legend.textContent='W A S D 걷기 · K 집기 / 올리기 / 뒤집기 / 담기 / 건네기 / 건배';
  const NEED_MEAT=6,NEED_REQ=6;
  let fails=0,state='ready',phase='party',t=0,raf=0,last=performance.now(),done=false,msgT=0,cooked=0,served=0,reqT=1.5,toastT=17,toast=0,cheer=0;
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  const draw=()=>{hud.innerHTML=`<span>🍻 첫 회식 생존기</span><span>💥 실수 ${fails}</span>`;
    goalEl.innerHTML=phase==='party'?`<b>📋 막내의 임무</b><div class="${cooked>=NEED_MEAT?'ok':''}">🥓 고기 굽기 ${Math.min(cooked,NEED_MEAT)}/${NEED_MEAT}</div><div class="${served>=NEED_REQ?'ok':''}">🙋 부탁 들어주기 ${Math.min(served,NEED_REQ)}/${NEED_REQ}</div><small>고기: 생고기 → 불판 → <b style="display:inline;font-size:14px">뒤집어!</b> → 담기</small>`:'<b>🏃 마지막 임무</b>2차를 피해<br>출입문으로!';
    holdEl.innerHTML='<b>✋ 손에 든 것</b>'+(P.hold?NAME[P.hold]:'없음')};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}
  const miss=(s,sec)=>{fails++;say(s,sec||2);draw()};

  /* ---- 불판 ---- 0 빔 · 1 앞면 · 2 뒤집기 · 3 뒷면 · 4 다 익음 · 5 탐 */
  const COOK=4.5,WIN=4.5;
  const gSet=(g,st)=>{g.st=st;g.t=0;g.meat.visible=st>0;g.tag.visible=st>0;
    g.mt.color.set([0,0xe86a6a,0xe89a7a,0xc87a4a,0xa85a2a,0x241c18][st]||0xe86a6a);
    if(st===1||st===3)g.tag.set('지글지글…','rgba(255,250,236,.9)','#7a5a4a');else if(st===2)g.tag.set('🔄 뒤집어!','#ffd447','#2a1a08');else if(st===4)g.tag.set('✅ 담아!','#3ac86a','#fff');else if(st===5)g.tag.set('🔥 탔다!','#e84a3a','#fff')};

  /* ---- 행동 ---- */
  const near=()=>{let best=null,bd=9;
    const see=(d,lim,o)=>{if(d<lim&&d<bd){bd=d;best=o}};
    if(phase!=='party')return null;
    grills.forEach(g=>see(Math.hypot(P.x-g.x,P.z-WZ),.85,{kind:'grill',g,x:g.x,z:TZ+.2,y:2.3}));
    mates.forEach(a=>{if(a.req)see(Math.hypot(P.x-a.x,P.z-WZ),.85,{kind:'give',a,x:a.x,z:SZ0,y:3.35})});
    STATIONS.forEach(([k,n,x])=>see(Math.hypot(P.x-x,P.z-(CZ-.95)),1.25,{kind:'st',k,x,z:CZ,y:2.3}));
    return best};
  function act(){
    if(state!=='play')return;
    if(toast>0){toast=0;cheer=1.2;say('"위하여~!!" 🍻',1.4);return}
    if(P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='st'){if(P.hold===n.k){setHold(null);say(NAME[n.k]+' 내려놨다',.9)}else{setHold(n.k);say(NAME[n.k],.9)}}
    else if(n.kind==='grill'){const g=n.g;
      if(g.st===0){if(P.hold!=='meat'){say('생고기를 가져오자',1.2);return}setHold(null);gSet(g,1);say('치이익—',.9)}
      else if(g.st===2){gSet(g,3);say('휙! 뒤집었다',.9)}
      else if(g.st===4){gSet(g,0);cooked++;say(pick(['노릇노릇!','딱 좋게 익었다!','"오, 막내 고기 잘 굽네!"']),1.3)}
      else if(g.st===5){gSet(g,0);say('탄 고기를 치웠다',1)}
      else say('아직 덜 익었다',.9)}
    else if(n.kind==='give'){const a=n.a;
      if(P.hold!==a.req){if(!P.hold||P.hold==='meat'){say(`${a.nm}: "${NAME[a.req]} 좀 부탁해"`,1.3);return}miss(`${a.nm}: "어… ${NAME[a.req]} 달라고 했는데"`)}
      else{itemMesh(a.req,scene,a.x+.15,.92,TZ-.5);const m=scene.children[scene.children.length-1];setTimeout(()=>scene.remove(m),5000);setHold(null);a.req=null;a.tag.set(a.nm);served++;say(`${a.nm}: "${pick(['고마워!','센스 있네~','역시 막내!'])}"`,1.4)}}
    draw();check()}
  function check(){if(phase==='party'&&cooked>=NEED_MEAT&&served>=NEED_REQ){phase='escape';toast=0;mates.forEach(a=>{a.req=null;a.tag.set(a.nm)});grills.forEach(g=>gSet(g,0));setHold(null);
    drunk.on=true;drunk.x=clamp(P.x>0?P.x-6:P.x+6,-7,7);drunk.z=2.4;drunk.p.g.visible=true;drunk.tag.visible=true;doorTag.set('🚪 여기로 탈출!','#ffd447','#2a1a08');say('부장님: "자~ 2차 가야지!"  도망쳐!',3);draw()}}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🍻 회식 생존 성공!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'완벽한 막내였다. '}${g==='S'?'"저 신입, 어디서 고기 배웠대?" 다음 날까지 칭찬이 자자하다.':g==='A'?'"어제 수고했어~" 첫 회식을 무사히 넘겼다.':g==='B'?'옷에 고기 냄새를 가득 안고 겨우 집에 왔다.':'탄 고기 냄새가 아직도 코끝에 맴돈다…'}</p>`,'집으로',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}
  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  /* 화면 비율이 달라도 pts 가 다 들어오도록 거리와 바라보는 곳을 잡는다 */
  const fit=(pts,dir,ty,tz)=>{cam.fov=40;cam.updateProjectionMatrix();const u=new THREE.Vector3(...dir).normalize(),v=new THREE.Vector3(),T=new THREE.Vector3(0,ty,tz);
    const at=d=>{T.z=tz;let x=0,y0=0,y1=0;for(let k=0;k<8;k++){cam.position.copy(T).addScaledVector(u,d);cam.lookAt(T);cam.updateMatrixWorld();x=0;y0=9;y1=-9;for(const p of pts){v.set(p[0],p[1],p[2]).project(cam);x=Math.max(x,Math.abs(v.x));y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}if(k<7)T.z-=((y0+y1)/2-.01)*d*.4}return x<=.97&&y1-y0<=1.74};
    let lo=6,hi=70;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(at(m))hi=m;else lo=m}at(hi);return{d:hi,u,tz:T.z,ty}};
  let view=null;
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;view=fit([[-7.6,1.8,CZ+.2],[7.6,1.8,CZ+.2],[-9,0,2.6],[9.4,3.2,2.6],[-7,3.6,-5.6],[7,3.6,-5.6],[0,0,CZ+.7]],[0,10.3,11.5],.3,.1)}
  addEventListener('resize',rs);

  /* 걸을 수 있는 곳: 상 앞쪽과 셀프 코너 앞 */
  const clampP=(x,z)=>[clamp(x,-8.9,8.9),clamp(z,WZ-.15,CZ-.9)];
  function bump(s,fx,fz){P.safe=1.8;P.stun=.4;const d=Math.hypot(P.x-fx,P.z-fz)||1;[P.x,P.z]=clampP(P.x+(P.x-fx)/d*.7,P.z+(P.z-fz)/d*.7);setHold(null);miss(s)}

  function world(dt){
    /* 서빙 이모님 */
    aunt.x+=aunt.dir*2.3*dt;if(aunt.x>7.6){aunt.x=7.6;aunt.dir=-1}if(aunt.x<-7.6){aunt.x=-7.6;aunt.dir=1}
    if(P.safe<=0&&Math.hypot(P.x-aunt.x,P.z-aunt.z)<.8)bump('이모님: "뜨거워요, 뜨거워!" 💥',aunt.x,aunt.z);
    if(phase==='escape'){const dx=P.x-drunk.x,dz=P.z-drunk.z,d=Math.hypot(dx,dz)||1;drunk.x+=dx/d*2.5*dt;drunk.z+=dz/d*2.5*dt;
      if(P.safe<=0&&d<.85){bump('박 차장: "어딜 가~ 한 잔 더!" 🍺',drunk.x,drunk.z);drunk.x=clamp(P.x-5,-7,7);P.safe=2.2}
      if(P.x>8.2&&Math.abs(P.z-2.6)<1.2)finish();return}
    /* 부탁 */
    reqT-=dt;const open=mates.filter(a=>a.req);
    if(reqT<=0&&open.length<2&&served+open.length<NEED_REQ){const a=pick(mates.filter(a=>!a.req));a.req=pick(['water','spoon','leaf','soda']);a.wait=22;reqT=rnd(2.5,4.5);a.tag.set(`${a.nm}: ${NAME[a.req]}!`,'#fff4c8','#2a1a24')}
    mates.forEach(a=>{if(!a.req)return;a.wait-=dt;if(a.wait<7&&a.wait+dt>=7)a.tag.set(`💢 ${NAME[a.req]}…!`,'#e84a3a','#fff');if(a.wait<=0){a.req=null;a.tag.set(a.nm);miss(`${a.nm}: "됐어, 내가 가져올게…"`)}});
    /* 불판 */
    grills.forEach(g=>{if(!g.st||g.st===5)return;g.t+=dt;
      if((g.st===1||g.st===3)&&g.t>=COOK)gSet(g,g.st+1);else if((g.st===2||g.st===4)&&g.t>=WIN){gSet(g,5);miss('🔥 고기가 탔다!')}});
    /* 건배사 */
    if(toast>0){toast-=dt;if(toast<=0){toast=0;miss('부장님: "막내는 잔 안 드나?"')}else if(msgT<.2)say(`부장님: "자, 건배~!" K를 눌러! (${Math.ceil(toast)})`,.3)}
    else{toastT-=dt;if(toastT<=0){toast=3.5;toastT=rnd(16,24);say('부장님: "자, 건배~!" K를 눌러! (4)',.4)}}}

  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;if(cheer>0)cheer-=dt;
    let moving=false;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;[P.x,P.z]=clampP(P.x+ix*4.6*dt,P.z+iz*4.6*dt);P.yaw=Math.atan2(ix,iz)}}
    if(state==='play')world(dt);
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*24)*.15:0;
    pose(me,moving?'walk':'idle',t);
    if(P.hold&&me.arms){me.arms[0].rotation.set(-1.25,0,-.12);me.arms[1].rotation.set(-1.25,0,.12)}
    if(cheer>0&&me.arms)me.arms[1].rotation.set(-2.7,0,.15);
    if(held){held.position.set(P.x+Math.sin(P.yaw)*.62,1.0,P.z+Math.cos(P.yaw)*.62);held.rotation.y=P.yaw}
    aunt.p.g.position.set(aunt.x,0,aunt.z);aunt.p.g.rotation.y=aunt.dir*Math.PI/2;pose(aunt.p,state==='play'?'walk':'idle',t);if(aunt.p.arms)aunt.p.arms.forEach(a=>a.rotation.x=-1.2);
    pot.position.set(aunt.x+aunt.dir*.62,1.05,aunt.z);
    if(drunk.on){drunk.p.g.position.set(drunk.x,0,drunk.z);drunk.p.g.rotation.y=Math.atan2(P.x-drunk.x,P.z-drunk.z);drunk.p.g.rotation.z=Math.sin(t*5)*.12;pose(drunk.p,state==='play'?'walk':'idle',t);drunk.tag.position.set(drunk.x,2.9,drunk.z)}
    mates.forEach((a,i)=>{pose(a.p,'sit',t+i);if(a.p.legs)a.p.legs.forEach(l=>{l.rotation.x=-1.45;if(l.userData.knee)l.userData.knee.rotation.x=1.4});
      if((toast>0||cheer>0)&&a.p.arms)a.p.arms[1].rotation.set(-2.6,0,.2);else if(a.req&&a.p.arms)a.p.arms[1].rotation.set(-2.5+Math.sin(t*8)*.25,0,.3)});
    grills.forEach(g=>g.smoke.forEach((s,i)=>{s.visible=g.st>0;if(!s.visible)return;const k=(t*.5+i/3)%1;s.position.set(g.x+Math.sin(i*2+t*2)*.15,1.25+k*.8,TZ+.2);s.scale.setScalar(.4+k*.9);s.material.opacity=(g.st===5?.8:.35)*(1-k);s.material.color.set(g.st===5?0x3a3434:0xe8e8e8)}));
    ring.position.set(P.x,.06,P.z);
    const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    cam.position.set(0,view.ty,view.tz).addScaledVector(view.u,view.d);cam.lookAt(0,view.ty,view.tz)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[회식 생존기]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();rs();
  overlay(`<h2>🍻 첫 회식 생존기</h2><p>입사 첫 회식, 막내의 시간이 왔다! 고기를 굽고 선배들 부탁을 챙기자.<br>부장님의 건배사는 놓치면 안 되고, 마지막엔 2차를 피해 집에 가야 한다.</p><p>W A S D 걷기 · K 집기 / 올리기 / 뒤집기 / 담기 / 건네기 / 건배<br>"뒤집어!" "담아!"가 뜨면 타기 전에! 뜨거운 찌개를 든 이모님 조심!</p>`,'시작하기',()=>{state='play';say('"고기는 내가 맡는다!"',1.8)});
  window.__dinDbg={P,keys,act,step,grills,mates,aunt,drunk,STATIONS,CZ,WZ,setHold,draw,check,set cooked(v){cooked=v},set served(v){served=v},set toastT(v){toastT=v},get state(){return state},get phase(){return phase},get fails(){return fails},get toast(){return toast}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c2_dinner={title:'첫 회식 생존기',run};
})();
