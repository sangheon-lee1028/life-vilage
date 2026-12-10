/* ===== 무대: 장면 전환 · 카메라 · 반복. 게임과 시안이 함께 쓴다 ===== */
const S={male:true,age:16,wealth:'mid',season:0,scene:'village',pose:'walk',walkD:8,label:'🚶 산책',outfit:null,mood:''};
const hooks={onChange:null};   // 시안 화면이 글씨를 갱신할 때 쓴다
const WORLD={};          // 만들어 둔 장면들
let me=null;             // 주인공
let npcs=[];             // 배경 인물 {p,pose,kind,...}
let walkers=[];

/* ---- 장면 만들기 ---- */
buildVillage();
WORLD.home={rich:buildHome('rich',100),mid:buildHome('mid',200),poor:buildHome('poor',300)};
WORLD.school=buildSchool(400);
WORLD.pcbang=buildPcbang(500);
SCENES.school=WORLD.school;SCENES.pcbang=WORLD.pcbang;
LATE.forEach(f=>f());

/* ---- 눈·꽃잎·낙엽 ---- */
const PN=400,pPos=new Float32Array(PN*3),pVel=new Float32Array(PN);
for(let i=0;i<PN;i++){pPos[i*3]=rand(-42,42);pPos[i*3+1]=rand(0,24);pPos[i*3+2]=rand(-42,42);pVel[i]=rand(1.2,2.6)}
const pGeo=new THREE.BufferGeometry();pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const pMat=new THREE.PointsMaterial({size:.4,color:0xffffff,transparent:true,opacity:.92,depthWrite:false});
const points=new THREE.Points(pGeo,pMat);points.frustumCulled=false;scene.add(points);
function applySeason(){
  const sea=SEASONS[S.season];applySeasonVillage(S.season);
  pMat.color.setHex(sea.p);pGeo.setDrawRange(0,sea.pn);points.visible=S.scene==='village'&&sea.pn>0;
}

