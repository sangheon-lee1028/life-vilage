/* ===== 🧪 가짜 식품업자 게임 — 레시피 블렌더: 0원 원가 (음지 직업 전용 미니게임) =====
 * 배합실을 직접 뛰어다니는 게임. 납품 세 건.
 *  ① 섞기: 원료통 앞에서 K 로 한 국자씩 큰 솥에 던진다(10국자). 맛·색·식감·향 막대를 노란 칸에 맞추고 벨을 울린다.
 *  ② 검수관 방문: 화학 원료통에 천을 덮는다. 검수관이 돌아볼 때 움직이면 들킨다.
 * 일치도 75% 미만이면 반품. 유해 누적·적발 위험이 100% 면 배드 엔딩. 시간 제한은 없다.
 * 조작: W A S D 걷기 · K (폰: 조이스틱 + K)
 * 원료는 모두 지어낸 것이다. 끝에는 가짜 식품을 피하는 법을 알려 준다. */
(function(){
const SCOOPS=10,AXES=['😋 맛','🎨 색','🥄 식감','👃 향'],MAXV=12;
/* 원료통: 이름, 라벨, 색, [맛,색,식감,향], 원가(국자당), 유해, 화학 여부, x, z */
const ING=[
  {n:'진짜 원액',t:'전부 +1 · 비쌈',c:0xffd447,v:[1,1,1,1],cost:9,tox:0,x:-2.7,z:.4},
  {n:'맹물',t:'공짜 · 아무 맛 없음',c:0x8ad0ff,v:[0,0,0,0],cost:0,tox:0,x:0,z:.4},
  {n:'싸구려 시럽',t:'맛 +2 식감 +1',c:0xd8903a,v:[2,0,1,0],cost:2,tox:2,x:2.7,z:.4},
  {n:'색소',t:'색 +3 ⚗️',c:0xff3a5a,v:[0,3,0,0],cost:2,tox:4,chem:1,x:-2.7,z:3.2},
  {n:'끈끈이 가루',t:'식감 +3 ⚗️',c:0xc8c8d8,v:[0,0,3,0],cost:2,tox:3,chem:1,x:0,z:3.2},
  {n:'인공 향',t:'향 +3 ⚗️',c:0xb06aff,v:[0,0,0,3],cost:3,tox:4,chem:1,x:2.7,z:3.2}];
const ORDERS=[
  {n:'🍓 딸기맛 우유',pay:800,T:[7,8,4,7],c:0xff8ca5},
  {n:'🍯 벌꿀',pay:1500,T:[9,7,8,6],c:0xe8a01e},
  {n:'🫚 홍삼 진액',pay:2500,T:[8,9,5,9],c:0x8a2c20}];
const BELL={x:2.9,z:-2.2},DRAIN={x:-2.9,z:-2.2},POT={x:0,z:-2.6};
function score(o,n){const v=[0,0,0,0];let cost=0,tox=0,chem=0,tot=0;
  n.forEach((q,i)=>{const g=ING[i];tot+=q;cost+=g.cost*q;tox+=g.tox*q;if(g.chem)chem+=q;g.v.forEach((a,k)=>v[k]+=a*q)});
  const each=v.map((x,k)=>Math.max(0,100-Math.abs(x-o.T[k])*14));
  return{v,cost,tox,chem,tot,each,match:each.reduce((a,b)=>a+b,0)/4}}

const CSS=`#mgBlend{position:absolute;inset:0;background:#0b130e;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;word-break:keep-all}
#mgBlend canvas.main{display:block;width:100%;height:100%}
#mgBlend .top{position:absolute;left:50%;transform:translateX(-50%);top:max(6px,env(safe-area-inset-top));width:min(96%,620px);pointer-events:none;background:rgba(6,14,9,.86);border:1px solid #3a7a4a;border-radius:13px;padding:6px 12px 8px}
#mgBlend .ttl{display:flex;justify-content:space-between;gap:8px;font-weight:800;font-size:15px}#mgBlend .ttl b{color:#ffd447}
#mgBlend .axes{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;margin-top:3px;font-size:12px;font-weight:800}
#mgBlend .bar{height:13px;border-radius:7px;background:#1e3024;position:relative;overflow:hidden}
#mgBlend .bar i{position:absolute;left:0;top:0;bottom:0;transition:width .25s}#mgBlend .bar u{position:absolute;top:0;bottom:0;background:rgba(255,230,90,.35);border-left:2px solid #ffe65a;border-right:2px solid #ffe65a}
#mgBlend .meta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:2px 10px;margin-top:5px;font-size:12.5px;font-weight:800}
#mgBlend .msg{position:absolute;left:0;right:0;top:31%;text-align:center;font-size:28px;font-weight:800;text-shadow:0 3px 10px #000,0 0 4px #000;pointer-events:none;padding:0 14px}
#mgBlend .prompt{position:absolute;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);background:rgba(8,16,10,.9);border:2px solid #5aa06a;border-radius:20px;padding:7px 18px;font-size:16px;font-weight:800;white-space:nowrap;pointer-events:none}
#mgBlend .red{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(230,30,30,.9);opacity:0}
#mgBlend .stick{position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(52px,env(safe-area-inset-bottom));width:124px;height:124px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.3);display:none}
#mgBlend .stick i{position:absolute;left:37px;top:37px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgBlend .btn{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(58px,env(safe-area-inset-bottom));width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:24px;font-weight:800;background:rgba(255,190,50,.35);border:2px solid #ffc846}
@media (pointer:coarse){#mgBlend .stick{display:block}#mgBlend .btn{display:flex}}
@media (max-width:560px){#mgBlend .msg{font-size:21px}#mgBlend .prompt{font-size:13px}#mgBlend .ttl{font-size:13px}#mgBlend .meta{font-size:11.5px}}
#mgBlend .ov{position:absolute;inset:0;background:rgba(5,10,7,.94);display:flex;flex-direction:column;align-items:center;gap:11px;text-align:center;padding:20px 16px 40px;overflow:auto;box-sizing:border-box;z-index:3;touch-action:pan-y}
#mgBlend .ov>*{width:100%;max-width:470px;margin:0;box-sizing:border-box}#mgBlend .ov>:first-child{margin-top:auto}#mgBlend .ov>:last-child{margin-bottom:auto}
#mgBlend .ov h2{font-size:27px;color:#9affb0}#mgBlend .ov p{line-height:1.7;font-size:16px}
#mgBlend .ov .card{background:#142218;border:1px solid #3f6a4c;border-radius:12px;padding:11px 14px;text-align:left;font-size:15px;line-height:1.8}
#mgBlend .ov button{flex:0 0 auto;max-width:340px;font:inherit;font-weight:800;font-size:17px;padding:12px;color:#fff;background:#1f3426;border:2px solid #ffd447;border-radius:11px;cursor:pointer}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgBlendCss')){const s=document.createElement('style');s.id='mgBlendCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgBlend';root.appendChild(wrap);
  const el=(tag,cls,html,par)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;(par||wrap).appendChild(d);return d};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  let ac=null;
  function tone(f,d,vol,type,to,at){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime+(at||0),o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.linearRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol||.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}

  /* ---- 3D ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x101a14);
  const cam=new THREE.PerspectiveCamera(44,1,.1,80);
  scene.add(new THREE.HemisphereLight(0xe8fff0,0x28342c,.95));
  const sun=new THREE.DirectionalLight(0xfff0d0,.45);sun.position.set(4,9,6);scene.add(sun);
  const ML=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const mesh=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const BX=(w,h,d,mt,x,y,z,par)=>mesh(new THREE.BoxGeometry(w,h,d),mt,x,y,z,par),CY=(a,b,h,mt,x,y,z,par,s)=>mesh(new THREE.CylinderGeometry(a,b,h,s||22),mt,x,y,z,par);
  BX(16,.2,14,ML(0x3a4a40),0,-.1,0);BX(16,6,.2,ML(0x243228),0,3,-4.4);
  for(let x=-7;x<=7;x+=1.4)for(let z=-4;z<=5;z+=1.4)if((Math.round(x/1.4)+Math.round(z/1.4))%2)BX(1.4,.02,1.4,ML(0x44564a),x,.02,z);
  BX(1.5,2.8,.12,ML(0x6a4a30),5,1.4,-4.25);
  function label(lines,color,w){const c=document.createElement('canvas');c.width=384;c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(8,14,10,.9)';g.fillRect(0,0,384,128);g.fillStyle='#'+('00000'+color.toString(16)).slice(-6);g.fillRect(0,0,384,10);g.textAlign='center';g.fillStyle='#fff';g.font='bold 48px sans-serif';g.fillText(lines[0],192,62);g.font='bold 33px sans-serif';g.fillStyle='#ffe9a8';g.fillText(lines[1],192,108);
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true}));s.scale.set(w||2.1,(w||2.1)/3,1);s.renderOrder=5;return s}
  /* 지하 작업장 꾸밈: 콘크리트 바닥 · 벽돌 · 배관 · 선반 · 상자 */
  {const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
    const fl=mesh(new THREE.PlaneGeometry(16,14),ML(0xffffff,{map:cv(640,560,(g,w,h)=>{g.fillStyle='#55605a';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){g.fillStyle=i%2?'rgba(20,26,22,.22)':'rgba(190,200,185,.12)';g.fillRect(Math.random()*w,Math.random()*h,2+i%5,2+i%3)}
      g.strokeStyle='rgba(16,22,18,.55)';g.lineWidth=3;for(let x=0;x<=w;x+=128){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=112){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
      for(let i=0;i<14;i++){g.fillStyle=['rgba(140,90,200,.2)','rgba(220,80,80,.18)','rgba(230,190,60,.18)','rgba(20,20,16,.28)'][i%4];g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,14+Math.random()*30,8+Math.random()*18,Math.random()*3,0,7);g.fill()}})}),0,.035,0);fl.rotation.x=-Math.PI/2;
    mesh(new THREE.PlaneGeometry(16,6),ML(0xffffff,{map:cv(640,240,(g,w,h)=>{g.fillStyle='#1e241e';g.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let k=-1;k<14;k++){g.fillStyle=['#5a4438','#64493a','#503c34'][(r+k+3)%3];g.fillRect(k*50+(r%2)*25+2,r*20+2,46,16)}for(let i=0;i<20;i++){g.fillStyle='rgba(10,20,10,.25)';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*30,10+Math.random()*40,0,0,7);g.fill()}})}),0,3,-4.28);
    const pipe=ML(0x7a8a84),joint=ML(0x4a5a54);
    CY(.14,.14,15,pipe,0,4.6,-4.05,scene,10).rotation.z=Math.PI/2;for(let x=-6;x<=6;x+=3)CY(.19,.19,.2,joint,x,4.6,-4.05,scene,10).rotation.z=Math.PI/2;
    for(const x of[-3.2,3.2]){CY(.11,.11,4.6,pipe,x,2.3,-4.08,scene,10);CY(.22,.22,.08,ML(0xc83a3a),x,1.9,-3.9,scene,12).rotation.x=Math.PI/2}
    for(const y of[1.5,2.8]){BX(3.2,.1,.5,ML(0x6a5a40),-5.4,y,-4.0);for(let i=0;i<6;i++){const x=-6.7+i*.52;CY(.18,.18,.5,ML([0x8a4ac8,0xd84a5a,0xe8c040,0x4ab0a0][(i+(y>2?1:0))%4],{transparent:true,opacity:.85}),x,y+.3,-4.0,scene,12);CY(.12,.12,.1,joint,x,y+.6,-4.0,scene,10)}}
    const poster=cv(192,240,(g,w,h)=>{g.fillStyle='#e8dcb8';g.fillRect(0,0,w,h);g.fillStyle='#8a1a1a';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('100% 국산',w/2,56);g.font='bold 26px sans-serif';g.fillStyle='#3a2a1a';g.fillText('천연 원료',w/2,100);g.beginPath();g.arc(w/2,166,44,0,7);g.strokeStyle='#8a1a1a';g.lineWidth=6;g.stroke();g.fillStyle='#8a1a1a';g.fillText('정품',w/2,176)});
    mesh(new THREE.PlaneGeometry(1.4,1.75),ML(0xffffff,{map:poster}),2.2,2.9,-4.26);
    const wood=ML(0x8a6a40),band=ML(0x5a4020),crate=(x,y,z,k)=>{BX(k,k,k,wood,x,y,z);BX(k+.04,k*.12,k+.04,band,x,y+k*.3,z);BX(k+.04,k*.12,k+.04,band,x,y-k*.3,z)};
    for(const s of[-1,1]){crate(s*6.9,.55,-3.4,1.1);crate(s*6.9,1.55,-3.5,.9);crate(s*6.8,.45,-2.1,.9);for(const z of[.2,1.7]){CY(.55,.55,1.25,ML(s<0?0x3a6a8a:0x8a5a3a),s*7,.63,z,scene,16);for(const y of[.3,.95])CY(.58,.58,.08,joint,s*7,y,z,scene,16)}
      for(let i=0;i<3;i++)BX(.8,.3,.55,ML(0xd8ccaa),s*6.6,.17+i*.3,3.6+(i%2)*.1)}
    for(let x=-7.6;x<7.8;x+=.8)BX(.4,.02,.22,ML((Math.round(x/.8))%2?0xe8c040:0x222222,{emissive:0x181000}),x,.05,-3.75);
    for(const x of[-2.6,2.6]){BX(.04,1.3,.04,joint,x,5.4,-1.4);CY(.12,.5,.35,ML(0x2a6a4a),x,4.7,-1.4,scene,14);mesh(new THREE.SphereGeometry(.16,10,8),MB(0xfff0b0),x,4.5,-1.4)}}
  /* 원료통 */
  const tanks=ING.map(g=>{const t=new THREE.Group();t.position.set(g.x,0,g.z);scene.add(t);
    CY(.62,.62,1.05,ML(g.c,{emissive:new THREE.Color(g.c).multiplyScalar(.18)}),0,.53,0,t);CY(.66,.66,.1,ML(0x2a3238),0,.25,0,t);CY(.66,.66,.1,ML(0x2a3238),0,.85,0,t);CY(.52,.52,.04,MB(g.c),0,1.08,0,t);
    const lb=label([g.n,g.t],g.c,2.2);lb.position.set(0,.55,.85);t.add(lb);
    const ring=mesh(new THREE.RingGeometry(.8,.95,28),MB(0xffffff,{side:THREE.DoubleSide,transparent:true,opacity:.9}),0,.06,0,t);ring.rotation.x=-Math.PI/2;
    const cloth=new THREE.Group();t.add(cloth);CY(.3,.82,1.35,ML(0x8a7a5a),0,.72,0,cloth,10);cloth.visible=false;
    return{g,t,ring,cloth,lb,covered:false}});
  /* 큰 솥 */
  const pot=new THREE.Group();pot.position.set(POT.x,0,POT.z);scene.add(pot);
  mesh(new THREE.CylinderGeometry(1.35,1.15,1.7,30,1,true),ML(0x8a9aa0,{side:THREE.DoubleSide,transparent:true,opacity:.55,depthWrite:false}),0,.95,0,pot);
  const rim=mesh(new THREE.TorusGeometry(1.36,.09,8,34),ML(0xc8d4d8),0,1.8,0,pot);rim.rotation.x=Math.PI/2;
  const liqM=ML(0x8ad0ff,{emissive:0x101010}),liq=CY(1.2,1.1,1,liqM,0,.2,0,pot);
  const jarM=ML(0x8ad0ff);
  /* 벨 · 배수 손잡이 */
  function post(p,c,lines){const g=new THREE.Group();g.position.set(p.x,0,p.z);scene.add(g);CY(.3,.42,.8,ML(0x4a3a2a),0,.4,0,g,12);const top=mesh(new THREE.SphereGeometry(.34,14,10),ML(c,{emissive:new THREE.Color(c).multiplyScalar(.25)}),0,1,0,g);const lb=label(lines,c,1.7);lb.position.set(0,.45,.75);g.add(lb);const ring=mesh(new THREE.RingGeometry(.6,.73,24),MB(0xffffff,{side:THREE.DoubleSide}),0,.06,0,g);ring.rotation.x=-Math.PI/2;return{g,top,ring,lb}}
  const bell=post(BELL,0xffd447,['🔔 완성','검수 부르기']),drain=post(DRAIN,0xff6a5a,['🚽 버리기','솥 비우기']);
  /* 사람 */
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o){try{return W3.person?W3.person(o):null}catch(e){return null}}
  const dummy=c=>{const g=new THREE.Group();BX(.7,1.1,.4,ML(c),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);return{g,fake:true}};
  const me=person({male,age:34,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'가짜 식품업자',noProp:true,outfit:{top:0xf0f4f0,bottom:0x2a3a34,shoe:0x101014,jacket:0xf8fcf8,tie:null,ribbon:null,skirt:false}})||dummy(0xe8eee8);
  scene.add(me.g);me.g.scale.multiplyScalar(1.4);
  const insp=person({male:true,age:52,skin:0xe8b890,outfit:{top:0x1a2a5a,bottom:0x14182a,shoe:0x101014,jacket:0x24387a,tie:0xc83a3a,ribbon:null,skirt:false}})||dummy(0x24387a);
  scene.add(insp.g);insp.g.visible=false;insp.g.scale.multiplyScalar(1.4);
  const eye=label(['👀','보는 중!'],0xff3a3a,1.6);eye.visible=false;scene.add(eye);
  const pose=(p,n,t)=>{if(!p.fake)try{W3.pose(p,n,t)}catch(e){}};
  const blobs=[],puffs=[];

  /* ---- 화면 ---- */
  const top=el('div','top',''),msg=el('div','msg',''),prompt=el('div','prompt',''),red=el('div','red','');
  const stick=el('div','stick','<i></i>'),kb=el('div','btn','K');

  /* ---- 상태 ---- */
  let state='ready',oi=0,n=[0,0,0,0,0,0],px=0,pz=1.9,face=0,tox=0,det=0,money=0,passed=0,fails=0,retry=0,clock=0,msgT=0,moving=false,throwT=0,flash=0,end=null,insT=0,insPhase='',looks=0,caught=false,done_=0,costs=[],hist=[];
  const order=()=>ORDERS[oi],say=(t,s)=>{msg.textContent=t;msgT=s||1.6};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  function hud(){
    const o=order(),r=score(o,n);
    const axes=AXES.map((a,k)=>{const T=o.T[k],ok=Math.abs(r.v[k]-T)<=1;return`<div>${a} ${ok?'✅':''}<div class="bar"><i style="width:${Math.min(100,r.v[k]/MAXV*100)}%;background:${ok?'#5ae07a':r.v[k]>T?'#ff6a5a':'#5aa8ff'}"></i><u style="left:${(T-1)/MAXV*100}%;width:${2/MAXV*100}%"></u></div></div>`}).join('');
    top.innerHTML=state==='inspect'
      ?`<div class="ttl"><span>🕵️ 검수관 방문 — <b>화학 통(⚗️)에 천을 덮어라</b></span><span>${tanks.filter(t=>t.g.chem&&n[ING.indexOf(t.g)]&&t.covered).length}/${ING.filter((g,i)=>g.chem&&n[i]).length}</span></div><div class="meta"><span>☠️ 유해 ${Math.round(tox)}%</span><span>🔍 적발 ${Math.round(det)}%</span><span>👀 볼 때는 멈춰!</span></div>`
      :`<div class="ttl"><span>${oi+1}/3 <b>${o.n}</b> · ${o.pay.toLocaleString()}만원</span><span>국자 <b>${r.tot}/${SCOOPS}</b></span></div><div class="axes">${axes}</div><div class="meta"><span style="color:${r.match>=75?'#8affa0':'#ffb84a'}">🎯 닮음 ${Math.round(r.match)}% (75↑)</span><span style="color:${r.cost<=30?'#8affa0':r.cost<=45?'#ffe27a':'#ff8a7a'}">💰 원가 ${r.cost}%</span><span>☠️ ${Math.round(tox+r.tox)}%</span><span>🔍 ${Math.round(det)}%</span></div>`;
  }
  function mixColor(){const r=score(order(),n),c=new THREE.Color(0x9ad8ff);if(r.tot){const mix=new THREE.Color(0xe8f0f0);const base=new THREE.Color(order().c);mix.lerp(base,clamp(r.v[1]/order().T[1],0,1));if(r.v[1]>order().T[1]+1)mix.lerp(new THREE.Color(0xff0030),.6);c.copy(mix)}liqM.color.copy(c)}
  function startOrder(i,again){oi=i;n=[0,0,0,0,0,0];state='mix';px=0;pz=1.9;insp.g.visible=false;eye.visible=false;tanks.forEach(t=>{t.covered=false;t.cloth.visible=false;t.lb.visible=true});bell.g.visible=drain.g.visible=true;mixColor();hud();say(again?'다시! 노란 칸에 맞춰 섞어라':`${order().n} 주문! 노란 칸에 맞춰 섞어라`,2.2)}

  /* 가까운 것 */
  function target(){
    let best=null,bd=1.5;const try_=(o,x,z)=>{const d=Math.hypot(px-x,pz-z);if(d<bd){bd=d;best=o}};
    tanks.forEach((t,i)=>try_({k:'tank',i},t.g.x,t.g.z));
    if(state==='mix'){try_({k:'bell'},BELL.x,BELL.z);try_({k:'drain'},DRAIN.x,DRAIN.z)}
    return best}
  function doK(){
    if(state!=='mix'&&state!=='inspect')return;const t=target();if(!t)return;
    if(state==='inspect'){
      if(t.k!=='tank')return;const tk=tanks[t.i];if(!tk.g.chem||!n[t.i]||tk.covered)return;
      if(insPhase==='look'){spot('천을 덮다가 들켰다!');return}
      tk.covered=true;tk.cloth.visible=true;tk.lb.visible=false;tone(240,.2,.1,'triangle',420);say('🧺 덮었다!',.9);hud();return}
    if(t.k==='tank'){
      if(n.reduce((a,b)=>a+b,0)>=SCOOPS){say('솥이 꽉 찼다! 🔔 완성 또는 🚽 버리기',1.6);tone(200,.2,.08,'square');return}
      n[t.i]++;throwT=.45;const g=ING[t.i],m=mesh(new THREE.SphereGeometry(.28,10,8),ML(g.c,{emissive:new THREE.Color(g.c).multiplyScalar(.3)}),g.x,1.4,g.z);
      blobs.push({m,u:0,x:g.x,z:g.z,c:g.c});tone(300+n.reduce((a,b)=>a+b,0)*45,.14,.08,'triangle',700);hud();return}
    if(t.k==='drain'){if(n.some(q=>q)){n=[0,0,0,0,0,0];mixColor();hud();say('🚽 쏴아— 솥을 비웠다',1.2);tone(300,.5,.1,'sawtooth',60)}return}
    const r=score(order(),n);
    if(r.tot<SCOOPS){say(`아직 ${SCOOPS-r.tot}국자 더! (맹물로 채워도 된다)`,1.8);tone(200,.2,.08,'square');return}
    tone(1320,.5,.12,'sine');tone(1760,.6,.1,'sine',0,.12);
    if(r.match<75)return reject(r);
    startInspect()}
  function reject(r){
    state='wait';fails++;retry++;tox+=r.tox*.5;const fine=Math.round(order().pay*.3);money-=fine;
    const bad=AXES.filter((a,k)=>r.each[k]<75).map(a=>a.split(' ')[1]);
    const again=retry<2;
    overlay(`<h2>📦 반품!</h2><p>"이게 무슨 ${order().n.split(' ').slice(1).join(' ')}야?"<br>닮음 <b>${Math.round(r.match)}%</b> — ${bad.join('·')||'전체'}이(가) 이상하다.<br>위약금 <b>-${fine}만원</b></p>`,again?'다시 섞기 (K)':oi<2?'다음 주문 (K)':'장부 보기 (K)',()=>{
      if(tox>=100)return finish('tox');if(again)return startOrder(oi,true);retry=0;hist.push('❌ '+order().n);oi<2?startOrder(oi+1):finish(passed?null:'broke')})}
  function startInspect(){
    const r=score(order(),n);tox+=r.tox;costs.push(r.cost);
    if(tox>=100)return finish('tox');
    state='inspect';insPhase='away';insT=2.6;looks=0;done_=0;caught=false;insp.g.visible=true;insp.g.position.set(4.6,0,-3.4);bell.g.visible=drain.g.visible=false;
    hud();say(r.chem?'🕵️ 검수관이다! ⚗️ 통에 달려가 K 로 덮어!':'🕵️ 검수관이다! …덮을 게 없네. 태연하게!',2.6);tone(180,.5,.12,'sawtooth',120)}
  function spot(why){if(caught)return;caught=true;det=Math.min(100,det+12);flash=.8;say('❗ '+why+' 적발 +12%',1.6);tone(880,.4,.14,'square',220);hud()}
  function endInspect(){
    state='wait';const open=ING.filter((g,i)=>g.chem&&n[i]&&!tanks[i].covered).length;det=Math.min(100,det+open*16);
    const o=order(),r=score(o,n),gain=Math.round(o.pay*(1-r.cost/100));money+=gain;passed++;retry=0;hist.push(`✅ ${o.n} — 닮음 ${Math.round(r.match)}% · 원가 ${r.cost}%`);
    eye.visible=false;tone(660,.14,.09,'triangle');tone(990,.35,.09,'triangle',0,.14);
    const dead=det>=100;
    overlay(`<h2>${open?'🤨 뭔가 눈치챈 듯…':'😎 감쪽같이 통과!'}</h2><div class="card">💰 이번 벌이 <b style="color:#ffd447">+${gain.toLocaleString()}만원</b> (원가 ${r.cost}%)<br>${open?`🧺 못 덮은 통 ${open}개 → 적발 +${open*16}%<br>`:''}☠️ 유해 누적 <b>${Math.round(tox)}%</b> · 🔍 적발 위험 <b>${Math.round(det)}%</b></div>`,dead?'🚨 …문 두드리는 소리 (K)':oi<2?'다음 주문 (K)':'장부 보기 (K)',()=>dead?finish('det'):oi<2?startOrder(oi+1):finish(null))}
  function finish(why){
    if(end)return;state='over';insp.g.visible=false;eye.visible=false;top.innerHTML='';
    const ok=!why,got=ok?Math.max(0,money):0,avg=costs.length?costs.reduce((a,b)=>a+b,0)/costs.length:100;
    const grade=!ok?'C':passed===3&&!fails&&avg<=32&&det<25&&tox<75?'S':passed===3&&det<60&&avg<=45?'A':'B';
    const sc=ok?Math.round(1000+got*.2+(100-tox)*2+(100-det)*2):why==='broke'?200:100;
    end={score:sc,grade,stats:{escaped:ok,net:got,passed,fails,toxicity:Math.round(clamp(tox,0,100)),detect:Math.round(det),reason:why||'goal'}};
    const [h,t]=why==='tox'?['🚑 집단 배탈','화학 원료를 너무 퍼부었다. 환자가 쏟아졌고 당신은 구속됐다.']:why==='det'?['🔍 가짜 들통','검수관이 샘플을 들고 갔다. 영업 정지, 창고는 봉인됐다.']:why==='broke'?['🧾 빚만 남았다','한 건도 납품하지 못했다.']:['💼 장부는 흑자','상자가 전국으로 팔려 나갔다. 윗선이 더 큰 공장을 맡기겠다고 한다.'];
    overlay(`<h2>${h}</h2><p>${t}</p><p>등급 <b style="font-size:32px;color:#ffd447">${grade}</b><br>검은돈 <b>+${got.toLocaleString()}만원</b></p>${hist.length?`<div class="card">${hist.join('<br>')}</div>`:''}<p style="color:#ff9ab0">📉 도덕성·평판 하락 · 🕳️ 음지 루트 심화</p><div class="card">🛡️ 너무 싼 식품은 의심하고, 원재료명·제조원을 확인하세요. 불량식품 신고 <b>1399</b></div>`,'돌아가기 (K)',()=>{cleanup();resolve(end)})}

  let ovOff=null;
  function overlay(html,label_,after){
    if(ovOff)ovOff();const o=el('div','ov',html),b=el('button','',label_,o);prompt.style.display='none';msg.textContent='';
    let armed=false;setTimeout(()=>armed=true,350);
    const go=()=>{ovOff();after()};b.onclick=go;
    const kk=e=>{if(e.code==='KeyK'||e.code==='Enter'){if(!e.repeat&&armed)go()}else if(!/^(Key[WASD]|Arrow)/.test(e.code))return;e.preventDefault();e.stopImmediatePropagation()};
    addEventListener('keydown',kk,true);ovOff=()=>{removeEventListener('keydown',kk,true);o.remove();ovOff=null}}

  const MAP={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'};
  const kd=e=>{if(wrap.querySelector('.ov'))return;const k=MAP[e.code];if(k){keys[k]=1;e.preventDefault()}else if(e.code==='KeyK'){e.preventDefault();if(!e.repeat)doK()}};
  const ku=e=>{const k=MAP[e.code];if(k)keys[k]=0},blur=()=>{for(const k in keys)keys[k]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.hypot(dx,dy)||1,k=Math.min(1,l/44);joy.x=dx/l*k;joy.y=dy/l*k;knob.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();doK()});

  function step(dt){
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.textContent=''}flash=Math.max(0,flash-dt);throwT=Math.max(0,throwT-dt);
    for(let i=blobs.length-1;i>=0;i--){const b=blobs[i];b.u+=dt*1.9;const u=Math.min(1,b.u);b.m.position.set(b.x+(POT.x-b.x)*u,1.4+(1.5-1.4)*u+Math.sin(u*Math.PI)*2.6,b.z+(POT.z-b.z)*u);
      if(u>=1){scene.remove(b.m);blobs.splice(i,1);mixColor();for(let k=0;k<7;k++){const m=mesh(new THREE.SphereGeometry(.09,6,5),MB(b.c),POT.x,1.6,POT.z);puffs.push({m,vx:(Math.random()-.5)*3,vy:2+Math.random()*3,vz:(Math.random()-.5)*3,l:.8})}tone(180,.2,.1,'sine',90)}}
    for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.l-=dt;p.vy-=10*dt;p.m.position.x+=p.vx*dt;p.m.position.y+=p.vy*dt;p.m.position.z+=p.vz*dt;if(p.l<=0){scene.remove(p.m);puffs.splice(i,1)}}
    moving=false;if(state!=='mix'&&state!=='inspect'||wrap.querySelector('.ov'))return;
    let ix=(keys.d-keys.a)+joy.x,iz=(keys.s-keys.w)+joy.y;const L=Math.hypot(ix,iz);if(L>1){ix/=L;iz/=L}
    if(L>.15){moving=true;px=clamp(px+ix*6.5*dt,-4,4);pz=clamp(pz+iz*6.5*dt,-2.6,4.6);face=Math.atan2(ix,iz);
      /* 통·솥은 통과하지 않는다 */
      for(const [x,z,r] of[...ING.map(g=>[g.x,g.z,.95]),[POT.x,POT.z,1.75],[BELL.x,BELL.z,.6],[DRAIN.x,DRAIN.z,.6]]){const d=Math.hypot(px-x,pz-z);if(d<r&&d>.001){px=x+(px-x)/d*r;pz=z+(pz-z)/d*r}}}
    if(state==='inspect'){
      insT-=dt;
      if(insPhase==='away'&&insT<=0){insPhase='warn';insT=.8;say('…어? 돌아본다!',.8);tone(520,.15,.1,'square')}
      else if(insPhase==='warn'&&insT<=0){insPhase='look';insT=1.3;caught=false}
      else if(insPhase==='look'){if(moving&&insT<1.1)spot('움직이다 딱 걸렸다!');if(insT<=0){looks++;insPhase='away';insT=1.8+Math.random()*1.4;
        const allCovered=ING.every((g,i)=>!g.chem||!n[i]||tanks[i].covered);if(looks>=3||(allCovered&&looks>=1))return endInspect()}}
      const gx=insPhase==='away'?4.6-Math.min(1,looks/3+.1)*2.4:insp.g.position.x;insp.g.position.x+=clamp(gx-insp.g.position.x,-2*dt,2*dt);insp.g.position.z=-3.4}
  }
  function draw(){
    me.g.position.set(px,0,pz);me.g.rotation.y=end?0:face;
    pose(me,end?(end.stats.escaped?'cheers':'flinch'):throwT>0?'shoot':moving?'run':'idle',clock);
    if(insp.g.visible){const look_=insPhase==='look'||insPhase==='warn';insp.g.rotation.y=insPhase==='look'?Math.atan2(px-insp.g.position.x,pz-insp.g.position.z):insPhase==='warn'?-.9:Math.PI;pose(insp,!look_?'walk':'idle',clock);
      eye.visible=insPhase==='look'||insPhase==='warn';eye.position.set(insp.g.position.x,3.3,insp.g.position.z);eye.scale.setScalar(insPhase==='look'?1.9+Math.sin(clock*14)*.15:1.2);eye.scale.y/=3}
    const tot=n.reduce((a,b)=>a+b,0)-blobs.length;liq.scale.y=Math.max(.05,tot/SCOOPS*1.45);liq.position.y=.15+liq.scale.y/2;liq.rotation.y=clock;
    const t=target();tanks.forEach((tk,i)=>{const hi=t&&t.k==='tank'&&t.i===i,need=state==='inspect'&&tk.g.chem&&n[i]&&!tk.covered;tk.ring.material.color.setHex(need?0xff3a3a:hi?0xffe65a:0x8aa090);tk.ring.scale.setScalar(need?1.1+Math.sin(clock*9)*.12:hi?1.15:1)});
    bell.ring.material.color.setHex(t&&t.k==='bell'?0xffe65a:0x8aa090);drain.ring.material.color.setHex(t&&t.k==='drain'?0xffe65a:0x8aa090);
    bell.top.scale.setScalar(state==='mix'&&tot>=SCOOPS?1.2+Math.sin(clock*8)*.15:1);
    red.style.opacity=flash>0?flash:state==='inspect'&&insPhase==='look'?.45:0;
    let pr='';if(!wrap.querySelector('.ov')){if(state==='mix')pr=!t?'원료통 앞에 가서 K':t.k==='tank'?`K — ${ING[t.i].n} 한 국자 던지기`:t.k==='bell'?'K — 완성! 검수 부르기':'K — 솥 비우기';
      else if(state==='inspect')pr=insPhase==='look'?'✋ 멈춰!':t&&t.k==='tank'&&ING[t.i].chem&&n[t.i]&&!tanks[t.i].covered?'K — 천 덮기':'빨간 고리 통으로!'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';
    renderer.render(scene,cam)}
  let raf=0,last=performance.now(),cleaned=false,vw=0,vh=0;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);ovOff&&ovOff();try{ac&&ac.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;clock+=dt;step(dt);if(cleaned)return;
    const w=wrap.clientWidth,h=wrap.clientHeight;
    if(w&&h&&(w!==vw||h!==vh)){vw=w;vh=h;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=44;const k=Math.max(1,.8/cam.aspect);cam.position.set(0,11.6*k,11.2*k+1);cam.lookAt(0,.3,.7);cam.updateProjectionMatrix()}
    draw();raf=requestAnimationFrame(frame)}
  window.__blendDbg={ING,ORDERS,score,doK,keys,step:dt=>{clock+=dt;step(dt)},draw,cleanup,go:(x,z)=>{px=x;pz=z},tanks,get n(){return n},get state(){return state},get phase(){return insPhase},get tox(){return tox},get det(){return det},get money(){return money},get oi(){return oi},get end(){return end}};
  mixColor();hud();top.innerHTML='';raf=requestAnimationFrame(frame);
  overlay(`<h2 class="howh">🧪 가짜 식품 공장</h2><p>윗선이 말한다. "진짜처럼만 보이면 돼. 싸게!"<br>10국자로 색과 맛을 맞춰 검수를 속여라.</p><p>W A S D 걷기 · K 국자 던지기 / 종 치기 / 화학 통 덮기<br>검수관이 돌아볼 때 움직이면 들킨다.</p>`,'시작하기 (K)',()=>startOrder(0));
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_blend={title:'레시피 블렌더',run};
})();
