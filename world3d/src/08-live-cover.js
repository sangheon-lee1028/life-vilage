/* ===== 🎬 움직이는 게임 표지 =====
 * 첫 화면에서 장면 하나를 정해진 구도로 실시간 그린다(src/js/71-opening.js 가 W3D.cover('cover1') 처럼 부른다).
 * 표지를 늘리려면 COVERS 에 항목을 추가한다. 장면은 07-cover-scenes.js 의 표지 전용 복사본을 쓴다.
 * 표지/coverN.jpg 는 장면이 준비되기 전에 잠깐 보이는 그림이다. 새로 뽑을 때는 W3D.coverShot() 을 쓴다. */
const COVERS={
  /* 👑 왕좌 */
  cover1:{scene:'orb_throne_hall',
     cam:{pos:[0,10.2,27],look:[0,4.6,-6],fov:35},sway:[.9,.25],
     hide:[[0,11.6,-13.6]],noCone:1,
     carpet:()=>{const L=[];for(let i=0;i<6;i++){const f=-5.4-.9*i,top=.55*(i+1);L.push([2,.04,1,0,top+.04,f-.4],[2,.56,.04,0,top-.26,f+.12])}return L},
     boss:{fromY:3.31,at:[0,3.3,-10.5],scale:1.12},
     spot:[{from:[0,20,-2],to:[0,2,-10],c:0xffdfae,i:1.5,a:.34},{from:[0,18,8],to:[0,0,-1],c:0xffd9a0,i:.8,a:.3}],
     fire:[[-8.6,1.9,-8],[8.6,1.9,-8],[-13,1.9,3],[13,1.9,3]],
     beam:[0,3.3,-10.4],bloom:.5,dark:.6},
  /* ✈️ 전투기 */
  cover2:{scene:'jet_escape',
     cam:{pos:[6.5,6.2,14],look:[-.6,3.9,-12],fov:46},sway:[.6,.35],
     hide:[[-4.6,8.6,-4],[4.8,8.4,-4]],
     clip:[[0xffd8b0,-10],[0xffe27a,4]],
     boom:[[.33,.4,.15],[.81,.54,.12],[.66,.69,.09]],
     light:.82,bloom:.35,bg:0x12082e,floor:'28,8,34',dark:.5},
  /* 🦑 대왕오징어 */
  cover3:{scene:'ocean_squid',
     cam:{pos:[-5,8.2,22],look:[1.2,9.2,-9],fov:37},sway:[.7,.3],
     hide:[[-3,15,-8]],noCone:1,
     boss:{i:0,at:[5.6,5.4,4],yaw:-1.57,scale:1,bob:[.25,.7]},      /* 잠수정 안 주인공은 정장 대신 잠수복 차림 */
     fade:[0xcfeaff,.24],
     tint:[[0,'rgb(22,86,128)'],[.45,'rgb(8,44,82)'],[.8,'rgb(2,14,32)'],[1,'rgb(0,3,10)']],
     spot:[{from:[-8,26,6],to:[0,8,-12],c:0xbfe4ff,i:1.1,a:.6},{from:[14,6,10],to:[2,8,-11],c:0xff8a6a,i:.7,a:.6}],
     rays:[[.2,-.05,.3,.72,.09],[.43,-.05,.47,.6,.06],[.66,-.05,.58,.66,.08],[.83,-.05,.74,.55,.05]],
     lamp:[[[4.7,6,3.3],[-6,6.6,-9]],[[4.7,6,4.7],[-9,3.2,-4]]],
     bloom:.55,floor:'1,4,12',dark:.5},
  /* 🌕 달 */
  cover4:{scene:'moon_explore',
     cam:{pos:[3.2,2.3,13.5],look:[-.6,3.5,-6],fov:46},sway:[.8,.2],
     earth:{pos:[15,12.6,-44],scale:1.35},
     boss:{last:1,at:[.5,1.1,5.2],yaw:.25,scale:1.2,roll:-.12,bob:[1.1,.9,1]},   /* 앞에서 낮은 중력으로 뛰는 우주인 */
     spot:[{from:[14,14,10],to:[0,1,0],c:0xfff0d8,i:.4,a:.7},{from:[20,10,-30],to:[0,2,0],c:0x6aa8ff,i:.9,a:.7}],
     glow:[[[15,12.6,-44],.3,'80,160,255',.34]],
     light:.72,bloom:.2,floor:'4,6,16',dark:.5},
  /* 🏛️ 대통령 취임식 */
  cover5:{scene:'pol_inauguration',
     cam:{pos:[0,5.4,22.5],look:[0,6.3,-8],fov:41},sway:[1.2,.3],
     noWall:12,
     hide:[[-19,6.4,2.15],[19,6.4,2.15],[-19,6.4,2.34],[19,6.4,2.34],[-19,3.5,2],[19,3.5,2]],
     grow:[[0,.97,-4.2],1.3],
     sky:[[0,'#1a3468'],[.3,'#5a6aa8'],[.52,'#f0a468'],[.7,'#ffe2ae']],
     spot:[{from:[-10,22,10],to:[0,2,-3],c:0xffd9a0,i:.8,a:.5}],
     glow:[[[0,10,-20],.55,'255,200,120',.45]],
     light:.72,bloom:.2,floor:'20,8,14',dark:.5},
  /* 🗿 사막의 거대 석상: 모래가 빠지며 얼굴이 드러나고 헬기가 돈다 */
  cover6:{scene:'arch_colossus',
     cam:{pos:[2.5,3,23.5],look:[0,8.4,-7],fov:45},sway:[1.4,.35],
     noWall:17,
     /* 얼굴을 가리는 비계(기둥·가로대)와 속보 자막은 뺀다 */
     hide:[[0,17.6,-14.8]],
     /* 장면의 모래는 30초마다 다시 차오른다. 표지에서는 한 번 빠진 뒤 그대로 둔다. 크레인에 매단 짐도 얼굴 앞이라 뺀다 */
     frame:(o,t)=>{if(!o._sand)o.root.traverse(m=>{const p=m.geometry&&m.geometry.parameters;if(!p)return;if(p.width===26&&p.height===4)o._sand=m;const is=(w,h)=>p.width===w&&p.height===h;if((is(1.6,1)&&p.depth===1.6)||is(.06,6)||is(.2,8)||is(5.4,.2))m.layers.set(3)});const h=o.root.getObjectByName('heli');if(h){h.position.set(-10.5+Math.sin(t*.4)*1.1,11.2+Math.sin(t*.9)*.45,1);h.rotation.set(0,-.55+Math.sin(t*.3)*.12,-.07)}   // 왼쪽 하늘에 떠서 석상을 찍는다
       const s=o._sand;if(s){s.scale.y=Math.max(.05,1-Math.min(1,.3+t/11));s.position.y=2*s.scale.y}},
     sky:[[0,'#2a1c4a'],[.26,'#8a4a66'],[.5,'#e88a50'],[.72,'#ffd890']],
     spot:[{from:[20,16,14],to:[0,6,-6],c:0xffc070,i:1,a:.5},{from:[-22,12,4],to:[0,7,-6],c:0xff7a50,i:.6,a:.5}],
     glow:[[[-13,11,-18],.5,'255,190,100',.5]],
     light:.62,bloom:.12,floor:'40,18,8',dark:.5},
  /* 🐉 월드 챔피언십 우승: 우승컵 위로 AR 드래곤이 날아올라 불을 뿜는다 */
  cover7:{scene:'gamer_worlds',
     cam:{pos:[0,3,15.2],look:[0,8,-6],fov:48},sway:[1.3,.35],
     noCone:1,
     hide:[[0,13,-19]],
     frame:(o,t)=>{const d=o.root.getObjectByName('dragon');if(d){d.position.set(.2+Math.sin(t*.5)*.8,7.3+Math.sin(t*1.2)*.35,-8);d.rotation.set(0,-.95+Math.sin(t*.35)*.22,.1);d.scale.setScalar(1.32)}},
     sky:[[0,'#04051a'],[.45,'#141a52'],[.75,'#3a1656'],[1,'#12061e']],
     spot:[{from:[-14,18,8],to:[0,9,-8],c:0x5ac8ff,i:1.2,a:.5},{from:[14,4,6],to:[0,10,-8],c:0xff4ad8,i:.9,a:.55},{from:[0,22,4],to:[0,2,-5],c:0xffd880,i:.9,a:.35}],
     rays:[[.08,-.05,.34,.8,.07],[.3,-.05,.44,.75,.05],[.7,-.05,.56,.75,.05],[.92,-.05,.66,.8,.07]],
     glow:[[[0,9.5,-9],.55,'90,120,255',.3]],
     bloom:.36,floor:'6,4,20',dark:.55},
  /* 🎤 아이돌 월드투어 돔 공연: 응원봉 바다 사이로 이동 무대가 다가온다 */
  cover8:{scene:'idol_dome',
     cam:{pos:[0,6.4,17.5],look:[0,6.2,-10],fov:50},sway:[2.2,.5],
     hide:[[0,21.4,-18.3]],noCone:1,
     frame:(o,t)=>{const c=o.root.getObjectByName('cart');if(!c)return;const y=3.5+Math.sin(t*.8)*.25;c.position.set(0,y,7.2+Math.sin(t*.35)*.9);c.scale.setScalar(1.9);
       if(!c.userData.lift){   // 무대를 객석 위로 밀어 올리는 빛나는 기둥
         const add=(g,col,op,py)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:col,transparent:op<1,opacity:op}));m.position.y=py;c.add(m);return m};
         add(new THREE.CylinderGeometry(.7,.9,4,20),0x1a1430,1,-2);
         c.userData.lift=[0,1,2,3].map(i=>add(new THREE.CylinderGeometry(.95,.95,.07,24,1,true),0xff6ab0,.9,-.35-i*.55))}
       c.userData.lift.forEach((m,i)=>m.material.color.setHSL((t*.15+i*.08)%1,.9,Math.sin(t*5-i*1.4)>0?.68:.42))},
     sky:[[0,'#06041a'],[.55,'#1a0c3a'],[1,'#05030f']],
     spot:[{from:[-9,17,12],to:[0,3,5],c:0xffd0f0,i:1.1,a:.3},{from:[9,17,12],to:[0,3,5],c:0xbfe4ff,i:1.1,a:.3},{from:[0,20,-4],to:[0,2,-13],c:0xffffff,i:.8,a:.45}],
     rays:[[.1,-.05,.36,.72,.06],[.32,-.05,.46,.68,.045],[.68,-.05,.54,.68,.045],[.9,-.05,.64,.72,.06]],
     bloom:.42,floor:'8,3,18',dark:.55},
  /* 🎪 시계탑 서커스: 거대 톱니바퀴 앞 공중그네, 공중제비 */
  cover9:{scene:'acro_gears',
     cam:{pos:[0,7,14.5],look:[0,10.1,-4],fov:48},sway:[1.6,.45],
     hide:[[0,19,-9.8]],
     sky:[[0,'#0a0604'],[1,'#1a0c06']],
     spot:[{from:[-10,19,8],to:[-3,8,-3],c:0xffc870,i:1.1,a:.45},{from:[10,19,8],to:[3,8,-3],c:0xff7a50,i:.9,a:.45},{from:[0,3,9],to:[0,10,-4],c:0x6a9aff,i:.6,a:.6}],
     rays:[[.12,-.05,.34,.8,.06],[.36,-.05,.47,.7,.045],[.64,-.05,.53,.7,.045],[.88,-.05,.66,.8,.06]],
     glow:[[[0,11,-9.6],.5,'255,170,80',.14]],
     light:.8,bloom:.2,floor:'14,7,2',dark:.55},
  /* 🏴‍☠️ 폭풍 속 밀수선: 황금상을 싣고 단속선을 따돌린다 */
  cover10:{scene:'tr_smuggle',
     cam:{pos:[6,5.2,14.5],look:[.2,4.9,-2],fov:47},sway:[1.3,.45],
     sky:[[0,'#04070f'],[.3,'#122038'],[.55,'#2a4a62'],[.72,'#0c1a26']],
     spot:[{from:[10,13,12],to:[1,3,0],c:0xffd8a0,i:1,a:.45},{from:[-14,12,-10],to:[0,4,0],c:0x6ab0ff,i:1.5,a:.5}],
     bloom:.34,floor:'2,8,14',dark:.55},
  /* 👁 교주 "당신 차례": 바닥에서 올려다보는 시점 */
  cover11:{scene:'cult_eye',
     cam:{pos:[0,.8,6.5],look:[0,4.6,-3],fov:58},sway:[.55,.18],
     sky:[[0,'#050002'],[1,'#160306']],
     spot:[{from:[0,17,2],to:[0,4,-4.4],c:0xffe0b0,i:.7,a:.22},{from:[-12,14,6],to:[-3,1,0],c:0xc8101c,i:.9,a:.5},{from:[12,14,6],to:[3,1,0],c:0xc8101c,i:.9,a:.5}],
     bloom:.3,floor:'16,2,4',dark:.62},
  /* 🫀 수술실의 한순간: 멈춘 심장이 다시 뛴다 */
  cover12:{scene:'surgery_beat',
     cam:{pos:[0,4.4,9.2],look:[0,3.1,-1],fov:45},sway:[.85,.22],
     sky:[[0,'#01070a'],[1,'#062024']],
     spot:[{from:[-9,13,6],to:[-2,1,0],c:0x6ad8e0,i:.8,a:.45},{from:[9,13,6],to:[2,1,0],c:0x6ad8e0,i:.8,a:.45}],
     bloom:.3,floor:'3,14,16',dark:.55},
  /* 🚒 불을 끄는 소방관: 물줄기 · 사다리차 · 아이를 안고 나오는 대원 */
  cover13:{scene:'fire_rescue',
     cam:{pos:[0,2.7,11.5],look:[0,4.3,-5],fov:52},sway:[1.1,.3],
     sky:[[0,'#05060e'],[.5,'#1a0e14'],[.75,'#4a1c10'],[1,'#120806']],
     spot:[{from:[-10,12,10],to:[-3,1,1],c:0x8ab0ff,i:.8,a:.4},{from:[2,9,9],to:[1.2,1,-1.6],c:0xffd0a0,i:.6,a:.25}],
     bloom:.36,floor:'16,6,3',dark:.55},
  /* ⚖ 판결의 순간: 재판장이 법봉을 내리친다 */
  cover14:{scene:'court_verdict',
     cam:{pos:[0,2.7,7.6],look:[0,4.15,-6],fov:46},sway:[.9,.2],
     sky:[[0,'#0a0402'],[1,'#1e0e06']],
     spot:[{from:[-10,13,4],to:[-2,2,-4],c:0xffd090,i:.7,a:.4},{from:[10,13,4],to:[2,2,-4],c:0xffd090,i:.7,a:.4}],
     bloom:.3,floor:'18,9,3',dark:.55},
  /* 🏀 버저비터 덩크 */
  cover15:{scene:'buzzer_dunk',
     cam:{pos:[.9,1.3,8],look:[.1,4,0],fov:52},sway:[.45,.12],
     sky:[[0,'#03040a'],[.6,'#0a0e22'],[1,'#1a1030']],
     spot:[{from:[-9,13,7],to:[-1,2,0],c:0xfff0d0,i:1,a:.4},{from:[9,13,7],to:[2,3,0],c:0xb090ff,i:1,a:.4}],
     bloom:.34,floor:'20,10,30',dark:.55},
  /* 🍷 소믈리에의 시음 */
  cover16:{scene:'sommelier_cellar',
     cam:{pos:[0,3.5,8.4],look:[0,3.3,0],fov:40},sway:[.45,.12],
     sky:[[0,'#0a0403'],[1,'#1c0c08']],
     spot:[{from:[8,13,6],to:[1,2,0],c:0xffd8a0,i:.9,a:.35},{from:[-9,12,5],to:[-2,1,0],c:0xa02038,i:.8,a:.45}],
     bloom:.32,floor:'20,8,5',dark:.58}
};