/* ---- 인물 ---- */
function rebuildMe(){
  disposePerson(me);
  const LK=S.look||null;me=buildPerson({male:S.male,age:S.age,skin:LK?LK.skin:SKIN_TONES[0],hair:LK?LK.hair:undefined,look:LK,outfit:S.outfit});scene.add(me.g);
}
function rebuildNpcs(){
  npcs.forEach(n=>disposePerson(n.p));walkers.forEach(n=>disposePerson(n.p));npcs=[];walkers=[];
  const rnd=(a)=>a[Math.floor(Math.random()*a.length)];
  const hairs=[0x2b1d14,0x3a2418,0x151517,0x6a3d1e,0x8a5a2b];
  // 반 친구 (같은 나이대)
  const sc=WORLD.school;let n=0;
  for(const s of sc.seats){
    if(s===sc.me)continue;
    const p=buildPerson({male:n%2===0?!S.male:S.male,age:clamp(S.age+Math.round(rand(-1,1)),13,26),skin:rnd(SKIN_TONES),hair:rnd(hairs)});
    scene.add(p.g);placePerson(p,sc.cx+s.x,0,s.z,Math.PI);npcs.push({p,pose:n===4?'nap':n%3===0?'sit':'study',scene:'school',off:Math.random()*9,sit:true});n++;
  }
  // PC방 손님 (대학생·사회초년생 나이대)
  const pc=WORLD.pcbang;n=0;
  for(const s of pc.seats){
    if(s===pc.me)continue;
    const p=buildPerson({male:n%3!==1,age:Math.round(rand(19,26)),skin:rnd(SKIN_TONES),hair:rnd(hairs),outfit:{top:rnd([0x444a60,0x7a4a4a,0x4a6a5a,0x6a5a8a]),jacket:null}});
    scene.add(p.g);placePerson(p,pc.cx+s.x,0,s.z,Math.PI);npcs.push({p,pose:'game',scene:'pcbang',off:Math.random()*9,sit:true});n++;
  }
  // 마을 산책하는 이웃
  for(let i=0;i<3;i++){
    const age=[9,30,45][i]+0,p=buildPerson({male:i!==1,age:clamp(age,13,26),skin:rnd(SKIN_TONES),hair:rnd(hairs),outfit:{top:rnd([0xe0a050,0x6a9a6a,0x8a6ad0,0xd06a6a]),bottom:0x3a4256,skirt:false}});
    p.g.scale.setScalar(i===0?.62:i===2?.96:1);scene.add(p.g);
    walkers.push({p,d:i*30+rand(0,20),sp:[2.2,1.6,2.0][i]*(i===1?-1:1),lane:[.7,-.7,.6][i]});
  }
}
/* ---- 연인·배우자·아이: 함께 걷거나 서 있는 장면에서 주인공 곁에 나타난다 ---- */
let buddies=[],bkey='';
const BUDDY_POSES=new Set(['walk','run','idle','peace','wave']);
const buddyOK=()=>(S.scene==='village'||S.scene.startsWith('travel_')||['park','amuse','mall','airport','playground','photobooth','home_newly','hangang'].includes(S.scene))&&BUDDY_POSES.has(S.pose);
function rebuildBuddies(t){
  buddies.forEach(b=>disposePerson(b.p));buddies=[];
  if(!t||!t.buddy)return;
  const male=!t.male,sw=male?[0x4a6a98,0x2a2a32]:[0xf0a8c0,0x7a5a8a];
  const p=buildPerson({male,age:Math.min(26,Math.max(16,t.age+1)),skin:SKIN_TONES[0],outfit:{top:sw[0],bottom:male?0x3a3f52:0x6a5a7a,jacket:null,tie:null,skirt:!male,ribbon:male?null:0xcc4a6a,shoe:0xf0f0f0}});
  scene.add(p.g);p.g.visible=false;buddies.push({p,side:1.45,back:0,off:Math.random()*5});
  for(let i=0;i<Math.min(2,t.kids||0);i++){
    const k=buildPerson({male:i%2===0,age:13,skin:SKIN_TONES[0],outfit:{top:[0xffd23f,0xff8fb8][i%2],bottom:0x4a7acc,jacket:null,tie:null,skirt:i%2===1,ribbon:i%2?0xcc4a4a:null,shoe:0xf0f0f0}});
    k.g.scale.setScalar(.5);kidify(k);scene.add(k.g);k.g.visible=false;buddies.push({p:k,side:-1.2-i*.8,back:.5,off:Math.random()*5,kid:true});
  }
}
/* ---- 반려동물: 주인공 곁을 따라다니는 진짜 동물 ---- */
let petA=null,petKey='',petInit=false,petScene='',petYaw=0;const petPos=new THREE.Vector3();
function rebuildPet(t){
  if(petA){scene.remove(petA.g);petA=null}
  if(!t||!t.pet)return;
  petA=makeAnimal(t.pet.type,t.pet.color||0);petA.g.visible=false;scene.add(petA.g);petInit=false;
}
const petSceneOK=()=>S.scene==='village'||S.scene==='park'||S.scene==='home'||S.scene.startsWith('home_')||S.scene==='petshop'||S.scene==='vet'||S.scene==='hangang';
function updatePet(dt,T,curO){
  if(!petA)return;
  const ok=ACTIVE&&petSceneOK();petA.g.visible=ok;if(!ok){petInit=false;return}
  if(petScene!==S.scene){petScene=S.scene;petInit=false}
  const y=me.g.rotation.y,m=me.g.position,lx=Math.cos(y),lz=-Math.sin(y),fx=Math.sin(y),fz=Math.cos(y);
  const tx=m.x+lx*-1.5-fx*.9,tz=m.z+lz*-1.5-fz*.9;
  if(!petInit){petPos.set(tx,0,tz);petYaw=y;petInit=true}
  const dx=tx-petPos.x,dz=tz-petPos.z,d=Math.hypot(dx,dz);let mode='idle';
  if(d>.16){const sp=Math.min(3.4,d*3+.6)*dt;petPos.x+=dx/d*Math.min(sp,d);petPos.z+=dz/d*Math.min(sp,d);let ty=Math.atan2(dx,dz),df=ty-petYaw;while(df>Math.PI)df-=Math.PI*2;while(df<-Math.PI)df+=Math.PI*2;petYaw+=df*Math.min(1,dt*8);mode='walk'}
  else{let df=y-petYaw;while(df>Math.PI)df-=Math.PI*2;while(df<-Math.PI)df+=Math.PI*2;petYaw+=df*Math.min(1,dt*2);
    const kind=petA.kind;if(S.petSick||S.pose==='sleep')mode='sleep';else if(S.act==='petplay'||S.act==='petadopt')mode='play';else if(S.pose==='study'||S.pose==='sit'||S.pose==='game')mode=kind==='cat'?'sleep':kind==='dog'?'sit':'idle'}
  petA.g.position.set(petPos.x,0,petPos.z);petA.g.rotation.y=petYaw;petA.tick(T,mode,0);
}
const SEAT_Y=.54;
function sitY(p){return SEAT_Y-P_HIP*p.g.scale.x}

