/* ===== 🚗 운전면허 도로주행 (20살 공통 미니게임) =====
 * 3D 게임. 연습 차를 직접 몰아 시험 코스를 돌고 마지막에 주차한다.
 * W 액셀 · S 브레이크/후진 · A D 핸들 · K 안전벨트 / 깜빡이 / 주차 완료
 * 시간 제한 없음. 실수 = 벨트 · 신호 · 깜빡이 · 보행자 · 과속 · 차로 이탈 · 충돌
 * 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgDrv{position:absolute;inset:0;background:#2a2a38;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgDrv canvas{display:block;height:100%}
#mgDrv .hud{position:absolute;left:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none;box-sizing:border-box}
#mgDrv .side{position:absolute;right:0;top:0;bottom:0;background:#34303e;border-left:5px solid #4a9ae8;display:flex;flex-direction:column;gap:10px;padding:10px;box-sizing:border-box;pointer-events:none}
#mgDrv .card{background:#fff8e6;color:#2a1a20;border-radius:12px;padding:10px 12px;font-size:16px;line-height:1.6;word-break:keep-all}
#mgDrv .card b{display:block;font-weight:400;font-size:20px;color:#8a4a1a}
#mgDrv .card .ok{color:#8a8a8a;text-decoration:line-through}
#mgDrv .card small{font-size:14px;color:#6a5a5a;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgDrv .legend{position:absolute;left:0;bottom:10px;width:max-content;max-width:70%;padding:6px 16px;border-radius:999px;background:rgba(20,12,24,.8);text-align:center;font-size:16px;pointer-events:none}
#mgDrv .msg{position:absolute;left:0;bottom:64px;text-align:center;font-size:28px;text-shadow:0 3px 10px #000,0 0 6px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px;word-break:keep-all;box-sizing:border-box}
#mgDrv .msg.on{opacity:1}
#mgDrv .ov{position:absolute;inset:0;z-index:2;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgDrv .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgDrv .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgDrv .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgDrv .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDrvCss')){const s=document.createElement('style');s.id='mgDrvCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};const male=ctx.male!==false,LK=SS.look||null;
  const wrap=document.createElement('div');wrap.id='mgDrv';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xbfe4f8);
  const cam=new THREE.PerspectiveCamera(48,1,.1,220);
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



  /* ---- 코스 ---- */
  const W=3.5,PTS=[[0,8],[0,-28],[28,-28],[28,-56],[56,-56],[56,-16]];
  const SEG=PTS.slice(0,-1).map((a,i)=>{const b=PTS[i+1],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);return{a,b,len,ux:dx/len,uz:dz/len,h:Math.atan2(dx,dz)}});
  const TURN=['R','L','R','R'];   // 1~4번 모퉁이에서 켜야 하는 깜빡이
  const LOT={x0:44,x1:64,z0:-20,z1:-2},BAY={x:52,z:-7.2};
  const flat=(w,d,c,x,y,z)=>{const m=BX(w,.02,d,c,x,y,z);m.castShadow=false;return m};
  const ground=BX(200,.2,200,0x8ac87a,28,-.12,-30);ground.castShadow=false;
  SEG.forEach(s=>{const hor=Math.abs(s.ux)>.5,cx=(s.a[0]+s.b[0])/2,cz=(s.a[1]+s.b[1])/2,L=s.len+W*2;
    flat(hor?L+.7:W*2+.7,hor?W*2+.7:L+.7,0xd8d4c8,cx,-.02,cz)});
  SEG.forEach(s=>{const hor=Math.abs(s.ux)>.5,cx=(s.a[0]+s.b[0])/2,cz=(s.a[1]+s.b[1])/2,L=s.len+W*2;
    flat(hor?L:W*2,hor?W*2:L,0x5a5e68,cx,0,cz);for(let d=4;d<s.len-3;d+=3.4)flat(hor?1.6:.18,hor?.18:1.6,0xffd447,s.a[0]+s.ux*d,.015,s.a[1]+s.uz*d)});
  flat(LOT.x1-LOT.x0,LOT.z1-LOT.z0,0x6a6e78,(LOT.x0+LOT.x1)/2,.022,(LOT.z0+LOT.z1)/2);
  for(const x of[46.6,50.2,53.8,57.4])flat(.14,6.4,0xffffff,x,.04,-6);
  flat(3.4,6.2,0x4a8ad8,BAY.x,.036,-6);label('🅿 여기에 주차',BAY.x,3.4,-4,null,3.6,'#2a6ac8','#fff');
  /* 정지선 · 신호등 (1번 길) */
  flat(W*2,.4,0xffffff,0,.02,-16);
  CY(.14,.14,3.6,0x55555e,W+.6,1.8,-16.6);BX(.7,1.9,.5,0x22222a,W+.6,4.3,-16.6);
  const lamps=[[0xff3a2a,4.9],[0xffd020,4.3],[0x2ae86a,3.7]].map(([c,y])=>{const m=SP(.24,MB(0x333338),W+.6,y,-16.3);m.userData.c=c;return m});
  /* 횡단보도 (2번 길) */
  for(let z=-31;z<=-25;z+=1.1)flat(2.4,.55,0xffffff,14,.02,z);
  const ped={p:person({male:false,age:30,outfit:{top:0xe86a8a,jacket:null,tie:null,ribbon:null,bottom:0x4a5a8a}},2.0),z:-22.6,st:0};
  /* 어린이보호구역 (3번 길) */
  flat(W*2,21,0xa85a4a,28,.006,-42);label('🚸 어린이보호구역 30',28,3.6,-32.5,null,5,'#ffd447','#2a1a08');label('보호구역 끝',28,3,-52.6,null,3);
  /* 길가 집 · 나무 */
  const nearRoad=(x,z,m)=>SEG.some(s=>{const t=clamp((x-s.a[0])*s.ux+(z-s.a[1])*s.uz,0,s.len);return Math.hypot(x-s.a[0]-s.ux*t,z-s.a[1]-s.uz*t)<m})||(x>LOT.x0-3&&x<LOT.x1+3&&z>LOT.z0-3&&z<LOT.z1+3);
  {let n=0;for(let x=-14;x<=72;x+=7)for(let z=-70;z<=16;z+=7){n++;const jx=x+((n*37)%5)-2,jz=z+((n*53)%5)-2;if(nearRoad(jx,jz,W+3))continue;
    if(n%3){CY(.18,.24,1.1,0x8a5a36,jx,.55,jz);SP(.9,[0x4a9a4a,0x5aaa4a,0x3a8a5a][n%3],jx,1.7,jz)}
    else{const h=1.6+(n%4)*.5;BX(2.6,h,2.4,[0xf0d8b0,0xe8b0a0,0xbfd8e8,0xf4f0e0][n%4],jx,h/2,jz);const r=CY(0,2.2,1.1,0xb85a4a,jx,h+.55,jz);r.rotation.y=Math.PI/4}}}

  /* 길 가장자리선 · 연석 · 가로등 · 표지판 · 덤불과 꽃 · 먼 산과 구름 */
  {const other=(s,x,z,m)=>SEG.some(o=>{if(o===s)return false;const t=clamp((x-o.a[0])*o.ux+(z-o.a[1])*o.uz,0,o.len);return Math.hypot(x-o.a[0]-o.ux*t,z-o.a[1]-o.uz*t)<m})||(x>LOT.x0-1&&x<LOT.x1+1&&z>LOT.z0-1&&z<LOT.z1+1);
    SEG.forEach((s,si)=>{const nx=s.uz,nz=-s.ux,hor=Math.abs(s.ux)>.5;
      for(const side of[-1,1]){for(let d=0,i=0;d<=s.len;d+=1.2,i++){const x=s.a[0]+s.ux*d,z=s.a[1]+s.uz*d;
          const ex=x+nx*side*(W-.35),ez=z+nz*side*(W-.35);if(!other(s,ex,ez,W))flat(hor?1.2:.14,hor?.14:1.2,0xf4f4f0,ex,.012,ez);
          const cx=x+nx*side*(W+.16),cz=z+nz*side*(W+.16);if(!other(s,cx,cz,W+.1))BX(hor?1.16:.28,.18,hor?.28:1.16,i%2?0xf4f0e8:0x9a968c,cx,.08,cz)}
        for(let d=5;d<s.len-3;d+=11){const x=s.a[0]+s.ux*d+nx*side*(W+1.1),z=s.a[1]+s.uz*d+nz*side*(W+1.1);if(other(s,x,z,W+.8)||(si===0&&Math.abs(z+16)<2))continue;
          if(side>0){CY(.09,.12,3.4,0x5a6270,x,1.7,z);BX(hor?.14:.9,.12,hor?.9:.14,0x5a6270,x-nx*side*.4,3.42,z-nz*side*.4);SP(.2,MB(0xfff2b0),x-nx*side*.8,3.3,z-nz*side*.8)}
          else{for(let k=0;k<3;k++){const bx=x+s.ux*(k-1)*.6,bz=z+s.uz*(k-1)*.6;SP(.4,0x4a9a4a,bx,.28,bz);SP(.1,[0xffd84a,0xff8ab0,0xffffff][k],bx,.68,bz)}}}}});
    const sign=(x,z,col,t)=>{CY(.08,.08,2.4,0x8a8a92,x,1.2,z);label(t,x,2.7,z,null,2,col,'#fff')};
    sign(-W-1,-6,'#2a6ac8','천천히');sign(W+1.2,-25,'#c83a2a','횡단보도');sign(20,-28-W-1.2,'#2a8a5a','도로주행');sign(56+W+1.2,-34,'#2a6ac8','주차장 →');
    for(const [x,z,r,h,c] of[[-50,-105,26,20,0x6a9a6a],[-5,-118,34,28,0x7aa880],[45,-110,28,22,0x6a9a6a],[100,-115,34,26,0x86b08a],[125,-55,26,20,0x7aa880],[-62,-40,24,18,0x86b08a]]){const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),M(c));m.position.set(x,h/2-1,z);scene.add(m)}
    for(const [x,y,z] of[[-22,17,-80],[24,21,-95],[66,16,-85],[95,19,-45]])for(let k=0;k<4;k++)SP(2.4+(k%2),MB(0xffffff),x+k*2.6,y+(k%2),z,null,[1,.6,.8])}

  /* ---- 차 ---- */
  const car=(col,mine)=>{const g=G(null,0,0,0);BX(1.9,.62,3.6,col,0,.72,0,g);BX(1.7,.62,1.8,col,0,1.3,-.25,g);BX(1.72,.42,1.6,0x3a4a5a,0,1.34,-.25,g);BX(1.5,.44,1.84,0x3a4a5a,0,1.33,-.25,g);
    for(const x of[-.95,.95])for(const z of[-1.15,1.15]){const w=CY(.42,.42,.32,0x1a1a20,x,.42,z,g);w.rotation.z=Math.PI/2;const c=CY(.18,.18,.34,0xc8ccd4,x,.42,z,g);c.rotation.z=Math.PI/2}
    for(const x of[-.6,.6]){BX(.4,.2,.06,MB(0xfff8c0),x,.8,1.81,g);BX(.4,.2,.06,MB(0xc82a2a),x,.8,-1.81,g)}
    const u={g,bl:null,br:null};
    if(mine){BX(1.0,.34,.34,0xffd447,0,1.8,-.25,g);label('연습',0,2.25,-.25,g,1.3,'#ffd447','#2a1a08');
      const mk=x=>{const a=[1.86,-1.86].map(z=>BX(.24,.24,.08,MB(0x5a4020),x,.8,z,g));return a};u.bl=mk(.83);u.br=mk(-.83)}
    return u};
  const me=car(0xf4f4f8,true);
  const P={x:0,z:6,h:Math.PI,v:0,safe:0,belt:false,blink:null};
  const parked=[[48.4,-7.2],[55.6,-7.2]].map(([x,z],i)=>{const c=car(i?0xc84a4a:0x4a7ac8);c.g.position.set(x,0,z);return{x,z,h:0}});
  const cut1={c:car(0x2a2a32),x:40,z:-60.6,h:Math.PI/2,st:0};

  /* ---- 화면 글자 ---- */
  const el=c=>{const d=document.createElement('div');d.className=c;wrap.appendChild(d);return d};
  const hud=el('hud'),side=el('side'),legend=el('legend'),msg=el('msg');const carEl=document.createElement('div'),logEl=document.createElement('div');carEl.className=logEl.className='card';side.append(carEl,logEl);
  legend.textContent='W 액셀 · S 브레이크/후진 · A D 핸들 · K 벨트/깜빡이/주차';
  let fails=0,state='ready',t=0,raf=0,last=performance.now(),done=false,msgT=0,seg=0,light='g',lightT=0,lightUsed=false,cornerDone=[0,0,0,0],speedIn=false,speedBad=false,pedBad=false,beltBad=false,parkHint=false;
  const logs=[];
  const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.8};
  const miss=(s,short)=>{fails++;logs.unshift(short);say(s,2.4);draw()};
  const nextText=()=>{if(!P.belt)return 'K 로 안전벨트 매기';
    if(seg===0&&P.z>-16)return '신호등을 보고 직진';
    if(seg===4)return P.z>-24?'파란 칸에 주차하고 K':'직진해서 주차장으로';
    if(seg===1&&P.x<15)return '횡단보도 앞에서 조심';
    if(seg===2&&P.z<-32&&P.z>-52)return '30 이하로! 그다음 우회전';
    const s=SEG[seg],left=Math.hypot(P.x-s.b[0],P.z-s.b[1]);return `${TURN[seg]==='R'?'우회전 ➡':'⬅ 좌회전'}  ${Math.max(0,Math.round(left))}m 앞`};
  let lastUi='';
  function draw(){const kmh=Math.round(Math.abs(P.v)*5),n=nextText(),k=[fails,kmh,n,P.blink,P.belt,P.v<-.1].join();if(k===lastUi)return;lastUi=k;
    hud.innerHTML=`<span>🚗 도로주행 시험</span><span>💥 감점 ${fails}</span>`;
    carEl.innerHTML=`<b>${n}</b><div style="font-size:40px;line-height:1.2">${kmh}<small> km/h${P.v<-.1?' · 후진':''}</small></div><div>${P.belt?'🔒 벨트 착용':'❗ 벨트 안 맴'}</div><div style="font-size:24px">${P.blink==='L'?'🟠 ⬅ 왼쪽':P.blink==='R'?'오른쪽 ➡ 🟠':'<small>깜빡이 꺼짐</small>'}</div><small>K: 왼쪽 → 오른쪽 → 끄기</small>`;
    logEl.innerHTML='<b>📋 감점 기록</b>'+(logs.length?logs.slice(0,6).join('<br>'):'<small>아직 없음</small>')}
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 행동 ---- */
  const inBay=()=>Math.abs(P.x-BAY.x)<.9&&Math.abs(P.z-BAY.z)<1.3;
  function act(){if(state!=='play')return;
    if(!P.belt){P.belt=true;say('찰칵! 안전벨트를 맸다. 출발!',1.6);draw();return}
    if(seg===4&&Math.abs(P.v)<.3&&inBay()){if(Math.abs(Math.sin(P.h))<.34){P.v=0;finish()}else say('감독관: "차가 삐뚤어졌어요. 반듯하게!"',2);return}
    P.blink=P.blink===null?'L':P.blink==='L'?'R':null;draw()}
  function finish(){state='over';const g=gradeOf(fails),result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🚗 ${g==='C'?'겨우 합격…':'면허 합격!'}</h2><div class="g">${g}</div><p>${fails?`감점 ${fails}번. `:'감점 하나 없는 완벽한 주행. '}${g==='S'?'"혹시 전에 운전해 보셨어요?" 감독관이 놀란다.':g==='A'?'"좋아요, 합격입니다." 드디어 내 면허증!':g==='B'?'"…합격은 합격인데, 당분간 조심해요."':'감독관이 손잡이를 놓지 못한 채 도장을 찍었다.'}</p>`,'면허증 받기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}
  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const W=wrap.clientWidth||innerWidth,H=wrap.clientHeight||innerHeight,PW=Math.round(clamp(W*.23,200,280)),VW=Math.max(320,W-PW);
    renderer.setSize(VW,H,false);renderer.domElement.style.width=VW+'px';side.style.width=PW+'px';hud.style.width=msg.style.width=VW+'px';legend.style.left=Math.max(8,(VW-legend.offsetWidth)/2)+'px';
    cam.aspect=VW/H;cam.fov=clamp(2*Math.atan(.53/cam.aspect)*180/Math.PI,40,78);cam.updateProjectionMatrix()}
  addEventListener('resize',rs);

  const dots=(x,z,h)=>[.95,-.95].map(d=>[x+Math.sin(h)*d,z+Math.cos(h)*d]);
  const hitCar=o=>dots(P.x,P.z,P.h).some(a=>dots(o.x,o.z,o.h).some(b=>Math.hypot(a[0]-b[0],a[1]-b[1])<1.85));
  const nearOn=i=>{const s=SEG[i],u=clamp((P.x-s.a[0])*s.ux+(P.z-s.a[1])*s.uz,0,s.len),x=s.a[0]+s.ux*u,z=s.a[1]+s.uz*u;return{d:Math.max(Math.abs(P.x-x),Math.abs(P.z-z)),x,z,u}};
  /* 감점 뒤에는 차로 가운데에 다시 세워 준다 */
  function reset(){const s=SEG[seg];let u=nearOn(seg).u;u=clamp(u-2.5,seg?4.5:0,s.len);P.x=s.a[0]+s.ux*u;P.z=s.a[1]+s.uz*u;P.h=s.h;P.v=0;P.safe=1.5}

  function world(dt){
    /* 지금 몇 번째 길인가 · 모퉁이 깜빡이 */
    if(seg<4){const n=nearOn(seg+1);if(n.d<W&&n.u>4){if(!cornerDone[seg]){cornerDone[seg]=1;if(P.blink!==TURN[seg])miss(`감독관: "${TURN[seg]==='R'?'우회전':'좌회전'}할 땐 깜빡이!"`,'↪ 깜빡이 안 켬')}P.blink=null;seg++}}
    /* 신호등 */
    if(!lightUsed&&seg===0&&P.z<0){lightUsed=true;light='y';lightT=1.1}
    if(lightT>0){lightT-=dt;if(lightT<=0){if(light==='y'){light='r';lightT=4.5}else light='g'}}
    /* 보행자 */
    if(ped.st===0&&seg===1&&P.x>3){ped.st=1;say('감독관: "보행자 있어요!"',1.6)}
    if(ped.st===1){ped.z-=1.7*dt;if(ped.z<-33.4)ped.st=2}
    /* 끼어드는 차 */
    if(cut1.st===0&&seg===3&&P.x>29){cut1.st=1;say('감독관: "어어, 옆에 차 나온다!"',1.8)}
    if(cut1.st===1){cut1.x+=3.2*dt;cut1.z=Math.min(-56,cut1.z+2.6*dt);cut1.h=cut1.z<-56.1?Math.PI/2-.45:Math.PI/2;if(cut1.x>47)cut1.st=2}
    else if(cut1.st===2){cut1.x+=3.2*dt;cut1.z-=2.4*dt;cut1.h=Math.PI/2+.55;if(cut1.z<-62){cut1.st=3}}}

  function drive(dt){
    const go=keys.w?1:0,back=keys.s?1:0;
    if(go&&!P.belt&&!beltBad){beltBad=true;P.belt=true;miss('감독관: "안전벨트부터 매야죠!"','🔒 벨트 안 맴')}
    if(go)P.v=P.v<0?Math.min(0,P.v+14*dt):Math.min(10,P.v+4.2*dt);
    else if(back)P.v=P.v>0?Math.max(0,P.v-13*dt):Math.max(-3.2,P.v-3*dt);
    else P.v=Math.sign(P.v)*Math.max(0,Math.abs(P.v)-1.6*dt);
    const steer=(keys.a||0)-(keys.d||0);P.h+=steer*1.55*clamp(P.v/3.2,-1,1)*dt;
    const ox=P.x,oz=P.z;P.x+=Math.sin(P.h)*P.v*dt;P.z+=Math.cos(P.h)*P.v*dt;
    /* 정지선 */
    if(seg===0&&oz>-16&&P.z<=-16&&light==='r'){miss('감독관: "빨간불이에요!!"','🚦 신호 위반')}
    /* 횡단보도: 사람이 건너는 중에 지나가면 */
    if(seg===1&&!pedBad&&ped.st===1&&ped.z>-32&&((ox<12.4&&P.x>=12.4)||Math.hypot(P.x-14,P.z-ped.z)<1.8)){pedBad=true;miss('감독관: "보행자 먼저!!"','🚶 보행자 보호 위반');reset();P.x=Math.min(P.x,9)}
    /* 보호구역 속도 */
    speedIn=seg===2&&P.z<-31.5&&P.z>-52.5;if(speedIn&&!speedBad&&Math.abs(P.v)*5>32){speedBad=true;miss('감독관: "보호구역은 30이에요!"','🚸 과속')}
    if(!speedIn)speedBad=false;
    /* 차 · 길 밖 */
    const lot=seg===4&&P.x>LOT.x0+1&&P.x<LOT.x1-1&&P.z>LOT.z0-2&&P.z<LOT.z1-1.2;
    const others=parked.concat(cut1.st===1||cut1.st===2?[cut1]:[]);
    if(P.safe<=0&&others.some(hitCar)){miss('쿵! 다른 차와 부딪혔다','💥 접촉 사고');P.safe=1.5;P.x=ox-Math.sin(P.h)*Math.sign(P.v||1)*1.2;P.z=oz-Math.cos(P.h)*Math.sign(P.v||1)*1.2;P.v=0}
    else if(others.some(hitCar)&&P.safe>0){P.x=ox;P.z=oz;P.v=-P.v*.3}
    const on=nearOn(seg).d<W-.55||(seg<4&&nearOn(seg+1).d<W-.55)||(seg>0&&nearOn(seg-1).d<W-.55)||lot;
    if(!on){if(seg===4&&P.z>-18){P.x=ox;P.z=oz;P.v=0}else{miss('덜컹! 길 밖으로 나갔다','🛣 차로 이탈');reset()}}
    if(seg===4&&!parkHint&&P.z>-20){parkHint=true;say('감독관: "파란 칸에 반듯하게 세우고 K!"',3)}}

  const camP=new THREE.Vector3(0,9,18),camL=new THREE.Vector3(0,0,0);let camH=Math.PI;
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    if(P.safe>0)P.safe-=dt;
    if(state==='play'){world(dt);drive(dt);draw()}
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.h;
    const on=Math.sin(t*9)>0;for(const [side,a] of[['L',me.bl],['R',me.br]])a.forEach(m=>m.material.color.set(P.blink===side&&on?0xffb020:0x5a4020));
    lamps.forEach((m,i)=>m.material.color.set(['r','y','g'][i]===light?m.userData.c:0x333338));
    ped.p.g.position.set(14,0,ped.z);ped.p.g.rotation.y=Math.PI;pose(ped.p,ped.st===1?'walk':'idle',t);
    cut1.c.g.position.set(cut1.x,0,cut1.z);cut1.c.g.rotation.y=cut1.h;cut1.c.g.visible=cut1.st<3;
    /* 따라가는 카메라 (주차장에서는 위에서 내려다본다) */
    const park=seg===4&&P.z>-22;let d=Math.atan2(Math.sin(P.h-camH),Math.cos(P.h-camH));if(!park)camH+=d*Math.min(1,dt*3);
    const k=Math.min(1,dt*4);
    camP.lerp(park?new THREE.Vector3(53,21,-24):new THREE.Vector3(P.x-Math.sin(camH)*10,7.4,P.z-Math.cos(camH)*10),k);
    camL.lerp(park?new THREE.Vector3(53,0,-9):new THREE.Vector3(P.x+Math.sin(camH)*5,.6,P.z+Math.cos(camH)*5),k);
    cam.position.copy(camP);cam.lookAt(camL);
    sun.position.set(P.x-5,13,P.z+7);sun.target.position.set(P.x,0,P.z);sun.target.updateMatrixWorld()}
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[도로주행]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();rs();
  overlay(`<h2>🚗 운전면허 도로주행</h2><p>스무 살, 드디어 면허 시험 날! 감독관을 태우고 코스를 돌아 주차까지 마치자.<br>신호와 보행자를 지키고, 모퉁이마다 깜빡이를 켜야 한다. 보호구역에선 천천히!</p><p>W 액셀 · S 브레이크/후진 · A D 핸들<br>K 안전벨트 / 깜빡이(왼쪽→오른쪽→끄기) / 주차 완료</p>`,'시작하기',()=>{state='play';say('감독관: "안전벨트 매고 출발하세요."',2.4)});
  window.__drvDbg={P,keys,act,step,SEG,cut1,ped,get seg(){return seg},set seg(v){seg=v},get state(){return state},get fails(){return fails},get light(){return light},logs};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c3_drive={title:'운전면허 도로주행',run};
})();