const LIVE_CSS='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;';
function coverSetup(C,o){
  const undo=[],cx=o.cx||0,V=a=>new THREE.Vector3(cx+a[0],a[1],a[2]);
  const add=m=>{scene.add(m);undo.push(()=>scene.remove(m));return m};
  /* 가리기는 카메라가 안 보는 층(3)으로 옮긴다: 장면이 매 프레임 visible 을 바꿔도 안 보인다 */
  const hidden=new Set(),layer=(m,n)=>m.traverse(q=>q.layers.set(n));
  const off=m=>{if(!m||hidden.has(m))return;hidden.add(m);layer(m,3)};
  undo.push(()=>hidden.forEach(m=>layer(m,0)));
  batchDrop(o.root);   // 합쳐 둔 것은 풀고, 가린 뒤의 모습으로 다시 합치게 한다
  o.root.updateMatrixWorld(true);
  const box=new THREE.Box3(),c=new THREE.Vector3();
  off(me.g);
  scene.traverse(m=>{if(m.isSprite&&m.visible)off(m)});   // 말풍선은 넣지 않는다
  if(C.noCone)o.root.traverse(m=>{if(m.isMesh&&m.geometry.type==='ConeGeometry'&&m.material.transparent)off(m)});
  for(const h of C.hide||[]){const t=V(h);o.root.traverse(m=>{if(m.isMesh&&box.setFromObject(m).getCenter(c).distanceTo(t)<1.2)off(m)})}
  if(C.noWall)o.root.traverse(m=>{if(m.isMesh&&box.setFromObject(m).getSize(c).y>C.noWall)off(m)});
  const clips=[];for(const [col,z] of C.clip||[])o.root.traverse(m=>{if(m.isMesh&&m.material.color&&m.material.color.getHex()===col){clips.push([m,z]);m.userData.batch=1}});
  undo.push(()=>clips.forEach(([m])=>{m.layers.set(0);delete m.userData.batch}));
  if(C.carpet){const mt=new THREE.MeshLambertMaterial({color:0x8a1010});for(const b of C.carpet()){const q=add(new THREE.Mesh(new THREE.BoxGeometry(b[0],b[1],b[2]),mt));q.position.copy(V([b[3],b[4],b[5]]));q.receiveShadow=true}}
  let boss=null;
  if(C.boss){const B=C.boss,q=B.last?o.npcs[o.npcs.length-1]:B.i!==undefined?o.npcs.slice(-3)[B.i]:o.npcs.find(q=>Math.abs(q.p.g.position.y-B.fromY)<.1);
    if(q){boss=add(q.p.g.clone(true));boss.visible=true;layer(boss,0);boss.position.copy(V(B.at));boss.rotation.set(0,B.yaw||0,B.roll||0);boss.scale.multiplyScalar(B.scale||1)}}
  if(C.grow){const t=V(C.grow[0]),q=o.npcs.find(q=>q.p.g.position.distanceTo(t)<.6);if(q){const g=q.p.g,s=g.scale.clone();g.scale.multiplyScalar(C.grow[1]);undo.push(()=>g.scale.copy(s))}}
  if(C.earth)o.root.traverse(m=>{const r=m.isMesh&&m.geometry.parameters&&m.geometry.parameters.radius;if(r!==7&&r!==7.5)return;const p=m.position.clone(),s=m.scale.clone();m.position.set(...C.earth.pos);m.scale.multiplyScalar(C.earth.scale);undo.push(()=>{m.position.copy(p);m.scale.copy(s)})});
  if(C.fade)o.root.traverse(m=>{if(m.isMesh&&m.material.transparent&&m.material.color&&m.material.color.getHex()===C.fade[0]){const mt=m.material,was=mt.opacity;mt.opacity=C.fade[1];undo.push(()=>mt.opacity=was)}});
  if(C.light){const a=hemi.intensity,b=sun.intensity;hemi.intensity*=C.light;sun.intensity*=C.light;undo.push(()=>{hemi.intensity=a;sun.intensity=b})}
  for(const s of C.spot||[]){const L=add(new THREE.SpotLight(s.c,s.i,60,s.a,.7,1));L.position.copy(V(s.from));L.target.position.copy(V(s.to));add(L.target)}
  const flames=(C.fire||[]).map(f=>{const L=add(new THREE.PointLight(0xff7a20,1.5,11,1.6));L.position.copy(V([f[0],f[1]+.8,f[2]]));return L});
  if(C.sky){const k=document.createElement('canvas');k.width=4;k.height=512;const g=k.getContext('2d'),l=g.createLinearGradient(0,0,0,512);for(const [at,col] of C.sky)l.addColorStop(at,col);g.fillStyle=l;g.fillRect(0,0,4,512);
    const old=scene.background,tex=new THREE.CanvasTexture(k);scene.background=tex;undo.push(()=>{scene.background=old;tex.dispose()})}
  if(C.bg!==undefined){const b=scene.background.getHex(),f=scene.fog.color.getHex();scene.background.setHex(C.bg);scene.fog.color.setHex(C.bg);undo.push(()=>{scene.background.setHex(b);scene.fog.color.setHex(f)})}
  return {V,cx,off,clips,boss,flames,undo}}

