/* ===== 🎤 래퍼 게임 — 막차 랩 배틀 (직업별 미니게임 · 래퍼 3→4단계) =====
 * 3D 1인칭. 지하철 막차 칸에서 내 손에 마이크를 쥐고 상대 래퍼와 마주 선다. 3라운드.
 *   ① 듣기 — 상대가 나를 디스한다.
 *   ② 라임 고르기 — 내 첫 줄과 끝소리가 맞는 받아치기를 두 번 고른다.
 *   ③ 랩 — 고른 가사가 흘러온다. 단어가 동그라미에 닿는 박자에 K.
 *   ④ 마이크 드롭 — 함성이 50%를 넘었으면 K를 꾹 눌렀다가 게이지가 가득할 때 놓는다.
 * 조작: K (랩·결정) · W S (가사 고르기) — 폰은 화면 누르기.
 * 점수: 승리 1000 + (함성−50)×8 + 최대 콤보×6 + 드롭(최대 150). 등급 S 1640 · A 1450 · B 1150 · C 그 밑 */
(function(){
const GRADES=[['S',1640],['A',1450],['B',1150],['C',0]];
const BPM=88,EIGHT=60/BPM/2,BAR=EIGHT*8,PERFECT=.09,GOOD=.19,LOOK=1.9;
const PAT={1:[0],2:[0,4],3:[0,2,4],4:[0,2,4,6],5:[0,2,3,4,6],6:[0,1,2,4,5,6]};
/* 라운드: 상대 두 줄 · 받아치기 두 번 [내 첫 줄, 맞는 줄, 틀린 줄, 틀린 줄, 라임] */
const ROUNDS=[
  {dmg:16,rival:['어디서 굴러온 신인이 마이크를 잡아?','네 목소린 안내 방송보다 작아'],picks:[
    ['좁은 지하철도 내가 서면 무대','너는 박수 대신 하품만 두배','너는 그냥 집에 가서 잠이나 자','나는 오늘 기분이 정말 좋아','무대 · 두배'],
    ['신인이라 얕봤다면 그건 네 착각','내 플로우는 네 심장을 두드려 팍팍','나는 내일 아침 일찍 일어날래','랩이라는 것은 참으로 어려워','착각 · 팍팍']]},
  {dmg:18,rival:['네 가사는 어디서 베껴 온 복사본','나는 진짜 원조, 너는 그냥 견본품'],picks:[
    ['복사라니 이건 내가 밤새 쓴 일기','베껴 가도 너는 절대 못 할 읽기','나는 떡볶이를 정말 좋아하는 사람','너는 조금 더 노력하면 좋겠어','일기 · 읽기'],
    ['원조 타령 하기엔 네 박자가 휘청','그 실력에 원조라니 듣는 내가 기겁','원조는 역시 족발이 제일 맛있지','내 박자는 오늘도 아주 튼튼해','휘청 · 기겁']]},
  {dmg:20,rival:['다음 역에서 내려, 여긴 네 자리 아냐','종점까지 가 봤자 네 팬은 하나 없잖아'],picks:[
    ['팬이 없다고? 창밖을 봐 저 불빛','내 이름을 새긴 듯이 번쩍이는 눈빛','창밖에는 지금 비가 오는 것 같아','다음 역에서 나는 갈아타야 해','불빛 · 눈빛'],
    ['종점이 끝이라 믿는 건 너의 한계','나는 거기서 시작해 새벽 여는 단계','종점에는 편의점이 하나쯤 있어','너도 집에 조심해서 잘 들어가','한계 · 단계']]}];
const CSS=`#mgRap{position:absolute;inset:0;background:#05030a;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff;word-break:keep-all}
#mgRap canvas.w3{position:absolute;inset:0;width:100%;height:100%;display:block}#mgRap canvas.hd{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#mgRap .msg{position:absolute;left:0;right:0;top:17%;text-align:center;font-size:28px;text-shadow:0 3px 12px #000,0 0 18px rgba(0,0,0,.8);pointer-events:none;opacity:0;transition:opacity .25s;padding:0 16px}#mgRap .msg.on{opacity:1}
#mgRap .pick{position:absolute;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));width:min(580px,94%);display:none;flex-direction:column;gap:7px;z-index:4;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgRap .pick .lead{background:rgba(20,12,34,.94);border:2px solid #ff4aa0;border-radius:12px;padding:10px 14px;font-weight:800;font-size:16px;line-height:1.5}#mgRap .pick .lead small{display:block;color:#ff9ac8;font-size:12px}#mgRap .pick .lead b{color:#ffd447}
#mgRap .pick button{font:inherit;font-weight:800;font-size:15px;line-height:1.45;text-align:left;color:#fff;background:rgba(14,10,28,.92);border:2px solid #4a3a6a;border-radius:11px;padding:11px 14px;cursor:pointer}#mgRap .pick button.sel{border-color:#ffd447;background:rgba(54,36,70,.96)}
#mgRap .ov{position:absolute;inset:0;background:rgba(8,4,16,.84);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:22px 16px 40px;overflow:auto;box-sizing:border-box;z-index:5;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgRap .ov>*{margin:0;width:100%;max-width:500px;box-sizing:border-box}#mgRap .ov>:first-child{margin-top:auto}#mgRap .ov>:last-child{margin-bottom:auto}
#mgRap .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400;font-size:35px;color:#ffd447}#mgRap .ov p{font-size:16px;line-height:1.75}
#mgRap .ov .card{text-align:left;background:rgba(22,14,40,.92);border:1px solid #5a3a7a;border-radius:12px;padding:12px 16px;font-size:15px;line-height:1.9}#mgRap .ov .card b{color:#ffd447}
#mgRap .ov button{font:800 20px 'Noto Sans KR','Malgun Gothic',sans-serif;max-width:300px;padding:13px;border:0;border-radius:12px;background:linear-gradient(90deg,#ff2a8a,#ff9a2a);color:#fff;cursor:pointer}
#mgRap .hold{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(22px,env(safe-area-inset-bottom));width:104px;height:104px;border-radius:50%;background:rgba(255,42,138,.4);border:3px solid #ff4aa0;display:none;align-items:center;justify-content:center;font-size:24px;z-index:2}
@media (pointer:coarse){#mgRap .hold{display:flex}}`;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgRapCss')){const s=document.createElement('style');s.id='mgRapCss';s.textContent=CSS;document.head.appendChild(s)}
  if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgRap';root.appendChild(wrap);
  const el=(tag,cls,html)=>{const d=document.createElement(tag);d.className=cls;if(html!=null)d.innerHTML=html;wrap.appendChild(d);return d};

  /* ---- 소리: 붐뱁 비트 · 목소리 · 함성 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function tone(f,d,v,type,slide){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
  function noise(d,v,fq,type,atk){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=fq;const g=a.createGain();if(atk){g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+atk)}else g.gain.value=v;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  const BASS=[55,55,65,49];
  function beat(n){const s=((n%8)+8)%8,bar=Math.floor(n/8),root_=BASS[((bar%4)+4)%4];
    if(s===0||s===5)tone(140,.24,.34,'sine',42);if(s===0)tone(root_,.55,.14,'triangle');if(s===3)tone(root_*1.5,.24,.08,'triangle');
    if(s===2||s===6){noise(.17,.2,1900);tone(190,.09,.07,'triangle',110)}noise(.035,s%2?.035:.055,8000,'highpass')}
  /* 목소리: 모음 비슷한 울림 */
  function voice(f,len,v){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain(),b=a.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.86,t+len);b.type='bandpass';b.Q.value=4;b.frequency.setValueAtTime(rnd(600,1100),t);b.frequency.exponentialRampToValueAtTime(rnd(350,700),t+len);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v||.34,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(b);b.connect(g);g.connect(a.destination);o.start(t);o.stop(t+len+.02)}
  const cheer=v=>{noise(1.4,.22*(v||1),1100,'bandpass',.35);noise(1,.1*(v||1),2600,'bandpass',.2)};

  /* ---- 3D 막차 칸 ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.domElement.className='w3';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x07050f);scene.fog=new THREE.Fog(0x07050f,9,22);
  const cam=new THREE.PerspectiveCamera(58,1,.1,60);scene.add(cam);
  scene.add(new THREE.HemisphereLight(0xa8b0e8,0x2a2030,.66));
  const ML=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{})),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const ADD=(c,op)=>MB(c,{transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false});
  const mesh=(geo,mt,par,x,y,z)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x||0,y||0,z||0);(par||scene).add(m);return m};
  const BX=(par,w,h,d,mt,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),mt,par,x,y,z);
  function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
  BX(null,8,.2,20,ML(0x2e3038),0,-.1,-3);for(const x of[-.9,.9])BX(null,.07,.02,20,MB(0xe8c030),x,.02,-3);
  const straps=[],streaks=[],lamps=[];
  for(const s of[-1,1]){
    BX(null,.2,1.5,20,ML(0x3a3e50),s*3.9,.75,-3);BX(null,.2,1.3,20,ML(0x2a2c3a),s*3.9,4,-3);
    BX(null,.05,1.9,20,MB(0x0c1026),s*3.99,2.4,-3);
    for(let z=-12;z<=6;z+=3)BX(null,.24,1.9,.3,ML(0x4a5064),s*3.86,2.4,z);
    BX(null,.9,.3,17,ML(0x2c3468),s*3.35,.85,-3);BX(null,.25,.8,17,ML(0x1e2450),s*3.72,1.35,-3);
    for(let i=0;i<16;i++){const m=mesh(new THREE.BoxGeometry(.02,.07,rnd(.6,2.2)),MB([0xffd070,0xff8a5a,0x7ad8ff,0xffffff][i%4]),null,s*3.95,rnd(1.6,3.2),rnd(-13,6));streaks.push({m,sp:rnd(9,20)})}
    BX(null,.07,.07,18,ML(0xc8ccd8),s*1.7,4.1,-3);
    for(let z=-11;z<=2;z+=1.6){const g=new THREE.Group();g.position.set(s*1.7,4.1,z);scene.add(g);BX(g,.03,.45,.03,ML(0x8a8e9a),0,-.22,0);mesh(new THREE.TorusGeometry(.15,.03,6,12),ML(0xe8e4d0),g,0,-.58,0).rotation.y=Math.PI/2;straps.push({g,ph:z+s})}
  }
  BX(null,8,.2,20,ML(0x1a1c26),0,4.75,-3);for(let z=-11;z<=3;z+=3.5)lamps.push(BX(null,.7,.06,2,MB(0xd8e8e0),0,4.62,z));
  for(const z of[-6,-10])for(const x of[-2.2,2.2])mesh(new THREE.CylinderGeometry(.06,.06,4.7,8),ML(0xd8dce4),null,x,2.35,z);
  BX(null,8,5,.2,ML(0x343848),0,2.4,-12.5);BX(null,2.4,3.4,.1,MB(0x10142c),0,1.9,-12.35);BX(null,.08,3.4,.1,ML(0x8a90a0),0,1.9,-12.25);
  mesh(new THREE.PlaneGeometry(3.6,.66),MB(0xffffff,{map:ctex(512,94,(g,w,h)=>{g.fillStyle='#08060e';g.fillRect(0,0,w,h);g.font="900 46px 'Do Hyeon','Noto Sans KR',sans-serif";g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff2a8a';g.shadowBlur=18;g.fillStyle='#ffd0ea';g.fillText('막차 · LAST CYPHER',w/2,h/2+2)})}),null,0,4.05,-12.2);
  const glow1=new THREE.PointLight(0xff2a8a,1,13);glow1.position.set(-3,3.6,-2);scene.add(glow1);const glow2=new THREE.PointLight(0x2ad8ff,1,13);glow2.position.set(3,3.6,-2);scene.add(glow2);
  const spotL=new THREE.PointLight(0xffe0b0,.8,8);spotL.position.set(0,3.8,.6);scene.add(spotL);

  /* 광고판 · 바닥 타일과 쓰레기 · 선반 가방 · 노선도 · 비상문 표시 */
  {const ad=(bg,fg,t,sub)=>ctex(320,96,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font="900 40px 'Do Hyeon','Noto Sans KR',sans-serif";g.fillText(t,w/2,38);g.font="20px 'Noto Sans KR',sans-serif";g.fillText(sub,w/2,74);g.strokeStyle=fg;g.lineWidth=3;g.strokeRect(6,6,w-12,h-12)});
    const ADS=[ad('#e8e0c8','#2a2a3a','꿀잠 베개','오늘 밤은 푹'),ad('#c83a6a','#ffffff','인생 라디오','막차와 함께'),ad('#1a6a7a','#dffaff','영어 한 달','마을 학원'),ad('#e8b830','#2a1a0e','야식 치킨','새벽 2시까지')].map(map=>MB(0xb8b8c4,{map}));
    for(const s of[-1,1])for(let i=0,z=-10.5;z<=1.5;z+=3,i++){const m=mesh(new THREE.PlaneGeometry(2.4,.72),ADS[(i+(s>0?2:0))%4],null,s*3.76,3.72,z);m.rotation.y=-s*Math.PI/2}
    const tile=ctex(256,640,(g,w,h)=>{for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){g.fillStyle=((x+y)/32)%2?'#2a2c36':'#33363f';g.fillRect(x,y,32,32)}for(let i=0;i<500;i++){g.fillStyle=i%3?'rgba(255,255,255,.12)':'rgba(0,0,0,.3)';g.fillRect((i*137.5)%w,(i*71.3)%h,3,3)}});
    const f=mesh(new THREE.PlaneGeometry(8,20),new THREE.MeshLambertMaterial({map:tile}),null,0,.005,-3);f.rotation.x=-Math.PI/2;
    for(const x of[-.9,.9])BX(null,.07,.02,20,MB(0xe8c030),x,.03,-3);
    for(let i=0;i<14;i++){const p=mesh(new THREE.PlaneGeometry(.24,.32),ML([0xd8d4c8,0xe8c030,0xc86a7a][i%3]),null,((i*1.37)%2.8)-1.4,.022,-10+(i*2.11)%12);p.rotation.x=-Math.PI/2;p.rotation.z=i*1.7}
    for(const [x,z] of[[-.55,-5.2],[.7,-8.4],[-.65,1.2]])mesh(new THREE.CylinderGeometry(.09,.09,.26,10),ML(0xc83a3a),null,x,.14,z);
    for(const s of[-1,1]){BX(null,.5,.06,14,ML(0x8a90a0),s*3.62,3.1,-4);for(let i=0;i<5;i++)BX(null,.38,.34+(i%2)*.14,.6,ML([0x8a3a4a,0x2a5a6a,0x6a5a2a,0x3a3a5a,0x2a6a3a][(i+(s>0?1:0))%5]),s*3.6,3.32+(i%2)*.07,-10+i*2.7)}
    const map=ctex(512,64,(g,w,h)=>{g.fillStyle='#f0ece0';g.fillRect(0,0,w,h);g.strokeStyle='#2a9a5a';g.lineWidth=7;g.beginPath();g.moveTo(20,32);g.lineTo(w-20,32);g.stroke();for(let i=0;i<11;i++){g.fillStyle=i===7?'#e0403a':'#fff';g.beginPath();g.arc(30+i*45,32,8,0,7);g.fill();g.lineWidth=3;g.stroke()}});
    mesh(new THREE.PlaneGeometry(4.4,.55),MB(0xb8b8c4,{map}),null,0,3.9,-12.3);
    for(const x of[-2.5,2.5]){BX(null,1.7,3.3,.08,ML(0x454a5e),x,1.75,-12.35);BX(null,1.1,1.2,.05,MB(0x10142c),x,2.5,-12.3);BX(null,.5,.2,.05,MB(0x4adf7a),x,3.65,-12.3)}}

  /* ---- 사람 ---- */
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  function person(o,h){let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(g,.7,1.1,.4,ML(o.outfit.top),0,1.1,0);BX(g,.55,.55,.55,ML(o.skin),0,1.95,0);p={g,arms:[],head:null,fake:true}}
    const top=new THREE.Box3().setFromObject(p.g).max.y||2.3;p.g.scale.multiplyScalar(h/top);p.h=h;scene.add(p.g);return p}
  const rival=person({male:true,costume:'래퍼',noProp:true,swap:{[0xd8302a]:0x2ad8ff},age:27,skin:0xeab88f,hair:0x111111,outfit:{top:0x2ad8ff,jacket:0x15151c,bottom:0x24262e,shoe:0xf4f4f6,tie:null,ribbon:null,skirt:false}},2.75);
  rival.g.position.set(0,0,-.9);
  /* 상대의 목걸이·마이크 */
  const deco=new THREE.Group();scene.add(deco);deco.position.copy(rival.g.position);
  mesh(new THREE.TorusGeometry(.26,.035,6,18),ML(0xe8c030,{emissive:0x504008}),deco,0,1.83,.2).rotation.x=1.9;
  const rMic=new THREE.Group();deco.add(rMic);mesh(new THREE.SphereGeometry(.12,10,8),ML(0x303038),rMic,0,.14,0);mesh(new THREE.CylinderGeometry(.045,.055,.32,8),ML(0x18181e),rMic,0,-.08,0);
  const crowd=[];for(let i=0;i<14;i++){const s=i%2?1:-1,k=i>>1;const p=person({male:i%3!==0,age:19+(i*3)%11,skin:[0xffdcc0,0xf6cfa8,0xeab88f,0xc89870][i%4],hair:[0x2a1d14,0x1a1a1a,0x5a3a1a,0x8a6a3a,0xcfa23a][i%5],outfit:{top:[0x5a2a4a,0x2a4a5a,0x6a5a2a,0x4a2a6a,0x2a4a7a,0x6a3a2a,0x2a6a6a][i%7],jacket:i%4===0?0x2a2a4a:null,bottom:0x20232c,shoe:0xf4f4f6,tie:null,ribbon:null,skirt:false}},2.25+(i%3)*.12);
    p.x=s*(2.75-(k%2)*.35);p.z=.2-k*1.45;p.g.position.set(p.x,0,p.z);p.g.rotation.y=-s*(Math.PI/2-.35);p.ph=i*.83;p.rank=(i*5)%14;
    p.phone=BX(null,.16,.28,.03,MB(0xbfe4ff),0,-9,0);crowd.push(p)}

  /* ---- 내 손: 마이크 ---- */
  const skinC=look&&look.skin?look.skin:0xffdcc0;
  const handR=new THREE.Group(),handL=new THREE.Group();handR.scale.setScalar(.72);handL.scale.setScalar(.72);cam.add(handR,handL);
  const myMic=new THREE.Group();handR.add(myMic);
  mesh(new THREE.SphereGeometry(.092,14,10),ML(0xc8ccd8,{emissive:0x303848}),myMic,0,.25,0);mesh(new THREE.TorusGeometry(.078,.014,6,16),ML(0xd8aa40,{emissive:0x5a3c08}),myMic,0,.18,0).rotation.x=Math.PI/2;
  mesh(new THREE.CylinderGeometry(.047,.034,.36,10),ML(0x14141a),myMic,0,0,0);
  const fist=(par,flip,open)=>{const s=ML(skinC),sl=ML(0x15151c);BX(par,.15,.14,.13,s,0,-.04,0);for(let i=0;i<4;i++)if(open)BX(par,.033,.15,.05,s,-.055+i*.037,.09,.02);else BX(par,.165,.032,.05,s,0,.01-i*.036,.07);BX(par,.055,.1,.06,s,-flip*.085,.03,.02);const a=BX(par,.17,.62,.17,sl,flip*.1,-.4,.12);a.rotation.z=flip*.3;a.rotation.x=-.35;BX(par,.19,.07,.19,ML(0xff2a8a),flip*.03,-.13,.04).rotation.z=flip*.3};
  fist(handR,1);fist(handL,-1,true);
  const sparks=[];
  function spark(x,y,z,n,col,spd){for(let i=0;i<n;i++){const m=mesh(new THREE.SphereGeometry(rnd(.02,.055),6,5),ADD(col,.9),null,x,y,z);sparks.push({m,v:new THREE.Vector3(rnd(-1,1),rnd(-.2,1.5),rnd(-1,1)).multiplyScalar(spd||1.7),t:0,life:rnd(.5,1.1)})}}

  /* ---- 겹층 ---- */
  const hd=el('canvas','hd'),g=hd.getContext('2d');
  const msgE=el('div','msg'),pickE=el('div','pick');el('div','hold','랩!');
  let W=800,H=600,dpr=1,msgT=0;
  function resize(){W=wrap.clientWidth||innerWidth;H=wrap.clientHeight||innerHeight;dpr=Math.min(2,window.devicePixelRatio||1);hd.width=W*dpr;hd.height=H*dpr;renderer.setSize(W,H,false);cam.aspect=W/H;cam.fov=cam.aspect<1?74:58;cam.updateProjectionMatrix()}
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  const say=(t,s,col)=>{msgE.textContent=t;msgE.style.color=col||'#fff';msgE.classList.add('on');msgT=s||1.6};

  /* ---- 상태 ---- */
  let state='ready',phase='intro',hype=50,clock=0,T=0,time=0,round=0,pickI=0,chosen=[],opts=[],sel=0,notes=[],lines=[],songT=0,eight=-99,combo=0,maxCombo=0,perfect=0,rhymes=0,held=false,holdT=0,power=0,drop=0,dropped=null,finT=0,end=null,shake=0,flash=0,swing=0,judge=null,pending=null,phaseT=0,rl=-1,voices=[];

  /* ---- 입력 ---- */
  const isK=c=>c==='KeyK'||c==='Space'||c==='Enter';
  function press(){if(state!=='play')return;held=true;
    if(phase==='rap')hit();else if(phase==='drop')holdT=0;else if(phase==='listen'&&phaseT>.6){pending=null;voices=[];startPick()}}
  function release(){if(!held)return;held=false;if(state==='play'&&phase==='drop'&&holdT>0){if(power<.15){holdT=0;say('조금 더 눌러!',.9)}else micDrop()}}
  const kd=e=>{if(wrap.querySelector('.ov'))return;const c=e.code;
    if(phase==='pick'&&opts.length){if(c==='KeyW'||c==='ArrowUp')mark(sel-1);else if(c==='KeyS'||c==='ArrowDown')mark(sel+1);else if(isK(c)){if(!e.repeat)choose(sel)}else return}
    else if(isK(c)){if(!e.repeat)press()}else return;
    e.preventDefault();e.stopPropagation()};
  const ku=e=>{if(isK(e.code))release()};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);
  wrap.addEventListener('pointerdown',e=>{if(e.target.closest('.ov,.pick'))return;if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();press()});
  addEventListener('pointerup',release,true);addEventListener('pointercancel',release,true);

  /* ---- 진행 ---- */
  function startListen(){phase='listen';phaseT=0;rl=-1;chosen=[];pickI=0;notes=[];combo=0;say(`ROUND ${round+1} · 상대의 벌스`,1.8,'#2ad8ff');hype=clamp(hype-ROUNDS[round].dmg,0,100);pending={t:.9+BAR*2+1.2,fn:startPick};if(hype<=0)lose()}
  function mark(i){sel=(i+opts.length)%opts.length;opts.forEach((o,k)=>o.b.classList.toggle('sel',k===sel))}
  function startPick(){phase='pick';phaseT=0;const p=ROUNDS[round].picks[pickI];
    pickE.style.display='flex';pickE.innerHTML=`<div class="lead"><small>받아치기 ${pickI+1}/2 · 내 첫 줄과 끝소리가 맞는 줄은?</small>${p[0].replace(/(\S+)$/,'<b>$1</b>')}</div>`;
    opts=shuffle([1,2,3]).map((j,k)=>{const b=document.createElement('button');b.textContent=p[j];b.onclick=()=>choose(k);pickE.appendChild(b);return{b,right:j===1,s:p[j]}});mark(0)}
  function choose(k){if(phase!=='pick'||state!=='play'||!opts[k])return;const o=opts[k],p=ROUNDS[round].picks[pickI];opts=[];pickE.style.display='none';
    chosen.push({lead:p[0],line:o.s,ok:o.right});
    if(o.right){rhymes++;hype=clamp(hype+4,0,100);say(`🔥 라임 적중! ${p[4]}`,1.3,'#ffd447');tone(660,.14,.09,'triangle');tone(990,.3,.09,'triangle')}
    else{say(`라임이 안 맞았다… (${p[4]})`,1.6,'#ff9a8a');tone(180,.35,.12,'sawtooth',90)}
    pickI++;phase='wait';pending={t:o.right?1.1:1.7,fn:()=>pickI<2?startPick():startRap()}}
  function startRap(){phase='rap';phaseT=0;notes=[];lines=[];let bar=0;
    for(const c of chosen)for(const [text,ok] of[[c.lead,true],[c.line,c.ok]]){const w=text.split(' '),pat=PAT[w.length]||PAT[6],ln={w,notes:[]};lines.push(ln);
      w.forEach((word,i)=>{const n={t:bar*BAR+pat[Math.min(i,pat.length-1)]*EIGHT,word,last:i===w.length-1,ok,line:bar,done:null,i};notes.push(n);ln.notes.push(n)});bar++}
    songT=-BAR*1.25;eight=Math.floor(songT/EIGHT);combo=0;say('네 차례다! 박자에 K',1.8,'#ff4aa0')}
  const judged=(txt_,col)=>{judge={txt:txt_,col,t:0}};
  function hit(){const n=notes.find(n=>!n.done&&Math.abs(n.t-songT)<GOOD);
    if(!n){if(songT>-.3){combo=0;hype=clamp(hype-.5,0,100);judged('꼬였다','#ff9a8a');noise(.08,.1,500)}return}
    const pf=Math.abs(n.t-songT)<PERFECT,mul=(n.ok?1:.45)*(n.last?1.4:1);
    n.done=pf?'p':'g';combo++;maxCombo=Math.max(maxCombo,combo);if(pf)perfect++;
    hype=clamp(hype+(pf?1.2:.8)*mul,0,100);swing=1;shake=Math.max(shake,n.last?.3:.08);
    voice(120+((n.i*37+n.line*19)%5)*16+(n.last?40:0),n.last?.34:.19);
    judged(pf?(n.last?'RHYME!':'완벽'):'좋아',pf?'#ffd447':'#7ad8ff');
    spark(rnd(-.5,.5),2.1,.4,n.last?14:4,n.last?0xffd447:0xff4aa0,n.last?2.6:1.2);if(n.last&&n.ok){cheer(.7);flash=-.25}}
  function endRound(){round++;
    if(round<ROUNDS.length){phase='wait';say(hype>=60?'객차가 들썩인다!':hype>=40?'팽팽하다!':'분위기가 밀린다…',1.8,hype>=50?'#ffd447':'#ff9a8a');if(hype>=55)cheer();pending={t:2.2,fn:startListen};return}
    if(hype>=50){phase='drop';phaseT=0;holdT=0;power=0;held=false;say('🎤 승부는 났다. K 꾹 → 가득할 때 놓기!',3.2,'#ffd447');cheer(1.2)}
    else lose()}
  function lose(){if(state!=='play')return;state='lost';phase='end';pending=null;pickE.style.display='none';finT=2.6;say('“다음 역에서 내려라, 신인.”',2.4,'#ff7a6a');tone(150,1,.2,'sawtooth',50)}
  function micDrop(){drop=Math.round(power*150);state='won';phase='end';finT=3.8;say(power>.85?'💥 완벽한 MIC DROP!':'💥 MIC DROP!',3,'#ffd447');
    myMic.updateMatrixWorld(true);dropped=myMic.clone();scene.add(dropped);myMic.getWorldPosition(dropped.position);dropped.scale.setScalar(.9);dropped.userData.vy=1.4;myMic.visible=false;cheer(2);tone(90,.6,.4,'sine',30);shake=.9;flash=-1}

  function finish(ok){if(end)return;state='over';
    const sc=ok?Math.round(1000+(hype-50)*8+maxCombo*6+drop):Math.round(100+hype*6+rhymes*30),gr=GRADES.find(x=>sc>=x[1])[0];
    end={score:sc,grade:gr,stats:{win:ok,escaped:ok,hype:Math.round(hype),maxCombo,perfect,rhymes,time:Math.round(time)}};
    overlay(`<h2>${ok?'👑 막차의 주인공':'🚇 오늘은 여기까지'}</h2><p>${ok?'객차 안이 내 이름으로 가득 찼다. 상대도 고개를 끄덕이며 손을 내밀었다.':'함성이 상대 쪽으로 넘어갔다. 가사를 다듬어 다음 막차를 노리자.'}</p><p>등급 <b style="font-size:34px;color:#ffd447">${gr}</b> · ${sc}점<br>함성 ${end.stats.hype}% · 라임 ${rhymes}/6 · 완벽 ${perfect} · 최대 콤보 ${maxCombo}</p>`,'▶ 결과 받기',done)}
  function overlay(html,btn,cb){const o=el('div','ov',html+`<button>${btn}</button>`);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(isK(e.code)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  let raf=0,last=performance.now(),cleaned=false;
  function done(){cleanup();resolve(end)}
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('pointerup',release,true);removeEventListener('pointercancel',release,true);ro.disconnect();try{AC&&AC.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    if(msgT>0){msgT-=dt;if(msgT<=0)msgE.classList.remove('on')}
    if(state==='play'){time+=dt;phaseT+=dt;
      if(pending){pending.t-=dt;if(pending.t<=0){const f=pending.fn;pending=null;f()}}}
    /* 비트: 랩 중에는 가사 시계에 맞춘다 */
    if(state!=='ready'&&state!=='over'){
      if(phase==='rap'){songT+=dt;T=songT}else T+=dt;
      const n=Math.floor(T/EIGHT);if(n!==eight){eight=n;if(state!=='lost')beat(n);
        if(phase==='rap'&&songT<0&&n%2===0&&n>=-8)say(String(-n/2),.5)}}
    for(let i=voices.length-1;i>=0;i--){const v=voices[i];v.t-=dt;if(v.t<=0){voice(v.f,.2,.22);voices.splice(i,1)}}
    if(state==='play'&&phase==='listen'){const i=Math.floor((phaseT-.9)/BAR);
      if(i>=0&&i<2&&i!==rl){rl=i;say('“'+ROUNDS[round].rival[i]+'”',BAR,'#9ae8ff');for(let k=0;k<5;k++)voices.push({t:k*.26,f:92+(k%3)*11})}}
    if(state==='play'&&phase==='rap'){
      for(const n of notes)if(!n.done&&songT-n.t>GOOD){n.done='m';combo=0;hype=clamp(hype-.8,0,100);judged('놓쳤다','#ff7a6a');if(hype<=0){lose();break}}
      if(state==='play'&&songT>lines.length*BAR+.3)endRound()}
    if(state==='play'&&phase==='drop'&&held){holdT+=dt;power=(1-Math.cos(holdT*3.4))/2}
    if(state==='won'||state==='lost'){finT-=dt;if(finT<=0&&!end)finish(state==='won')}
  }
  function scenery(dt){
    clock+=dt;const playing=state!=='ready';const bt=((T/(EIGHT*2))%1+1)%1,kick=playing?Math.pow(1-bt,3):0;
    const won=state==='won'||(state==='over'&&end&&end.stats.win);
    const lost=state==='lost'||(state==='over'&&end&&!end.stats.win);
    shake=Math.max(0,shake-dt*1.6);swing=Math.max(0,swing-dt*3.5);flash=flash<0?Math.min(0,flash+dt*1.3):0;
    for(const s of streaks){s.m.position.z+=s.sp*dt;if(s.m.position.z>7)s.m.position.z=-13}
    straps.forEach(s=>s.g.rotation.z=Math.sin(clock*1.9+s.ph*.3)*.13);
    const rapping=phase==='listen'&&state==='play';
    glow1.intensity=.7+kick*(.6+hype/120);glow2.intensity=.7+(1-kick)*.25+(won?1:0);
    lamps.forEach((l,i)=>l.material.color.setHex(won&&Math.floor(clock*8+i)%2?[0xff6ab0,0x6ae0ff,0xffe070][(i+Math.floor(clock*3))%3]:kick>.5?0xf4fff8:0xc0d0c8));
    /* 상대 */
    if(!rival.fake){try{W3.pose(rival,'idle',clock)}catch(e){}}
    const ra=rival.arms||[];const bounce=playing?Math.abs(Math.sin(T/(EIGHT*2)*Math.PI))*.06:0;
    rival.g.position.y=rapping?bounce*1.8:bounce*.5;rival.g.position.z=-.9+(rapping?.35:0)-(won?.5:0);rival.g.rotation.x=won?.14:0;
    if(ra[0]){ra[0].rotation.x=won?-.1:-1.6+(rapping?Math.sin(clock*9)*.1:0);ra[0].rotation.z=won?0:.4}
    if(ra[1]){ra[1].rotation.x=rapping?-1.2+Math.sin(clock*7)*.6:lost?-2.7:0;ra[1].rotation.z=rapping?.15+Math.sin(clock*5)*.2:0}
    deco.position.set(0,rival.g.position.y,rival.g.position.z);rMic.position.set(won?-.45:-.14,won?1.15:1.84,won?.2:.6);rMic.rotation.x=won?0:.7;
    /* 승객 */
    const nUp=Math.round(clamp((hype-30)/55,0,1)*crowd.length);
    crowd.forEach(p=>{const up=won||playing&&p.rank<nUp;const j=Math.abs(Math.sin(T/(EIGHT*2)*Math.PI+p.ph*.15));
      p.g.position.y=up?j*(won?.34:.16):-.34+j*.02;
      if(!p.fake){try{W3.pose(p,'idle',clock+p.ph)}catch(e){}}
      if(p.arms&&p.arms[0]){const a=up?-2.6-j*.4:-.5;p.arms[0].rotation.x=p.rank%3===0?a:up?-.8:-.5;p.arms[1].rotation.x=a}
      const film=up&&p.rank%3===1;p.phone.visible=film;if(film){const s=Math.sign(p.x);p.phone.position.set(p.x-s*.55,p.g.position.y+p.h*.93,p.z+.15);p.phone.rotation.y=-s*1.2}});
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.t+=dt;q.m.position.addScaledVector(q.v,dt);q.v.y-=dt*1.8;q.m.material.opacity=Math.max(0,1-q.t/q.life);if(q.t>q.life){scene.remove(q.m);sparks.splice(i,1)}}
    if(won&&Math.random()<dt*14)spark(rnd(-2.5,2.5),4.2,rnd(-4,0),3,[0xff4aa0,0x4ae8ff,0xffd447][Math.random()*3|0],1);
    if(dropped){const u=dropped.userData;u.vy-=dt*5;dropped.position.y+=u.vy*dt;dropped.position.z-=dt*.5;if(dropped.position.y<.2){dropped.position.y=.2;if(u.vy<-1.5){noise(.25,.5,200,'lowpass');spark(dropped.position.x,.2,dropped.position.z,24,0xffd447,2.4);shake=.5}u.vy*=-.35}else dropped.rotation.x+=dt*5;dropped.rotation.z+=dt*2}
    /* 카메라와 손 */
    const sx=(Math.random()-.5)*shake*.12,sy=(Math.random()-.5)*shake*.1;
    const lookY=dropped?2.12-clamp((3.8-finT)*1.4,0,1)*.7:2.12;
    cam.position.set(Math.sin(clock*.6)*.08+sx,2.42+kick*.035+sy,3.05-(phase==='rap'?.18:0));cam.lookAt(sx,lookY+sy,-1.2);cam.updateMatrixWorld();
    const th=Math.tan(cam.fov*Math.PI/360),hw=th*cam.aspect,d=1.25,low=phase==='pick'||phase==='rap';
    const mine=phase==='rap'||phase==='drop';
    handR.position.set(clamp(hw*d*(mine?.26:.56),.12,.85),-th*d*(low?.5:.62)+(mine?.14:0)+swing*.035,-d);handR.rotation.set(mine?-.1:-.25,0,mine?.3:.08);
    handL.position.set(-clamp(hw*d*.62,.2,.95)+swing*.06,-th*d*(low?.66:.6)+swing*.2+(won?.3:0)+Math.sin(clock*3)*.012,-d);handL.rotation.set(-.2-swing*.5,.3,.2+swing*.35);
    handR.visible=handL.visible=playing;
  }

  /* ---- 화면 위 그림 ---- */
  function txt(s,x,y,size,col,align){g.font=`${size}px "Do Hyeon","Noto Sans KR",sans-serif`;g.textAlign=align||'center';g.lineJoin='round';g.lineWidth=Math.max(3,size*.18);g.strokeStyle='rgba(6,4,14,.85)';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
  function draw(dt){
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    const v=g.createRadialGradient(W/2,H*.45,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.72);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.66)');g.fillStyle=v;g.fillRect(0,0,W,H);
    if(flash<0){g.fillStyle=`rgba(255,220,240,${Math.min(.8,-flash*.6)})`;g.fillRect(0,0,W,H)}
    if(state==='ready')return;
    /* 함성 줄다리기 */
    const bw=Math.min(460,W-28),bx=(W-bw)/2,by=34;
    g.fillStyle='#2ad8ff';g.fillRect(bx,by,bw,13);g.fillStyle='#ff2a8a';g.fillRect(bx,by,bw*hype/100,13);
    g.fillStyle='#fff';g.fillRect(bx+bw/2-1,by-3,2,19);g.fillRect(bx+bw*hype/100-2,by-4,4,21);
    txt(`나 ${Math.round(hype)}%`,bx,by-9,17,'#ff9ac8','left');txt('MC 철근',bx+bw,by-9,17,'#9ae8ff','right');txt(`ROUND ${Math.min(round+1,3)}/3`,W/2,by-9,15,'#ffd447');
    if(phase==='rap'){
      const y=H*(W<H?.7:.73),hx=Math.max(64,W*.2),pps=(W-hx-10)/LOOK;
      g.fillStyle='rgba(8,5,18,.66)';g.fillRect(0,y-46,W,94);
      for(let k=Math.ceil(songT/(EIGHT*2));k*EIGHT*2<songT+LOOK;k++){const x=hx+(k*EIGHT*2-songT)*pps;g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x,y-44,k%4===0?3:1,90)}
      const near_=notes.some(n=>!n.done&&Math.abs(n.t-songT)<PERFECT);
      g.strokeStyle=near_?'#fff':'#ffd447';g.lineWidth=near_?7:4;g.beginPath();g.arc(hx,y,29+(held?-3:0),0,7);g.stroke();
      for(const n of notes){const x=hx+(n.t-songT)*pps;if(x<-40||x>W+40||n.done==='p'||n.done==='g')continue;
        g.globalAlpha=n.done==='m'?.3:1;g.fillStyle=n.last?'#ffd447':n.ok?'#ff2a8a':'#8a7a9a';g.beginPath();g.arc(x,y,n.last?19:14,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();
        txt(n.word,x,y+(n.i%2?40:-28),n.last?19:16,n.last?'#ffe9a0':'#fff');g.globalAlpha=1}
      /* 지금 부르는 줄 */
      const li=clamp(Math.floor((songT+EIGHT)/BAR),0,lines.length-1);
      const show=(l,yy,size,al)=>{if(!l)return;g.globalAlpha=al;g.font=`${size}px "Do Hyeon","Noto Sans KR",sans-serif`;const sp=g.measureText(' ').width,ws=l.w.map(w=>g.measureText(w).width);const tw=ws.reduce((a,b)=>a+b,0)+sp*(l.w.length-1);const sc=Math.min(1,(W-24)/tw);g.save();g.translate(W/2,yy);g.scale(sc,sc);let x=-tw/2;
        l.w.forEach((w,i)=>{const d=l.notes[i].done;txt(w,x,0,size,d==='p'?'#ffd447':d==='g'?'#7ad8ff':d==='m'?'#8a6a7a':'#fff','left');x+=ws[i]+sp});g.restore();g.globalAlpha=1};
      show(lines[li],y-90,26,1);show(lines[li+1],y-62,17,.6);
      if(combo>=3)txt(`${combo} COMBO`,W/2,H*.3,30+Math.min(14,combo*.5),'#ff9ac8');
      if(judge){judge.t+=dt||0;if(judge.t<.55){g.globalAlpha=1-judge.t/.55;txt(judge.txt,hx+10,y-52-judge.t*30,24,judge.col);g.globalAlpha=1}}
      if(round===0&&songT<BAR)txt('단어가 동그라미에 닿을 때 K!',W/2,y+74,18,'#ffe9a8')}
    if(phase==='listen'&&state==='play'&&phaseT>.6)txt('K · 넘기기',W/2,H-24,15,'rgba(255,255,255,.7)');
    if(phase==='drop'&&state==='play'){const w=Math.min(300,W*.7),x=(W-w)/2,y=H*.68;
      g.fillStyle='rgba(0,0,0,.65)';g.fillRect(x-4,y-4,w+8,30);g.fillStyle=power>.85?'#fff':'#ffd447';g.fillRect(x,y,w*(held?power:0),22);g.fillStyle='rgba(255,42,138,.9)';g.fillRect(x+w*.85,y-8,3,38);
      txt(held?(power>.85?'지금 놓아!':'모으는 중…'):'K 를 꾹 눌러라',W/2,y+52,24,'#fff')}}

  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.05,(now-last)/1000);last=now;
    try{if(!wrap.querySelector('.ov'))step(dt);scenery(dt);draw(dt);renderer.render(scene,cam)}catch(e){console.warn('[래퍼 게임]',e);cleanup();resolve(null);return}
    raf=requestAnimationFrame(frame)}
  window.__rapDbg={step:d=>{step(d);scenery(d)},render:()=>{draw(0);renderer.render(scene,cam)},press,release,answer:right=>choose(opts.findIndex(o=>o.right===right)),
    get state(){return state},get phase(){return phase},get hype(){return hype},get round(){return round},get nOpts(){return opts.length},get power(){return power},
    get next(){const n=notes.find(n=>!n.done);return n&&phase==='rap'?n.t-songT:null},cleanup:()=>cleanup()};
  overlay(`<h2 class="howh">🎤 막차 랩 배틀</h2><p>자정의 2호선, MC 철근이 마이크를 내민다.<br>3라운드 끝에 함성 50%를 넘겨라!</p><p>W S 라임 맞는 받아치기 고르기 · K 박자에 맞춰 랩<br>상대의 디스를 잘 듣고 골라라.</p>`,'시작하기 (K)',()=>{ac();state='play';T=0;eight=-1;cheer(.6);startListen()});
  raf=requestAnimationFrame(frame);
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_rapper={title:'래퍼 게임',run};
})();