/* ---- 장면 놓기 ---- */
function curHome(){return WORLD.home[S.wealth]}
function sceneObj(){return S.scene==='home'?curHome():SCENES[S.scene]||null}
function showScene(){
  village.visible=S.scene==='village'&&!S.city;city.visible=S.scene==='village'&&!!S.city;if(S.city)setCityLevel(S.city);if(typeof emgGroup!=='undefined')emgGroup.visible=S.scene==='village';showHouse(S.wealth);
  for(const t in WORLD.home)WORLD.home[t].root.visible=(S.scene==='home'&&t===S.wealth);
  for(const k in SCENES){const v=k===S.scene;SCENES[k].root.visible=v;if(SCENES[k].npcs)SCENES[k].npcs.forEach(n=>n.p.g.visible=v)}
  {const cv=SCENES[S.scene];if(cv&&cv.vx){vxEnsure(cv);cv.base.root.visible=true;if(!cv.empty&&cv.base.npcs)cv.base.npcs.forEach(n=>n.p.g.visible=true);cv.npcs.forEach(n=>n.p.g.visible=true);cv.root.visible=true}}
  npcs.forEach(n=>n.p.g.visible=(n.scene===S.scene));
  walkers.forEach(w=>w.p.g.visible=S.scene==='village');
  WALKERS2.forEach(w=>{const cs=SCENES[S.scene];w.p.g.visible=(w.o===(cs&&cs.base||cs))});
  const sea=SEASONS[S.season];points.visible=S.scene==='village'&&sea.pn>0;
  const o=sceneObj();
  if(!o||o.bg==null){scene.background.setHex(sea.sky);scene.fog.color.setHex(sea.sky);scene.fog.near=60;scene.fog.far=180;hemi.intensity=o?o.env.hemi:.8;hemi.color.setHex(0xffffff);sun.intensity=o?o.env.sun:.9;if(o)sunFocus(o.cx,0,38,40);else sunFocus(0,0,48,50)}
  else{const bg=S.scene==='home'?(S.wealth==='poor'?0xb9b4a6:S.wealth==='rich'?0xe9e0f0:0xdfe6f2):o.bg;
    scene.background.setHex(bg);scene.fog.color.setHex(bg);scene.fog.near=60;scene.fog.far=300;hemi.intensity=o.env.hemi;hemi.color.setHex(S.scene==='pcbang'?0x8a7aff:0xffffff);sun.intensity=o.env.sun;
    if(o.big)sunFocus(o.cx,0,38,40);else sunFocus(o.cx,0,15,17)}
  /* 분위기: 한밤(night)이나 어둡게(dim). 슬프거나 위험한 장면에서 쓴다 */
  sun.color.setHex(0xfff1dc);
  const dimLights=f=>{const roots=[...Object.values(SCENES).map(o=>o.root),...Object.values(WORLD.home).map(h=>h.root)];for(const r of roots)for(const l of r.children)if(l.isPointLight){if(l._i0===undefined)l._i0=l.intensity;l.intensity=l._i0*f}};
  dimLights(S.mood==='night'?.3:S.mood==='dim'?.5:S.mood==='space'?.55:1);
  if(S.mood==='night'){scene.background.setHex(0x121a33);scene.fog.color.setHex(0x121a33);hemi.intensity*=.42;hemi.color.setHex(0x7a88ff);sun.intensity*=.28;sun.color.setHex(0x9aa8ff)}
  else if(S.mood==='space'){scene.background.setHex(0x000003);scene.fog.color.setHex(0x000003);scene.fog.near=60;scene.fog.far=170;hemi.intensity*=.28;hemi.color.setHex(0x8899cc);sun.intensity*=1.25;sun.color.setHex(0xfff4e0)}   // 우주: 칠흑 같은 하늘, 강한 직사광
  else if(S.mood==='dim'){hemi.intensity*=.55;sun.intensity*=.45;sun.color.setHex(0xe8c8a0)}
}
function place(){
  const o=sceneObj(),pose=S.pose;
  if(o&&o.preacher)o.preacher.g.visible=(pose!=='preach');
  if(S.scene==='village'){const q=loopPos(S.walkD);placePerson(me,q.x,0,q.z,q.yaw);return}
  const sp=o.spots,cx=o.cx;
  if((pose==='walk'||pose==='run')&&o.path){const q=pathPos(o.path,S.walkD);placePerson(me,cx+q.x,0,q.z,q.yaw);return}
  if(pose==='sleep'&&sp.bed){placePerson(me,cx+sp.bed.x,sp.bed.y+.2,sp.bed.z+.95*me.g.scale.x,0,true);return}
  if(pose==='swim'&&o.swimPath){const q=pathPos(o.swimPath,S.walkD);placePerson(me,cx+q.x,o.swimY||.62,q.z,q.yaw,'prone');return}
  if(pose==='swim'&&sp.swim){placePerson(me,cx+sp.swim.x,sp.swim.y,sp.swim.z,Math.PI/2,'prone');return}
  if((pose==='study'||pose==='game'||pose==='sit'||pose==='cheers'||pose==='read')&&sp.sit){placePerson(me,cx+sp.sit.x,sp.sit.h?sp.sit.h-P_HIP*me.g.scale.x:sitY(me),sp.sit.z,sp.sit.yaw);return}
  const st=(pose==='kick'&&sp.kick)?sp.kick:(pose==='preach'&&sp.pulpit)?sp.pulpit:sp.stand;
  placePerson(me,cx+st.x,st.y||0,st.z,st.yaw);
}
/* 마우스 왼쪽 버튼으로 끌면 화면이 돌고, 휠로 넓게/가까이 본다. 더블클릭하면 원래대로 */
const view={yaw:0,pitch:0,dist:1};
const viewHome={yaw:0,pitch:0,dist:1};   // 장면이 바뀔 때·더블클릭할 때 돌아가는 기본 시점(넓게 보기 버튼이 바꾼다)
const resetView=()=>Object.assign(view,viewHome);
function applyView(){
  const off=camGoal.pos.clone().sub(camGoal.look),len=off.length()||1;
  const yaw=Math.atan2(off.x,off.z)+view.yaw,pitch=clamp(Math.asin(clamp(off.y/len,-1,1))+view.pitch,.03,1.52),r=len*view.dist;
  off.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(r);
  camGoal.pos.copy(camGoal.look).add(off);
}
(function(){
  const el=renderer.domElement;el.style.touchAction='none';el.style.cursor='grab';
  let drag=null;const pts=new Map();let pinch0=0;
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});drag={x:e.clientX,y:e.clientY};el.style.cursor='grabbing';if(pts.size===2){const [a,b]=[...pts.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
  el.addEventListener('pointermove',e=>{
    if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){view.dist=clamp(view.dist*pinch0/d,.3,5)}pinch0=d;return}
    if(!drag)return;view.yaw-=(e.clientX-drag.x)*.006;view.pitch+=(e.clientY-drag.y)*.0045;const lim=S.scene==='village'?Math.PI:2.7;view.yaw=S.scene==='village'?((view.yaw+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI:clamp(view.yaw,-lim,lim);view.pitch=clamp(view.pitch,-1.1,1.1);drag={x:e.clientX,y:e.clientY};
  });
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch0=0;if(!pts.size){drag=null;el.style.cursor='grab'}else{const p=[...pts.values()][0];drag={x:p.x,y:p.y}}};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{e.preventDefault();view.dist=clamp(view.dist*(e.deltaY>0?1.1:.9),.3,5)},{passive:false});
  el.addEventListener('dblclick',resetView);
  window.__resetView=resetView;
})();
const camNow={pos:new THREE.Vector3(0,20,34),look:new THREE.Vector3(0,1,0)},camGoal={pos:new THREE.Vector3(0,20,34),look:new THREE.Vector3(0,1,0)};
function aimCamera(snap){
  const o=sceneObj();
  if(S.scene==='village'){
    const q=me.g.position,dl=Math.hypot(q.x,q.z)||1,ux=-q.x/dl,uz=-q.z/dl;   // 길 안쪽(공원 쪽)에서 바깥을 보며 따라간다: 건물에 가려지지 않는다
    if(S.city){camGoal.pos.set(q.x+ux*18,6.8,q.z+uz*18);camGoal.look.set(q.x,7.4,q.z)}else{camGoal.pos.set(q.x+ux*14,8.6,q.z+uz*14);camGoal.look.set(q.x,3.4,q.z)}
  }else{
    const pl=new THREE.Vector3(o.cx+o.cam.look[0],o.cam.look[1],o.cam.look[2]),pp=new THREE.Vector3(o.cx+o.cam.pos[0],o.cam.pos[1],o.cam.pos[2]);
    if(S.pose==='study'||S.pose==='game'||S.pose==='sleep'||(S.pose==='sit'&&ACTP[S.act]&&ACTP[S.act].mode==='desk'&&S.scene.startsWith('home'))){   // 하는 일에 가까이: 캐릭터 쪽으로 다가간다
      const m=me.g.position,look=new THREE.Vector3(m.x,S.pose==='sleep'?m.y+.3:1.2,m.z-(S.pose==='sleep'?1:0)).lerp(pl,.15);
      camGoal.look.copy(look);camGoal.pos.copy(look).add(S.pose==='sleep'?new THREE.Vector3(5.2,5.6,4.2):(o.cam.near?new THREE.Vector3(o.cam.near[0],o.cam.near[1],o.cam.near[2]):new THREE.Vector3(6.4,3.9,3.0)).multiplyScalar((ACTP[S.act]&&ACTP[S.act].mode==='desk'&&S.scene.startsWith('home'))?.74:1));   // 오른쪽 옆에서 본다: 앉은 자세와 손동작이 잘 보인다
    }else if(o.follow&&S.scene.startsWith('travel_')){const m=me.g.position;camGoal.look.set(m.x-2,3.2,m.z-10);camGoal.pos.set(m.x+o.follow[0],o.follow[1],m.z+o.follow[2])}
    else{camGoal.pos.copy(pp);camGoal.look.copy(pl)}
  }
  if(window.__titleOrbit){const _n=performance.now(),_d=Math.min(.05,(_n-(window.__orbT||_n))/1000);window.__orbT=_n;view.yaw+=_d*.09;view.dist=1.15}else window.__orbT=0   // 타이틀 화면: 마을이 천천히 돈다
  applyView();
  if(snap){camNow.pos.copy(camGoal.pos);camNow.look.copy(camGoal.look)}
}
const PLACE_N=new Proxy({village:'마을',home:'집',school:'학교',pcbang:'PC방',office:'회사',campus:'대학교',barracks:'생활관',armyfield:'연병장',sport_gym:'헬스장',sport_soccer:'축구장',sport_baseball:'야구장',sport_basketball:'농구장',sport_swim:'수영장',sport_run:'강변 트랙',travel_kr:'한옥마을',travel_jp:'일본',travel_cn:'중국',travel_eu:'유럽',travel_eg:'이집트',travel_us:'미국',travel_ru:'러시아',travel_br:'브라질',travel_au:'호주'},{get:(t,k)=>t[k]||k});
function caption(){if(hooks.onChange)hooks.onChange(S)}
function refresh(snap){
  showScene();applySeason();place();aimCamera(snap);caption();
}


