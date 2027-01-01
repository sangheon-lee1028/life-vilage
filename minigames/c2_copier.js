/* ===== 🖨️ 폭주하는 복사기 (취업 공통 미니게임) =====
 * 3D 게임. 회의 직전, 복사기가 자료를 마구 뿜어낸다. 1쪽부터 4쪽까지 순서대로 주워 스테이플러로 찍고, 회의 탁자 자리에 놓는다. 3부.
 * W A S D : 걷기 / K : 줍기 · 스테이플러 · 자리에 놓기 · 걸린 종이 빼기
 * 방해: 종이 걸림 · 회전 선풍기 돌풍 · 서류 수레. 얼룩진 종이는 줍지 말 것. 시간 제한 없음.
 * 실수 = 순서 틀림 · 얼룩 종이 · 수레에 부딪혀 흩뿌림. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgCpy{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgCpy canvas{display:block;width:100%;height:100%}
#mgCpy .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgCpy .need{position:absolute;left:0;right:0;top:46px;width:max-content;max-width:94%;margin:0 auto;display:flex;align-items:center;gap:8px;padding:6px 16px;border-radius:14px;background:#fff8e6;color:#2a1a20;font-size:20px;pointer-events:none;box-shadow:0 6px 16px #0006}
#mgCpy .need i{font-style:normal;width:34px;height:42px;display:flex;align-items:center;justify-content:center;border:2px solid #c8c0b0;border-radius:6px;background:#fff;color:#a8a098;font-size:22px}
#mgCpy .need i.on{border-color:#e8a020;background:#ffd447;color:#2a1a08;transform:scale(1.15)}
#mgCpy .need i.ok{border-color:#3a9a6a;background:#3a9a6a;color:#fff}
#mgCpy .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgCpy .msg{position:absolute;left:0;right:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all}
#mgCpy .msg.on{opacity:1}
#mgCpy .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgCpy .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgCpy .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgCpy .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgCpy .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;
const SETS=3,PAGES=4,SEATS=['사장님','부장님','팀장님'],PCOL=['#e84a3a','#2a78d8','#2a9a5a','#8a4ac8'];
const COP={x:-1,z:-4.1},STP={x:-7.2,z:-3.6};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgCpyCss')){const s=document.createElement('style');s.id='mgCpyCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgCpy';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x2a2a38);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xfff6ea,0x605868,.68));
  const sun=new THREE.DirectionalLight(0xfff0d8,.4);sun.position.set(-5,13,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const put=(m,x,y,z,par)=>{m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const BX=(w,h,d,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c),x,y,z,par);
  const CY=(rt,rb,h,c,x,y,z,par)=>put(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,18),typeof c==='number'?M(c):c),x,y,z,par);
  const SP=(r,c,x,y,z,par,s)=>{const m=put(new THREE.Mesh(new THREE.SphereGeometry(r,12,9),typeof c==='number'?M(c):c),x,y,z,par);if(s)m.scale.set(s[0],s[1],s[2]);return m};
  const G=(par,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(par||scene).add(g);return g};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const label=(s,x,y,z,par,wd,bg,fg)=>{const c=document.createElement('canvas');c.width=384;c.height=72;const g=c.getContext('2d');
    const paint=(t,b,f)=>{g.clearRect(0,0,384,72);g.fillStyle=b||'rgba(255,250,236,.96)';g.fillRect(6,8,372,56);g.fillStyle=f||'#2a1a24';g.font="900 36px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,192,38,356)};
    paint(s,bg,fg);const tx=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false}));const w=wd||2;sp.scale.set(w,w*.1875,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);
    sp.set=(t,b,f)=>{paint(t,b,f);tx.needsUpdate=true};return sp};
  const person=(o,h)=>{let p=null;try{p=W3.person(Object.assign({noProp:true,age:28},o))}catch(e){}
    if(!p){const g=new THREE.Group();BX(.5,.9,.34,(o.outfit||{}).top||0x5a6a8a,0,.65,0,g);BX(.4,.4,.4,0xffdcc0,0,1.35,0,g);scene.add(g);return{g}}
    const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar((h||2.05)/Math.max(1,b.max.y-b.min.y));scene.add(p.g);return p};
  const pose=(p,n,t)=>{if(W3.pose&&p.g.children.length)try{W3.pose(p,n,t)}catch(e){}};

  /* ---- 복사실 ---- */
  BX(19,.2,12,0x8a96a8,0,-.1,.3);for(let x=-9;x<9.5;x+=1.5)BX(.03,.012,12,0x7a8698,x,.006,.3);
  BX(19,4.6,.3,0xd8d4c8,0,2.2,-5.85);BX(.3,4.6,12,0xc8c4b8,-9.6,2.2,.3);BX(.3,4.6,12,0xc8c4b8,9.6,2.2,.3);
  BX(3,1.8,.06,0xf8f8f4,5.6,2.6,-5.68);label('회의 10분 전!',5.6,2.9,-5.55,null,2.6,'#e84a3a','#fff');
  /* 방 꾸미기: 카펫 타일, 창, 문, 화이트보드, 책장, 정수기 */
  {const P=(w,h,map,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m};
    const floor=P(18.9,11.8,tex(756,472,(g,w,h)=>{for(let y=0;y*48<h;y++)for(let x=0;x*48<w;x++){g.fillStyle=['#5f7496','#6c82a4','#667a9c'][(x*3+y*5)%3];g.fillRect(x*48,y*48,48,48);g.fillStyle='rgba(255,255,255,.07)';for(let i=4;i<48;i+=8)(x+y)%2?g.fillRect(x*48+i,y*48,2,48):g.fillRect(x*48,y*48+i,48,2)}}),0,.016,.3);floor.rotation.x=-Math.PI/2;
    P(18.9,4.6,tex(756,184,(g,w,h)=>{g.fillStyle='#e6dcc6';g.fillRect(0,0,w,h);g.fillStyle='#b98a5a';g.fillRect(0,h-44,w,44);g.fillStyle='rgba(0,0,0,.16)';for(let x=0;x<w;x+=42)g.fillRect(x,h-44,2,44);g.fillStyle='#8a6038';g.fillRect(0,h-48,w,5)}),0,2.3,-5.69);
    const city=tex(240,150,(g,w,h)=>{g.fillStyle='#f8f4ea';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#86c4ee');gr.addColorStop(1,'#e4f4ff');g.fillStyle=gr;g.fillRect(8,8,w-16,h-16);for(let i=0;i<8;i++){const bh=40+(i*41%60);g.fillStyle=i%2?'#8aa0bc':'#a8b8cc';g.fillRect(10+i*28,h-10-bh,24,bh);g.fillStyle='#f8f4d8';for(let y=h-bh;y<h-20;y+=14){g.fillRect(14+i*28,y,5,6);g.fillRect(24+i*28,y,5,6)}}g.fillStyle='#f8f4ea';g.fillRect(w/2-3,8,6,h-16)});
    for(const x of [-7.2,-4.4])P(2.4,1.5,city,x,2.9,-5.66,{emissive:0x333333});
    P(2.6,1.4,tex(260,140,(g,w,h)=>{g.fillStyle='#8a8a94';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(6,6,w-12,h-12);g.strokeStyle='#2a78d8';g.lineWidth=4;g.beginPath();g.moveTo(24,108);g.lineTo(62,84);g.lineTo(100,94);g.lineTo(146,44);g.stroke();g.fillStyle='#e84a3a';for(let i=0;i<4;i++)g.fillRect(168+i*20,112-i*18,13,i*18+8);g.fillStyle='#2a2a34';g.font='bold 18px sans-serif';g.fillText('주간 회의',22,30)}),-1.2,2.9,-5.66);
    /* 수레가 드나드는 문 */
    BX(2.0,3.1,.08,0x7a5436,2.2,1.55,-5.66);BX(1.7,2.9,.06,0x9a6e46,2.2,1.45,-5.6);BX(.5,.7,.03,MB(0xbfe4f4),2.2,2.2,-5.56);BX(.1,.1,.1,0xd8b848,2.8,1.4,-5.55);
    /* 책장과 서류철 */
    for(const x of [-8.6,8.2]){BX(1.6,2.2,.4,0x8a6a48,x,1.1,-5.48);for(let r=0;r<3;r++){BX(1.46,.55,.02,0x4a3624,x,.45+r*.68,-5.27);for(let k=0;k<8;k++)BX(.13,.42+(k%3)*.04,.22,[0xd8483a,0x2a78d8,0x2a9a5a,0xe8c040][(k+r)%4],x-.6+k*.17,.42+r*.68,-5.22)}}
    /* 정수기 · 화분 · 시계 */
    BX(.55,1.1,.5,0xf0f0f4,4.0,.55,-5.4);CY(.24,.24,.55,MB(0x8ac8f0,{transparent:true,opacity:.75}),4.0,1.4,-5.4);BX(.08,.08,.08,0x2a78d8,3.88,.85,-5.13);BX(.08,.08,.08,0xe84a3a,4.12,.85,-5.13);
    for(const [x,z] of [[-9.25,-2.2],[9.0,-5.0]]){CY(.34,.26,.5,0xc87a4a,x,.25,z);for(let k=0;k<6;k++)SP(.3-k*.015,[0x3a8a4a,0x4aa85a][k%2],x+((k%3)-1)*.14,.7+k*.14,z+((k%2)-.5)*.14)}
    P(.8,.8,tex(96,96,(g)=>{g.fillStyle='#3a3a44';g.beginPath();g.arc(48,48,47,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(48,48,40,0,7);g.fill();g.strokeStyle='#3a3a44';g.lineWidth=5;g.beginPath();g.moveTo(48,48);g.lineTo(48,20);g.moveTo(48,48);g.lineTo(70,48);g.stroke()}),.6,3.8,-5.66,{transparent:true})}
  /* 복사기 */
  const cop=G(null,COP.x,0,COP.z);BX(2.6,1.15,1.5,0xe4e4ea,0,.6,0,cop);BX(2.7,.22,1.6,0x5a5a66,0,1.28,0,cop);const lid=BX(2.3,.16,1.3,0xf0f0f4,0,1.5,-.05,cop);
  BX(1.5,.1,.06,0x18181c,-.2,.95,.76,cop);BX(1.5,.06,.6,0xc8c8d0,-.2,.85,.95,cop);BX(.6,.3,.06,0x2a2a34,.85,1.0,.77,cop);const lampM=MB(0x4aff8a);SP(.09,lampM,1.05,1.08,.82,cop);
  for(const y of[.2,.5]){BX(2.3,.03,.02,0x9a9aa4,0,y,.76,cop);BX(.5,.07,.05,0x7a7a84,0,y+.12,.77,cop)}
  const copTag=label('🖨️ 복사기',COP.x,2.5,COP.z,null,2.4);
  const smoke=[0,1,2,3,4,5].map(()=>SP(.18,new THREE.MeshLambertMaterial({color:0x6a6a72,transparent:true,opacity:.7,depthWrite:false}),COP.x,-3,COP.z));
  /* 스테이플러 책상 */
  BX(2,.1,1.1,0xc89a62,STP.x,.95,STP.z);for(const s of[-1,1])BX(.12,.92,1,0x8a6a48,STP.x+s*.9,.46,STP.z);
  BX(.9,.1,.28,0x3a3a44,STP.x,1.06,STP.z);const stTop=BX(.9,.16,.24,0xd8383a,STP.x,1.24,STP.z);label('스테이플러',STP.x,2.3,STP.z,null,2.2);
  /* 회의 탁자 · 의자(아직 아무도 없다) */
  BX(2.6,.14,5.4,0x8a5a3a,6.6,.9,.9);for(const z of[-1.2,3])BX(1.6,.85,.3,0x6a4226,6.6,.42,z);
  const seats=SEATS.map((n,i)=>{const z=-.8+i*1.7;const cx=8.55;BX(.75,.12,.75,0x3a4050,cx,.55,z);BX(.12,.9,.75,0x3a4050,cx+.38,1.05,z);CY(.07,.07,.5,0x6a6a72,cx,.28,z);CY(.34,.34,.06,0x6a6a72,cx,.04,z);
    BX(.7,.02,.9,0x2a4a3a,7.2,.98,z);return{n,z,done:false,tag:label(n+' 자리',7.3,1.75,z,null,1.8)}});

  /* ---- 선풍기 · 서류 수레 ---- */
  const fan=G(null,-8.4,0,2);CY(.45,.5,.12,0x5a5a66,0,.06,0,fan);CY(.07,.07,1.3,0x9a9aa4,0,.7,0,fan);const fanHead=G(fan,0,1.45,0);
  {const ring=put(new THREE.Mesh(new THREE.TorusGeometry(.62,.05,8,28),M(0x8a8a94)),.18,0,0,fanHead);ring.rotation.y=Math.PI/2}SP(.2,0x3a78c8,0,0,0,fanHead);
  const blades=G(fanHead,.2,0,0);for(let i=0;i<3;i++){const b=G(blades);b.rotation.x=i*Math.PI*2/3;BX(.04,.46,.24,0x8ac8f0,0,.28,0,b)}
  const winds=[0,1,2,3,4,5,6].map(i=>{const m=BX(1.3,.03,.07,MB(0xffffff,{transparent:true,opacity:.6}),0,-3,0);m.castShadow=false;return{m,o:i*2.3,dz:rnd(-1.1,1.1),y:rnd(.3,1.8)}});
  const windWarn=label('❗ 선풍기 돌풍',-7,2.7,2,null,2.4,'#e84a3a','#fff');windWarn.visible=false;
  const F={st:'off',t:9,z:2};
  const cart=G(null,2.2,0,-20);BX(1.1,.1,1.5,0x9aa4ae,0,.45,0,cart);BX(1.1,.1,1.5,0x9aa4ae,0,1.0,0,cart);for(const x of[-.5,.5])for(const z of[-.7,.7]){BX(.07,1.2,.07,0x6a727c,x,.65,z,cart);SP(.11,0x18181c,x,.1,z,cart)}
  for(const [z,h,c] of[[-.35,.45,0xd8b888],[.35,.3,0x8a5a3a]])BX(.8,h,.55,c,0,1.05+h/2,z,cart);
  const pusher=person({male:true,age:33,outfit:{top:0x8ab87a,jacket:null,tie:null,bottom:0x3a3a48,skirt:false}},2.0);
  const cartWarn=label('❗ 수레 지나가요',2.2,1.4,3.8,null,2.4,'#e84a3a','#fff');cartWarn.visible=false;
  const K={st:'wait',t:12,x:2.2,z:-20,dir:1};

  /* ---- 종이 ---- */
  const PTEX={};const pageTex=(n,bad)=>{const k=n+(bad?'b':'');return PTEX[k]||(PTEX[k]=tex(128,170,(g,w,h)=>{g.fillStyle='#fdfcf6';g.fillRect(0,0,w,h);g.strokeStyle='#5a5a66';g.lineWidth=5;g.strokeRect(3,3,w-6,h-6);
    g.fillStyle=PCOL[n-1];g.fillRect(12,12,w-24,16);g.font="900 92px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),w/2,92);
    g.fillStyle='#b8b4ac';for(let i=0;i<2;i++)g.fillRect(20,140+i*12,w-40,5);
    if(bad){g.fillStyle='rgba(24,18,22,.88)';for(const [x,y,r] of[[34,66,30],[78,104,36],[96,52,18],[44,128,20],[70,80,22]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}}}))};
  const pages=[];
  const spawnPage=(n,bad,tx,tz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.26),new THREE.MeshBasicMaterial({map:pageTex(n,bad),side:THREE.DoubleSide,color:0xe8e6e0}));m.rotation.order='YXZ';scene.add(m);
    if(tx==null){for(let i=0;i<20;i++){tx=rnd(-6.4,3.9);tz=rnd(-1.6,4.4);if(!pages.some(p=>Math.hypot(p.tx-tx,p.tz-tz)<1.3))break}}
    const p={n,bad,m,tx,tz,fly:0,y:.04+Math.random()*.02,ry:rnd(-.3,.3)};pages.push(p);return p};
  const dropPage=p=>{scene.remove(p.m);p.m.geometry.dispose();p.m.material.dispose();pages.splice(pages.indexOf(p),1)};

  /* ---- 나 ---- */
  const me=person({male,age:24,skin:LK?LK.skin:undefined,hair:LK?LK.hair:undefined,look:LK,outfit:{top:0xf2f2f2,jacket:null,tie:male?0x1c3a7a:null,ribbon:male?null:0x1c3a7a,bottom:0x2a2e3a,shoe:0x141418,skirt:false,hood:null,cap:null,hat:0,bag:null,costume:null}});
  const P={x:-1,z:2,yaw:Math.PI,stun:0,safe:0,vx:0};
  const hand=G(null,0,0,0);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.45,4),MB(0xffd447,{depthTest:false}));aim.rotation.x=Math.PI;aim.renderOrder=8;aim.visible=false;scene.add(aim);

  /* ---- 화면 글자 ---- */
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),need=el('need'),legend=el('legend'),msg=el('msg');
  legend.textContent='W A S D 걷기 · K 줍기 / 스테이플러 / 놓기 / 걸린 종이 빼기';
  let fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,msgT=0;
  let set=0,got=0,stapled=false,jam=0,jamT=13,spawnT=.3,press=0;
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.6};
  const draw=()=>{hud.innerHTML=`<span>🖨️ 폭주하는 복사기</span><span>💥 실수 ${fails}</span>`;
    const n=Math.min(set+1,SETS);
    if(set>=SETS){need.innerHTML=`<span>${SETS}부 모두 완성!</span>`;return}
    need.innerHTML=`<span>${n}/${SETS}부 ·</span>`+Array.from({length:PAGES},(_,i)=>`<i class="${i<got?'ok':i===got&&!stapled?'on':''}">${i+1}</i>`).join('')+`<span>${stapled?'→ 회의 탁자 빈자리에!':got>=PAGES?'→ 스테이플러로!':'순서대로 줍기'}</span>`};
  const handDraw=()=>{while(hand.children.length)hand.remove(hand.children[0]);if(!got&&!stapled)return;const n=stapled?PAGES:got;
    for(let i=0;i<n;i++){const m=BX(.55,.035,.7,0xfdfcf6,i*.025,i*.045,-i*.025,hand);if(i===n-1&&stapled){BX(.14,.03,.06,0x3a3a44,-.18,i*.045+.035,-.25,hand)}}};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 행동 ---- */
  const near=()=>{
    if(jam>0&&Math.hypot(P.x-COP.x,P.z-(COP.z+1.4))<1.7)return{kind:'jam',x:COP.x,z:COP.z,y:3.3};
    if(!stapled&&got>=PAGES&&Math.hypot(P.x-STP.x,P.z-(STP.z+1.1))<1.6)return{kind:'staple',x:STP.x,z:STP.z,y:2.9};
    if(stapled){let best=null,bd=1.5;for(const s of seats){const d=Math.hypot(P.x-4.6,P.z-s.z);if(!s.done&&d<bd){bd=d;best={kind:'seat',s,x:7.2,z:s.z,y:2.3}}}return best}
    if(got<PAGES){let best=null,bd=.95;for(const p of pages){const d=Math.hypot(P.x-p.tx,P.z-p.tz);if(p.fly>=1&&d<bd){bd=d;best={kind:'page',p,x:p.tx,z:p.tz,y:1.1}}}return best}
    return null};
  function act(){
    if(state!=='play'||P.stun>0)return;const n=near();if(!n)return;
    if(n.kind==='jam'){jam--;lid.rotation.x=jam?-.5:0;lid.position.y=jam?1.8:1.5;if(jam)say(jam===2?'걸린 종이를 잡고… (K 2번 더)':'쭈욱! (K 1번 더)',1.2);else{say('휴, 다시 돌아간다',1.4);jamT=rnd(12,17)}}
    else if(n.kind==='page'){const p=n.p;
      if(p.bad){fails++;say('⬛ 얼룩진 종이는 못 써!',1.6);dropPage(p)}
      else if(p.n!==got+1){fails++;say(`${got+1}쪽 차례인데 ${p.n}쪽이야!`,1.6)}
      else{got++;dropPage(p);say(got<PAGES?`${got}쪽!`:'다 모았다! 스테이플러로',1.2);handDraw()}}
    else if(n.kind==='staple'){stapled=true;press=.35;say('철컥!',1);handDraw()}
    else if(n.kind==='seat'){const s=n.s;s.done=true;s.tag.set(s.n+' ✔','#3a9a6a','#fff');for(let i=0;i<PAGES;i++)BX(.5,.015,.66,0xfdfcf6,7.2+i*.02,1.0+i*.018,s.z-i*.02);
      set++;got=0;stapled=false;handDraw();if(set>=SETS){draw();finish();return}say(set===SETS-1?'마지막 한 부! 복사기가 더 빨라진다':'한 부 완성!',1.8)}
    draw()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🖨️ 회의 자료 준비 끝!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'한 장도 안 틀렸다. '}${g==='S'?'사장님이 "자료가 깔끔하군" 하고 이름을 물었다.':g==='A'?'팀장님이 엄지를 살짝 들어 보인다.':g==='B'?'회의 시작과 동시에 간신히 내려놓았다.':'3쪽 다음에 1쪽… 회의실이 잠시 조용해졌다.'}</p>`,'회의실 나가기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight;renderer.setSize(W,H,false);cam.aspect=W/H;cam.fov=clamp(2*Math.atan(.56/cam.aspect)*180/Math.PI,44,78);cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  /* 걸을 수 있는 곳: 복사기 · 책상 · 탁자는 지나갈 수 없다 */
  const blocked=(x,z)=>(Math.abs(x-COP.x)<1.6&&z<COP.z+1.15)||(Math.abs(x-STP.x)<1.3&&z<STP.z+.85)||(x>5&&z>-2&&z<3.9)||(Math.hypot(x+8.4,z-2)<.75);
  const move=(dx,dz)=>{const nx=clamp(P.x+dx,-8.9,8.9),nz=clamp(P.z+dz,-5,5.1);if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz};

  function world(dt){
    /* 복사기 · 걸림 */
    if(jam<=0){jamT-=dt;if(jamT<=0){jam=3;say('⚠ 종이 걸림! 복사기에서 K',2)}
      spawnT-=dt;if(spawnT<=0){spawnT=set>=SETS-1?.55:.8;
        const want=Math.min(got+1,PAGES),has=pages.some(p=>p.n===want&&!p.bad);const n=(!has||Math.random()<.25)?want:1+Math.floor(Math.random()*PAGES);
        spawnPage(n,has&&Math.random()<(set>=SETS-1?.28:.18));
        if(pages.length>15){const old=pages.find(p=>p.n!==want||p.bad)||pages[0];dropPage(old)}}}
    lampM.color.set(jam>0?(Math.sin(t*12)>0?0xff3a2a:0x6a1a1a):0x4aff8a);copTag.tagS!==jam>0&&(copTag.tagS=jam>0,copTag.set(jam>0?'⚠ 종이 걸림!':'🖨️ 복사기',jam>0?'#e84a3a':undefined,jam>0?'#fff':undefined));
    cop.position.x=COP.x+(jam>0?0:Math.sin(t*40)*.015);
    smoke.forEach((s,i)=>{const k=(t*.7+i/6)%1;s.position.set(COP.x+Math.sin(i*2+t)*.5,jam>0?1.6+k*1.6:-3,COP.z);s.scale.setScalar(.6+k)});
    /* 선풍기 */
    F.t-=dt;
    if(F.st==='off'){if(F.t<=0){F.st='warn';F.t=1.4;F.z=clamp(P.z,0,3.5)}}
    else if(F.st==='warn'){if(F.t<=0){F.st='blow';F.t=2.2}}
    else{if(Math.abs(P.z-F.z)<1.5&&P.x<4)move(2.4*dt,0);
      for(const p of pages)if(p.fly>=1&&Math.abs(p.tz-F.z)<1.5){p.tx=Math.min(4,p.tx+3.6*dt);p.ry+=dt*1.5*(p.tx<4?1:0)}
      if(F.t<=0){F.st='off';F.t=rnd(8,13);pages.forEach(p=>p.ry=clamp(Math.sin(p.ry)*.35,-.35,.35))}}
    fan.position.z+=((F.st==='off'?2:F.z)-fan.position.z)*Math.min(1,dt*4);blades.rotation.x+=dt*(F.st==='off'?2:F.st==='warn'?9:30);
    windWarn.visible=F.st==='warn'&&Math.sin(t*14)>-.3;windWarn.position.z=F.z;
    winds.forEach(w=>{const k=(t*9+w.o*2)%13;w.m.position.set(-7.5+k,F.st==='blow'?w.y:-3,F.z+w.dz)});
    /* 서류 수레 */
    K.t-=dt;
    if(K.st==='wait'){if(K.t<=0){K.st='warn';K.t=1.3;K.dir=Math.random()<.5?1:-1;K.x=rnd(-4.5,3);K.z=K.dir>0?-1.9:6.4}}
    else if(K.st==='warn'){cartWarn.position.set(K.x,1.4,K.dir>0?-1.6:4.4);if(K.t<=0){K.st='go';if(K.dir>0)K.z=-2.2}}
    else{K.z+=K.dir*4.6*dt;if(P.safe<=0&&Math.abs(P.x-K.x)<.9&&Math.abs(P.z-K.z)<1.2){P.safe=1.8;P.stun=.7;move(P.x<K.x?-1:1,0);
        if(got||stapled){fails++;const n=stapled?PAGES:got;stapled=false;got=0;for(let i=0;i<n;i++)spawnPage(i+1,false,clamp(P.x+rnd(-1.6,1.6),-6.4,4),clamp(P.z+rnd(-1.4,1.4),-1.6,4.4)).fly=1;say('💥 수레에 부딪혀 종이가 쏟아졌다!',2);handDraw();draw()}
        else say('🛒 "비켜요 비켜!"',1.2)}
      if((K.dir>0&&K.z>6.5)||(K.dir<0&&K.z<-2.4)){K.st='wait';K.t=rnd(6,10)}}
    cartWarn.visible=K.st==='warn'&&Math.sin(t*14)>-.3;cart.visible=pusher.g.visible=K.st==='go';cart.position.set(K.x,0,K.z);pusher.g.position.set(K.x,0,K.z-K.dir*1.2);pusher.g.rotation.y=K.dir>0?0:Math.PI;pose(pusher,'walk',t)}

  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    let moving=false;
    if(state==='play'&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const n=Math.hypot(ix,iz);
      if(n>0){ix/=n;iz/=n;moving=true;move(ix*5*dt,iz*5*dt);P.yaw=Math.atan2(ix,iz)}}
    if(state==='play')world(dt);
    /* 뿜어져 나온 종이는 포물선으로 날아와 눕는다 */
    for(const p of pages){if(p.fly<1){p.fly=Math.min(1,p.fly+dt*1.5);const k=p.fly,sx=COP.x-.2,sz=COP.z+1;p.m.position.set(sx+(p.tx-sx)*k,.9+(p.y-.9)*k+Math.sin(k*Math.PI)*2,sz+(p.tz-sz)*k);p.m.rotation.set(-Math.PI/2+Math.sin(k*9)*.8*(1-k),p.ry*k+(1-k)*4,0)}
      else{p.m.position.set(p.tx,p.y,p.tz);p.m.rotation.set(-Math.PI/2,p.ry,0)}}
    if(press>0)press-=dt;stTop.position.y=press>0?1.15:1.24;
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*24)*.18:0;
    pose(me,moving?'walk':'idle',t);
    const holding=got>0||stapled;if(holding&&me.arms){me.arms[0].rotation.set(-1.25,0,-.12);me.arms[1].rotation.set(-1.25,0,.12)}
    hand.visible=holding;hand.position.set(P.x+Math.sin(P.yaw)*.6,1.05,P.z+Math.cos(P.yaw)*.6);hand.rotation.y=P.yaw;
    ring.position.set(P.x,.07,P.z);
    const n=state==='play'?near():null;aim.visible=!!n;if(n)aim.position.set(n.x,n.y+Math.sin(t*7)*.1,n.z);
    cam.position.set(P.x*.1,13.5,11.6);cam.lookAt(P.x*.1,0,-.4)}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[복사기]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();
  overlay(`<h2>🖨️ 폭주하는 복사기</h2><p>회의 10분 전, 복사기가 자료를 마구 뿜어낸다! 1쪽부터 4쪽까지 <b>순서대로</b> 주워 스테이플러로 찍고, 회의 탁자 자리에 놓자. 모두 3부.<br>까맣게 얼룩진 종이는 줍지 말 것.</p><p>W A S D 걷기 · K 줍기 / 스테이플러 / 놓기 / 걸린 종이 빼기<br>종이 걸림 · 선풍기 돌풍 · 서류 수레 조심!</p>`,'시작하기',()=>{state='play';say('"이걸 언제 다 모아?!"',1.8)});
  window.__cpyDbg={P,keys,act,step,pages,F,K,seats,spawnPage,COP,STP,setJam(){jamT=0},get got(){return got},get set(){return set},get stapled(){return stapled},get jam(){return jam},get state(){return state},get fails(){return fails}};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c2_copier={title:'폭주하는 복사기',run};
})();
