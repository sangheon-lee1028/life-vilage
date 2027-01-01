/* ===== 🧪 과학실 대소동 (중학교 → 고등학교 공통 미니게임) =====
 * 3D 게임. 과학 수행평가 날. 칠판에 적힌 순서대로 실험 5개를 직접 해낸다. 주인공은 인생 마을 캐릭터 그대로.
 * W A S D : 걷기 / K : 병 들기 · 비커에 넣기 · 젓기 · 불 켜고 끄기 · 걸레 들기 · 닦기 · 창문 열기
 * 방해: 탈출한 개구리가 뛰어다닌다. 바닥에 그림자가 생긴 곳으로 뛰어내린다.
 * 순서가 틀리거나 끓어 넘치면 펑! 바닥을 닦고 창문을 열어야 그 실험을 다시 할 수 있다.
 * 시간 제한 없음. 실수 = 잘못 넣음 · 끓어 넘침 · 개구리에 부딪힘. 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* 시작·결과 화면 모양은 '거대 시험지'와 같다 */
const CSS=`#mgLab{position:absolute;inset:0;background:#1c2a2e;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif;color:#fff}
#mgLab canvas{display:block;width:100%;height:100%}
#mgLab .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;padding:12px 18px 0;font-size:22px;text-shadow:0 2px 6px #000;pointer-events:none}
#mgLab .rc{position:absolute;left:14px;top:52px;background:rgba(10,24,26,.78);border-radius:14px;padding:10px 16px;font-size:17px;line-height:1.7;pointer-events:none;min-width:150px}
#mgLab .rc b{display:block;font-weight:400;color:#ffd447;font-size:19px}
#mgLab .rc .ok{opacity:.5;text-decoration:line-through}#mgLab .rc .now{color:#8affc8}
#mgLab .legend{position:absolute;left:0;right:0;bottom:10px;width:max-content;max-width:92%;margin:0 auto;padding:6px 16px;border-radius:999px;background:rgba(8,18,20,.75);text-align:center;font-size:16px;pointer-events:none}
#mgLab .msg{position:absolute;left:0;right:0;top:14%;text-align:center;font-size:30px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}
#mgLab .msg.on{opacity:1}
#mgLab .heat{position:absolute;left:50%;bottom:56px;transform:translateX(-50%);width:min(360px,70%);height:22px;border-radius:999px;background:#000a;border:2px solid #fff8;overflow:hidden;display:none}
#mgLab .heat i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#ffd447,#ff5a3a)}
#mgLab .heat em{position:absolute;left:65%;right:0;top:0;bottom:0;border-left:3px solid #5affa0;background:rgba(90,255,160,.28)}
#mgLab .ov{position:absolute;inset:0;background:rgba(20,12,6,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:20px;word-break:keep-all}
#mgLab .ov h2{margin:0;font-size:44px;font-weight:400;color:#ffd447}
#mgLab .ov p{margin:0;font-size:20px;line-height:1.7;max-width:660px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgLab .ov .g{font-size:96px;line-height:1;color:#ff5a4a;text-shadow:0 4px 0 #0008}
#mgLab .ov button{font:inherit;font-size:24px;padding:14px 44px;border:0;border-radius:14px;background:#ffd447;color:#2a1a08;cursor:pointer}`;

const ITEMS={water:{n:'물',c:0x6ac8ff},salt:{n:'소금',c:0xf4f4f4},sugar:{n:'설탕',c:0xf0d8a0},vinegar:{n:'식초',c:0xf0b040},soda:{n:'베이킹소다',c:0xbfe8d8},dye:{n:'빨간 색소',c:0xe8403a},cabbage:{n:'양배추즙',c:0x8a4ac8}};
/* 실험 5개: 재료 이름 = 그 병을 비커에 넣기, stir = 젓기, heat = 가열 */
const EXPS=[
  {t:'소금물 만들기',s:['water','salt','stir'],done:'짭짤한 소금물 완성!',col:0xbfe4ff},
  {t:'거품 화산',s:['soda','dye','vinegar'],done:'화산 폭발 성공!',col:0xff5a4a,foam:true},
  {t:'달고나 만들기',s:['sugar','heat','soda','stir'],done:'부풀었다! 달고나 완성',col:0xd8902a,foam:true},
  {t:'색이 변하는 마법 물',s:['cabbage','vinegar','soda'],done:'보라 → 빨강 → 초록!',col:0x4ac86a},
  {t:'소금 결정 만들기',s:['water','salt','stir','heat'],done:'반짝이는 결정이 생겼다!',col:0xeef8ff,crystal:true}];