/* ---- 장면 전환 (건너뛰기: 어두워졌다가 밝아진다) ---- */
let ACTIVE=true,busy=false,pendingT=null,identKey='',wasActive=false;
const fadeEl=document.createElement('div');
fadeEl.style.cssText='position:absolute;inset:0;background:#1a1530;opacity:0;pointer-events:none;transition:opacity .2s ease;z-index:3';
HOST.appendChild(fadeEl);
async function transitionTo(sc,pose,label,instant){
  if(busy){pendingT={sc,pose,label};return}
  busy=true;
  if(!instant){fadeEl.style.opacity='1';await sleep(220)}
  try{
    if(sc!=='home'&&sc!=='village'&&!SCENES[sc]&&typeof w3dFlushAll==='function'&&document.readyState!=='loading')w3dFlushAll();   // ⚡ 아직 만들지 않은 장면이면 지금 다 만든다(아래 w3dFlushAll)
    if(sc!=='home'&&sc!=='village'&&!SCENES[sc]){if(document.readyState!=='loading')console.warn('3D 장면 없음:',sc);sc='village'}   // 장면을 만들다 오류가 났어도 화면이 멈추지 않게 마을로
    S.scene=sc;S.pose=pose;S.label=label||S.label;resetView();
    S.walkD=sc==='village'?8:0;
    refresh(true);
  }catch(e){console.warn('3D 장면 전환 오류',sc,e)}
  if(!instant){await sleep(60);fadeEl.style.opacity='0';await sleep(220)}
  busy=false;
  if(pendingT){const p=pendingT;pendingT=null;if(p.sc!==S.scene||p.pose!==S.pose)transitionTo(p.sc,p.pose,p.label)}
}
const perform=c=>transitionTo(c.scene,c.pose,c.label);
const isBusy=()=>busy;
const SUIT_M={top:0xffffff,jacket:0x3a3f52,bottom:0x2d3148,shoe:0x2a2a2a,tie:0x7a1f2b,skirt:false,ribbon:null,cap:null};
const SUIT_F={top:0xf6f6f6,jacket:0x3a3f52,bottom:0x3a3f52,shoe:0x2a2a2a,skirt:true,tie:null,ribbon:null,cap:null};
const DIVEOUT={top:0x1a1a22,bottom:0x1a1a22,jacket:0x1a1a22,tie:null,skirt:false,ribbon:null,shoe:0x15151a,cap:null,dive:0xf4c02a};
const SPACESUIT={top:0xf4f4f6,bottom:0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xcfcfd4,cap:null,helmet:true,pack:true};
const outfitOf=t=>(t.outfitKey&&t.outfitKey.slice(0,2)==='j:'&&typeof outfitByKey==='function')?outfitByKey(t.outfitKey.slice(2),t.male):t.outfitKey==='casual'&&typeof outfitByKey==='function'?outfitByKey('casual',t.male):t.outfitKey==='astro'?SPACESUIT:t.outfitKey==='dive'?DIVEOUT:t.outfitKey==='fire'?FIREGEAR:t.outfitKey==='police'?POLICEU:t.outfitKey==='swim'?swimOut(t.male):t.outfitKey==='mourn'?(t.male?MOURN_M:MOURN_F):t.outfitKey==='army'?FATIGUE:t.outfitKey==='suit'?(t.male?SUIT_M:SUIT_F):t.outfitKey==='pastor'?ROBE_DARK:t.outfitKey==='monk'?ROBE_MONK:t.outfitKey==='cult'?ROBE_WHITE:t.outfitKey==='prisoner'?PRISONER_OUT:null;
/* 게임이 매 프레임 알려 주는 "지금 보여 줄 모습". t=null 이면 3D를 쉰다. */
function sync(t){
  S.act=t?t.act||'':'';
  if(!t){ACTIVE=false;wasActive=false;HOST.style.opacity='0';HOST.style.pointerEvents='none';return false}
  const first=!wasActive;ACTIVE=true;wasActive=true;HOST.style.opacity='1';HOST.style.pointerEvents='auto';
  let dirty=false;const idk=[t.male,t.age,t.outfitKey||'',t.look?JSON.stringify(t.look):'',t.city||0].join('|');
  if(idk!==identKey){identKey=idk;S.city=t.city||0;S.male=t.male;S.age=t.age;S.look=t.look||null;S.outfit=outfitOf(t);rebuildMe();rebuildNpcs();dirty=true}
  const bk=(t.buddy||'')+'|'+(t.kids||0)+'|'+t.male;if(bk!==bkey){bkey=bk;rebuildBuddies(t)}
  const pk=t.pet?t.pet.type+':'+(t.pet.color||0):'';if(pk!==petKey){petKey=pk;rebuildPet(t)}
  S.petSick=!!(t.pet&&t.pet.sick);
  if((t.mood||'')!==S.mood){S.mood=t.mood||'';dirty=true}
  if(t.wealth!==S.wealth||t.season!==S.season){S.wealth=t.wealth;S.season=t.season;dirty=true}
  if(dirty||first)refresh(true);
  /* 같은 장면에서 동작만 바뀌면 어두워지지 않고 그 자리에서 동작만 바꾼다(카메라도 그대로) */
  if(t.scene===S.scene&&t.pose!==S.pose&&!busy&&!first){S.pose=t.pose;S.label=t.label||S.label;try{refresh(true)}catch(e){}}
  else if(t.scene!==S.scene||t.pose!==S.pose)transitionTo(t.scene,t.pose,t.label,first);
  else if(t.label&&t.label!==S.label){S.label=t.label}
  return true;
}

