/* ===== ⛪ 목사 게임 — 성전의 밤: 일곱 등불과 십자가의 수호자 (직업별 미니게임 · 목사 3→4단계) =====
 * 3D 게임. 주인공은 인생 마을에서 고른 캐릭터(생김새·옷 그대로)가 십자가를 들고 뛴다. 고정 쿼터뷰.
 * 칠흑 같은 낡은 교회 본당. 중앙 제단 둘레의 일곱 등불이 빛의 결계를 만들고, 그 안에 겁에 질린 아이 셋이 있다.
 * 사방에서 기어 나오는 어둠의 그림자와 악마를 십자가 성광으로 물리치고, 꺼진 등불은 다시 밝힌다.
 * 조작: W A S D 이동 · K 십자가 성광 (꺼진 등불 곁에서 K를 길게 누르면 다시 켠다) (폰: 왼쪽 조이스틱 + 오른쪽 성광 버튼)
 *   그림자는 성광 한 번에 소멸, 악마는 2~3번 맞혀야 정화된다. 세 번의 파도를 막으면 새벽이 온다.
 *   패배: 일곱 등불이 모두 꺼지거나, 악마가 아이들에게 닿으면 끝. 시간 제한은 없다.
 * 점수: 승리 1000 + 켜진 등불 ×100 + 등불을 덜 잃은 보너스(최대 300). 등급 S 1900 · A 1500 · B 1100 · C 그 밑 */
