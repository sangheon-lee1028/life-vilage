/* ===== ⛏️ 도굴꾼 게임 — 야간 반출: 짐꾼 분배 (음지 직업 전용 미니게임) =====
 * ① 유물 여섯 점을 배낭(1차) · 은닉처(2차) · 두고 가기로 나누고 완충재 셋을 붙인다. ② 밤 산길을 걸어 내려가 트럭까지 옮긴다.
 * 길: 넓지만 순찰이 많은 임도 / 좁고 미끄럽지만 순찰이 적은 험로. 발각도 100% 또는 05:00 (게임 속 시계, 1초 = 1분) 이면 실패.
 * 조작: W A S D 걷기(S 는 뒤로) · K 길게 = 불 끄고 숨죽이기 · J = 은닉처 맡기기·찾기 / 긴급 투기 (폰: 조이스틱 + K · J)
 * 인물·유물은 모두 가짜. 끝에는 문화유산을 지키는 법을 알려 준다. */
(function(){
const QUOTA=1600,LEN=200,CACHE=100,MAXB=10,MAXW=34,ROUGHB=7,START=60,DAWN=300;
/* 유물: [이름, 무게, 소음, 취약, 부피, 가치, 색] */
const RELICS=[['청자 매병',9,3,90,4,900,0x7ac8a0],['금동 불상',14,5,25,3,800,0xe8c040],['청동 방울',3,9,30,1,350,0x5a9a80],
  ['옥 장신구',2,2,60,1,300,0xb0f0c0],['석등 조각',18,6,20,5,550,0x9a9a92],['고서 묶음',4,1,70,2,420,0xc8a878]];
const PAD=['없음','🔇 방음','🛡️ 보호'];
const CSS=`#mgTomb{position:absolute;inset:0;background:#05070f;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;word-break:keep-all}
#mgTomb canvas.main{display:block;width:100%;height:100%}
#mgTomb .hud{position:absolute;left:8px;right:8px;top:max(8px,env(safe-area-inset-top));display:grid;grid-template-columns:repeat(4,1fr);gap:6px;pointer-events:none;font-size:12px;font-weight:800}
#mgTomb .hud div{background:rgba(6,8,18,.82);border:1px solid #34406a;border-radius:9px;padding:4px 8px;line-height:1.4}
#mgTomb .hud s{display:block;text-decoration:none;height:7px;border-radius:4px;background:#222a48;overflow:hidden}#mgTomb .hud i{display:block;height:100%}
#mgTomb .msg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:22px;font-weight:800;text-shadow:0 3px 10px #000;pointer-events:none;padding:0 14px}
#mgTomb .prompt{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);background:rgba(8,10,22,.85);border:1px solid #5a6aa0;border-radius:20px;padding:7px 16px;font-size:14px;font-weight:700;white-space:nowrap;pointer-events:none}
#mgTomb .danger{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 110px 36px rgba(220,30,30,.85);opacity:0}
#mgTomb .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(52px,env(safe-area-inset-bottom));width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.3);display:none}
#mgTomb .stick i{position:absolute;left:39px;top:39px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgTomb .btn{position:absolute;border-radius:50%;display:none;align-items:center;justify-content:center;font-weight:800;font-size:16px;text-align:center;line-height:1.2}
#mgTomb .btn.k{right:max(18px,env(safe-area-inset-right));bottom:max(56px,env(safe-area-inset-bottom));width:90px;height:90px;background:rgba(255,190,50,.3);border:2px solid #ffc846}
#mgTomb .btn.j{right:max(120px,calc(env(safe-area-inset-right) + 100px));bottom:max(48px,env(safe-area-inset-bottom));width:70px;height:70px;background:rgba(255,90,90,.3);border:2px solid #ff8a8a}
@media (pointer:coarse){#mgTomb .stick{display:block}#mgTomb .btn{display:flex}}
@media (max-width:560px){#mgTomb .hud{grid-template-columns:1fr 1fr}#mgTomb .msg{font-size:18px}#mgTomb .prompt{font-size:12px}}
#mgTomb .ov{position:absolute;inset:0;background:rgba(6,8,16,.95);display:flex;flex-direction:column;align-items:center;gap:9px;text-align:center;padding:18px 14px 36px;overflow:auto;box-sizing:border-box;z-index:3;touch-action:pan-y}
#mgTomb .ov>*{width:100%;max-width:500px;margin:0;box-sizing:border-box}#mgTomb .ov>:first-child{margin-top:auto}#mgTomb .ov>:last-child{margin-bottom:auto}
#mgTomb .ov h2{font-size:25px;color:#ffd447}#mgTomb .ov p{line-height:1.65;font-size:15px}
#mgTomb .ov .card{background:#141a30;border:1px solid #3a4878;border-radius:12px;padding:10px 13px;text-align:left;font-size:14px;line-height:1.75}
#mgTomb button{flex:0 0 auto;font:inherit;font-weight:800;font-size:15px;color:#fff;background:#1c2442;border:2px solid #44548a;border-radius:11px;padding:10px;cursor:pointer}
#mgTomb button.sel{border-color:#ffd447;background:#2c3458}#mgTomb button:disabled{opacity:.4}
#mgTomb .ov .item{display:flex;gap:6px;align-items:center;text-align:left;font-size:13px;line-height:1.35}
#mgTomb .item span{flex:1;min-width:0}#mgTomb .item small{display:block;color:#a8b4dc;font-weight:500;font-size:11px}#mgTomb .item em{font-style:normal;border-radius:7px;padding:3px 7px;background:#0c1020;white-space:nowrap;font-size:12px}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgTombCss')){const s=document.createElement('style');s.id='mgTombCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgTomb';root.appendChild(wrap);
  const el=(tag,cls,html,par)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;(par||wrap).appendChild(d);return d};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);

  let ac=null;
  function tone(f,d,vol,type,to){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.linearRampToValueAtTime(to,t+d);g.gain.setValueAtTime(vol||.08,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}

  /* ---- 3D ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene(),NIGHT=new THREE.Color(0x0a1026),DAY=new THREE.Color(0xd89a7a);scene.background=NIGHT.clone();scene.fog=new THREE.Fog(NIGHT.clone(),34,80);
  const cam=new THREE.PerspectiveCamera(52,1,.1,160);
  const hemi=new THREE.HemisphereLight(0x9ab0f0,0x2a3424,1.05);scene.add(hemi);
  const moon=new THREE.DirectionalLight(0xbfd0ff,.45);moon.position.set(-12,20,8);scene.add(moon);
  const lamp=new THREE.PointLight(0xffe0a0,1.3,13);scene.add(lamp);
  const ML=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const mesh=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const BX=(w,h,d,mt,x,y,z,par)=>mesh(new THREE.BoxGeometry(w,h,d),mt,x,y,z,par),CY=(a,b,h,mt,x,y,z,par,s)=>mesh(new THREE.CylinderGeometry(a,b,h,s||10),mt,x,y,z,par);
  mesh(new THREE.SphereGeometry(2.4,20,16),MB(0xfff4d0,{fog:false}),-22,20,-78);
  { const st=new Float32Array(600);for(let i=0;i<200;i++){st[i*3]=rnd(-70,70);st[i*3+1]=rnd(14,45);st[i*3+2]=-rnd(60,90)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(st,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.3,fog:false}))) }
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){try{return W3.person?W3.person(o):null}catch(e){return null}}
  const dummy=c=>{const g=new THREE.Group();BX(.7,1.1,.4,ML(c),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);return{g,fake:true}};
  const me=person({male,age:32,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'도굴·밀렵꾼',noProp:true,outfit:{top:0x3a3428,bottom:0x24201a,shoe:0x141010,jacket:0x4a4030,tie:null,ribbon:null,skirt:false}})||dummy(0x4a4030);
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  /* 지게 */
  const jige=new THREE.Group();jige.position.set(0,1.05,.36);meRoot.add(jige);
  for(const s of[-.3,.3])BX(.08,1.5,.08,ML(0x8a6438),s,.25,.05,jige);BX(.8,.08,.45,ML(0x8a6438),0,-.3,.22,jige);
  const loadG=new THREE.Group();jige.add(loadG);
  const noiseRing=mesh(new THREE.RingGeometry(.93,1,40),MB(0x6ab8ff,{transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false}),0,.12,0);noiseRing.rotation.x=-Math.PI/2;
  function relicMesh(i,par){const c=RELICS[i][6],g=new THREE.Group();par.add(g);
    if(i===0){CY(.14,.24,.45,ML(c),0,.22,0,g);CY(.09,.06,.18,ML(c),0,.52,0,g)}
    else if(i===1){CY(.22,.27,.2,ML(c,{emissive:0x302000}),0,.1,0,g);mesh(new THREE.SphereGeometry(.17,10,8),ML(c,{emissive:0x302000}),0,.33,0,g);mesh(new THREE.SphereGeometry(.11,10,8),ML(c,{emissive:0x302000}),0,.55,0,g)}
    else if(i===2)CY(.07,.22,.34,ML(c),0,.17,0,g);
    else if(i===3)mesh(new THREE.TorusGeometry(.16,.06,8,16),ML(c,{emissive:0x103020}),0,.2,0,g);
    else if(i===4){BX(.5,.18,.5,ML(c),0,.09,0,g);BX(.26,.36,.26,ML(c),0,.36,0,g);BX(.46,.1,.46,ML(c),0,.58,0,g)}
    else for(let k=0;k<3;k++)BX(.42,.1,.3,ML(k%2?0xe8d8b0:c),0,.06+k*.11,0,g);
    return g}

  /* ---- 상태 ---- */
  let state='ready',route=0,dist=0,px=0,sus=0,sta=100,clockM=START,trips=0,z=null,clock=0,vx=0,stun=0,distract=0,noiseR=0,seen=false,sunk=false,end=null,falls=0,dropped=0,delivered=[],msgT=0,prompt_='',walked=0,tipT=0;
  const items=RELICS.map(()=>({to:0,pad:0,hp:1}));
  let carried=[],cache=[],patrols=[],rocks=[],mud=[],bushes=[];
  const keys={w:0,a:0,s:0,d:0,k:0},joy={x:0,y:0};
  const W=()=>carried.reduce((a,i)=>a+RELICS[i][1],0),B=()=>carried.reduce((a,i)=>a+RELICS[i][4],0),sumOf=(list,k)=>list.reduce((a,i)=>a+RELICS[i][k],0);
  const noiseOf=()=>carried.reduce((a,i)=>a+RELICS[i][2]*(items[i].pad===1?.3:1),0);
  const worth=i=>Math.round(RELICS[i][5]*(items[i].hp>.66?1:items[i].hp>.33?.55:.2));
  function reload(){while(loadG.children.length)loadG.remove(loadG.children[0]);let y=-.26;carried.forEach((i,n)=>{const m=relicMesh(i,loadG);m.position.set(n%2?.2:-.2,y,.28);if(n%2)y+=.46});jige.visible=true}

  /* 산길 꾸밈 재료 (한 번만 만든다) */
  const tex=(w,h,draw,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t};
  const dirtT=tex(256,512,(g,w,h)=>{g.fillStyle='#8a7456';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=i%2?'rgba(40,28,18,.22)':'rgba(230,205,160,.16)';g.fillRect(rnd(0,w),rnd(0,h),rnd(2,7),rnd(2,5))}
    for(const x of[w*.3,w*.7]){g.fillStyle='rgba(50,34,22,.34)';for(let y=0;y<h;y+=8)g.fillRect(x-14+Math.sin(y*.05)*6,y,28,8)}
    for(let i=0;i<50;i++){g.fillStyle=['#a8a096','#7a746c','#c0b8aa'][i%3];g.beginPath();g.ellipse(rnd(0,w),rnd(0,h),rnd(3,9),rnd(2,6),rnd(0,3),0,7);g.fill()}
    for(const x of[0,w-26]){for(let i=0;i<170;i++){g.fillStyle=['#3f6a34','#4f7a3a','#2f5428'][i%3];g.fillRect(x+rnd(0,26),rnd(0,h),3,rnd(5,12))}}},1,(LEN+40)/14);
  const grassT=tex(256,256,(g,w,h)=>{g.fillStyle='#2c4a2e';g.fillRect(0,0,w,h);for(let i=0;i<2200;i++){g.fillStyle=['rgba(90,140,70,.5)','rgba(20,40,24,.5)','rgba(130,160,90,.35)'][i%3];g.fillRect(rnd(0,w),rnd(0,h),2,rnd(4,10))}for(let i=0;i<40;i++){g.fillStyle=['#e8e0a0','#d8a0c0','#c0d8f0'][i%3];g.fillRect(rnd(0,w),rnd(0,h),3,3)}},6,(LEN+90)/12);
  const dress=hw=>{const plane=(w,l,map,y)=>{const m=mesh(new THREE.PlaneGeometry(w,l),ML(0xffffff,{map}),0,y,-LEN/2,world);m.rotation.x=-Math.PI/2};
    plane(60,LEN+90,grassT,-.24);plane(hw*2,LEN+40,dirtT,.006);
    const stone=ML(0x8a8e98),moss=ML(0x4a6a3a),wood=ML(0x4a3422),grave=ML(0x3f6a38);
    for(const s of[-1,1]){let n=s>0?0:3;for(let d=-8;d<LEN+14;d+=7.5,n++){const x=s*(hw+rnd(1.1,3.2)),z=-d+rnd(-2,2),k=n%6;
        if(k===0){const m=mesh(new THREE.SphereGeometry(1.25,14,8,0,6.284,0,Math.PI/2),grave,x+s*.6,-.2,z,world);m.scale.y=.75;BX(.7,1.1,.18,stone,x+s*.6,.4,z+1.45,world);BX(.85,.16,.26,stone,x+s*.6,.98,z+1.45,world)}
        else if(k===1){for(let j=0;j<3;j++){const r=mesh(new THREE.DodecahedronGeometry(rnd(.35,.75),0),j?stone:moss,x+rnd(-.8,.8),rnd(.05,.25),z+rnd(-.8,.8),world);r.rotation.set(rnd(0,3),rnd(0,3),0)}}
        else if(k===2){const l=CY(.26,.3,2.2,wood,x,.15,z,world,8);l.rotation.z=Math.PI/2;l.rotation.y=rnd(-1,1)}
        else if(k===3){BX(.5,1.3,.4,stone,x,.55,z,world);mesh(new THREE.SphereGeometry(.32,10,8),stone,x,1.45,z,world);BX(.72,.14,.6,stone,x,1.72,z,world)}
        else{for(let j=0;j<7;j++)mesh(new THREE.ConeGeometry(.07,rnd(.4,.9),5),moss,x+rnd(-.9,.9),.2,z+rnd(-.9,.9),world)}}
      for(let d=-10;d<LEN+20;d+=4.4){const x=s*(hw+rnd(3.5,13)),h=rnd(1.6,3);mesh(new THREE.ConeGeometry(rnd(.6,1.1),h,7),ML(0x24503a),x,2.6+rnd(0,1.4),-d+2,world)}}
    const fp=new Float32Array(450);for(let i=0;i<150;i++){fp[i*3]=(i%2?1:-1)*(hw+rnd(-.5,7));fp[i*3+1]=rnd(.4,2.4);fp[i*3+2]=-rnd(-8,LEN)}const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));world.add(new THREE.Points(fg,new THREE.PointsMaterial({color:0xd8ff8a,size:.14,transparent:true,opacity:.85})));
    for(let i=0;i<13;i++){const h=rnd(14,26);mesh(new THREE.ConeGeometry(rnd(14,22),h,5),MB(i%2?0x131c38:0x1a2444,{fog:false}),-66+i*11+rnd(-3,3),h/2-7,-LEN-66-(i%2)*6,world)}};
  /* ---- 길 만들기 ---- */
  const world=new THREE.Group();scene.add(world);const cacheG=new THREE.Group();
  const halfW=()=>route?3.2:7;
  function build(){
    while(world.children.length)world.remove(world.children[0]);patrols=[];rocks=[];mud=[];bushes=[];
    const hw=halfW();
    BX(60,.4,LEN+90,ML(route?0x141c14:0x18221a),0,-.45,-LEN/2,world);
    BX(hw*2,.3,LEN+40,ML(route?0x4a3a28:0x6a5a44),0,-.15,-LEN/2,world);
    dress(hw);
    for(const s of[-1,1])for(let d=-14;d<LEN+20;d+=route?3.4:5){const x=s*(hw+rnd(1.2,9)),h=rnd(2.6,5.4);CY(.14,.22,1,ML(0x3a2a1a),x,.5,-d,world,6);mesh(new THREE.ConeGeometry(rnd(.9,1.7),h,7),ML(route?0x123020:0x173a26),x,.8+h/2,-d,world)}
    /* 덤불(숨는 곳) */
    for(let d=18,n=0;d<LEN-8;d+=route?26:22,n++){const s=n%2?1:-1,x=s*(hw-1.1);const g=new THREE.Group();g.position.set(x,0,-d);world.add(g);for(let k=0;k<5;k++)mesh(new THREE.SphereGeometry(rnd(.55,.85),8,6),ML(0x2a7a3a,{emissive:0x0a2a12,transparent:true,opacity:.85}),rnd(-.8,.8),rnd(.2,.7),rnd(-.8,.8),g);bushes.push({x,d})}
    if(route){for(let d=14;d<LEN-6;d+=9){const x=rnd(-hw+.7,hw-.7);if(d%2<1){const m=mesh(new THREE.DodecahedronGeometry(.7,0),ML(0x6a6a70),x,.35,-d,world);rocks.push({x,d,m})}else{const m=mesh(new THREE.CircleGeometry(1.7,18),ML(0x241a10,{emissive:0x0a0602}),x,.02,-d-.1,world);m.rotation.x=-Math.PI/2;mud.push({x,d})}}
      for(const s of[-1,1])for(let d=0;d<LEN;d+=2.2)BX(.18,.18,1.2,ML(0xc8a040,{emissive:0x302000}),s*(hw+.05),.1,-d,world)}
    for(const d of route?[60,150]:[30,58,82,128,166]){const p=person({male:true,age:41,skin:0xe8b890,outfit:{top:0x2a3a6a,bottom:0x1a2030,shoe:0x101014,jacket:0x2a3a6a,tie:null,ribbon:null,skirt:false}})||dummy(0x2a3a6a);world.add(p.g);
      BX(.8,.16,.8,ML(0x101830),0,2.55,0,p.g);
      const cone=mesh(new THREE.ConeGeometry(4.6,11,20,1,true),MB(0xfff0a0,{transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false}),0,.6,0,world);
      patrols.push({p,cone,d,x:0,ph:rnd(0,6),sp:rnd(.35,.6),ang:0,alert:0})}
    /* 은닉처 · 트럭 */
    cacheG.position.set(-hw+1.2,0,-CACHE);world.add(cacheG);
    const ring=mesh(new THREE.RingGeometry(1.7,2,28),MB(0x9affb0,{side:THREE.DoubleSide}),hw-1.2,.05,-CACHE,world);ring.rotation.x=-Math.PI/2;
    const tk=new THREE.Group();tk.position.set(0,0,-LEN-4);world.add(tk);BX(4.4,2,2.6,ML(0x3a6a9a),-.6,1.5,0,tk);BX(1.8,1.6,2.6,ML(0x2a4a70),2.5,1.3,0,tk);for(const x of[-2,0,2.4])CY(.55,.55,2.8,ML(0x101010),x,.55,0,tk,14).rotation.x=Math.PI/2;for(const x of[-1.6,1.6])mesh(new THREE.SphereGeometry(.2,8,6),MB(0xfff0a0),x,1,1.4,tk);
    drawCache();
  }
  function drawCache(){while(cacheG.children.length)cacheG.remove(cacheG.children[0]);BX(1.6,.5,1.1,ML(0x5a4020),0,.25,0,cacheG);cache.forEach((i,n)=>{const m=relicMesh(i,cacheG);m.position.set(-.5+(n%3)*.5,.5,n>2?.3:-.1)})}

  /* ---- 화면 ---- */
  const hud=el('div','hud',['🚨 발각도','💪 체력','🎒 짐','🌙 시각'].map(n=>`<div><span>${n}</span><s><i></i></s></div>`).join(''));
  const msg=el('div','msg',''),prompt=el('div','prompt',''),danger=el('div','danger','');
  const stick=el('div','stick','<i></i>'),kb=el('div','btn k','🤫<br>K'),jb=el('div','btn j','J');
  const say=(t,s)=>{msg.textContent=t;msgT=s||1.8};
  function hudDraw(){
    const m=Math.min(DAWN,Math.floor(clockM)),hh=String(Math.floor(m/60)).padStart(2,'0'),mm=String(m%60).padStart(2,'0'),w=W();
    const v=[[`${Math.round(sus)}%`,sus,sus<50?'#6ab8ff':sus<80?'#ffb84a':'#ff4a5a'],[`${Math.round(sta)}`,sta,sta>30?'#6adf8a':'#ff6a5a'],[`${w}kg · 소음 ${Math.round(noiseOf())}`,w/MAXW*100,w<20?'#8ab8ff':'#ffb84a'],[`${hh}:${mm} / 05:00`,(clockM-START)/(DAWN-START)*100,clockM<240?'#c8a8ff':'#ff8a4a']];
    [...hud.children].forEach((d,k)=>{d.firstChild.textContent=['🚨 발각도 ','💪 체력 ','🎒 ','🌙 '][k]+v[k][0];const i=d.querySelector('i');i.style.width=clamp(v[k][1],0,100)+'%';i.style.background=v[k][2]});
  }
  let ovOff=null;
  function closeOv(){if(ovOff){ovOff();ovOff=null}}
  /* 위아래로 고르고 K 로 누르는 겹화면. list = [[html, fn, cls, off]] · side(i,d) = A D 처리 */
  function menu(head,list,at,side){
    closeOv();const o=el('div','ov',head);
    const bs=list.map(([h,fn,cls,off])=>{const b=el('button',cls||'',h,o);b.disabled=!!off;b.onclick=()=>{tone(440,.06,.04);fn()};return b});
    let s=at==null?0:at;const mk=i=>{s=(i+bs.length)%bs.length;bs.forEach((b,k)=>b.classList.toggle('sel',k===s));bs[s].scrollIntoView({block:'nearest'})};
    const step=d=>{for(let n=0;n<bs.length;n++){mk(s+d);if(!bs[s].disabled)break}};
    const kk=e=>{const c=e.code;if(c==='KeyK'||c==='Enter'){if(!e.repeat&&!bs[s].disabled)bs[s].onclick()}else if(c==='KeyS'||c==='ArrowDown')step(1);else if(c==='KeyW'||c==='ArrowUp')step(-1);else if((c==='KeyA'||c==='ArrowLeft')&&side)side(s,-1);else if((c==='KeyD'||c==='ArrowRight')&&side)side(s,1);else return;e.preventDefault();e.stopImmediatePropagation()};
    addEventListener('keydown',kk,true);ovOff=()=>{removeEventListener('keydown',kk,true);o.remove()};mk(s);
  }
  function intro(){
    menu(`<h2 class="howh">⛏️ 야간 반출</h2><p>해 뜨기 전(05:00)에 유물을 트럭까지.<br>윗선 몫 ${QUOTA}만원을 못 채우면 빚이 된다.</p><p>W A S D 걷기 · K 길게 숨죽이기 (덤불에선 완전히 숨기) · J 맡기기 / 버리기<br>무거우면 느려진다. 발각도 100%면 포위.</p>`,[['시작하기 (K)',()=>pack(0)]]);
  }
  /* ---- 1단계: 짐 꾸리기 ---- */
  const TO=['✋ 두고 감','🎒 1차 배낭','📦 은닉처(2차)'],PADS=()=>3-items.filter(x=>x.pad).length;
  const listTo=t=>items.map((x,i)=>i).filter(i=>items[i].to===t);
  function pack(at){
    state='pack';const a=listTo(1),b=listTo(2),w=sumOf(a,1),bk=sumOf(a,4),w2=sumOf(b,1),b2=sumOf(b,4);
    const ok=a.length&&w<=MAXW&&bk<=MAXB&&w2<=MAXW&&b2<=MAXB;
    const list=RELICS.map((r,i)=>[`<span>${r[0]}<small>${r[1]}kg · 소음 ${r[2]} · 파손 ${r[3]}% · 부피 ${r[4]} · <b>${r[5]}만</b></small></span><em>${TO[items[i].to]}</em><em data-p="${i}">${PAD[items[i].pad]}</em>`,()=>{items[i].to=(items[i].to+1)%3;if(!items[i].to)items[i].pad=0;pack(i)},'item']);
    list.push([ok?'🌙 출발 — 길 고르기':w>MAXW||bk>MAXB||w2>MAXW||b2>MAXB?'⚠️ 무게·부피 초과':'1차 배낭에 하나는 담아야 한다',()=>chooseRoute(),'',!ok]);
    menu(`<h2>🎒 무엇을 어떻게 옮길까</h2><p><b>K</b> 1차 → 2차 → 두고 감 · <b>A D</b> 완충재 (남은 ${PADS()}개)</p><div class="card">1차 <b>${w}/${MAXW}kg</b> · 부피 <b>${bk}/${MAXB}</b> · 2차 <b>${w2}kg</b> · 부피 <b>${b2}/${MAXB}</b><br>예상 확보액 <b style="color:#ffd447">${sumOf(a,5)+sumOf(b,5)}만원</b> (목표 ${QUOTA}만)</div>`,list,at,(i,d)=>{
      if(i>=RELICS.length||!items[i].to)return;let n=items[i].pad;do{n=(n+d+3)%3}while(n&&!items[i].pad&&PADS()<=0);items[i].pad=n;pack(i)});
    wrap.querySelectorAll('[data-p]').forEach(e=>e.onclick=ev=>{ev.stopPropagation();const i=+e.dataset.p;if(!items[i].to)return;let n=(items[i].pad+1)%3;if(n&&!items[i].pad&&PADS()<=0)n=0;items[i].pad=n;pack(i)});
  }
  function chooseRoute(){
    const big=Math.max(sumOf(listTo(1),4),sumOf(listTo(2),4));
    menu(`<h2>🗺️ 어느 길로 내려갈까</h2>`,[
      [`🛻 임도 — 넓고 평탄<br><small>손전등을 든 순찰 4명</small>`,()=>go(0)],
      [`🌲 험로 — 좁고 은밀<br><small>${big>ROUGHB?`짐 부피 ${ROUGHB} 이하만 지날 수 있다 (지금 ${big})`:'순찰 2명 · 바위와 진창, 무거우면 비틀거린다'}</small>`,()=>go(1),'',big>ROUGHB],
      ['◀ 짐 다시 꾸리기',()=>pack(RELICS.length)]]);
  }
  function go(r){route=r;closeOv();carried=listTo(1);cache=listTo(2);dist=0;px=0;vx=0;build();reload();state='walk';say(cache.length?'1차 반출 — 트럭까지! 중간 은닉처에 2차 짐이 있다':'트럭까지 내려가라!',2.6)}

  /* ---- 2단계: 하산 ---- */
  const nearCache=()=>Math.abs(dist-CACHE)<4;
  function doJ(){
    if(state!=='walk')return;
    if(nearCache()){
      const fit=cache.filter((i,n)=>true);let took=[];
      for(const i of fit){if(W()+RELICS[i][1]<=MAXW&&B()+RELICS[i][4]<=(route?ROUGHB:MAXB)){carried.push(i);cache.splice(cache.indexOf(i),1);took.push(i)}}
      if(took.length){say('📦 은닉처에서 '+took.map(i=>RELICS[i][0]).join('·')+' 챙김');tone(600,.15,.08,'triangle',900)}
      else if(carried.length){const i=carried.slice().sort((a,b)=>RELICS[b][1]-RELICS[a][1])[0];carried.splice(carried.indexOf(i),1);cache.push(i);say('📦 '+RELICS[i][0]+'을(를) 은닉처에 맡겼다');tone(300,.15,.08,'triangle')}
      reload();drawCache();return}
    if(!carried.length)return;
    const i=carried.slice().sort((a,b)=>RELICS[b][5]-RELICS[a][5])[0];carried.splice(carried.indexOf(i),1);dropped++;sus=Math.max(0,sus-30);distract=4;reload();
    say(`💨 긴급 투기! ${RELICS[i][0]} — 순찰이 그쪽으로 쏠렸다`,2.4);tone(500,.4,.1,'sawtooth',90);
  }
  function fall(why){
    if(stun>0)return;stun=1.3;falls++;sta=Math.max(0,sta-20);sus=Math.min(100,sus+9);let broke=[];
    for(const i of carried){const before=items[i].hp;items[i].hp=Math.max(0,before-RELICS[i][3]/100*(items[i].pad===2?.15:.45));if(worth(i)<RELICS[i][5]&&before>.66&&items[i].hp<=.66)broke.push(RELICS[i][0])}
    say(why+(broke.length?' '+broke.join('·')+' 파손!':''),1.8);tone(160,.45,.16,'sawtooth',50);px=clamp(px,-halfW()+1,halfW()-1);vx=0;
  }
  function step(dt){
    if(state!=='walk')return;
    clockM+=dt;stun=Math.max(0,stun-dt);distract=Math.max(0,distract-dt);
    const quiet=!!keys.k;let ix=(keys.d-keys.a)+joy.x,iz=(keys.w-keys.s)-joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
    const w=W(),sp=8.5*(1-.45*w/MAXW)*(sta<20?.55:1)*(quiet?.45:1)*(stun>0?0:1);
    const inMud=mud.some(m=>Math.hypot(px-m.x,dist-m.d)<1.7),moving=L>.15&&stun<=0;
    vx+=(ix*sp-vx)*Math.min(1,dt*(inMud?1.6:8));
    let drift=0;if(route&&moving){drift=(Math.sin(clock*1.3)+.6*Math.sin(clock*3.1+1))*(.5+w/MAXW*3)*(quiet?.4:1)*(inMud?1.8:1)}
    px+=(vx+drift)*dt;const dz=iz*sp*(inMud?.6:1)*dt;dist=clamp(dist+dz,0,LEN+1);walked+=Math.abs(dz);
    const hw=halfW();if(route){if(Math.abs(px)>hw)fall('🪨 발을 헛디뎠다!');for(const r of rocks)if(Math.hypot(px-r.x,dist-r.d)<.95&&moving&&!quiet){fall('🪨 바위에 걸려 넘어졌다!');dist=Math.max(0,r.d-1.8)}}
    px=clamp(px,-hw,hw);
    sta=clamp(sta+(moving?-dt*(.8+w/7)*(inMud?1.6:1)*(quiet?.8:1):dt*14),0,100);
    const hidden=quiet&&bushes.some(b=>Math.hypot(px-b.x,dist-b.d)<2);
    noiseR=moving?(2+noiseOf()*.38+w*.06)*(quiet?.3:1):0;
    seen=false;let heard=false;
    for(const p of patrols){
      p.x=distract>0?p.x+(hw-p.x)*Math.min(1,dt*2):Math.sin(clock*p.sp+p.ph)*(hw-.9);p.ang=Math.sin(clock*.9+p.ph*2)*.6;
      if(hidden||distract>0)continue;
      const dx=px-p.x,dd=p.d-dist;   // 순찰은 위(출발 쪽)를 비춘다
      const r=Math.hypot(dx,dd);
      if(dd>-1&&r<(quiet?7.5:11)&&Math.abs(Math.atan2(dx,Math.max(.01,dd))-p.ang)<.4){seen=true;sus+=dt*(quiet?18:46)}
      else if(r<noiseR){heard=true;sus+=dt*16}
      if(r<1.4){seen=true;sus+=dt*30}
    }
    if(!seen&&!heard)sus-=dt*(hidden?5:1.2);
    sus=clamp(sus,0,100);
    tipT-=dt;if((seen||heard)&&tipT<=0){tipT=1.6;say(seen?'🔦 불빛에 걸렸다! K 로 숨거나 벗어나라':'👂 소리를 들었다! K 로 살금살금',1.3);tone(seen?880:520,.18,.08,'square')}
    if(sus>=100)return finish('caught');
    if(clockM>=DAWN)return finish('dawn');
    if(dist>=LEN)arrive();
  }
  function arrive(){
    state='pause';keys.k=0;trips++;const got=carried.map(i=>i);delivered.push(...got);carried=[];reload();tone(520,.2,.09,'triangle',1040);
    const sum=delivered.reduce((a,i)=>a+worth(i),0);
    if(!cache.length)return finish(null);
    menu(`<h2>🛻 트럭에 실었다</h2><div class="card">지금까지 <b style="color:#ffd447">${sum}만원</b> (목표 ${QUOTA}만)<br>은닉처에 남은 것: <b>${cache.map(i=>RELICS[i][0]).join(' · ')}</b><br>다시 올라가면 <b>25분</b>이 지나고, 발자국이 남아 발각도 <b>+12%</b></div>`,[
      ['⛰️ 은닉처까지 다시 올라간다',()=>{closeOv();clockM+=25;sus=Math.min(99,sus+12);sta=Math.min(100,sta+25);dist=CACHE-3;px=-halfW()+1.6;vx=0;state='walk';say('J 로 은닉처의 짐을 챙겨라',2.6)}],
      ['✋ 여기서 끝낸다',()=>{closeOv();finish(null)}]]);
  }
  function finish(why){
    if(end)return;state='over';msg.textContent='';prompt.style.display='none';
    const ok=!why,money=ok?delivered.reduce((a,i)=>a+worth(i),0):0,met=money>=QUOTA;
    const broken=delivered.filter(i=>worth(i)<RELICS[i][5]).length;
    const grade=!ok?'C':money>=2400&&sus<30&&!falls&&!broken?'S':money>=2000&&sus<75?'A':met?'B':'C';
    const score=ok?Math.round(money*.6+(100-sus)*4+(DAWN-clockM)*2):why==='dawn'?150:100;
    end={score,grade,stats:{escaped:ok,net:money,met,suspicion:Math.round(sus),trips,falls,dropped,broken,reason:why||(met?'goal':'short')}};
    tone(ok?660:200,.6,.12,ok?'triangle':'sawtooth',ok?990:80);
    const [h,p]=why==='caught'?['🚔 단속반 포위','사방에서 손전등이 켜졌다. 짐은 전부 압수되고 당신은 수갑을 찼다.']:why==='dawn'?['🌅 날이 밝았다','산을 내려오던 모습을 등산객이 신고했다. 한 점도 팔지 못했다.']:met?['🛻 반출 성공','트럭이 불을 끄고 빠져나갔다. 윗선이 다음 자리를 귀띔한다.']:['🧾 상납금 미달','물건은 옮겼지만 모자란 만큼 빚으로 남았다.'];
    setTimeout(()=>{if(cleaned)return;menu(`<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:32px;color:#ffd447">${grade}</b><br>검은돈 <b>+${money}만원</b> / 목표 ${QUOTA}만</p><div class="card">🚨 발각도 ${Math.round(sus)}% · 왕복 ${trips}번 · 넘어짐 ${falls}번 · 투기 ${dropped}점 · 파손 ${broken}점</div><p style="color:#ff9ab0">📉 도덕성·평판 하락 · 🕳️ 음지 루트 심화 — ${ok?'파헤쳐진 자리의 이야기는 다시 맞춰지지 않는다.':'욕심은 산에서 가장 무거운 짐이었다.'}</p><div class="card">🏺 문화유산을 발견하면 손대지 말고 <b>국가유산청이나 지자체</b>에 신고한다. 도굴과 장물 거래는 중범죄다.</div>`,[['돌아가기 (K)',done]])},700);
  }
  function done(){cleanup();resolve(end)}

  const MAP={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d',KeyK:'k'};
  const kd=e=>{if(state!=='walk')return;if(e.code==='KeyJ'){if(!e.repeat)doJ();e.preventDefault();return}const k=MAP[e.code];if(k){keys[k]=1;e.preventDefault()}};
  const ku=e=>{const k=MAP[e.code];if(k)keys[k]=0};
  const blur=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.hypot(dx,dy)||1,k=Math.min(1,l/46);joy.x=dx/l*k;joy.y=dy/l*k;knob.style.transform=`translate(${joy.x*38}px,${joy.y*38}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();keys.k=1});kb.addEventListener('pointerup',()=>keys.k=0);kb.addEventListener('pointercancel',()=>keys.k=0);
  jb.addEventListener('pointerdown',e=>{e.preventDefault();doJ()});

  let raf=0,last=performance.now(),cleaned=false,vw=0,vh=0,camZ=12;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);closeOv();try{ac&&ac.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function draw(dt){
    const quiet=!!keys.k&&state==='walk',moving=state==='walk'&&(keys.w||keys.s||keys.a||keys.d||Math.hypot(joy.x,joy.y)>.2)&&stun<=0;
    meRoot.position.set(px,0,-dist);meRoot.rotation.z=stun>0?Math.sin(clock*18)*.25:route&&moving?Math.sin(clock*3.1)*.12:0;
    meRoot.rotation.x=stun>0?-.5:quiet?-.3:-(W()/MAXW)*.22;meRoot.scale.y=quiet?.78:1;
    if(!me.fake){me.g.rotation.y=Math.PI;try{W3.pose(me,end&&end.stats.escaped?'cheers':moving?'walk':'idle',clock*(quiet?.6:1))}catch(e){}}
    lamp.position.set(px,2.6,-dist-2);lamp.intensity=quiet?.25:1.3;
    noiseRing.position.set(px,.12,-dist);noiseRing.visible=noiseR>0&&state==='walk';noiseRing.scale.setScalar(Math.max(.1,noiseR*(.85+.15*((clock*3)%1))));noiseRing.material.opacity=.55-((clock*3)%1)*.35;
    for(const p of patrols){p.p.g.position.set(p.x,0,-p.d);p.p.g.rotation.y=p.ang;if(!p.p.fake)try{W3.pose(p.p,distract>0?'run':'walk',clock+p.ph)}catch(e){}
      p.cone.position.set(p.x+Math.sin(p.ang)*5.5,.9,-p.d+Math.cos(p.ang)*5.5);p.cone.rotation.set(-Math.PI/2,0,p.ang);p.cone.scale.set(1,1,.16);p.cone.material.color.setHex(seen?0xff6a4a:0xfff0a0);p.cone.visible=distract<=0}
    const t=clamp((clockM-200)/(DAWN-200),0,1);scene.background.copy(NIGHT).lerp(DAY,t);scene.fog.color.copy(scene.background);hemi.intensity=1.05+t*.45;
    const w=wrap.clientWidth,h=wrap.clientHeight;
    if(w&&h&&(w!==vw||h!==vh)){vw=w;vh=h;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.8?68:52;cam.updateProjectionMatrix()}
    cam.position.set(px*.6,8.2,-dist+10);cam.lookAt(px*.8,.8,-dist-5);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.textContent=''}
    danger.style.opacity=state==='walk'?(seen?.9:sus>70?(sus-70)/40:0):0;
    const walking=state==='walk';hud.style.display=walking?'':'none';
    const pr=!walking?'':nearCache()?(cache.some(i=>W()+RELICS[i][1]<=MAXW)?'📦 J — 은닉처 짐 챙기기':carried.length?'📦 J — 가장 무거운 짐 맡기기':'📦 은닉처'):`🛻 트럭까지 ${Math.max(0,Math.round(LEN-dist))}m${carried.length?' · J 긴급 투기':''}${cache.length?` · 은닉처 ${Math.round(Math.abs(CACHE-dist))}m`:''}`;
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    hudDraw();renderer.render(scene,cam);
  }
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;clock+=dt;step(dt);if(!cleaned){draw(dt);raf=requestAnimationFrame(frame)}}
  window.__tombDbg={items,keys,RELICS,step:dt=>{clock+=dt;step(dt)},draw:()=>draw(1/60),go,doJ,build,cleanup,get state(){return state},get dist(){return dist},set dist(v){dist=v},get px(){return px},set px(v){px=v},get sus(){return sus},set sus(v){sus=v},get sta(){return sta},get carried(){return carried},get cache(){return cache},get patrols(){return patrols},get rocks(){return rocks},get bushes(){return bushes},get clockM(){return clockM},get end(){return end}};
  build();raf=requestAnimationFrame(frame);intro();
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_tomb={title:'야간 반출',run};
})();