/* ---- 반복 ---- */
let T=0,last=performance.now();
/* ⚡ 그리는 횟수 조절: 마을을 걷거나 달리는 등 화면 전체가 움직일 때만 1초 60장, 나머지는 1초 30장.
 *    움직임은 시간 기준이라 30장이어도 사람·카메라·소품은 계속 살아 움직인다(멈춘 화면은 없다). */
const FPS_CALM=30;let lastDraw=0;
/* ⚡ 약한 기기 자동 화질: 1초 30장을 못 맞추면(평균 45ms 넘게 걸리면) 해상도를 한 단계씩 낮춘다 */
const QSTEPS=[Math.min(window.devicePixelRatio||1,1.75),1.25,1,.8];let qStep=0,qT0=performance.now(),qN=0,qSum=0;
function qualityWatch(gap,now){
  if(now-qT0<12000||gap>250)return;   // 처음 12초(로딩)와 탭 전환 같은 긴 멈춤은 빼고 잰다
  qN++;qSum+=gap;if(qN<90)return;const avg=qSum/qN;qN=0;qSum=0;
  if(avg>45&&qStep<QSTEPS.length-1){qStep++;const r=Math.min(QSTEPS[qStep],QSTEPS[0]);renderer.setPixelRatio(r);const v=new THREE.Vector2();renderer.getSize(v);renderer.setSize(v.x,v.y,false);console.info('[w3d] 화질 한 단계 낮춤 → 해상도 배율',r,'(평균',Math.round(avg),'ms)')}
}
/* 🌱 떠다니는 먼지·빛 알갱이: 방 안이든 밖이든 공기가 살아 있는 느낌 (카메라가 보는 곳 주변에만, 아주 옅게) */
const DUST_N=70,dustGeo=new THREE.BufferGeometry(),dustPos=new Float32Array(DUST_N*3),dustSeed=[];
for(let i=0;i<DUST_N;i++){dustSeed.push([Math.random()*12-6,Math.random()*5,Math.random()*12-6,Math.random()*6.28,.15+Math.random()*.25])}
dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xfff4d8,size:.07,transparent:true,opacity:.45,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
function dustTick(T){const c=camNow.look,on=S.scene!=='village';dust.visible=on;if(!on)return;
  for(let i=0;i<DUST_N;i++){const s=dustSeed[i],y=((s[1]+T*s[4])%5+5)%5;dustPos[i*3]=c.x+s[0]+Math.sin(T*.3+s[3])*.6;dustPos[i*3+1]=c.y-1+y;dustPos[i*3+2]=c.z+s[2]+Math.cos(T*.25+s[3])*.6}
  dustGeo.attributes.position.needsUpdate=true}