/* 화면 위에 얹는 빛 효과: still(멈춘 빛: 바닷속 푸른빛 · 빛줄기 · 광채), move(불티 · 폭발), bloom(밝은 곳 번짐), shade(가장자리 어둡게) */
function coverLayers(C){
  const mk=(tag,css)=>{const e=document.createElement(tag);e.style.cssText=LIVE_CSS+css;HOST.appendChild(e);return e};
  const bloom=C.bloom?mk('canvas','mix-blend-mode:screen;filter:blur(14px);z-index:1;opacity:'+C.bloom):null;
  if(bloom){bloom.width=240;bloom.height=135}
  const still=mk('canvas','mix-blend-mode:screen;z-index:1'),move=mk('canvas','mix-blend-mode:screen;z-index:1');
  const sh=[`radial-gradient(130% 110% at 50% 52%,transparent 45%,rgba(0,0,0,${C.dark||.5}) 100%)`];
  if(C.floor)sh.unshift(`linear-gradient(180deg,rgba(${C.floor},0) 68%,rgba(${C.floor},.94) 100%)`);
  const shade=mk('div','z-index:1;background:'+sh.join(','));
  return {bloom,still,move,shade,all:[bloom,still,move,shade].filter(Boolean)}}
const coverXY=(st,p,W,H)=>{const q=st.V(p).project(camera);return[(q.x+1)/2*W,(1-q.y)/2*H]};
function coverStill(C,st,L,W,H){
  const g=L.still.getContext('2d');g.clearRect(0,0,W,H);
  const shaft=(x0,y0,x1,y1,w0,w1,a,col)=>{const dx=x1-x0,dy=y1-y0,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,l=g.createLinearGradient(x0,y0,x1,y1);l.addColorStop(0,`rgba(${col},${a})`);l.addColorStop(1,`rgba(${col},0)`);
    g.filter=`blur(${Math.max(3,H*.013)}px)`;g.fillStyle=l;g.beginPath();g.moveTo(x0+nx*w0,y0+ny*w0);g.lineTo(x1+nx*w1,y1+ny*w1);g.lineTo(x1-nx*w1,y1-ny*w1);g.lineTo(x0-nx*w0,y0-ny*w0);g.fill();g.filter='none'};
  const FX=f=>W/2+(f-.5)*H*16/9;   // 16:9 로 잡은 가로 위치를 지금 화면에 맞춘다
  if(C.tint){const l=g.createLinearGradient(0,0,0,H);for(const [at,col] of C.tint)l.addColorStop(at,col);g.fillStyle=l;g.fillRect(0,0,W,H)}
  for(const [at,rad,col,a] of C.glow||[]){const [x,y]=coverXY(st,at,W,H),R=H*rad,r=g.createRadialGradient(x,y,R*.25,x,y,R);r.addColorStop(0,`rgba(${col},${a})`);r.addColorStop(1,`rgba(${col},0)`);g.fillStyle=r;g.fillRect(x-R,y-R,R*2,R*2)}
  for(const [a,b,c2,d,w] of C.rays||[])shaft(FX(a),b*H,FX(c2),d*H,w*H*.44,w*H*1.78,.2,'150,210,255');
  for(const [from,to] of C.lamp||[]){const a=coverXY(st,from,W,H),b=coverXY(st,to,W,H);shaft(a[0],a[1],b[0],b[1],H*.012,H*.13,.55,'225,240,255')}
  if(C.beam){const [bx,by]=coverXY(st,C.beam,W,H),l=g.createLinearGradient(0,0,0,by);l.addColorStop(0,'rgba(255,226,180,.34)');l.addColorStop(1,'rgba(255,200,130,.07)');
    g.filter=`blur(${H*.02}px)`;g.fillStyle=l;g.beginPath();g.moveTo(bx-H*.05,-40);g.lineTo(bx+H*.05,-40);g.lineTo(bx+H*.25,by);g.lineTo(bx-H*.25,by);g.fill();g.filter='none'}}