(function(){
const GRADES=[['S',1900],['A',1500],['B',1100],['C',0]];
const WAVES=[{sh:8,dm:1,gap:1.5},{sh:12,dm:3,gap:1.2},{sh:16,dm:5,gap:1}];
const CX=0,CZ=-6.5,LR=5.2;   // 등불이 둘러선 반원의 중심·반지름
const PEWS=[];for(const sx of[-1,1])for(const z of[2.5,4.7,6.9,9.1,11.3])PEWS.push({x:sx*5.6,z,hw:1.6,hd:.45});
const CSS=`#mgPas{position:absolute;inset:0;background:#030204;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgPas canvas{display:block;width:100%;height:100%}
#mgPas .vig{position:absolute;inset:0;pointer-events:none}
#mgPas .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(10px,env(safe-area-inset-top)) 14px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgPas .hud b{font-size:20px;white-space:nowrap}
#mgPas .hud .mid{text-align:center;font-size:17px;opacity:.97}
#mgPas .msg{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:27px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .35s;padding:0 16px}
#mgPas .msg.on{opacity:1}
#mgPas .rb{position:absolute;left:50%;bottom:16%;transform:translateX(-50%);width:200px;height:14px;border-radius:8px;background:rgba(0,0,0,.6);border:2px solid #ffcf4a;overflow:hidden;display:none}
#mgPas .rb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff9a2a,#ffe27a)}
#mgPas .ov{--a:#ffcf4a;--b:#ff5a3c;position:absolute;inset:0;background:rgba(4,3,8,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgPas .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgPas .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgPas .ov b{font-weight:800;color:#fff3b0}
#mgPas .ov .keys{font-size:15px;color:#ffe9a8}
#mgPas .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgPas .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgPas .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.58));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgPas .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgPas .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
#mgPas .ic h2{font-size:52px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgPas .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgPas .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgPas .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgPas .ic ul.rl li.w{border-left-color:var(--b)}
#mgPas .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
#mgPas .ic ul.rl li.w i{background:var(--b);box-shadow:0 0 12px var(--b)}
#mgPas .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:pabt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes pabt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgPas .ov{padding:20px 16px 44px}#mgPas .ic{gap:10px;padding:26px 22px 22px}#mgPas .ic h2{font-size:34px}#mgPas .ic p.lead{font-size:18px;line-height:1.4}#mgPas .ic ul.rl{gap:6px}#mgPas .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgPas .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgPas .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgPas .ic h2{font-size:36px}#mgPas .ic ul.rl li{font-size:16px}}
#mgPas .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgPas .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgPas .jump{position:absolute;right:max(22px,env(safe-area-inset-right));bottom:max(30px,env(safe-area-inset-bottom));width:100px;height:100px;border-radius:50%;background:rgba(255,207,74,.35);border:2px solid rgba(255,207,74,.9);display:none;align-items:center;justify-content:center;font-size:20px;text-align:center}
@media (pointer:coarse){#mgPas .stick{display:block}#mgPas .jump{display:flex}}`;

function canvasTex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rx)t.repeat.set(rx,ry);return t}
function floorTex(){return canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a2018';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#30251b':'#241b14';g.fillRect(0,i*32,w,32);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,i*32,w,2)}for(let i=0;i<200;i++){g.fillStyle=`rgba(255,220,170,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,8+Math.random()*30,1)}},9,13)}
function carpetTex(){return canvasTex(64,128,(g,w,h)=>{g.fillStyle='#5a0f14';g.fillRect(0,0,w,h);g.fillStyle='#8a2a1a';g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h);g.strokeStyle='rgba(255,200,90,.35)';g.lineWidth=2;for(let y=8;y<h;y+=32){g.beginPath();g.moveTo(12,y);g.lineTo(w/2,y+10);g.lineTo(w-12,y);g.stroke()}},1,8)}
function glassTex(c1,c2){return canvasTex(64,128,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let i=0;i<6;i++)g.fillRect(Math.random()*w*.7,Math.random()*h*.8,14+Math.random()*20,14+Math.random()*30);g.strokeStyle='rgba(10,8,14,.9)';g.lineWidth=3;g.strokeRect(0,0,w,h);g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()},1,1)}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgPasCss')){const s=document.createElement('style');s.id='mgPasCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgPas';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x020103);scene.fog=new THREE.Fog(0x020103,26,58);
  const cam=new THREE.PerspectiveCamera(50,1,.1,150);
  const amb=new THREE.AmbientLight(0x6a6a90,.5);scene.add(amb);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function bell(v){const a=ac();if(!a)return;const t=a.currentTime;[[196,.5],[393,.26],[590,.14],[786,.08]].forEach(f=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f[0];g.gain.setValueAtTime(f[1]*(v||.5),t);g.gain.exponentialRampToValueAtTime(.001,t+1.5);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+1.6)})}
  function hiss(low){const a=ac();if(!a)return;const t=a.currentTime,n=a.sampleRate*.35,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=low?260:1800;const g=a.createGain();g.gain.value=low?.5:.22;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function ding(){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(660,t);o.frequency.exponentialRampToValueAtTime(1320,t+.3);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.7)}

  /* ---- 교회 본당 ---- */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(19,28),new THREE.MeshLambertMaterial({map:floorTex()}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,.5);scene.add(floor);
  const carpet=new THREE.Mesh(new THREE.PlaneGeometry(3.2,26),new THREE.MeshLambertMaterial({map:carpetTex()}));carpet.rotation.x=-Math.PI/2;carpet.position.set(0,.02,2);scene.add(carpet);
  const glass=[];const wallM=M(0x1a1620);
  for(const sx of[-1,1]){BX(.8,8,28,wallM,sx*9.4,4,.5);
    for(let i=0;i<5;i++){const z=-9+i*5;const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.8,4.2),MB(i%2?0x3a5a9a:0x6a3a8a,{transparent:true,opacity:.28,side:THREE.DoubleSide}));gl.material.map=glassTex(i%2?'#2a4a8a':'#5a2a7a',i%2?'#6a9ada':'#d86a6a');gl.position.set(sx*8.98,4.2,z);gl.rotation.y=sx*Math.PI/2;scene.add(gl);glass.push(gl)}
    for(let i=0;i<6;i++){const z=-11.5+i*4.6;BX(.7,8,.7,M(0x24202c),sx*8.7,4,z)}}
  BX(19,8,.8,wallM,0,4,-13.4);BX(19,1.2,.6,wallM,-0,.6,14.2);
  /* 제단 + 십자가 */
  BX(7,.4,3,M(0x2e2428),0,.2,-11);BX(2.4,1,1.1,M(0x3a2e34),0,.8,-11.2);
  const crossG=new THREE.Group();crossG.position.set(0,0,-12.9);scene.add(crossG);
  const crossM=MB(0xffd060);BX(.5,6,.3,crossM,0,5.4,0,crossG);BX(3,.5,.3,crossM,0,6.6,0,crossG);
  const crossHalo=new THREE.Mesh(new THREE.CircleGeometry(4.5,24),MB(0xffc84a,{transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false}));crossHalo.position.set(0,5.8,.4);crossG.add(crossHalo);
  const crossLight=new THREE.PointLight(0xffd070,.9,16,1.4);crossLight.position.set(0,4,-11);scene.add(crossLight);
  /* 장의자 */
  const pewM=M(0x4a3020);
  for(const p of PEWS){BX(p.hw*2,.5,p.hd*2,pewM,p.x,.45,p.z);BX(p.hw*2,.9,.15,pewM,p.x,1,p.z+p.hd+.05);BX(.2,.8,p.hd*2+.3,pewM,p.x-p.hw+.1,.4,p.z);BX(.2,.8,p.hd*2+.3,pewM,p.x+p.hw-.1,.4,p.z)}
  /* 결계 바닥 고리 */
  const barrier=new THREE.Mesh(new THREE.RingGeometry(.96,1,64),MB(0xffd878,{transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));barrier.rotation.x=-Math.PI/2;barrier.position.set(CX,.05,CZ-1);scene.add(barrier);
  const barrierFill=new THREE.Mesh(new THREE.CircleGeometry(1,48),MB(0xffc860,{transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false}));barrierFill.rotation.x=-Math.PI/2;barrierFill.position.set(CX,.04,CZ-1);scene.add(barrierFill);

  /* ---- 일곱 등불 ---- */
  const lamps=[];
  for(let i=0;i<7;i++){const a=(15+i*25)*Math.PI/180,x=CX+Math.cos(a)*LR,z=CZ+Math.sin(a)*LR;
    const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
    BX(.7,.15,.7,M(0x8a6a2a),0,.08,0,g);BX(.12,1.5,.12,M(0xb8902e),0,.9,0,g);
    const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.34,.16,.3,10),M(0xd0a238));bowl.position.y=1.7;g.add(bowl);
    const flame=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),MB(0xffc24a));flame.scale.set(.8,1.3,.8);flame.position.y=2.1;g.add(flame);
    const halo=new THREE.Mesh(new THREE.SphereGeometry(.9,12,10),MB(0xffb030,{transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false}));halo.position.y=2.1;g.add(halo);
    const light=new THREE.PointLight(0xffc060,1.7,12,1.5);light.position.y=2.3;g.add(light);
    const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.05,32),MB(0xbfe8ff,{transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.06;g.add(ring);
    lamps.push({x,z,g,flame,halo,light,ring,flame_:100,lit:true,ph:Math.random()*6,drain:0,smoke:0})}

  /* ---- 캐릭터 ---- */
  const look=ctx.look||SS.look||null;
  const male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function mkMe(){if(W3.person)return W3.person({male,age:Math.max(24,Math.min(34,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:Object.assign({},SS.outfit||{})});return null}
  let me=mkMe();
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x2a2a30),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]};g.add(me.body)}
  scene.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PH=Math.max(1.6,hb.max.y-hb.min.y);
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const cross=new THREE.Group();cross.position.set(.42,PH*.55,.5);me.g.add(cross);
  BX(.1,.95,.1,MB(0xffd060),0,.3,0,cross);BX(.55,.1,.1,MB(0xffd060),0,.55,0,cross);
  const crossGlow=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),MB(0xffc84a,{transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));crossGlow.position.y=.4;cross.add(crossGlow);
  const pLight=new THREE.PointLight(0xffd890,1.5,10,1.4);pLight.position.set(0,2.4,0);me.g.add(pLight);
  /* 아이 셋 */
  const kids=[];
  [[-1.1,-8.2,0xe8a0b0],[0,-8.9,0x8ab0e8],[1.1,-8.2,0xe8d070]].forEach((k,i)=>{let p=null;if(W3.person){try{p=W3.person({male:i===1,age:8,skin:0xffdcc0,hair:[0x3a2410,0x1a1410,0x7a4a20][i],outfit:{top:k[2],bottom:0x3a4a6a,shoe:0x222222,jacket:null,tie:null,ribbon:null,skirt:false}})}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.5,.7,.3,M(k[2]),0,.8,0,g);BX(.4,.4,.4,M(0xffdcc0),0,1.35,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    p.g.scale.setScalar(.72);p.g.position.set(k[0],0,k[1]);p.g.rotation.y=Math.PI*(i-1)*.25;scene.add(p.g);kids.push({p,x:k[0],z:k[1],ph:i*2})});

  /* ---- 입력 ---- */
  const keys={};let joy={x:0,y:0};
  const kd=e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','k',' '].includes(k)){e.preventDefault();e.stopPropagation()}keys[k]=1};
  const ku=e=>{keys[e.key.toLowerCase()]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';
  const kb=document.createElement('div');kb.className='jump';kb.innerHTML='✝<br>성광';
  wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};
  stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();keys.k=1});kb.addEventListener('pointerup',()=>keys.k=0);kb.addEventListener('pointercancel',()=>keys.k=0);

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="lp"></b><div class="mid"></div><b class="kd"></b>';wrap.appendChild(hud);
  const lpE=hud.querySelector('.lp'),midE=hud.querySelector('.mid'),kdE=hud.querySelector('.kd');
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const rb=document.createElement('div');rb.className='rb';rb.innerHTML='<i></i>';wrap.appendChild(rb);const rbI=rb.firstChild;
  let msgT=0;const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||2.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ov=ic.parentElement,b=ov.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ov),avail=ov.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}

  /* ---- 상태 ---- */
  const P={x:0,z:5,yaw:Math.PI,fdx:0,fdz:-1,kx:0,kz:0,stun:0,cd:0,atk:0,ft:0,rel:0};
  let time=0,state='ready',clock=0,shake=0,end=null,lost=0,wave=0,queue=[],spT=0,brk=0,dawnT=0,vigK=1,camD=1;
  const enemies=[],shots=[],fx=[];
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();camD=Math.max(1,1.5/cam.aspect)};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const litCount=()=>lamps.reduce((a,l)=>a+(l.lit?1:0),0);

  /* ---- 적 ---- */
  const dmM=M(0x1a0608),shM=MB(0x07050c,{transparent:true,opacity:.92}),eyeM=MB(0xff2a1a);
  const haloG=new THREE.SphereGeometry(.16,8,6);
  function mkShadow(){const g=new THREE.Group();
    const b=new THREE.Mesh(new THREE.ConeGeometry(.6,1.8,8),shM);b.position.y=.9;g.add(b);
    const hd=new THREE.Mesh(new THREE.SphereGeometry(.4,8,8),shM);hd.position.y=1.7;g.add(hd);
    for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.2,1.1,5),shM);t.position.set((i-1)*.4,.5,-.5-i*.1);t.rotation.x=-1.2;g.add(t)}
    for(const ex of[-.16,.16]){const e=new THREE.Mesh(haloG,eyeM);e.position.set(ex,1.72,.34);g.add(e)}
    const sh=new THREE.Mesh(new THREE.CircleGeometry(.9,12),MB(0x000000,{transparent:true,opacity:.55,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.04;sh.scale.set(1,2.2,1);g.add(sh);
    g.userData.sh=sh;return g}
  function mkDemon(){const g=new THREE.Group();
    BX(1.3,1.7,.9,dmM,0,1.5,0,g);const hd=BX(.9,.8,.8,dmM,0,2.7,.05,g);
    for(const sx of[-1,1]){const h=new THREE.Mesh(new THREE.ConeGeometry(.16,.7,6),M(0x300a0c));h.position.set(sx*.4,3.3,0);h.rotation.z=-sx*.35;g.add(h);
      BX(.35,1.6,.35,dmM,sx*.95,1.5,.1,g).rotation.x=-.4;
      const e=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),eyeM);e.position.set(sx*.22,2.75,.45);g.add(e);
      const eh=new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),MB(0xff2010,{transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));eh.position.copy(e.position);g.add(eh)}
    BX(.45,.9,.5,dmM,-.35,.45,0,g);BX(.45,.9,.5,dmM,.35,.45,0,g);
    const sh=new THREE.Mesh(new THREE.CircleGeometry(1.3,14),MB(0x000000,{transparent:true,opacity:.6,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.04;sh.scale.set(1,2.4,1);g.add(sh);g.userData.sh=sh;
    g.scale.setScalar(1.12);return g}
  function spawnEnemy(kind){
    const side=Math.random();let x,z;
    if(side<.45){x=(Math.random()-.5)*8;z=13}else if(side<.725){x=-8.2;z=-3+Math.random()*13}else{x=8.2;z=-3+Math.random()*13}
    const g=kind==='dm'?mkDemon():mkShadow();g.position.set(x,0,z);g.scale.multiplyScalar(.01);scene.add(g);
    enemies.push({g,kind,x,z,hp:kind==='dm'?2+(Math.random()<.5?1:0):1,r:kind==='dm'?.95:.55,sp:kind==='dm'?3.5+wave*.15:2.8+wave*.2,age:0,kx:0,kz:0,stun:0,atL:null,tgt:null,tT:0,sc:kind==='dm'?1.12:1,ph:Math.random()*6,yaw:0})}
  function kill(e,i){
    for(let k=0;k<(e.kind==='dm'?14:7);k++){const m=new THREE.Mesh(haloG,MB(k%2?0xffd878:0xfff0c0,{transparent:true}));m.scale.setScalar(e.kind==='dm'?2:1.2);m.position.set(e.x+(Math.random()-.5),.6+Math.random()*1.4,e.z+(Math.random()-.5));scene.add(m);fx.push({m,vy:1.5+Math.random()*2,vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2,t:0,life:.9})}
    scene.remove(e.g);enemies.splice(i,1);hiss(e.kind==='dm');if(e.kind==='dm')shake=.35;kills++}
  let kills=0;
  function fire(){
    let dx=P.fdx,dz=P.fdz;
    /* 가까운 적이 앞쪽 좁은 각도에 있으면 살짝 그쪽으로 (조준 보정) */
    let best=null,ba=.45;for(const e of enemies){const ex=e.x-P.x,ez=e.z-P.z,d=Math.hypot(ex,ez);if(d>9||d<.01)continue;const ang=Math.acos(Math.max(-1,Math.min(1,(ex*dx+ez*dz)/d)));if(ang<ba){ba=ang;best=[ex/d,ez/d]}}
    if(best){dx=dx*.4+best[0]*.6;dz=dz*.4+best[1]*.6;const L=Math.hypot(dx,dz);dx/=L;dz/=L}
    const g=new THREE.Group();g.position.set(P.x+dx*1.1,.9,P.z+dz*1.1);g.rotation.y=Math.atan2(dx,dz);scene.add(g);
    const a=new THREE.Mesh(new THREE.TorusGeometry(1.4,.16,6,20,Math.PI*.9),MB(0xffe08a,{transparent:true,opacity:.95}));a.rotation.x=-Math.PI/2;a.rotation.z=-Math.PI*.95;g.add(a);
    const b=new THREE.Mesh(new THREE.TorusGeometry(1.1,.3,6,20,Math.PI*.8),MB(0xffb830,{transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));b.rotation.x=-Math.PI/2;b.rotation.z=-Math.PI*.9;g.add(b);
    const f=new THREE.Mesh(new THREE.CircleGeometry(1.5,20),MB(0xfff0b0,{transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));f.rotation.x=-Math.PI/2;f.position.y=-.5;g.add(f);
    shots.push({g,x:g.position.x,z:g.position.z,dx,dz,d:0,hit:new Set()});P.cd=.42;P.atk=.28;bell(.55);shake=Math.max(shake,.07)}
  function relight(l){l.lit=true;l.flame_=100;l.drain=0;ding();say('🔥 등불이 다시 켜졌다!',1.3);for(let k=0;k<8;k++){const m=new THREE.Mesh(haloG,MB(0xffd878,{transparent:true}));m.position.set(l.x,2,l.z);scene.add(m);fx.push({m,vy:2+Math.random()*2,vx:(Math.random()-.5)*2.4,vz:(Math.random()-.5)*2.4,t:0,life:.8})}}
  function startGame(){state='play';brk=2.6;say('⛪ 어둠이 몰려온다… 등불을 지켜라!',2.6)}
  function finish(ok,why){
    if(end)return;state='over';
    const lit=litCount(),bonus=Math.max(0,300-lost*40);
    const sc=ok?Math.round(1000+lit*100+bonus):80+wave*120+kills*8;
    const g=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:g,stats:{escaped:ok,lamps:lit,lost,waves:Math.min(3,wave),kills,time:Math.round(time)}};
    setTimeout(()=>overlay(`<h2>${ok?'🌅 새벽이 밝았다!':'🌑 '+why}</h2><p>${ok?'일곱 등불의 빛 속에서 아이들을 지켜냈다.':'성전이 어둠에 잠겼다…'}</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>켜진 등불 ${lit}/7 · 물리친 적 ${kills} · 파도 ${Math.min(3,wave)}/3</p>`,'▶ 결과 받기',done),ok?900:600)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  function nextWave(){
    wave++;const w=WAVES[wave-1];queue=[];for(let i=0;i<w.sh;i++)queue.push('sh');for(let i=0;i<w.dm;i++)queue.splice(2+Math.floor(Math.random()*(queue.length-1)),0,'dm');spT=1.2;
    say(`🌑 제 ${wave} 파도!`,2.2)}

  function step(dt){
    clock+=dt;const lit=litCount();
    /* 등불 · 어둠 */
    for(const l of lamps){
      if(l.lit){const dr=l.drain;l.drain=0;if(dr>0)l.flame_-=dr*dt;else if(l.flame_<100)l.flame_=Math.min(100,l.flame_+6*dt);
        if(l.flame_<=0){l.lit=false;l.flame_=0;lost++;l.smoke=1.6;say('💨 등불이 꺼졌다! 다시 밝혀라',1.8);hiss(true);shake=.3}}
      const f=l.lit?Math.max(.15,l.flame_/100):0;const fl=l.lit?1+Math.sin(clock*12+l.ph)*.08*(2-f):0;
      l.flame.visible=l.lit;l.halo.visible=l.lit;l.flame.scale.set(.8*fl*(.5+.5*f),1.3*fl*(.5+.5*f),.8*fl*(.5+.5*f));l.halo.scale.setScalar(.6+.5*f);
      l.light.intensity=l.lit?(.35+1.45*f)*(.92+Math.sin(clock*9+l.ph)*.08):0;
      l.ring.material.opacity=l.lit?0:.35+.3*Math.sin(clock*4+l.ph);
      if(l.smoke>0){l.smoke-=dt}}
    const lk=lit/7;
    amb.intensity=(state==='dawn'?.7+dawnT*.2:.26+.42*lk);crossLight.intensity=.25+.85*lk;
    const br=2.4+lit*.5,tgt=lit>0?br:0.01;const cur=barrier.scale.x;const nr=cur+(tgt-cur)*Math.min(1,dt*3);barrier.scale.setScalar(nr);barrierFill.scale.setScalar(nr);barrier.material.opacity=.25+.25*lk+Math.sin(clock*3)*.04;
    vigK+=((state==='dawn'?1.5:.34+.6*lk)-vigK)*Math.min(1,dt*2.2);
    vig.style.background=`radial-gradient(circle at 50% 52%,rgba(0,0,0,0) ${Math.round(vigK*38)}%,rgba(0,0,0,.9) ${Math.round(vigK*38+34)}%)`;
    for(const g of glass)g.material.opacity=.2+(state==='dawn'?dawnT*.12:lk*.1);
    if(state==='play'||state==='dawn'){
      /* 이동 */
      let ix=(keys['d']||keys['arrowright']?1:0)-(keys['a']||keys['arrowleft']?1:0)+joy.x,iz=(keys['s']||keys['arrowdown']?1:0)-(keys['w']||keys['arrowup']?1:0)+joy.y;
      const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
      P.stun-=dt;P.cd-=dt;P.atk-=dt;
      const sp=P.stun>0?1.2:6.4;let vx=ix*sp+P.kx,vz=iz*sp+P.kz;P.kx*=Math.pow(.0006,dt);P.kz*=Math.pow(.0006,dt);
      const R=.45,mv=(nx,nz)=>{if(nx<-8.4||nx>8.4||nz<-11.8||nz>13.4)return false;for(const p of PEWS){const cx=Math.max(p.x-p.hw,Math.min(nx,p.x+p.hw)),cz=Math.max(p.z-p.hd,Math.min(nz,p.z+p.hd));if((nx-cx)**2+(nz-cz)**2<R*R)return false}return true};
      const nx=P.x+vx*dt,nz=P.z+vz*dt;if(mv(nx,P.z))P.x=nx;if(mv(P.x,nz))P.z=nz;
      if(L>.12){P.fdx=ix/L;P.fdz=iz/L;const ty=Math.atan2(ix,iz);let d=ty-P.yaw;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;P.yaw+=d*Math.min(1,dt*16)}
      /* K: 성광 / 등불 다시 켜기 */
      let nd=null,nds=1.9;for(const l of lamps)if(!l.lit){const d=Math.hypot(P.x-l.x,P.z-l.z);if(d<nds){nds=d;nd=l}}
      const kH=keys['k']||keys[' '];
      if(kH&&nd&&P.stun<=0&&state==='play'){P.rel+=dt/1.3;rb.style.display='block';rbI.style.width=Math.min(100,P.rel*100)+'%';P.atk=Math.max(P.atk,.05);if(P.rel>=1){relight(nd);P.rel=0}}
      else{if(P.rel>0)P.rel=Math.max(0,P.rel-dt*2);if(P.rel<=0)rb.style.display='none';else rbI.style.width=P.rel*100+'%';
        if(kH&&P.cd<=0&&P.stun<=0&&state==='play')fire()}
    }
    if(state==='play'){
      time+=dt;
      /* 파도 */
      if(wave===0&&brk>0){brk-=dt;if(brk<=0)nextWave()}
      else if(wave>0&&queue.length){spT-=dt;if(spT<=0&&enemies.length<14){spawnEnemy(queue.shift());spT=WAVES[wave-1].gap*(.8+Math.random()*.5)}}
      else if(wave>0&&!queue.length&&!enemies.length){
        if(wave>=3){state='dawn';dawnT=0;for(const l of lamps)if(!l.lit)relight(l);say('🌅 새벽빛이 스며든다…',3);bell(.9)}
        else{brk=(brk>0?brk:5.5);brk-=dt;if(brk<=0){brk=0;nextWave()}else if(brk>5.4)say('✨ 파도를 막았다! 등불을 정비하라',2.6)}}
      /* 성광 */
      for(let i=shots.length-1;i>=0;i--){const s=shots[i];const sp=15;s.x+=s.dx*sp*dt;s.z+=s.dz*sp*dt;s.d+=sp*dt;const sc=.7+s.d/8.5*.9;s.g.position.set(s.x,.9,s.z);s.g.scale.setScalar(sc);
        s.g.children.forEach(c=>{if(c.material)c.material.opacity=Math.max(0,(c.material.opacity>.6?.95:.5)*(1-Math.max(0,s.d-6)/3))});
        for(let j=enemies.length-1;j>=0;j--){const e=enemies[j];if(s.hit.has(e))continue;if(Math.hypot(e.x-s.x,e.z-s.z)<1.3*sc+e.r){s.hit.add(e);e.hp--;
          if(e.hp<=0){kill(e,j)}else{e.kx=s.dx*10;e.kz=s.dz*10;e.stun=.45;e.atL=null;e.flash=.2}}}
        if(s.d>9){scene.remove(s.g);shots.splice(i,1)}}
      /* 적 */
      for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];e.age+=dt;e.tT-=dt;e.stun-=dt;
        e.kx*=Math.pow(.002,dt);e.kz*=Math.pow(.002,dt);
        if(e.tT<=0){e.tT=.4;let bt=null,bd=1e9;const useKids=lit<=2&&e.kind==='dm';
          if(!useKids){for(const l of lamps)if(l.lit){const d=Math.hypot(e.x-l.x,e.z-l.z);if(d<bd){bd=d;bt=l}}}
          if(!bt){let kk=null;bd=1e9;for(const k of kids){const d=Math.hypot(e.x-k.x,e.z-k.z);if(d<bd){bd=d;kk=k}}bt=kk}
          e.tgt=bt}
        const T=e.tgt;let mx=0,mz=0;
        if(e.stun<=0&&T){const dx=T.x-e.x,dz=T.z-e.z,d=Math.hypot(dx,dz)||1;const stop=T.lit!==undefined?.85:1.0;
          if(d>stop&&e.age>.6){mx=dx/d*e.sp;mz=dz/d*e.sp}
          else if(T.lit!==undefined&&T.lit)T.drain+=(e.kind==='dm'?95:38)}
        e.x+=(mx+e.kx)*dt;e.z+=(mz+e.kz)*dt;
        /* 아이에게 닿은 악마 → 패배 */
        if(e.kind==='dm'&&e.age>.8)for(const k of kids)if(Math.hypot(e.x-k.x,e.z-k.z)<1.15){finish(false,'악마가 아이들에게 닿았다');break}
        /* 주인공과 닿음 */
        const pd=Math.hypot(e.x-P.x,e.z-P.z);if(pd<e.r+.5&&e.age>.8&&P.stun<=0&&e.stun<=0){const d=pd||1;P.kx=(P.x-e.x)/d*(e.kind==='dm'?9:5);P.kz=(P.z-e.z)/d*(e.kind==='dm'?9:5);P.stun=e.kind==='dm'?.8:.3;shake=.25}
        const gr=Math.min(1,e.age/.7);e.g.scale.setScalar(Math.max(.01,gr)*e.sc);e.g.position.set(e.x,Math.sin(clock*5+e.ph)*(e.kind==='dm'?.04:.12),e.z);
        if(mx||mz){const ty=Math.atan2(mx,mz);let d=ty-e.yaw;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;e.yaw+=d*Math.min(1,dt*8)}
        e.g.rotation.y=e.yaw;e.g.rotation.z=Math.sin(clock*6+e.ph)*.08;
        const sh=e.g.userData.sh;if(sh){const ang=Math.atan2(e.x-CX,e.z-CZ);sh.rotation.z=-ang+Math.PI;sh.position.set(Math.sin(ang-e.yaw)*.0,0.04,0)}
        if(e.flash>0){e.flash-=dt;e.g.scale.setScalar(e.sc*(1.12+e.flash))}}
      if(lit===0&&state==='play')finish(false,'일곱 등불이 모두 꺼졌다');
    }else if(state==='dawn'){
      dawnT+=dt;if(dawnT>3.4)finish(true);
    }
    /* 이펙트 */
    for(let i=fx.length-1;i>=0;i--){const q=fx[i];q.t+=dt;q.m.position.x+=q.vx*dt;q.m.position.z+=q.vz*dt;q.m.position.y+=q.vy*dt;q.m.material.opacity=Math.max(0,1-q.t/q.life);if(q.t>q.life){scene.remove(q.m);fx.splice(i,1)}}
    /* 주인공 모습 */
    me.g.position.set(P.x,0,P.z);me.g.rotation.y=P.yaw;
    const moving=(keys['w']||keys['a']||keys['s']||keys['d']||keys['arrowup']||keys['arrowdown']||keys['arrowleft']||keys['arrowright'])||Math.hypot(joy.x,joy.y)>.15;
    if(state==='dawn'||state==='over')pose(me,'wave',clock);
    else if(moving&&P.stun<=0)P.ft+=dt,pose(me,'run',P.ft);else pose(me,'idle',clock);
    if(state==='play'||state==='dawn'){const a=P.atk>0||P.rel>0;if(me.arms&&me.arms[0]&&a){me.arms[0].rotation.x=-1.7;me.arms[1]&&(me.arms[1].rotation.x=-1.5)}}
    cross.position.z=.5+(P.atk>0?.45:0)+(P.rel>0?.2:0);cross.scale.setScalar(P.atk>0?1.5:1);crossGlow.material.opacity=.25+(P.atk>0?.35:0)+Math.sin(clock*6)*.05;
    if(P.stun>0)me.g.visible=Math.floor(clock*16)%2===0;else me.g.visible=true;
    for(const k of kids){pose(k.p,'idle',clock+k.ph);k.p.g.rotation.z=Math.sin(clock*22+k.ph)*(lit<4?.05:.02);k.p.g.position.x=k.x+Math.sin(clock*18+k.ph)*(lit<3?.03:0)}
    /* 십자가 후광 */
    crossHalo.material.opacity=.06+.06*lk+Math.sin(clock*2)*.02+(state==='dawn'?dawnT*.12:0);
    /* 카메라 */
    let sx=0,sy=0;if(shake>0){shake-=dt;sx=(Math.random()-.5)*shake*.8;sy=(Math.random()-.5)*shake*.5}
    cam.position.set(sx,30*camD+sy,16*camD);cam.lookAt(0,0,.5);
    /* 화면 글자 */
    lpE.textContent=lamps.map(l=>l.lit?'🔥':'⚫').join('');
    midE.textContent=state==='dawn'?'🌅 새벽':(wave===0?'⛪ 준비':`제 ${wave} 파도 · 남은 적 ${queue.length+enemies.length}`);
    kdE.textContent='👧👦👶 안전';
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  }
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);renderer.render(scene,cam)}catch(e){console.warn('[목사 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__pasDbg={P,lamps,enemies,kids,shots,get state(){return state},get wave(){return wave},get queue(){return queue},get kills(){return kills},step,finish:(a,b)=>finish(a,b),spawnEnemy,cam,cleanup:()=>{cleanup()}};
  rdFont();overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="pgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="pgs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
<radialGradient id="pgv" cx="50%" cy="50%" r="75%"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".92"/></radialGradient></defs>
<rect width="800" height="600" fill="#07050c"/>
<polygon points="0,0 800,0 560,170 240,170" fill="#0c0912"/><polygon points="0,600 800,600 560,360 240,360" fill="#17100c"/><polygon points="0,0 240,170 240,360 0,600" fill="#0e0a14"/><polygon points="800,0 560,170 560,360 800,600" fill="#0e0a14"/><rect x="240" y="170" width="320" height="190" fill="#0a0710"/>
<g stroke="#3a2a4a" stroke-width="1.5" opacity=".7"><line x1="0" y1="0" x2="240" y2="170"/><line x1="800" y1="0" x2="560" y2="170"/><line x1="0" y1="600" x2="240" y2="360"/><line x1="800" y1="600" x2="560" y2="360"/></g>
<g opacity=".9" filter="url(#pgl)"><path d="M70,300 v-90 q0,-40 30,-40 q30,0 30,40 v90 z" fill="#2a4a9a" opacity=".55"/><path d="M110,430 v-70 q0,-30 22,-30 q22,0 22,30 v70 z" fill="#6a2a8a" opacity=".5"/><path d="M670,300 v-90 q0,-40 30,-40 q30,0 30,40 v90 z" fill="#6a2a8a" opacity=".55"/><path d="M646,430 v-70 q0,-30 22,-30 q22,0 22,30 v70 z" fill="#2a4a9a" opacity=".5"/></g>
<circle cx="400" cy="230" r="150" fill="#ffc84a" opacity=".2" filter="url(#pgs)"/>
<g filter="url(#pgl)"><rect x="392" y="120" width="16" height="190" fill="#ffd060"/><rect x="346" y="160" width="108" height="16" fill="#ffd060"/></g>
<polygon points="250,600 550,600 440,330 360,330" fill="#5a0f14" opacity=".55"/>
<g fill="#2a1a10"><rect x="40" y="470" width="190" height="30" rx="4"/><rect x="570" y="470" width="190" height="30" rx="4"/><rect x="70" y="520" width="170" height="30" rx="4"/><rect x="560" y="520" width="170" height="30" rx="4"/></g>
<g filter="url(#pgl)"><path d="M220,470 A180,120 0 0 1 580,470" fill="none" stroke="#ffcf4a" stroke-width="2" opacity=".35"/></g>
<g id="pl"><g fill="#d0a238"><rect x="214" y="430" width="8" height="40"/><rect x="258" y="378" width="8" height="40"/><rect x="316" y="344" width="8" height="40"/><rect x="396" y="332" width="8" height="40"/><rect x="476" y="344" width="8" height="40"/><rect x="534" y="378" width="8" height="40"/><rect x="578" y="430" width="8" height="40"/></g>
<g filter="url(#pgl)" fill="#ffd060"><ellipse cx="218" cy="420" rx="10" ry="16"/><ellipse cx="262" cy="368" rx="10" ry="16"/><ellipse cx="320" cy="334" rx="10" ry="16"/><ellipse cx="400" cy="322" rx="10" ry="16"/><ellipse cx="480" cy="334" rx="10" ry="16"/><ellipse cx="538" cy="368" rx="10" ry="16"/><ellipse cx="582" cy="420" rx="10" ry="16"/></g>
<g fill="#ff9a2a" opacity=".22" filter="url(#pgs)"><circle cx="218" cy="420" r="50"/><circle cx="262" cy="368" r="50"/><circle cx="320" cy="334" r="50"/><circle cx="400" cy="322" r="50"/><circle cx="480" cy="334" r="50"/><circle cx="538" cy="368" r="50"/><circle cx="582" cy="420" r="50"/></g></g>
<g fill="#e8d8c8" opacity=".85"><circle cx="372" cy="388" r="9"/><rect x="364" y="396" width="16" height="20" rx="5"/><circle cx="400" cy="396" r="9"/><rect x="392" y="404" width="16" height="20" rx="5"/><circle cx="428" cy="388" r="9"/><rect x="420" y="396" width="16" height="20" rx="5"/></g>
<g fill="#050308"><ellipse cx="90" cy="400" rx="42" ry="70"/><ellipse cx="715" cy="380" rx="48" ry="78"/><ellipse cx="170" cy="250" rx="30" ry="46"/></g>
<g fill="#ff2a1a" filter="url(#pgl)"><circle cx="78" cy="382" r="5"/><circle cx="100" cy="382" r="5"/><circle cx="702" cy="360" r="6"/><circle cx="726" cy="360" r="6"/><circle cx="162" cy="238" r="4"/><circle cx="178" cy="238" r="4"/><circle cx="300" cy="545" r="4"/><circle cx="318" cy="545" r="4"/><circle cx="500" cy="560" r="4"/><circle cx="518" cy="560" r="4"/></g>
<rect width="800" height="600" fill="url(#pgv)"/></svg></div><div class="ic" style="--a:#ffcf4a;--b:#ff5a3c"><div class="ihd"><span class="tag">NIGHT OF SEVEN LAMPS</span><h2>⛪ 목사 게임</h2></div><p class="lead"><b>일곱 등불</b>을 지키고 <b>아이 세 명</b>을 보호하라!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 이동 · <b>K</b> 십자가 성광 — 그림자는 한 방, 악마는 2~3번</span></li><li><i>2</i><span>꺼진 등불 곁에서 <b>K 길게</b> → 다시 켠다</span></li><li><i>3</i><span>세 번의 파도를 막으면 새벽이 온다</span></li><li class="w"><i>!</i><span>등불이 모두 꺼지거나, 악마가 아이에게 닿으면 패배</span></li></ul></div>`,'▶ 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_pastor={title:'목사 게임',run};
})();