function frame(now){
  requestAnimationFrame(frame);
  const busy=S.scene==='village'||['walk','run','swim'].includes(S.pose)||window.__titleOrbit;
  if(!busy&&now-lastDraw<1000/FPS_CALM-2)return;
  if(lastDraw)qualityWatch(now-lastDraw,now);lastDraw=now;
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!ACTIVE)return;
  T+=dt;
  const curO=sceneObj();
  if(S.scene==='village'&&S.pose==='walk'){
    S.walkD+=3.1*dt;
    const q=loopPos(S.walkD);placePerson(me,q.x,0,q.z,q.yaw);
  }else if(curO&&curO.swimPath&&S.pose==='swim'){
    S.walkD+=(curO.swimSp||2.2)*dt;const q=pathPos(curO.swimPath,S.walkD);placePerson(me,curO.cx+q.x,curO.swimY||.62,q.z,q.yaw,'prone');
  }else if(curO&&curO.path&&(S.pose==='walk'||S.pose==='run')){
    S.walkD+=(S.pose==='run'?5.4:2.8)*dt;const q=pathPos(curO.path,S.walkD);placePerson(me,curO.cx+q.x,0,q.z,q.yaw);
  }
  let pose=S.pose;
  if(S.scene==='village'&&pose!=='walk')pose='idle';
  poseTick(me,pose==='sleep'?'sleep':pose,T);
  updateActProps();
  {const cp=curO&&curO.couple,okc=cp&&buddies.length&&['sit','idle','walk','run','wave','peace','gaze','cheers'].includes(S.pose),ok=ACTIVE&&(okc||(!cp&&buddyOK()));
   const y=me.g.rotation.y,lx=Math.cos(y),lz=-Math.sin(y),fx=Math.sin(y),fz=Math.cos(y);
   buddies.forEach((b,bi)=>{const show=ok&&(!okc||bi===0);b.p.g.visible=show;if(!show)return;const m=me.g.position,sd=okc?cp.side:b.side,bk=okc?cp.back:b.back;placePerson(b.p,m.x+lx*sd-fx*bk,okc?m.y:0,m.z+lz*sd-fz*bk,y+(okc&&cp.turn?Math.PI:0));poseTick(b.p,pose==='peace'?'peace':pose,T+b.off)});
   if(curO&&curO.coupleHide)curO.coupleHide.forEach(q=>{q.g.visible=!(ok&&okc)})}
  updatePet(dt,T,curO);
  for(const n of npcs){if(n.p.g.visible)poseTick(n.p,n.pose,T+n.off)}
  if(curO&&curO.npcs)for(const n of curO.npcs)poseTick(n.p,n.pose,T+n.off);
  if(curO&&curO.vx&&!curO.empty&&curO.base.npcs)for(const n of curO.base.npcs)poseTick(n.p,n.pose,T+n.off);
  for(const w of WALKERS2){if(w.o!==(curO&&curO.vx?curO.base:curO))continue;
    if(w.fr!==undefined){w.d=S.walkD+w.fr;const q=pathPos(w.path,w.d),mv=(S.pose==='walk'||S.pose==='run'||S.pose==='swim');if(w.swim){placePerson(w.p,w.o.cx+q.x,w.y||curO.swimY||.62,q.z,q.yaw,'prone');poseTick(w.p,'swim',T+w.fr)}else{placePerson(w.p,w.o.cx+q.x,0,q.z,q.yaw);poseTick(w.p,mv?'walk':'idle',T+w.fr*.3)}continue}
    w.d+=w.sp*dt;const q=pathPos(w.path,w.d);
    if(w.swim){placePerson(w.p,w.o.cx+q.x,w.y||.62,q.z,q.yaw,'prone');poseTick(w.p,'swim',T+w.d*.1)}else{placePerson(w.p,w.o.cx+q.x,0,q.z,q.yaw);poseTick(w.p,w.sp>2.6?'run':'walk',T+w.d*.1)}}
  if(curO&&curO.tick)curO.tick(T,S.pose,me);
  for(const w of walkers){if(!w.p.g.visible)continue;w.d+=w.sp*dt;const q=loopPos(w.d),nx=Math.cos(q.yaw)*w.lane,nz=-Math.sin(q.yaw)*w.lane;placePerson(w.p,q.x+nx,0,q.z+nz,w.sp<0?q.yaw+Math.PI:q.yaw);poseTick(w.p,'walk',T+w.lane*3)}
  if(S.scene==='village'){emergencyTick(T,dt);if(S.city)cityTick(T,dt);else villageTick(T,dt)}
  // 입자 (눈·꽃잎·낙엽)
  if(points.visible){
    const sea=SEASONS[S.season],a=pGeo.attributes.position.array;
    for(let i=0;i<sea.pn;i++){a[i*3+1]-=pVel[i]*dt*sea.sp;a[i*3]+=Math.sin(T*.9+i)*dt*.9;a[i*3+2]+=Math.cos(T*.7+i*1.7)*dt*.5;if(a[i*3+1]<0){a[i*3+1]=24;a[i*3]=rand(-42,42);a[i*3+2]=rand(-42,42)}}
    pGeo.attributes.position.needsUpdate=true;
  }
  // PC방 모니터 깜빡임
  if(S.scene==='pcbang'){const cols=[0x4fd8ff,0xff4fd8,0x7aff9a,0xffd24f];WORLD.pcbang.mons.forEach((m,i)=>{if(Math.floor(T*2+i*1.3)%5===0)m.material=bas(cols[(Math.floor(T*2)+i)%4])})}
  // 카메라: 마을에서는 걷는 주인공을 따라가고, 방 안에서는 천천히 흔들리는 고정 시점
  aimCamera(false);   // 매 프레임 목표 카메라를 다시 계산해서, 끌어 돌린 시점과 확대 값이 계속 적용된다
  camNow.pos.lerp(camGoal.pos,.08);camNow.look.lerp(camGoal.look,.1);
  camera.position.copy(camNow.pos);if(S.scene!=='village'){camera.position.x+=Math.sin(T*.25)*.35;camera.position.y+=Math.sin(T*.31)*.12}
  camera.lookAt(camNow.look);
  dustTick(T);
  /* 🟢 주인공 위치 표시: 사람이 많아도 찾을 수 있게 머리 위에서 까딱이는 초록 화살표 (다른 물체에 가려지지 않는다) */
  if(!window.__meArrow){
    const g=new THREE.Group(),mk=(geo,c,sc)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,transparent:true,opacity:.5}));m.renderOrder=1000;m.scale.setScalar(sc||1);return m};
    const cone=mk(new THREE.ConeGeometry(.17,.5,10),0x24e85a);cone.rotation.x=Math.PI;cone.position.y=.25;
    const shaft=mk(new THREE.BoxGeometry(.07,.34,.07),0x24e85a);shaft.position.y=.67;
    const coneO=mk(new THREE.ConeGeometry(.17,.5,10),0x0a5a20,1.15);coneO.rotation.x=Math.PI;coneO.position.y=.22;coneO.renderOrder=999;
    const shaftO=mk(new THREE.BoxGeometry(.07,.34,.07),0x0a5a20,1.15);shaftO.position.y=.67;shaftO.renderOrder=999;
    g.add(coneO,shaftO,cone,shaft);scene.add(g);window.__meArrow=g}
  {const ar=window.__meArrow;
   if(me&&me.g.visible&&!S.over&&!window.__titleOrbit){const gs=me.g.scale.y||1,dx=camera.position.x-me.g.position.x,dy=camera.position.y-me.g.position.y,dz=camera.position.z-me.g.position.z,dist=Math.sqrt(dx*dx+dy*dy+dz*dz),k=Math.max(.7,Math.min(3.2,dist/10));
     window.__meBB=window.__meBB||new THREE.Box3();const bb=window.__meBB.setFromObject(me.g);   // 누워 있거나 앉아 있어도 몸 위에 오도록 실제 높이를 잰다
     ar.visible=true;ar.scale.setScalar(k);ar.position.set((bb.min.x+bb.max.x)/2,bb.max.y+.25*k+Math.sin(T*4)*.1*k,(bb.min.z+bb.max.z)/2)}
   else ar.visible=false}
  renderer.render(scene,camera);
}

rebuildMe();rebuildNpcs();refresh(true);
requestAnimationFrame(frame);