function coverMove(C,st,L,W,H,t){
  const g=L.move.getContext('2d');g.clearRect(0,0,W,H);
  const blob=(x,y,r,col,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(.6,`rgba(${col},${a*.55})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
  const rnd=k=>{const v=Math.sin(k*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  /* 폭발: 2.6초마다 부풀었다 사그라든다 */
  (C.boom||[]).forEach(([fx,fy,sz],b)=>{const u=((t/2.6+b*.37)%1),x=W/2+(fx-.5)*H*16/9,y=H*fy,R=H*sz*(.35+1.25*Math.pow(u,.45)),a=Math.max(0,1-u*u);if(a<=.02)return;
    for(let i=0;i<22;i++){const k=b*50+i,an=rnd(k)*6.283,d=rnd(k+.5)*R*(i<10?.55:.25);blob(x+Math.cos(an)*d,y+Math.sin(an)*d,R*(i<10?.5:.3)*(.6+rnd(k+.9)*.6),i<10?'255,90,20':i<18?'255,170,50':'255,246,200',a*(i<10?.45:.75))}
    for(let i=0;i<30;i++){const k=b*90+i,an=rnd(k)*6.283,d=H*sz*(.3+u*(1+rnd(k+.3)*1.3)),z=(1.5+rnd(k+.6)*4)*H/900;g.fillStyle=`rgba(255,${140+rnd(k)*100|0},60,${a})`;g.fillRect(x+Math.cos(an)*d,y+Math.sin(an)*d+u*u*H*.05,z,z)}});
  /* 화로: 일렁이는 불빛과 피어오르는 불티 */
  (C.fire||[]).forEach((f,j)=>{const [x,y]=coverXY(st,f,W,H),fl=.8+.2*Math.sin(t*9+j*2)*Math.sin(t*5.3+j);blob(x,y,H*.13*fl,'255,130,40',.34*fl);
    for(let i=0;i<34;i++){const k=j*40+i,u=(t*(.25+rnd(k)*.35)+rnd(k+.2))%1,z=(1+rnd(k+.4)*3)*H/900;g.fillStyle=`rgba(255,${130+rnd(k+.6)*100|0},40,${(1-u)*.95})`;g.fillRect(x+(rnd(k+.8)-.5)*H*.11+Math.sin(t*2+k)*H*.008,y-u*H*.24,z,z)}});
}

let coverWant='';
function coverStop(){
  coverWant='';const L=LIVE;if(!L)return;LIVE=null;
  if(L.root)batchDrop(L.root);
  if(L.st)L.st.undo.reverse().forEach(f=>f());
  if(L.layers)L.layers.all.forEach(e=>e.remove());
  identKey='';camera.fov=L.fov;applyOffset();camera.updateProjectionMatrix()}   // 게임이 다음에 부를 때 처음부터 다시 그린다
/* name: 'cover1' 같은 이름. ready: 장면이 그려지기 시작하면 한 번 부른다 */
function coverStart(name,ready){
  const C=COVERS[name];if(!C)return false;
  coverStop();coverWant=name;
  const go=()=>{
    if(coverWant!==name)return;
    const key='cv_'+C.scene;
    if(!SCENES[key]){const t=performance.now();COVER_BUILD[C.scene]();if(typeof XSCENE!=='undefined'&&XSCENE[C.scene])XSCENE[key]=XSCENE[C.scene];coverStart.ms=Math.round(performance.now()-t)}   // 표지 전용 장면은 처음 쓸 때 만든다
    const L=LIVE={fov:camera.fov};
    sync({_cover:1,look:null,pet:null,act:'x',scene:key,pose:'idle',label:'',outfitKey:'',mood:'',male:true,age:30,wealth:'mid',city:1,season:0,buddies:[]});
    const begin=()=>{
      if(LIVE!==L)return;
      if(S.scene!==key||busy){setTimeout(begin,80);return}
      const o=SCENES[key];L.root=o.root;L.st=coverSetup(C,o);L.layers=coverLayers(C);
      let t0=0,size='',frames=0;
      L.tick=now=>{
        t0=t0||now;const t=(now-t0)/1000,st=L.st,w=hostW(),h=hostH(),asp=w/h,sw=C.sway||[0,0];
        L.t=t;if(window.__meArrow)window.__meArrow.visible=false;if(C.frame)C.frame(o,t);
        for(const [m,z] of st.clips)m.layers.set(m.getWorldPosition(coverStart.v).z>z?3:0);
        if(st.boss&&C.boss.bob){const [a,sp,jump]=C.boss.bob,s=Math.sin(t*sp*(jump?1:1.15));st.boss.position.y=C.boss.at[1]+(jump?Math.abs(s):s)*a}
        st.flames.forEach((f,i)=>f.intensity=1.4+Math.sin(t*9+i*2)*.35+Math.sin(t*5.3+i)*.2);
        /* 16:9 보다 넓은 화면은 위아래를, 좁은 화면은 양옆을 잘라 낸다(그림 표지와 같은 구도) */
        camera.clearViewOffset();camera.aspect=asp;
        camera.fov=asp>16/9?2*Math.atan(Math.tan(C.cam.fov*Math.PI/360)*(16/9)/asp)*180/Math.PI:C.cam.fov;
        camera.position.copy(st.V(C.cam.pos));camera.position.x+=Math.sin(t*.22)*sw[0];camera.position.y+=Math.sin(t*.31)*sw[1];
        camera.lookAt(st.V(C.cam.look));camera.updateProjectionMatrix();camera.updateMatrixWorld(true)};
      L.after=()=>{
        const W=Math.min(960,hostW()),H=Math.round(W*hostH()/hostW()),Y=L.layers,key=W+'x'+H;
        if(key!==size){size=key;for(const e of[Y.still,Y.move]){e.width=W;e.height=H}coverStill(C,L.st,Y,W,H)}
        coverMove(C,L.st,Y,W,H,L.t);
        if(Y.bloom){const g=Y.bloom.getContext('2d'),b=Y.bloom.width,c=Y.bloom.height;g.globalCompositeOperation='copy';g.drawImage(renderer.domElement,0,0,b,c);g.globalCompositeOperation='multiply';g.drawImage(Y.bloom,0,0);g.drawImage(Y.bloom,0,0)}
        if(++frames===2&&ready)ready()};
    };
    begin()};
  go();return true}
coverStart.v=new THREE.Vector3();
/* 지금 보이는 표지를 그림(JPEG data URL)으로: 표지/coverN.jpg 를 새로 만들 때 */
function coverShot(){
  if(!LIVE||!LIVE.layers)return null;const C=COVERS[coverWant],Y=LIVE.layers;
  renderer.render(scene,camera);
  const W=renderer.domElement.width,H=renderer.domElement.height,out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d');g.drawImage(renderer.domElement,0,0);
  g.globalCompositeOperation='screen';
  if(Y.bloom){g.globalAlpha=C.bloom;g.filter=`blur(${W/90}px)`;g.drawImage(Y.bloom,0,0,W,H);g.filter='none';g.globalAlpha=1}
  g.drawImage(Y.still,0,0,W,H);g.drawImage(Y.move,0,0,W,H);
  g.globalCompositeOperation='source-over';
  if(C.floor){const f=g.createLinearGradient(0,H*.68,0,H);f.addColorStop(0,`rgba(${C.floor},0)`);f.addColorStop(1,`rgba(${C.floor},.94)`);g.fillStyle=f;g.fillRect(0,H*.68,W,H*.32)}
  const v=g.createRadialGradient(W/2,H*.52,H*.35,W/2,H*.52,W*.62);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${C.dark||.5})`);g.fillStyle=v;g.fillRect(0,0,W,H);
  return out.toDataURL('image/jpeg',.86)}
W3D.cover=coverStart;W3D.coverStop=coverStop;W3D.coverShot=coverShot;
