/* ===== 🍷 소믈리에 게임 — 향기 기류를 타는 미각의 미로 (직업별 미니게임 · 소믈리에 3→4단계) =====
 * 3D 게임. 소믈리에는 인생 마을에서 고른 캐릭터 그대로.
 * 눈을 감고 시음하는 블라인드 테이스팅 중, 소믈리에의 머릿속 정신 세계로 들어간다. 몽환적인 보랏빛·붉은 안개 공간.
 * 와인 한 잔에 섞인 5가지 향 — 오크 · 베리 · 흙내음 · 바닐라 · 스파이스 — 의 근원지를 모두 찾아야 와인의 정체를 맞힐 수 있다.
 * 조작: W A S D 이동. 공중에 떠다니는 '향기 기류(바람 줄기)'를 따라간다. 기류의 흐름과 같은 방향으로 걸으면 바람을 타고 빨라진다.
 *   향마다 기류의 색과 움직임이 다르다: 오크=묵직하고 느린 갈색 소용돌이 · 베리=붉게 맥박치며 번지는 줄기 · 흙내음=바닥을 기는 어두운 초록 안개
 *   · 바닐라=부드럽게 굽이치는 크림빛 곡선 · 스파이스=빠르고 날카롭게 튀는 주황 불꽃
 *   ※ 잡향(코르크 냄새 · 식초 향) 구름에 닿으면 시야가 흐려지고 향 감각이 둔해진다. 코 감각 3개를 모두 잃으면 실패.
 * 시간 제한 없음. 향의 근원지에 닿을 때마다 파동이 퍼지고 유리잔 공명음이 울린다.
 * 점수: 5가지 향 모두 찾으면 1000 + 남은 코 감각 ×250 + (잡향에 한 번도 안 닿았으면) 300. 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const BOUND=62;
const SCENTS=[
 {id:'oak',n:'오크',col:0xb8763a,css:'#d89a5a',speed:1.6,swirl:2.6,dur:11,size:.34,kind:'swirl',freq:329.6},
 {id:'berry',n:'베리',col:0xff4a86,css:'#ff7aa8',speed:2.6,swirl:1.1,dur:7,size:.3,kind:'pulse',freq:392},
 {id:'earth',n:'흙내음',col:0x4a8a4a,css:'#7ac87a',speed:1.9,swirl:.5,dur:9,size:.42,kind:'low',freq:261.6},
 {id:'vanilla',n:'바닐라',col:0xf4e4b8,css:'#f8ecc8',speed:2.2,swirl:1.6,dur:8,size:.28,kind:'wave',freq:523.2},
 {id:'spice',n:'스파이스',col:0xff8a1a,css:'#ffa040',speed:4.4,swirl:.4,dur:4.2,size:.22,kind:'dart',freq:440}];
const OFF=[{n:'코르크 냄새',col:0x6a5a2a,spot:0x3a4a1a,fume:0x8a9a4a,ring:0xff3a2a},{n:'식초 향',col:0xa8e02a,spot:0xe8ff3a,fume:0xd8ff5a,ring:0xff3a2a}];
const CSS=`#mgWine{position:absolute;inset:0;background:#2a0810;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgWine canvas{display:block;width:100%;height:100%;transition:filter .4s}
#mgWine canvas.blur{filter:blur(6px) saturate(.6)}
#mgWine::after{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(255,80,100,0) 38%,rgba(120,10,30,.55) 100%);mix-blend-mode:screen;opacity:.55}
#mgWine .hud{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgWine .slots{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px}
#mgWine .slot{padding:3px 12px;border-radius:14px;border:2px solid rgba(255,255,255,.35);background:rgba(0,0,0,.45);font-size:15px;opacity:.7}
#mgWine .slot.on{opacity:1;color:#12061a}
#mgWine .row{display:flex;justify-content:space-between;font-size:20px}
#mgWine .msg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:27px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .35s;padding:0 16px}
#mgWine .msg.on{opacity:1}
#mgWine .ov{position:absolute;inset:0;background:rgba(30,6,14,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:20px}
#mgWine .ov h2{margin:0;font-size:32px;color:#ffb0b8}
#mgWine .ov{--a:#ff8aa0;--b:#ffd8b0}
#mgWine .ov{overflow-x:hidden;overflow-y:auto}
#mgWine .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgWine .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgWine .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgWine .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgWine .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgWine .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgWine .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
#mgWine .ic ul.rl{width:100%;gap:8px;max-width:none}
#mgWine .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgWine .ic ul.rl li.w{border-left-color:var(--b)}
#mgWine .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgWine .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
#mgWine .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
#mgWine .ic{max-width:620px;padding:46px 38px 40px;gap:20px;border-radius:26px}
#mgWine .ihd{gap:8px;margin-bottom:4px}
#mgWine .ic h2{font-size:52px}
#mgWine .ic p.lead{font-size:23px;line-height:1.55;margin:4px 0 8px}
#mgWine .ic ul.rl{gap:14px}
#mgWine .ic ul.rl li{padding:17px 20px;font-size:19px;gap:16px;line-height:1.55}
#mgWine .ic ul.rl li i{width:36px;height:36px;font-size:19px}
#mgWine .ov button{margin:16px 0 12px;font-size:24px;padding:17px 50px}
#mgWine .ov{padding:28px 20px 48px;box-sizing:border-box}
@media (max-height:760px){#mgWine .ov{padding:20px 16px 44px}#mgWine .ic{gap:10px;padding:26px 22px 22px}#mgWine .ic h2{font-size:34px}#mgWine .ic p.lead{font-size:18px;line-height:1.4}#mgWine .ic ul.rl{gap:6px}#mgWine .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgWine .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgWine .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgWine .ic h2{font-size:36px}#mgWine .ic ul.rl li{font-size:16px}}
#mgWine .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}
#mgWine .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgWine .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgWine .ov b{font-weight:800;color:#fff3b0}
#mgWine .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}
#mgWine .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}
#mgWine .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}
#mgWine .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}
#mgWine .ov .keys{font-size:15px;color:#ffe0ee}
#mgWine button{font:inherit;font-size:20px;padding:12px 30px;border-radius:12px;border:0;background:#ffb8d8;color:#2a0a1a;cursor:pointer}
#mgWine .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgWine .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
@media (pointer:coarse){#mgWine .stick{display:block}}`;
const R=(a,b)=>a+Math.random()*(b-a);
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function softTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgWineCss')){const s=document.createElement('style');s.id='mgWineCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgWine';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const cvs=renderer.domElement;
  const FOG=new THREE.Color(0x2c0812);
  const scene=new THREE.Scene();scene.background=FOG.clone();scene.fog=new THREE.Fog(0x2c0812,12,44);
  const cam=new THREE.PerspectiveCamera(52,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xff98a0,0x3a0a14,.8));
  const plight=new THREE.PointLight(0xffb8b0,1.3,16,1.5);scene.add(plight);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const tex=softTex();
  /* ---- 정신 세계: 어두운 거울 바닥 · 떠다니는 유리 기둥(와인잔) ---- */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(BOUND*2+4,BOUND*2+4),new THREE.MeshLambertMaterial({color:0x3a0e18}));floor.rotation.x=-Math.PI/2;scene.add(floor);
  const grid=new THREE.GridHelper(BOUND*2+4,Math.round((BOUND*2+4)/2.5),0xc04a5a,0x5a1a28);grid.position.y=.02;grid.material.transparent=true;grid.material.opacity=.35;scene.add(grid);
  /* 맵 끝: 빛나는 보랏빛 장벽(가까이 가면 더 환해진다) + 바닥 끝선 */
  const wallTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,128,0,0);gr.addColorStop(0,'rgba(255,60,90,.95)');gr.addColorStop(.35,'rgba(230,50,90,.45)');gr.addColorStop(1,'rgba(200,40,80,0)');g.fillStyle=gr;g.fillRect(0,0,256,128);g.strokeStyle='rgba(255,190,190,.55)';g.lineWidth=2;for(let x=0;x<256;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,128);g.stroke()}for(let y=16;y<128;y+=24){g.beginPath();g.moveTo(0,y);g.lineTo(256,y);g.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(BOUND/6,1);return t})();
  const bwalls=[];for(const [x,z,ry] of[[0,-BOUND-1.5,0],[0,BOUND+1.5,Math.PI],[-BOUND-1.5,0,Math.PI/2],[BOUND+1.5,0,-Math.PI/2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(BOUND*2+4,14),new THREE.MeshBasicMaterial({map:wallTex,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(x,7,z);m.rotation.y=ry;scene.add(m);bwalls.push({m,x,z,ry})}
  const edge=new THREE.Mesh(new THREE.RingGeometry(1,1.001,4),new THREE.MeshBasicMaterial({visible:false}));
  for(const [w,d,x,z] of[[BOUND*2+4,.5,0,-BOUND-1.5],[BOUND*2+4,.5,0,BOUND+1.5],[.5,BOUND*2+4,-BOUND-1.5,0],[.5,BOUND*2+4,BOUND+1.5,0]]){const e=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),new THREE.MeshBasicMaterial({color:0xff5a6a,transparent:true,opacity:.9,blending:THREE.AdditiveBlending}));e.position.set(x,.1,z);scene.add(e)}
  /* 낮게 깔려 흐르는 붉은 안개 층 */
  const mist=[];for(let i=0;i<44;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:[0xff4a5a,0xff7a7a,0xd8304a][i%3],transparent:true,opacity:.1+Math.random()*.08,depthWrite:false}));const sc=R(16,30);sp.scale.set(sc,sc*.55,1);sp.position.set(R(-BOUND,BOUND),R(.8,3.4),R(-BOUND,BOUND));scene.add(sp);mist.push({sp,ph:Math.random()*6,sx:R(.15,.5),bx:sp.position.x,bz:sp.position.z})}
  const stems=[];for(let i=0;i<50;i++){const g=new THREE.Group();const x=R(-BOUND,BOUND),z=R(-BOUND,BOUND);g.position.set(x,0,z);const m=new THREE.MeshLambertMaterial({color:0xffc8d0,transparent:true,opacity:.3});
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,4+R(0,4),6),m);st.position.y=2.5;g.add(st);const bw=new THREE.Mesh(new THREE.SphereGeometry(1.1,12,8,0,Math.PI*2,Math.PI*.35,Math.PI*.65),m);bw.position.y=6.2+R(0,3);g.add(bw);scene.add(g);stems.push({g,ph:Math.random()*6})}
  /* 떠다니는 먼지(분위기) */
  const dust=[];{const g=new THREE.BufferGeometry();const n=420,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=R(-BOUND,BOUND);pos[i*3+1]=R(.5,9);pos[i*3+2]=R(-BOUND,BOUND);dust.push(i)}g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const pm=new THREE.Points(g,new THREE.PointsMaterial({color:0xffb0b8,size:.16,map:tex,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(pm);dust.pm=pm}

  /* ---- 사람(주인공) ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const person=(o)=>{try{return W3.person?W3.person(o):null}catch(e){return null}};
  const stub=()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.7,1.1,.4),M(0x2a1a3a));b.position.y=1.3;g.add(b);return{g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}};
  const me=person({male,age:Math.max(22,Math.min(26,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'소믈리에',noProp:true,outfit:Object.assign({},SS.outfit||{})})||stub();
  scene.add(me.g);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};

  /* ---- 향의 근원지 5개 배치 ---- */
  const src=[];
  {const pts=[];const a0=R(0,6.28),d0=R(13,17);pts.push([Math.cos(a0)*d0,Math.sin(a0)*d0]);
   let guard=0;while(pts.length<5&&guard++<500){const x=R(-BOUND+8,BOUND-8),z=R(-BOUND+8,BOUND-8);if(Math.hypot(x,z)<14)continue;if(pts.every(p=>Math.hypot(p[0]-x,p[1]-z)>38))pts.push([x,z])}
   while(pts.length<5)pts.push([R(-45,45),R(-45,45)]);
   shuffle(SCENTS.slice()).forEach((sc,i)=>{const [x,z]=pts[i];const g=new THREE.Group();g.position.set(x,1.8,z);scene.add(g);
     const core=new THREE.Mesh(new THREE.SphereGeometry(.7,16,12),new THREE.MeshBasicMaterial({color:sc.col}));g.add(core);
     const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:sc.col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));halo.scale.set(7,7,1);g.add(halo);
     // 향마다 알아보기 쉬운 음식 재료 모양
     core.visible=false;const LM=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c,emissive:0x140808},o||{}));
     const add=(m,x,y,z)=>{m.position.set(x,y,z);g.add(m);return m};
     if(sc.id==='oak'){   /* 오크통: 볼록한 통 + 쇠테 + 마개 + 나무 조각 */
       const pts=[];for(let k=0;k<=10;k++){const t=k/10;pts.push(new THREE.Vector2(.62+Math.sin(t*Math.PI)*.28,(t-.5)*1.3))}
       const barrel=add(new THREE.Mesh(new THREE.LatheGeometry(pts,18),LM(0x9a6a34)),0,0,0);
       for(const y of[-.42,-.12,.18,.48]){const r=add(new THREE.Mesh(new THREE.TorusGeometry(.64+Math.sin((y/1.3+.5)*Math.PI)*.28,.035,6,22),LM(0x2a2a30)),0,y,0);r.rotation.x=Math.PI/2}
       for(let k=0;k<9;k++){const st=add(new THREE.Mesh(new THREE.BoxGeometry(.02,1.28,.02),LM(0x5a3a1a)),Math.cos(k/9*6.28)*.88,0,Math.sin(k/9*6.28)*.88)}
       const top=add(new THREE.Mesh(new THREE.CircleGeometry(.62,20),LM(0xc8944a)),0,.66,0);top.rotation.x=-Math.PI/2;
       const tap=add(new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.3,8),LM(0xc8a040)),0,-.1,.92);tap.rotation.x=Math.PI/2;
       for(let k=0;k<3;k++){const ch=add(new THREE.Mesh(new THREE.BoxGeometry(.3,.06,.12),LM(0xb88a4a)),Math.cos(k*2.1)*1.15,-.6+k*.05,Math.sin(k*2.1)*1.15);ch.rotation.y=k}}
     if(sc.id==='berry'){   /* 딸기 · 블랙베리 송이 · 잎 */
       for(let k=0;k<3;k++){const gr=new THREE.Group();const body=new THREE.Mesh(new THREE.ConeGeometry(.34,.62,12),LM(0xe02a3a));body.rotation.x=Math.PI;gr.add(body);const top=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,Math.PI*2,0,Math.PI*.5),LM(0xe02a3a));top.position.y=.31;gr.add(top);
         for(let q=0;q<9;q++){const sd=new THREE.Mesh(new THREE.SphereGeometry(.03,4,4),new THREE.MeshBasicMaterial({color:0xffe8a0}));const a=q*2.4,h=-.2+(q%3)*.2;sd.position.set(Math.cos(a)*.3*(1-(h+.2)*.3),h,Math.sin(a)*.3*(1-(h+.2)*.3));gr.add(sd)}
         const lf=new THREE.Mesh(new THREE.ConeGeometry(.3,.12,6),LM(0x3aa84a));lf.position.y=.55;gr.add(lf);gr.position.set((k-1)*.7,k===1?.3:-.1,k===1?.35:-.2);gr.rotation.z=(k-1)*.35;g.add(gr)}
       for(let k=0;k<12;k++){const a=k*2.4,r=.18+(k%4)*.08;const bb=add(new THREE.Mesh(new THREE.SphereGeometry(.15,8,6),LM(k%3?0x4a1a6a:0x2a0a4a)),.9+Math.cos(a)*r,-.05+((k*5)%7)*.07,.2+Math.sin(a)*r)}
       const st=add(new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.6,5),LM(0x3a8a3a)),.9,.6,.2);st.rotation.z=.4}
     if(sc.id==='earth'){   /* 버섯 · 송로(트러플) · 흙 + 풀 */
       const mound=add(new THREE.Mesh(new THREE.SphereGeometry(1.1,14,8,0,Math.PI*2,0,Math.PI*.5),LM(0x4a3020)),0,-.6,0);
       for(let k=0;k<2;k++){const m=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(.13,.17,.55,10),LM(0xf0e4cc));st.position.y=.27;m.add(st);const cap=new THREE.Mesh(new THREE.SphereGeometry(.42-k*.12,14,8,0,Math.PI*2,0,Math.PI*.55),LM(k?0xc89a6a:0x9a5a3a));cap.position.y=.55;m.add(cap);m.position.set(-.4+k*.8,-.1+k*.05,k*.15);g.add(m)}
       for(let k=0;k<2;k++){const tr=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.22,1),LM(0x1a1208)),.35+k*.45,-.35,.55-k*.3)}
       for(let k=0;k<8;k++){const gr=add(new THREE.Mesh(new THREE.ConeGeometry(.05,.45,4),LM(0x5ad85a)),Math.cos(k*.8)*.8,-.1,Math.sin(k*.8)*.8);gr.rotation.z=Math.cos(k)*.3}}
     if(sc.id==='vanilla'){   /* 바닐라 꼬투리 다발 + 크림빛 꽃 */
       for(let k=0;k<5;k++){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3((k-2)*.12,-.7,0),new THREE.Vector3((k-2)*.18,-.1,.08*(k%2?1:-1)),new THREE.Vector3((k-2)*.1+.1,.5,.05)]);const pod=new THREE.Mesh(new THREE.TubeGeometry(curve,12,.055,6),LM(0x3a2214));g.add(pod)}
       const tie=add(new THREE.Mesh(new THREE.TorusGeometry(.22,.03,6,14),LM(0xc8a060)),0,-.15,0);tie.rotation.x=Math.PI/2;
       const fl=new THREE.Group();for(let k=0;k<6;k++){const pt=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),LM(0xfff4d0));pt.scale.set(1.3,.35,.7);pt.position.set(Math.cos(k/6*6.28)*.24,0,Math.sin(k/6*6.28)*.24);pt.rotation.y=-k/6*6.28;fl.add(pt)}const ct=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),LM(0xe8c040));fl.add(ct);fl.position.set(.7,.5,.1);fl.rotation.x=-.5;g.add(fl)}
     if(sc.id==='spice'){   /* 시나몬 스틱 · 팔각(스타아니스) · 고추 */
       for(let k=0;k<3;k++){const cs=add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.05,10),LM(k%2?0xa8643a:0x8a4a2a)),-.55+k*.14,0,-.1+k*.12);cs.rotation.z=.25-k*.12;const rr=add(new THREE.Mesh(new THREE.TorusGeometry(.07,.025,5,10),LM(0x5a2a14)),-.55+k*.14+Math.sin(.25-k*.12)*.52,.5,-.1+k*.12)}
       const star=new THREE.Shape();for(let k=0;k<16;k++){const r=k%2?.2:.5,a=k/16*6.28;star.lineTo(Math.cos(a)*r,Math.sin(a)*r)}star.closePath();const sa=add(new THREE.Mesh(new THREE.ExtrudeGeometry(star,{depth:.1,bevelEnabled:false}),LM(0x6a3a1a)),.5,.15,.2);sa.rotation.x=-.5;
       const ctr=add(new THREE.Mesh(new THREE.SphereGeometry(.07,6,5),LM(0x2a1408)),.5,.2,.32);
       for(let k=0;k<2;k++){const ch=new THREE.Group();const body=new THREE.Mesh(new THREE.ConeGeometry(.15,.85,8),LM(0xe02a1a));body.rotation.z=Math.PI/2+.5;ch.add(body);const st=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.22,5),LM(0x3aa84a));st.position.set(-.45,.22,0);st.rotation.z=.6;ch.add(st);ch.position.set(.1+k*.3,-.5-k*.15,.4);g.add(ch)}}
     g.scale.setScalar(1.35);
     const l=new THREE.PointLight(sc.col,1.2,12);g.add(l);
     src.push({sc,x,z,g,halo,l,found:false,ph:Math.random()*6})})}
  /* ---- 향기 기류: 근원지로 휘감겨 흘러 들어가는 입자 ---- */
  const PER=360,NSTR=18;const parts=[];
  const pg=new THREE.BufferGeometry();const total=PER*5;const ppos=new Float32Array(total*3),pcol=new Float32Array(total*3);pg.setAttribute('position',new THREE.BufferAttribute(ppos,3));pg.setAttribute('color',new THREE.BufferAttribute(pcol,3));
  const pmat=new THREE.PointsMaterial({size:1.25,map:tex,vertexColors:true,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true});
  const points=new THREE.Points(pg,pmat);points.frustumCulled=false;scene.add(points);
  src.forEach((s,si)=>{for(let i=0;i<PER;i++){parts.push({s,si,t:Math.random(),R0:R(4,48),a0:(Math.floor(Math.random()*NSTR)/NSTR)*6.283+R(-.05,.05),j:R(0,6.28),sp:R(.8,1.2)})}});
  const cc=new THREE.Color();
  function partPos(p,t,out){const s=p.s,sc=s.sc;const k=1-t;const rad=p.R0*k;let ang=p.a0+sc.swirl*(1-k)*2.2+(sc.kind==='wave'?Math.sin(t*9+p.j)*.5:0);
    let y=2.6-t*.8+Math.sin(t*5+p.j)*.4,x,z;
    if(sc.kind==='low'){y=.5+Math.sin(t*6+p.j)*.25;ang=p.a0+Math.sin(t*3+p.j)*.25*(1-t)}
    if(sc.kind==='dart'){ang+=Math.sin(t*28+p.j)*.14*k;y=2.2+Math.sin(t*22+p.j)*.5*k}
    if(sc.kind==='swirl'){y=1.6+Math.sin(t*3+p.j)*.8*k+1.2*k}
    x=s.x+Math.cos(ang)*rad;z=s.z+Math.sin(ang)*rad;out[0]=x;out[1]=y;out[2]=z}
  const tmp=[0,0,0];
  /* 기류가 지나는 길: 굵고 긴 빛 리본. 빛 덩어리가 근원지 쪽으로 흘러 들어간다 */
  const RN=72,streams=[];
  src.forEach(s=>{for(let k=0;k<NSTR;k++){
    const pp={s,t:0,R0:50,a0:k/NSTR*6.283,j:k*1.7,sp:1};const pts=[];for(let q=0;q<RN;q++){partPos(pp,q/(RN-1)*.985,tmp);pts.push([tmp[0],tmp[1]-.55,tmp[2]])}
    const pos=new Float32Array(RN*2*3),colr=new Float32Array(RN*2*3),idx=[];
    for(let q=0;q<RN;q++){const a=pts[Math.max(0,q-1)],b=pts[Math.min(RN-1,q+1)];let dx=b[0]-a[0],dz=b[2]-a[2];const L=Math.hypot(dx,dz)||1;const nx=-dz/L,nz=dx/L;const w=.08+.15*(q/(RN-1));
      pos.set([pts[q][0]+nx*w,pts[q][1],pts[q][2]+nz*w,pts[q][0]-nx*w,pts[q][1],pts[q][2]-nz*w],q*6);
      if(q<RN-1){const v=q*2;idx.push(v,v+1,v+2,v+1,v+3,v+2)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(colr,3));g.setIndex(idx);
    const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.frustumCulled=false;scene.add(m);
    streams.push({m,s,col:new THREE.Color(s.sc.col),ph:k*.9,colr})}});
  /* ---- 잡향 구름(코르크 · 식초): 천천히 떠돌며 앞길을 가린다 ---- */
  const offs=[];
  const FAR=10;   // 구름이 지나는 길은 어느 향의 근원지에서도 이만큼 떨어지게
  const okPath=(cx,cz,rx,rz,ph,sp)=>{if(Math.abs(cx)+rx>BOUND||Math.abs(cz)+rz>BOUND)return false;for(let k=0;k<160;k++){const a=k*.45+ph;const x=cx+Math.cos(a)*rx,z=cz+Math.sin(a*1.3)*rz;if(Math.abs(x)>BOUND||Math.abs(z)>BOUND)return false;if(Math.hypot(x,z)<9)return false;for(const q of src)if(Math.hypot(x-q.x,z-q.z)<FAR)return false}return true};
  for(let i=0;i<30;i++){const def=OFF[i%2],vin=i%2===1;const g=new THREE.Group();const base=src[i%5];
    let cx=0,cz=0,rx=7,rz=7,ph0=0,tries=0;do{cx=base.x+R(-24,24);cz=base.z+R(-24,24);rx=R(4,10);rz=R(4,10);ph0=Math.random()*6.28}while(!okPath(cx,cz,rx,rz,ph0,0)&&++tries<400);
    if(tries>=400){cx=R(-BOUND+12,BOUND-12);cz=R(-BOUND+12,BOUND-12);rx=rz=3}
    /* 상해서 닿으면 안 될 음식: 식초=부글거리며 새는 산성 플라스크 · 코르크=곰팡이 핀 썩은 코르크 마개 */
    const core=new THREE.Object3D();g.add(core);const spikes=[];const body=new THREE.Group();g.add(body);
    const LM=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
    const bubs=[],flies=[];
    if(vin){
      const glass=new THREE.Mesh(new THREE.SphereGeometry(.85,16,12),new THREE.MeshLambertMaterial({color:0xd8f0a0,transparent:true,opacity:.35,emissive:0x203008}));glass.position.y=1.0;body.add(glass);
      const neck=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,.8,12,1,true),new THREE.MeshLambertMaterial({color:0xd8f0a0,transparent:true,opacity:.4,side:THREE.DoubleSide}));neck.position.y=2.0;body.add(neck);
      const lip=new THREE.Mesh(new THREE.TorusGeometry(.24,.05,6,14),LM(0xe8f0c0));lip.rotation.x=Math.PI/2;lip.position.y=2.4;body.add(lip);
      const acid=new THREE.Mesh(new THREE.SphereGeometry(.76,16,10,0,Math.PI*2,Math.PI*.38,Math.PI*.62),new THREE.MeshBasicMaterial({color:0xb8ff2a}));acid.position.y=.95;body.add(acid);
      const pud=new THREE.Mesh(new THREE.CircleGeometry(1.6,24),new THREE.MeshBasicMaterial({color:0xa8e82a,transparent:true,opacity:.55,depthWrite:false}));pud.rotation.x=-Math.PI/2;pud.position.y=.06;body.add(pud);
      for(let k=0;k<14;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(.07+Math.random()*.1,6,5),new THREE.MeshBasicMaterial({color:0xe8ffa0,transparent:true,opacity:.85}));body.add(b);bubs.push({m:b,ph:Math.random(),a:Math.random()*6.28,r:Math.random()*.5})}
      for(let k=0;k<5;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(.07,6,5),new THREE.MeshBasicMaterial({color:0xb8ff2a}));body.add(d);bubs.push({m:d,ph:k/5,a:1.2+k*.5,r:.85,drip:1})}
    }else{
      const cork=new THREE.Mesh(new THREE.CylinderGeometry(.6,.52,1.5,14),LM(0xc8a068,{emissive:0x1a1408}));cork.position.y=.95;body.add(cork);
      for(let k=0;k<16;k++){const a=k*2.4,y=.4+((k*7)%10)*.12;const pore=new THREE.Mesh(new THREE.SphereGeometry(.07,5,4),LM(0x5a4020));pore.position.set(Math.cos(a)*.58,y,Math.sin(a)*.58);body.add(pore)}
      for(let k=0;k<14;k++){const a=k*1.9,y=.3+((k*5)%11)*.13;const mold=new THREE.Mesh(new THREE.SphereGeometry(.16+Math.random()*.14,7,5),LM(k%3?0x5a9a3a:0x3a8a7a,{emissive:0x0a2a0a}));mold.scale.y=.6;mold.position.set(Math.cos(a)*.56,y,Math.sin(a)*.56);body.add(mold)}
      const lid=new THREE.Mesh(new THREE.CircleGeometry(.6,14),LM(0x6a9a3a,{emissive:0x0a2a0a}));lid.rotation.x=-Math.PI/2;lid.position.y=1.71;body.add(lid);
      for(let k=0;k<7;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(.055,5,4),new THREE.MeshBasicMaterial({color:0x111111}));body.add(f);flies.push({m:f,ph:Math.random()*6,r:R(.9,1.7),h:R(.6,2.4),sp:R(2.5,5)})}
    }
    /* 독 기운: 식초는 부글거리는 기포가 솟고, 코르크는 곰팡이 포자가 흩날린다 */
    const fumes=[];for(let j=0;j<14;j++){const f=new THREE.Mesh(new THREE.SphereGeometry(vin?.16:.1,6,5),new THREE.MeshBasicMaterial({color:def.fume,transparent:true,opacity:.8}));g.add(f);fumes.push({f,ph:Math.random(),a:Math.random()*6.28,r:R(.4,1.8)})}
    const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color:vin?0xb8ff2a:0x8a9a3a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.5}));halo.scale.set(8,8,1);halo.position.y=1.5;g.add(halo);
    /* 바닥에 번지는 붉은 위험 고리 (닿는 범위 그대로) */
    const ring=new THREE.Mesh(new THREE.RingGeometry(2.1,2.55,40),new THREE.MeshBasicMaterial({color:def.ring,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));ring.rotation.x=-Math.PI/2;ring.position.y=.08;scene.add(ring);
    const disc=new THREE.Mesh(new THREE.CircleGeometry(2.1,32),new THREE.MeshBasicMaterial({color:0x4a0a0a,transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}));disc.rotation.x=-Math.PI/2;disc.position.y=.07;scene.add(disc);
    g.scale.setScalar(.95);scene.add(g);offs.push({g,def,vin,core,body,bubs,flies,spikes,fumes,halo,ring,disc,cx,cz,rx,rz,sp:R(.12,.26),ph:ph0,x:cx,z:cz})}
  /* 파동 효과 */
  const ripples=[];
  function ripple(x,z,col){const m=new THREE.Mesh(new THREE.RingGeometry(.8,1.1,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));m.rotation.x=-Math.PI/2;m.position.set(x,.1,z);scene.add(m);ripples.push({m,t:0})}
  const bursts=[];
  function burst(x,y,z,col){const g=new THREE.BufferGeometry();const n=60,pos=new Float32Array(n*3),vel=[];for(let i=0;i<n;i++){pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;const a=Math.random()*6.28,b=Math.random()*3.14-1.57,v=R(3,9);vel.push([Math.cos(a)*Math.cos(b)*v,Math.sin(b)*v,Math.sin(a)*Math.cos(b)*v])}
    g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pm=new THREE.Points(g,new THREE.PointsMaterial({color:col,size:.5,map:tex,transparent:true,opacity:1,depthWrite:false,blending:THREE.AdditiveBlending}));pm.frustumCulled=false;scene.add(pm);bursts.push({pm,vel,t:0})}
  /* 유리잔 공명음 */
  let AC=null;function chime(f){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;for(const [m,v,d] of[[1,.22,2.2],[2.01,.1,1.6],[3.02,.05,1.1]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}}catch(e){}}
  function buzz(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.value=110;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.55)}catch(e){}}

  /* ---- 입력 · 화면 ---- */
  const P={x:0,z:0,yaw:0,ft:0,sense:3,hit:0,inv:0,blur:0,clean:true,found:0};
  const keys={};let joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();e.stopPropagation()}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';wrap.appendChild(stick);let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<div class="row"><b class="ns"></b><b class="cnt"></b></div><div class="slots"></div>';wrap.appendChild(hud);
  const nsE=hud.querySelector('.ns'),cntE=hud.querySelector('.cnt'),slotsE=hud.querySelector('.slots');
  const slotEls={};SCENTS.forEach(sc=>{const e=document.createElement('span');e.className='slot';e.textContent=sc.n;e.style.borderColor=sc.css;slotsE.appendChild(e);slotEls[sc.id]=e});
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.4};

  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let state='ready',clock=0,end=null,raf=0,last=performance.now(),cleaned=false;
  cam.position.set(0,12,7);
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function done(){cleanup();resolve(end)}
  function finish(ok){
    if(end)return;state='over';
    const sc=ok?Math.round(1000+P.sense*250+(P.clean?300:0)):Math.round(100+P.found*140);
    const g=GRADES.find(x=>sc>=x[1])[0];end={score:sc,grade:g,stats:{win:ok,found:P.found,sense:P.sense,clean:P.clean}};
    const names=SCENTS.map(s=>s.n).join(' · ');
    setTimeout(()=>overlay(`<h2>${ok?'🍷 와인의 정체를 맞혔다':'😵 후각이 마비됐다'}</h2><p>${ok?'오크, 베리, 흙내음, 바닐라, 스파이스 — 다섯 가지 향이 한 잔 속에서 하나로 모였다.<br>"오크 숙성한 진한 레드 와인. 보르도 스타일 블렌드입니다."':'잡향에 코가 무뎌져 와인의 정체를 끝내 알아내지 못했다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffb8d8">${g}</b> · ${sc}점<br>찾은 향 ${P.found}/5 · 남은 코 감각 ${P.sense}${P.clean&&ok?' · 잡향 한 번도 안 닿음':''}</p>`,'▶ 결과 받기',done),ok?1500:700)}
  function touchSource(s){
    s.found=true;P.found++;ripple(s.x,s.z,s.sc.col);ripple(s.x,s.z,0xffffff);burst(s.x,s.g.position.y,s.z,s.sc.col);chime(s.sc.freq);
    const e=slotEls[s.sc.id];e.classList.add('on');e.style.background=s.sc.css;
    say(`✨ ${s.sc.n} 향의 근원을 찾았다! (${P.found}/5)`,2.2);
    if(P.found>=5){state='reveal';setTimeout(()=>finish(true),900)}
  }
  function step(dt){
    clock+=dt;
    /* 이동: 기류를 타면 빨라지고 거슬러 가면 느려진다 */
    if(state==='play'){
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      let boost=1;
      if(L>.1){let best=null,bd=1e9;for(const s of src){if(s.found)continue;const d=Math.hypot(s.x-P.x,s.z-P.z);if(d<bd){bd=d;best=s}}
        if(best&&bd<44){const fx=(best.x-P.x)/bd,fz=(best.z-P.z)/bd;const dot=(ix*fx+iz*fz)/L;boost=dot>.35?1.45:(dot<-.35?.75:1)}}
      const sp=5.6*boost;P.x+=ix*sp*dt;P.z+=iz*sp*dt;
      if(L>.1){const ty=Math.atan2(ix,iz);P.yaw+=angDiff(ty,P.yaw)*Math.min(1,dt*12)}
      P.x=Math.max(-BOUND,Math.min(BOUND,P.x));P.z=Math.max(-BOUND,Math.min(BOUND,P.z));
      for(const s of src){if(!s.found&&Math.hypot(s.x-P.x,s.z-P.z)<1.7)touchSource(s)}
      P.inv-=dt;P.blur=Math.max(0,P.blur-dt);
      for(const o of offs){if(P.inv<=0&&Math.hypot(o.x-P.x,o.z-P.z)<2.4){P.inv=1.8;P.blur=3.8;P.clean=false;P.sense--;buzz();say(`🤢 ${o.def.n}! 시야가 흐려지고 향 감각이 무뎌진다`,2.2);
        if(P.sense<=0){P.sense=0;state='over';finish(false)}}}
    }
    /* 근원지 · 잡향 구름 */
    for(const s of src){s.g.position.y=1.8+Math.sin(clock*1.6+s.ph)*.25;s.g.rotation.y=clock*(s.sc.id==='oak'?.4:.9);const f=s.found?.4:1;s.halo.scale.setScalar((s.found?4:7)*(1+.08*Math.sin(clock*(s.sc.kind==='pulse'?5:2)+s.ph)));s.l.intensity=1.2*f}
    for(const o of offs){const a=clock*o.sp+o.ph;o.x=o.cx+Math.cos(a)*o.rx;o.z=o.cz+Math.sin(a*1.3)*o.rz;
      o.g.position.set(o.x+Math.sin(clock*23+o.ph)*.06,0,o.z+Math.cos(clock*19+o.ph)*.06);o.ring.position.set(o.x,.08,o.z);o.disc.position.set(o.x,.07,o.z);
      o.body.rotation.z=Math.sin(clock*7+o.ph)*.05;o.body.rotation.x=Math.cos(clock*6+o.ph)*.05;o.body.scale.setScalar(1+.05*Math.sin(clock*5+o.ph));
      o.bubs.forEach(q=>{const t=(clock*(q.drip?.9:.6)+q.ph)%1;if(q.drip){q.m.position.set(Math.cos(q.a)*q.r,.9-t*.9,Math.sin(q.a)*q.r);q.m.material.opacity=1-t}else{q.m.position.set(Math.cos(q.a+t*3)*q.r*(1-t*.5),.5+t*2.4,Math.sin(q.a+t*3)*q.r*(1-t*.5));q.m.material.opacity=.85*(1-t*.6)}});
      o.flies.forEach(q=>{const a=clock*q.sp+q.ph;q.m.position.set(Math.cos(a)*q.r,q.h+Math.sin(a*2.3)*.3,Math.sin(a*1.7)*q.r)});
            o.halo.material.opacity=.38+.22*Math.sin(clock*5+o.ph);
      const pr=.45+.45*Math.abs(Math.sin(clock*3.2+o.ph));o.ring.material.opacity=pr;o.ring.rotation.z=clock*.6;
      o.fumes.forEach(q=>{const t=(clock*(o.vin?.7:.35)+q.ph)%1;const ang=q.a+(o.vin?0:clock*.6);o.g.children.length&&q.f.position.set(Math.cos(ang)*q.r*(1-.3*t),(o.vin?.4+t*3.4:2.8-t*2.4),Math.sin(ang)*q.r*(1-.3*t));q.f.material.opacity=.8*(1-t);q.f.scale.setScalar(o.vin?.6+t*.9:1)})}
    mist.forEach(m=>{m.sp.position.x=m.bx+Math.sin(clock*.12*m.sx*4+m.ph)*5;m.sp.position.z=m.bz+Math.cos(clock*.1*m.sx*4+m.ph)*4;m.sp.material.opacity=.11+.07*Math.sin(clock*.5+m.ph)});
    for(const s of stems)s.g.position.y=Math.sin(clock*.4+s.ph)*.3;
    {const near=Math.max(Math.abs(P.x),Math.abs(P.z));const k=Math.max(0,1-(BOUND-near)/9);bwalls.forEach(w=>{w.m.material.opacity=.5+.4*k+.08*Math.sin(clock*3+w.x)})}
    /* 입자(기류) */
    const dull=P.blur>0?.18:1;const arr=pg.attributes.position.array,col=pg.attributes.color.array;
    for(let i=0;i<parts.length;i++){const p=parts[i];const s=p.s;
      if(s.found){p.t=p.t+dt*.05;col[i*3]=col[i*3+1]=col[i*3+2]=0;arr[i*3+1]=-50;continue}
      p.t+=dt/s.sc.dur*p.sp*(s.sc.speed/2.4);if(p.t>=1){p.t=0;p.R0=R(4,48);p.a0=(Math.floor(Math.random()*NSTR)/NSTR)*6.283+R(-.05,.05)}
      partPos(p,p.t,tmp);arr[i*3]=tmp[0];arr[i*3+1]=tmp[1];arr[i*3+2]=tmp[2];
      let br=Math.min(1,p.t*5)*Math.min(1,(1-p.t)*4);if(s.sc.kind==='pulse')br*=.55+.45*Math.sin(clock*5+p.j+p.t*10);
      cc.setHex(s.sc.col);col[i*3]=cc.r*br*dull;col[i*3+1]=cc.g*br*dull;col[i*3+2]=cc.b*br*dull}
    {const dim=P.blur>0?.12:1;streams.forEach(q=>{q.m.visible=!q.s.found;if(!q.m.visible)return;const c=q.colr,cr=q.col;
      for(let n=0;n<RN;n++){const t=n/(RN-1);const fade=Math.min(1,t*6)*(.35+.65*t);const pulse=.55+.45*Math.sin((t*9-clock*2.4)+q.ph);const v=fade*pulse*.95*dim;
        c[n*6]=c[n*6+3]=cr.r*v;c[n*6+1]=c[n*6+4]=cr.g*v;c[n*6+2]=c[n*6+5]=cr.b*v}
      q.m.geometry.attributes.color.needsUpdate=true})}
    pg.attributes.position.needsUpdate=true;pg.attributes.color.needsUpdate=true;
    const da=dust.pm.geometry.attributes.position.array;for(let i=0;i<420;i++){da[i*3+1]+=Math.sin(clock*.5+i)*.004;if(da[i*3+1]>9)da[i*3+1]=.5}dust.pm.geometry.attributes.position.needsUpdate=true;
    /* 파동 · 폭죽 */
    for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];r.t+=dt;const k=r.t/1.8;r.m.scale.setScalar(1+k*16);r.m.material.opacity=Math.max(0,.9*(1-k));if(k>=1){scene.remove(r.m);ripples.splice(i,1)}}
    for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];b.t+=dt;const a=b.pm.geometry.attributes.position.array;for(let j=0;j<b.vel.length;j++){a[j*3]+=b.vel[j][0]*dt;a[j*3+1]+=b.vel[j][1]*dt;a[j*3+2]+=b.vel[j][2]*dt;b.vel[j][1]-=3*dt}b.pm.geometry.attributes.position.needsUpdate=true;b.pm.material.opacity=Math.max(0,1-b.t/1.4);if(b.t>1.4){scene.remove(b.pm);bursts.splice(i,1)}}
    /* 시야: 흐려지면 가까운 곳만 보인다 */
    const far=P.blur>0?13:44,near=P.blur>0?3:12;scene.fog.near+=(near-scene.fog.near)*Math.min(1,dt*4);scene.fog.far+=(far-scene.fog.far)*Math.min(1,dt*4);
    cvs.classList.toggle('blur',P.blur>0);
    /* 주인공 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;
    const mv=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='over'&&end&&!end.stats.win){me.g.rotation.x=-Math.PI/2;me.g.position.y=.3;pose(me,'idle',0)}
    else if(state==='reveal'||state==='over')pose(me,'cheers',clock);
    else if(P.blur>0&&!mv)pose(me,'sad',clock);
    else if(mv&&state==='play'){P.ft+=dt*1.1;pose(me,'run',P.ft)}else pose(me,'idle',clock);
    plight.position.set(P.x,3.4,P.z+.4);
    const kc=Math.min(1,dt*5);cam.position.x+=(P.x-cam.position.x)*kc;cam.position.z+=(P.z+6.8-cam.position.z)*kc;cam.position.y=12.2;cam.lookAt(cam.position.x,.3,cam.position.z-6.8);
    nsE.textContent='👃 '+'●'.repeat(Math.max(0,P.sense))+'○'.repeat(3-Math.max(0,P.sense));cntE.textContent=`향 ${P.found} / 5`;
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[소믈리에 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__wineDbg={me,cam,P,src,offs,get state(){return state},step,touchSource,keys,SCENTS};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#4a1020"/><stop offset=".65" stop-color="#0e0408"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/><polygon points="0,0 800,0 560,190 240,190" fill="#12060a"/><polygon points="0,600 800,600 560,330 240,330" fill="#100508"/><polygon points="0,0 240,190 240,330 0,600" fill="#1e0a10"/><polygon points="800,0 560,190 560,330 800,600" fill="#1e0a10"/><rect x="240" y="190" width="320" height="140" fill="#12060a"/>
<g stroke="#5a2a30" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>
<g fill="#2a140c" stroke="#6a3a22" stroke-width="3"><ellipse cx="70" cy="400" rx="52" ry="62"/><line x1="18" y1="380" x2="122" y2="380"/><line x1="18" y1="420" x2="122" y2="420"/><ellipse cx="70" cy="260" rx="52" ry="62"/><line x1="18" y1="240" x2="122" y2="240"/><line x1="18" y1="280" x2="122" y2="280"/><ellipse cx="730" cy="400" rx="52" ry="62"/><line x1="678" y1="380" x2="782" y2="380"/><line x1="678" y1="420" x2="782" y2="420"/><ellipse cx="730" cy="260" rx="52" ry="62"/><line x1="678" y1="240" x2="782" y2="240"/><line x1="678" y1="280" x2="782" y2="280"/></g>
<g filter="url(#igl)" fill="none" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M120,200 C220,120 260,320 400,330" stroke="#c8782a"/><path d="M680,180 C560,120 540,320 400,330" stroke="#e8304a"/><path d="M150,470 C260,540 300,380 400,350" stroke="#5ac86a"/><path d="M650,480 C540,540 500,380 400,350" stroke="#ffe8b0"/><path d="M400,120 C330,200 480,260 400,330" stroke="#ff8a2a"/></g>
<g filter="url(#igl)"><path d="M360,350 q-8,60 40,64 q48,-4 40,-64z" fill="#8a0a24" opacity=".85" stroke="#ffb0c0" stroke-width="3"/><line x1="400" y1="414" x2="400" y2="470" stroke="#ffb0c0" stroke-width="4"/><ellipse cx="400" cy="474" rx="30" ry="6" fill="none" stroke="#ffb0c0" stroke-width="3"/></g>
<circle cx="400" cy="340" r="90" fill="#ff4a6a" opacity=".16" filter="url(#igs)"/>
<g fill="#6a3a22"><rect x="300" y="120" width="12" height="60" rx="5"/><rect x="330" y="124" width="12" height="56" rx="5"/><rect x="460" y="120" width="12" height="60" rx="5"/><rect x="490" y="124" width="12" height="56" rx="5"/></g><rect width="800" height="600" fill="url(#ivg)"/></svg></div><div class="ic" style="--a:#ff8aa0;--b:#ffd8b0"><div class="ihd"><span class="tag">BLIND TASTING</span><h2>🍷 소믈리에 게임</h2></div><p class="lead">와인 속 <b>다섯 가지 향</b>의 근원지를 모두 찾아라!</p><ul class="rl"><li><i>1</i><span>공중의 <b>향기 기류</b>를 따라 걸으면 바람을 타고 빨라진다 · <b>W A S D</b> 이동</span></li><li><i>2</i><span>오크 · 베리 · 흙내음 · 바닐라 · 스파이스</span></li><li class="w"><i>!</i><span><b>잡향 구름</b>에 닿으면 코 감각을 잃는다 (3번이면 실패)</span></li></ul></div>`,'▶ 눈을 감는다',()=>{state='play';say('🍷 어디선가 향이 흘러온다… 기류를 따라가라',3)});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_wine={title:'소믈리에 게임',run};
})();