const stepName=k=>k==='stir'?'젓기 (비커 앞에서 K 여러 번)':k==='heat'?'가열 (불 켜고 초록 칸에서 끄기)':ITEMS[k].n+' 넣기';

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgLabCss')){const s=document.createElement('style');s.id='mgLabCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgLab';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.shadowMap.enabled=true;wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1c2a2e);
  const cam=new THREE.PerspectiveCamera(48,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xf4fbff,0x506068,.8));
  const sun=new THREE.DirectionalLight(0xfff4e0,.6);sun.position.set(-5,12,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||22),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);m.castShadow=true;(par||scene).add(m);return m};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const label=(s,x,y,z,par)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,72,g=>{g.fillStyle='rgba(255,255,255,.94)';g.fillRect(6,8,244,56);g.fillStyle='#1c2a3a';g.font="900 34px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,38)}),depthTest:false}));sp.scale.set(1.5,.42,1);sp.position.set(x,y,z);sp.renderOrder=5;(par||scene).add(sp);return sp};

  /* ---- 과학실 ---- */
  BX(20,.2,14,0xc8d0d4,0,-.1,0);
  for(let i=-9;i<=9;i+=2)for(let j=-6;j<=6;j+=2)if((i+j+15)%4===0)BX(1.96,.02,1.96,0xb4bec4,i,.005,j);
  BX(20,5.4,.3,0xe8eee4,0,2.6,-6.2);BX(.3,5.4,13,0xd4ddd2,-10,2.6,.2);BX(.3,5.4,13,0xd4ddd2,10,2.6,.2);
  /* 칠판 */
  const boardC=document.createElement('canvas');boardC.width=768;boardC.height=360;const boardT=new THREE.CanvasTexture(boardC);
  BX(7,3.4,.1,0x8a6a42,-1,2.7,-6);
  {const p=new THREE.Mesh(new THREE.PlaneGeometry(6.6,3.1),new THREE.MeshBasicMaterial({map:boardT}));p.position.set(-1,2.7,-5.93);scene.add(p)}
  /* 창문 (열면 연기가 빠진다) */
  const WIN={x:6,z:-4.8};BX(3.4,2.6,.1,0xffffff,WIN.x,2.7,-6);BX(3.1,2.3,.06,MB(0x9ad8ff),WIN.x,2.7,-5.95);
  const sash=BX(1.55,2.3,.08,new THREE.MeshLambertMaterial({color:0xd8f0ff,transparent:true,opacity:.75}),WIN.x-.78,2.7,-5.86);
  BX(1.55,2.3,.08,new THREE.MeshLambertMaterial({color:0xd8f0ff,transparent:true,opacity:.55}),WIN.x+.78,2.7,-5.9);
  label('창문',WIN.x,4.35,-5.7);
  /* 선반·해골 모형 장식 */
  for(const y of[1.4,2.6]){BX(2.6,.1,.6,0x9a7a5a,-7.6,y,-5.8);for(let i=0;i<5;i++)CY(.14,.16,.55,[0x8ae8c8,0xe8a0c8,0xf0d060,0x8ab8ff,0xc8a0f0][i],-8.6+i*.5,y+.33,-5.8)}
  {const g=new THREE.Group();g.position.set(8.8,0,-4.4);g.rotation.y=-.5;scene.add(g);CY(.05,.05,1.2,0x666666,0,.6,0,g);SP(.3,0xf4f0e0,0,2.1,0,g);for(let i=0;i<4;i++)BX(.62-i*.07,.08,.24,0xf4f0e0,0,1.62-i*.18,0,g);BX(.1,.8,.1,0xf4f0e0,0,1.3,0,g);for(const s of[-1,1])SP(.06,0x222222,s*.1,2.14,.27,g)}

  /* 벽 게시물 · 시계 · 옆벽 선반과 표본 · 벽 아랫단 · 바닥 안전선 */
  {const pl=(w,h,map,x,y,z,ry)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,color:0xe4e4e4}));p.position.set(x,y,z);p.rotation.y=ry||0;scene.add(p)};
    const poster=(bg,t,draw)=>tex(256,192,g=>{g.fillStyle=bg;g.fillRect(0,0,256,192);g.strokeStyle='#3a4a5a';g.lineWidth=8;g.strokeRect(0,0,256,192);g.fillStyle='#1c2a3a';g.textAlign='center';g.font="900 28px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText(t,128,38);draw(g)});
    const pt=poster('#fffaf0','주 기 율 표',g=>{const C=['#f4a0a0','#f4d080','#a0d8a0','#a0c8f4','#d0b0f0'];for(let r=0;r<5;r++)for(let c=0;c<10;c++){if(r<2&&c>0&&c<8)continue;g.fillStyle=C[(c+(r>2?1:0))%5];g.fillRect(18+c*22,56+r*24,20,22)}});
    const sf=poster('#fff3c0','안 전 수 칙',g=>{g.textAlign='left';g.font="700 21px 'Noto Sans KR','Malgun Gothic',sans-serif";['✔ 보안경 쓰기','✔ 뛰지 않기','✔ 냄새는 손부채로','✔ 끝나면 정리'].forEach((t,i)=>g.fillText(t,34,78+i*30))});
    const at=poster('#e8f4ff','원자 모형',g=>{g.strokeStyle='#3a6ac8';g.lineWidth=4;for(const a of[0,1.05,2.1]){g.beginPath();g.ellipse(128,114,80,26,a,0,7);g.stroke()}g.fillStyle='#e8503a';g.beginPath();g.arc(128,114,14,0,7);g.fill()});
    pl(2,1.5,pt,3.2,2.9,-6.02);pl(1.5,1.5,sf,-5.2,2.9,-6.02);
    pl(2.4,1.8,at,-9.83,2.8,-2.6,Math.PI/2);pl(2.4,1.8,sf,9.83,2.8,2.4,-Math.PI/2);
    const ck=tex(128,128,g=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#2a3a4a';g.lineWidth=8;g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(64,24);g.lineTo(64,64);g.lineTo(92,78);g.stroke()});
    {const c=new THREE.Mesh(new THREE.CircleGeometry(.48,24),new THREE.MeshBasicMaterial({map:ck}));c.position.set(8.2,4.3,-6.02);scene.add(c)}
    for(const s of[-1,1]){BX(.06,1.1,13,0x9ab0a4,s*9.84,.55,.2);BX(.12,.1,13,0x6a8a7a,s*9.8,1.14,.2)}BX(19.6,1.1,.06,0x9ab0a4,0,.55,-6.02);BX(19.6,.1,.12,0x6a8a7a,0,1.14,-5.98);
    for(const y of[1.9,3.1]){BX(.5,.1,3.2,0x9a7a5a,-9.6,y,2.6);for(let i=0;i<6;i++){const z=1.25+i*.54;CY(.19,.19,.5,new THREE.MeshLambertMaterial({color:[0xbfe8d8,0xe8d8a8,0xd8c8f0][i%3],transparent:true,opacity:.7}),-9.6,y+.3,z);CY(.2,.2,.08,0x4a4a52,-9.6,y+.59,z);SP(.1,[0x5a8a4a,0xc87a8a,0x8a6a4a][(i+(y>2?1:0))%3],-9.6,y+.24,z)}}
    for(let y=1.4;y<=3.6;y+=1.1){BX(.5,.1,2.6,0x9a7a5a,9.6,y,-2.6);for(let i=0;i<7;i++)BX(.34,.6-(i%3)*.08,.22,[0x8a3a3a,0x3a5a8a,0x4a7a4a,0xc8a040][(i+Math.round(y))%4],9.6,y+.35-(i%3)*.04,-3.6+i*.3)}
    for(const z of[-3.9,5.6])BX(17,.012,.14,0xe8c030,0,.012,z);for(let i=0;i<40;i++)BX(.22,.014,.16,0x2a2a2a,-8.4+i*.43,.014,5.6)}

  /* ---- 실험대 · 비커 · 버너 ---- */
  const BK={x:-.7,z:-1.3},KNOB={x:1.5,z:-1.3};
  BX(5,.16,1.7,0x2e3a40,.3,1.06,-1.5);BX(4.7,.98,1.4,0x8a98a0,.3,.49,-1.5);
  for(const s of[-1,1])BX(.08,.8,.08,0x333333,BK.x+s*.42,1.54,-1.5);BX(1,.06,.9,0x555555,BK.x,1.94,-1.5);
  CY(.16,.22,.4,0x777f88,BK.x,1.34,-1.5);
  const flame=new THREE.Group();flame.position.set(BK.x,1.68,-1.5);scene.add(flame);flame.visible=false;
  {const a=new THREE.Mesh(new THREE.ConeGeometry(.22,.5,12),MB(0x3a8aff,{transparent:true,opacity:.85}));flame.add(a);const b=new THREE.Mesh(new THREE.ConeGeometry(.11,.3,10),MB(0xffd060));b.position.y=-.07;flame.add(b)}
  const beaker=new THREE.Mesh(new THREE.CylinderGeometry(.52,.48,1.05,26,1,true),new THREE.MeshLambertMaterial({color:0xdff4ff,transparent:true,opacity:.32,side:THREE.DoubleSide,depthWrite:false}));beaker.position.set(BK.x,2.5,-1.5);beaker.renderOrder=3;scene.add(beaker);
  {const r=new THREE.Mesh(new THREE.TorusGeometry(.52,.03,8,28),M(0xffffff));r.rotation.x=Math.PI/2;r.position.set(BK.x,3.03,-1.5);scene.add(r)}
  const liqM=new THREE.MeshLambertMaterial({color:0x6ac8ff,transparent:true,opacity:.85});
  const liq=new THREE.Mesh(new THREE.CylinderGeometry(.46,.43,1,24),liqM);scene.add(liq);liq.visible=false;
  const rod=BX(.07,1.5,.07,0xffffff,BK.x+1.0,1.9,-1.5);rod.rotation.z=1.2;
  /* 불 손잡이 */
  BX(.7,.3,.5,0x444c55,KNOB.x,1.29,-1.3);const knob=CY(.2,.2,.18,0xe8403a,KNOB.x,1.52,-1.3);BX(.06,.06,.3,0xffffff,0,.11,0,knob);
  label('불 손잡이',KNOB.x,2.1,-1.3);label('비커',BK.x,3.5,-1.5);

  /* ---- 재료병 (받침대마다 하나) ---- */
  const SPOTS=[[-6.2,-2.4],[-6.4,.6],[-4.6,3.4],[-1.6,4.1],[1.6,4.1],[4.6,3.4],[6.4,.6]];
  const bottles=Object.keys(ITEMS).map((k,i)=>{const [x,z]=SPOTS[i],it=ITEMS[k];
    CY(.62,.7,.7,0x8a6a48,x,.35,z);CY(.72,.72,.1,0xd8b888,x,.75,z);
    const g=new THREE.Group();scene.add(g);CY(.34,.34,.72,it.c,0,.36,0,g);CY(.13,.3,.22,it.c,0,.83,0,g);CY(.15,.15,.14,0x3a3a42,0,1.0,0,g);BX(.42,.28,.02,0xffffff,0,.36,.34,g);
    g.position.set(x,.8,z);const lb=label(it.n,x,2.25,z);return{k,g,lb,home:{x,z},fly:0,from:null}});

  /* ---- 대걸레 통 ---- */
  const MOP={x:6.8,z:-2.6};CY(.55,.45,.7,0x3a8ae8,MOP.x,.35,MOP.z);
  const mopG=new THREE.Group();scene.add(mopG);CY(.05,.05,1.6,0xc8a060,0,.8,0,mopG);BX(.7,.2,.4,0xf0ece0,0,.05,0,mopG);
  const mopHome=()=>{mopG.position.set(MOP.x,.55,MOP.z);mopG.rotation.z=-.25};mopHome();label('대걸레',MOP.x,2.5,MOP.z);

  /* ---- 거품·연기 조각 ---- */
  const parts=[];const burst=(n,col,x,y,z,up,spread,life,size)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(size*rnd(.6,1.4),8,6),MB(col,{transparent:true,opacity:.9}));m.position.set(x+rnd(-.2,.2),y,z+rnd(-.2,.2));scene.add(m);parts.push({m,vx:rnd(-spread,spread),vy:rnd(up*.5,up),vz:rnd(-spread,spread),life:life*rnd(.6,1),max:life,g:up>2?7:-.2})}};
  let puddles=[];
  const addPuddle=(x,z)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(rnd(.65,.85),18),MB(0x8ac83a,{transparent:true,opacity:.75,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.03,z);scene.add(m);puddles.push({m,x,z,hp:2})};

  /* ---- 주인공 ---- */
  let me=null;try{me=W3.person({noProp:true,male:ctx.male!==false,age:16,look:ctx.look,outfit:Object.assign({},SS.outfit||{})})}catch(e){}
  if(!me){const g=new THREE.Group();BX(.5,.9,.34,0x2a3a6a,0,.65,0,g);BX(.42,.42,.42,0xffdcc0,0,1.35,0,g);me={g}}
  else{const hb=new THREE.Box3().setFromObject(me.g),H=Math.max(1,hb.max.y-hb.min.y);me.g.scale.multiplyScalar(2.1/H)}
  scene.add(me.g);
  const P={x:0,z:1.4,yaw:Math.PI,stun:0,safe:0};
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.6,.06,8,28),MB(0x2ac8ff));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const aim=new THREE.Mesh(new THREE.ConeGeometry(.22,.44,4),MB(0xffd447));aim.rotation.x=Math.PI;aim.renderOrder=6;aim.material.depthTest=false;aim.visible=false;scene.add(aim);

  /* ---- 개구리 ---- */
  /* 개구리: 납작한 몸 · 연한 배 · 머리 위로 솟은 눈 · 넓은 입 · 접힌 뒷다리와 물갈퀴 발 · 부풀었다 줄어드는 목주머니 */
  const frog=new THREE.Group();scene.add(frog);const frogB=new THREE.Group();frog.add(frogB);
  const G1=0x5cbc34,G2=0x3f9428,GB=0xe9eea6,GS=0x2f6e1e;
  const oval=(r,c,x,y,z,sx,sy,sz,par)=>{const m=SP(r,c,x,y,z,par||frogB);m.scale.set(sx,sy,sz);return m};
  const limb=(x1,y1,z1,x2,y2,z2,r1,r2,c,par)=>{const a=new THREE.Vector3(x1,y1,z1),b=new THREE.Vector3(x2,y2,z2),d=b.clone().sub(a),m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),10),M(c));m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.castShadow=true;(par||frogB).add(m);SP(r1,c,x1,y1,z1,par||frogB);SP(r2,c,x2,y2,z2,par||frogB);return m};
  const foot=(x,z,dir,len,par)=>{const toes=[-.55,0,.55].map(a=>{const tx=x+Math.sin(dir+a)*len,tz=z+Math.cos(dir+a)*len;limb(x,.05,z,tx,.04,tz,.04,.025,G1,par);SP(.05,0xcfe86a,tx,.045,tz,par);return[tx,tz]});
    const web=new THREE.BufferGeometry();web.setAttribute('position',new THREE.Float32BufferAttribute([x,.04,z,toes[0][0],.04,toes[0][1],toes[1][0],.04,toes[1][1],x,.04,z,toes[1][0],.04,toes[1][1],toes[2][0],.04,toes[2][1]],3));web.computeVertexNormals();(par||frogB).add(new THREE.Mesh(web,M(0x8ccc44,{side:THREE.DoubleSide})))};
  /* 몸통: 뒤는 둥글고 앞으로 갈수록 들린다 */
  oval(.44,G1,0,.4,-.08,1.05,.74,1.18).rotation.x=-.28;
  oval(.38,GB,0,.34,.06,1.0,.62,1.05).rotation.x=-.28;
  /* 머리: 넓고 납작 */
  oval(.36,G1,0,.56,.36,1.22,.66,1.0);
  oval(.33,GB,0,.47,.42,1.18,.42,.98);
  /* 등 무늬 */
  [[-.2,.68,-.18,.1],[.18,.7,-.02,.08],[.02,.66,-.38,.09],[-.12,.74,.1,.06],[.27,.6,-.3,.07]].forEach(([x,y,z,r])=>oval(r,GS,x,y,z,1,.35,1.3));
  for(const s of[-1,1])limb(s*.2,.72,.22,s*.26,.62,-.34,.025,.02,0xb8dc5a);
  /* 입: 얼굴 가로로 길게 */
  {const c=new THREE.CatmullRomCurve3([[-.42,.55,.46],[-.3,.52,.66],[0,.5,.73],[.3,.52,.66],[.42,.55,.46]].map(v=>new THREE.Vector3(...v)));frogB.add(new THREE.Mesh(new THREE.TubeGeometry(c,24,.018,6),M(0x27501a)))}
  for(const s of[-1,1])SP(.022,0x1c3a12,s*.07,.64,.7,frogB);
  /* 눈: 머리 위로 솟음 + 금빛 눈알 + 가로 눈동자 + 눈꺼풀 */
  const eyes=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*.25,.76,.4);g.rotation.y=s*.38;frogB.add(g);
    oval(.17,G1,0,-.03,-.03,1,1,1,g);oval(.135,0xffd23a,0,.04,.06,1,1,1,g);oval(.075,0x141408,0,.045,.182,1.25,.62,.45,g);SP(.026,MB(0xffffff),.04,.085,.2,g);
    const lid=oval(.142,G2,0,.04,.06,1.02,1.02,1.02,g);lid.visible=false;return lid});
  /* 목주머니 */
  const sac=oval(.2,0xf4f0b4,0,.36,.55,1.15,.7,.8);
  /* 앞다리 */
  for(const s of[-1,1]){limb(s*.32,.38,.28,s*.47,.18,.38,.085,.06,G1);limb(s*.47,.18,.38,s*.43,.06,.56,.06,.045,G1);foot(s*.43,.56,s*.25,.19)}
  /* 뒷다리: 접었을 때(앉음)와 뻗었을 때(점프) 두 벌 */
  const sit=new THREE.Group(),leap=new THREE.Group();frogB.add(sit);frogB.add(leap);leap.visible=false;
  for(const s of[-1,1]){
    limb(s*.3,.3,-.34,s*.72,.42,.02,.17,.1,G1,sit);limb(s*.72,.42,.02,s*.62,.1,-.42,.095,.055,G2,sit);limb(s*.62,.1,-.42,s*.74,.06,-.08,.055,.045,G1,sit);foot(s*.74,-.08,s*.55,.27,sit);
    oval(.05,GS,s*.6,.5,-.1,1.6,.5,1,sit);
    limb(s*.28,.32,-.36,s*.46,.22,-.82,.15,.09,G1,leap);limb(s*.46,.22,-.82,s*.4,.1,-1.3,.085,.05,G2,leap);foot(s*.4,-1.3,Math.PI-s*.2,.3,leap)}
  frog.scale.setScalar(1.18);
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(.85,24),MB(0xff3a2a,{transparent:true,opacity:.35,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.visible=false;scene.add(shadow);
  const fg={st:'wait',t:6,x:-8,z:3,fx:-8,fz:3,tx:0,tz:0};frog.position.set(fg.x,0,fg.z);

  /* ---- 화면 글자 ---- */
  const el=(cls)=>{const d=document.createElement('div');d.className=cls;wrap.appendChild(d);return d};
  const hud=el('hud'),rc=el('rc'),legend=el('legend'),msg=el('msg'),heat=el('heat');heat.innerHTML='<em></em><i></i>';const heatBar=heat.querySelector('i');
  legend.textContent='W A S D 걷기 · K 병 들기 / 넣기 / 젓기 / 불 켜고 끄기 · 빨간 그림자는 개구리가 뛰어내릴 자리';
  let msgT=0;const say=(s,sec)=>{msg.textContent=s;msg.classList.add('on');msgT=sec||1.8};
  let ov=null,ovGo=null;
  function overlay(html,btn,go){ov=el('ov');ov.innerHTML=html+`<button>${btn} (K)</button>`;ovGo=()=>{const o=ov;ov=null;ovGo=null;o.remove();go()};ov.querySelector('button').onclick=()=>ovGo&&ovGo()}

  /* ---- 진행 ---- */
  let ei=0,si=0,stir=0,temp=0,fire=false,fails=0,carry=null,mop=false,winOpen=false,state='ready',wait=0,t=0,raf=0,last=performance.now(),done=false,level=0,result=null,spin=0;
  const liqCol=new THREE.Color(0x6ac8ff);
  const cur=()=>EXPS[ei];
  function draw(){
    hud.innerHTML=`<span>🧪 실험 ${Math.min(ei+1,EXPS.length)} / ${EXPS.length}</span><span>💥 실수 ${fails}</span>`;
    const e=cur()||EXPS[EXPS.length-1];
    if(state==='mess')rc.innerHTML=`<b>치우기!</b><div class="${puddles.length?'now':'ok'}">대걸레로 바닥 닦기 (${puddles.length}곳)</div><div class="${winOpen?'ok':'now'}">창문 열기</div>`;
    else rc.innerHTML=`<b>${e.t}</b>`+e.s.map((k,i)=>`<div class="${i<si?'ok':i===si?'now':''}">${i+1}. ${stepName(k)}${k==='stir'&&i===si&&stir?` ${stir}/6`:''}</div>`).join('');
    const g=boardC.getContext('2d');g.fillStyle='#1f4a3a';g.fillRect(0,0,768,360);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#ffe07a';g.font="900 46px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText('수행평가 '+Math.min(ei+1,EXPS.length)+'. '+e.t,34,50);
    g.font="700 36px 'Noto Sans KR','Malgun Gothic',sans-serif";e.s.forEach((k,i)=>{g.fillStyle=i<si?'#7fae9a':i===si?'#aaffd8':'#f4f8f4';g.fillText((i<si?'✔ ':(i+1)+'. ')+(k==='stir'?'젓기':k==='heat'?'가열하기':ITEMS[k].n+' 넣기'),60,118+i*60)});boardT.needsUpdate=true}
  const reset=()=>{si=0;stir=0;temp=0;fire=false;level=0;liq.visible=false};
  const sendHome=b=>{b.fly=.001;b.from={x:b.g.position.x,y:b.g.position.y,z:b.g.position.z}};
  function advance(){
    si++;stir=0;
    if(si>=cur().s.length){state='good';wait=2.4;const e=cur();say('⭕ '+e.done,2.3);liqCol.setHex(e.col);
      if(e.foam)burst(46,e.col,BK.x,3,-1.5,5,1.6,1.6,.16);else burst(20,0xffffff,BK.x,3,-1.5,3.4,.9,1.2,.09);
      if(e.crystal)for(let i=0;i<14;i++)burst(1,0xdff4ff,BK.x+rnd(-.5,.5),rnd(2.4,3.4),-1.5,.3,.1,2.2,.12)}
    draw()}
  function explode(why){
    fails++;fire=false;temp=0;say('💥 펑! '+why,2.4);
    burst(34,0x8ac83a,BK.x,2.9,-1.5,5.5,2.4,1.4,.17);burst(26,0x9a9aa0,BK.x,3,-1.5,1.6,1.2,3.5,.42);
    if(carry){sendHome(carry);carry=null}
    reset();state='mess';winOpen=false;sash.position.x=WIN.x-.78;puddles.forEach(p=>scene.remove(p.m));puddles=[];
    addPuddle(BK.x+rnd(-1.6,-.8),rnd(.1,1));addPuddle(BK.x+rnd(1,2.6),rnd(.2,1.4));fg.st='wait';fg.t=99;shadow.visible=false;draw()}
  function cleaned(){
    if(puddles.length||!winOpen)return;
    state='play';mop=false;mopHome();fg.t=5;say('✨ 깨끗해졌다. 처음부터 다시!',2);draw()}

  /* 지금 K 를 누르면 무엇에 대고 하는가 */
  const near=()=>{let best=null,bd=1e9;
    const see=(kind,x,z,r,o)=>{const d=Math.hypot(P.x-x,P.z-z);if(d<r&&d/r<bd){bd=d/r;best={kind,o,x,z}}};
    if(state==='mess'){if(!mop)see('mop',MOP.x,MOP.z,1.7);puddles.forEach(p=>mop&&see('puddle',p.x,p.z,1.3,p));if(!winOpen)see('window',WIN.x,-4.2,1.9);return best}
    see('beaker',BK.x,BK.z+1,1.5);see('knob',KNOB.x,KNOB.z+1,1.25);
    if(!carry)bottles.forEach(b=>!b.fly&&see('bottle',b.home.x,b.home.z,1.6,b));
    return best};
  function act(){
    if((state!=='play'&&state!=='mess')||P.stun>0)return;
    const n=near();
    if(state==='mess'){if(!n)return;
      if(n.kind==='mop'){mop=true}
      else if(n.kind==='puddle'){const p=n.o;p.hp--;p.m.scale.multiplyScalar(.6);if(p.hp<=0){scene.remove(p.m);puddles.splice(puddles.indexOf(p),1)}}
      else if(n.kind==='window'){winOpen=true;sash.position.x=WIN.x+.7}
      draw();cleaned();return}
    const need=cur().s[si];
    if(carry){
      if(n&&n.kind==='beaker'){const b=carry;carry=null;sendHome(b);
        if(b.k!==need){explode(need==='stir'?'저어야 할 때 재료를 넣었다':need==='heat'?'데워야 할 때 재료를 넣었다':ITEMS[need].n+'을(를) 넣을 차례였다');return}
        const c=ITEMS[b.k].c;if(!liq.visible){liqCol.setHex(c);liq.visible=true}else if(b.k==='dye'||b.k==='vinegar'&&cur().s[0]==='cabbage'||b.k==='soda'&&cur().s[0]==='cabbage')liqCol.setHex(b.k==='dye'?0xe8403a:b.k==='vinegar'?0xff5a7a:0x4ac86a);
        level=Math.min(1,level+.3);burst(10,c,BK.x,3.2,-1.5,2.6,.5,.7,.09);advance();return}
      sendHome(carry);carry=null;return}
    if(!n)return;
    if(n.kind==='bottle'){carry=n.o;return}
    if(n.kind==='beaker'){
      if(need!=='stir'){say('지금은 저을 때가 아니야',1.2);return}
      stir++;spin=.45;burst(3,0xffffff,BK.x,3,-1.5,2.4,.6,.5,.07);if(stir>=6)advance();else draw();return}
    if(n.kind==='knob'){
      if(!fire){if(need!=='heat'){say('아직 불을 켤 때가 아니야',1.2);return}fire=true;say('초록 칸에서 다시 K!',1.6)}
      else{fire=false;if(temp>=.65){temp=0;advance()}else say('덜 데워졌어. 다시 켜!',1.4)}
    }}
  function finish(){
    state='over';fg.t=999;shadow.visible=false;heat.style.display='none';
    const g=gradeOf(fails);result={score:Math.round(1000+Math.max(0,8-fails)*125),grade:g,stats:{fails}};
    overlay(`<h2>🧪 수행평가 끝!</h2><div class="g">${g}</div><p>${fails?`실수 ${fails}번. `:'실수 없이 완벽했다. '}선생님이 고개를 끄덕이며 점수를 적는다.</p>`,'계속하기',()=>end(result))}
  function end(r){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('resize',rs);removeEventListener('blur',clr);
    try{renderer.dispose();renderer.forceContextLoss()}catch(e){}resolve(r)}

  /* ---- 입력 (한글 입력 상태에서도 되게 자판 위치로 읽는다) ---- */
  const keys={};const CODE={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{const k=CODE[e.code];if(!k)return;e.preventDefault();e.stopPropagation();if(k==='k'){if(!e.repeat){if(ovGo)ovGo();else act()}}else keys[k]=1};
  const ku=e=>{const k=CODE[e.code];if(k)keys[k]=0};const clr=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',clr);
  function rs(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1.3?64:48;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();

  /* 몸으로 지나갈 수 없는 곳: 실험대와 병 받침대 */
  const blocked=(x,z)=>(x>-2.5&&x<3.1&&z>-2.6&&z<-.4)||bottles.some(b=>Math.hypot(x-b.home.x,z-b.home.z)<.85);
  function step(dt){
    t+=dt;if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
    let moving=false;
    if(P.stun>0)P.stun-=dt;if(P.safe>0)P.safe-=dt;
    if((state==='play'||state==='mess')&&P.stun<=0){
      let ix=(keys.d||0)-(keys.a||0),iz=(keys.s||0)-(keys.w||0);const L=Math.hypot(ix,iz);
      if(L>0){ix/=L;iz/=L;moving=true;const slip=!mop&&puddles.some(p=>Math.hypot(P.x-p.x,P.z-p.z)<.8);const sp=slip?2.2:5.6;
        const nx=clamp(P.x+ix*sp*dt,-8.6,8.6),nz=clamp(P.z+iz*sp*dt,-4.6,5.6);if(!blocked(nx,P.z))P.x=nx;if(!blocked(P.x,nz))P.z=nz;P.yaw=Math.atan2(ix,iz)}
    }
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;me.g.rotation.z=P.stun>0?Math.sin(t*20)*.25:0;
    if(W3.pose&&me.g.children.length)try{W3.pose(me,carry?'carry':moving?'walk':'idle',t)}catch(e){}
    ring.position.set(P.x,.04,P.z);
    bottles.forEach(b=>{
      if(b===carry){b.g.position.set(P.x,2.35+(moving?Math.abs(Math.sin(t*9))*.08:0),P.z);b.lb.position.set(P.x,3.75,P.z)}
      else{if(b.fly){b.fly=Math.min(1,b.fly+dt*2);const k=b.fly,f=b.from;b.g.position.set(f.x+(b.home.x-f.x)*k,f.y+(.8-f.y)*k+Math.sin(k*Math.PI)*2.2,f.z+(b.home.z-f.z)*k);if(k>=1)b.fly=0}
        b.lb.position.set(b.home.x,2.25,b.home.z)}});
    if(mop){mopG.position.set(P.x+Math.sin(P.yaw)*.7,.1,P.z+Math.cos(P.yaw)*.7);mopG.rotation.z=Math.sin(t*(moving?10:2))*.2}
    const n=(state==='play'||state==='mess')?near():null;aim.visible=!!n;
    if(n){const y={bottle:2.9,beaker:4.1,knob:2.7,mop:3.1,puddle:1,window:4.9}[n.kind];aim.position.set(n.kind==='beaker'?BK.x:n.kind==='knob'?KNOB.x:n.x,y+Math.sin(t*7)*.12,n.kind==='beaker'?-1.5:n.kind==='knob'?-1.3:n.kind==='window'?-5.6:n.z)}
    /* 비커 · 불 */
    if(liq.visible){const h=.2+level*.65;liq.scale.y=h;liq.position.set(BK.x,1.99+h/2,-1.5);liqM.color.lerp(liqCol,Math.min(1,dt*4))}
    spin=Math.max(0,spin-dt);if(spin>0){rod.position.set(BK.x+Math.cos(t*18)*.2,2.7,-1.5+Math.sin(t*18)*.2);rod.rotation.z=.15}else{rod.position.set(BK.x+1.15,1.2,-1.1);rod.rotation.z=1.45}
    flame.visible=fire;knob.rotation.y=fire?1.3:0;
    if(fire&&state==='play'){flame.scale.y=1+Math.sin(t*25)*.18;temp+=dt*.17;if(Math.random()<temp*.35)burst(1,0xffffff,BK.x,3,-1.5,1.2,.2,.7,.08);if(temp>=1){explode('끓어 넘쳤다');}}
    else if(temp>0)temp=Math.max(0,temp-dt*.08);
    heat.style.display=(state==='play'&&cur()&&cur().s[si]==='heat'&&(fire||temp>0))?'block':'none';heatBar.style.width=Math.min(100,temp*100)+'%';
    /* 개구리: 기다림 → 그림자 예고 → 점프 */
    if(state==='play'){
      if(fg.st==='wait'){fg.t-=dt;if(fg.t<=0){fg.st='warn';fg.t=1.05;const near2=Math.random()<.6;fg.tx=clamp(near2?P.x+rnd(-.4,.4):rnd(-7,7),-8,8);fg.tz=clamp(near2?P.z+rnd(-.4,.4):rnd(-.2,4.8),-.2,5);shadow.position.set(fg.tx,.05,fg.tz);shadow.visible=true;frog.rotation.y=Math.atan2(fg.tx-fg.x,fg.tz-fg.z)}}
      else if(fg.st==='warn'){fg.t-=dt;shadow.material.opacity=.25+Math.abs(Math.sin(t*11))*.3;if(fg.t<=0){fg.st='jump';fg.t=0;fg.fx=fg.x;fg.fz=fg.z}}
      else{fg.t=Math.min(1,fg.t+dt*1.7);const k=fg.t;frog.position.set(fg.fx+(fg.tx-fg.fx)*k,Math.sin(k*Math.PI)*3.2,fg.fz+(fg.tz-fg.fz)*k);
        if(k>=1){fg.x=fg.tx;fg.z=fg.tz;fg.st='wait';fg.t=rnd(4,6.5)-ei*.35;shadow.visible=false;
          if(P.safe<=0&&Math.hypot(P.x-fg.x,P.z-fg.z)<1){fails++;P.stun=1;P.safe=2.5;if(carry){sendHome(carry);carry=null}say('🐸 개구리가 덮쳤다!');draw()}}}
    }
    /* 개구리 몸짓: 숨 쉬기 · 목주머니 · 눈 깜빡임 · 뛰기 전 움츠리기 · 공중에서 다리 뻗기 */
    {const air=fg.st==='jump'&&state==='play'&&fg.t<.92,crouch=fg.st==='warn';
      sit.visible=!air;leap.visible=air;if(!air&&fg.st!=='jump')frog.position.y=0;
      frogB.scale.set(crouch?1.07:1,crouch?.82:1+Math.sin(t*3)*.015,crouch?1.04:1);
      frogB.rotation.x=air?-.55+fg.t*.95:0;
      const puff=Math.max(0,Math.sin(t*5.2))*(Math.sin(t*.9)>-.2?1:.15);sac.scale.set(1.15+puff*.35,.7+puff*.55,.8+puff*.4);
      const blink=(t%3.4)<.13;eyes.forEach(l=>l.visible=blink)}
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;p.vy-=p.g*dt;p.m.position.x+=p.vx*dt;p.m.position.y=Math.max(.06,p.m.position.y+p.vy*dt);p.m.position.z+=p.vz*dt;
      if(winOpen&&p.g<0){p.vx+=(WIN.x-p.m.position.x)*dt*1.4;p.vz+=(-7-p.m.position.z)*dt*1.4}
      p.m.material.opacity=Math.max(0,p.life/p.max)*.9;if(p.life<=0){scene.remove(p.m);p.m.geometry.dispose();p.m.material.dispose();parts.splice(i,1)}}
    if(state==='good'){wait-=dt;if(wait<=0){ei++;reset();if(ei>=EXPS.length){finish()}else{state='play';fg.t=Math.max(fg.t,2.5);draw()}}}
    const cx=P.x*.22;cam.position.set(cx,10.6,12.2);cam.lookAt(cx,1,-1.1);
  }
  function loop(now){if(done)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[과학실 대소동]',e);end(null);return}raf=requestAnimationFrame(loop)}
  draw();
  overlay(`<h2>🧪 과학실 대소동</h2><p>오늘은 과학 수행평가 날. 실험 5개를 칠판에 적힌 순서대로 해내야 한다.<br>순서가 틀리면 펑! 바닥을 닦고 창문을 열어야 다시 할 수 있다.</p><p>W A S D 걷기 · K 들기 / 넣기 / 젓기 / 불 켜고 끄기<br>탈출한 개구리를 조심해라. 빨간 그림자에서 비켜라!</p>`,'시작하기',()=>{state='play'});
  window.__labDbg={P,bottles,keys,frog,fg,act,step,get state(){return state},get fails(){return fails},get carry(){return carry},get exp(){return cur()},get si(){return si},get temp(){return temp},get fire(){return fire},get puddles(){return puddles},BK,KNOB,WIN,MOP};
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.c1_lab={title:'과학실 대소동',run};
})();
