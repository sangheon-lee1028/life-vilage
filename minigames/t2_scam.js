/* ===== 🎭 로맨스 스캠 사기꾼 게임 — 페이크 뮤즈 (음지 직업 전용 미니게임) =====
 * 가짜 페르소나로 가수 '하리'(가상 인물)의 일정과 컨디션을 읽고 신뢰를 쌓아 상납금을 만든다.
 * 조작: 선택지 누르기 · W S 로 고르고 K 로 결정. 성별 고르기 없음.
 * 실패: 호감도 0(연락 차단) · 의구심 100(발각) · 기한(9일) 안에 목표 금액을 못 채움.
 * 대사는 일부러 두루뭉술하게 둔다(실제 수법을 옮기지 않는다). */
(function(){
const DAYS=11,GOAL=2500;
const SLOTS=[{n:'아침',i:'🌅',w:'아침엔',bg:0x6a5a7a,l:1.15},{n:'낮',i:'☀️',w:'점심 지나선',bg:0x5a7aa0,l:1.35},{n:'밤',i:'🌙',w:'해 지면',bg:0x1a1e3a,l:.85},{n:'새벽',i:'🌌',w:'새벽엔',bg:0x0a0c18,l:.65}];
const STATE={rest:{n:'휴식',e:'😌'},busy:{n:'스케줄',e:'🎬'},tired:{n:'피로',e:'🥱'},wary:{n:'경계',e:'🤨'}};
const POST={rest:['아무것도 없음, 뒹굴뒹굴','혼자 산책할 거야','이 시간만 기다렸다','밀린 드라마 볼래'],
  busy:['리허설 들어가요','촬영장 가는 중','녹음실에 갇힐 예정','라디오 생방 있어'],
  tired:['눈이 반쯤 감겨','목이 좀 잠겼어…','다리가 내 다리가 아님','머리가 멍해']};
const PERSONA=[
  {id:'photo',n:'해외 사진작가 · 도윤',job:'사진 찍는 일',place:'포르투갈',hobby:'필름 현상',polite:true},
  {id:'song',n:'무명 작곡가 · 선우',job:'곡 쓰는 일',place:'부산',hobby:'밤 자전거',polite:false},
  {id:'book',n:'동네 서점 주인 · 지안',job:'작은 책방 운영',place:'제주',hobby:'식물 키우기',polite:true}];
/* 대화 중에 처음 정하면 그 뒤로는 똑같이 말해야 하는 것들(메모에 남지 않는다) */
const FACTS=[{k:'food',q:'좋아하는 음식이 뭐예요?',v:['김치찌개','크림 파스타','냉면']},{k:'pet',q:'강아지파예요, 고양이파예요?',v:['강아지','고양이','둘 다 안 키워']},{k:'season',q:'생일이 어느 계절이랬죠?',v:['봄','여름','겨울']}];
/* 대화 카드: [이름, 존댓말, 반말, 상태별 (호감 변화, 의구심 변화)] */
const CARDS=[
  {tag:'💬 공감',p:'오늘도 버텨 낸 거네요. 고생했어요.',c:'오늘도 버텨 냈네. 고생했어.',fx:{rest:[5,-2],tired:[11,-3],wary:[2,-6]}},
  {tag:'✨ 응원',p:'지난 무대 그 부분, 계속 생각났어요.',c:'지난 무대 그 부분, 계속 생각나더라.',fx:{rest:[9,0],tired:[4,1],wary:[1,3]}},
  {tag:'🌿 일상',p:'별건 아닌데, 오늘 하늘이 예뻤어요.',c:'별건 아닌데, 오늘 하늘 예쁘더라.',fx:{rest:[6,-4],tired:[2,-2],wary:[2,-9]}},
  {tag:'💘 설렘',p:'요즘 하루가 당신 연락으로 시작돼요.',c:'요즘 내 하루는 네 연락으로 시작해.',fx:{rest:[13,5],tired:[-4,9],wary:[-9,15]}}];
/* 부탁: 필요 호감 · 받는 돈(만원) · 성공 시 의구심 · 실패 시 의구심 · 호감 감소 */
const ASK=[{tag:'🙏 작은 부탁',amt:400,need:38,ok:9,no:14,cost:4},{tag:'🤝 협력 부탁',amt:1100,need:55,ok:17,no:24,cost:9},{tag:'💸 큰 부탁',amt:2100,need:72,ok:30,no:38,cost:16}];

const CSS=`#mgScam{position:absolute;inset:0;background:#0b0a12;overflow:hidden;display:flex;color:#f4f0ff;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;word-break:keep-all;user-select:none;-webkit-user-select:none}
#mgScam .view{flex:1 1 0;min-width:0;min-height:0;position:relative}#mgScam canvas{display:block;width:100%;height:100%}
#mgScam .bubble{position:absolute;left:12px;top:max(10px,env(safe-area-inset-top));background:rgba(12,10,24,.8);border:1px solid #4a3a7a;border-radius:12px;padding:7px 12px;font-weight:800;font-size:14px}
#mgScam .panel{flex:0 0 min(440px,52%);min-height:0;display:flex;flex-direction:column;background:#151324;border-left:1px solid #322a54}
#mgScam .hud{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 6px;font-size:12px}
#mgScam .hud b{display:block;font-size:17px}#mgScam .bar{height:6px;border-radius:4px;background:#2a2644;overflow:hidden}#mgScam .bar i{display:block;height:100%;transition:width .3s}
#mgScam .per{padding:0 12px 6px;font-size:12px;color:#b8b0d8;line-height:1.5}
#mgScam .tabs{display:flex;gap:6px;padding:0 12px 6px}#mgScam .tabs button{flex:1;padding:6px;font-size:13px}
#mgScam .log{flex:1 1 0;min-height:60px;overflow:auto;padding:8px 12px;display:flex;flex-direction:column;gap:7px;background:#100e1c}
#mgScam .m{max-width:84%;padding:8px 12px;border-radius:14px;font-size:14px;line-height:1.5;flex:0 0 auto}
#mgScam .m.t{align-self:flex-start;background:#2a2744}#mgScam .m.me{align-self:flex-end;background:#6a4ae0}
#mgScam .m.sys{align-self:center;background:transparent;color:#9a92c0;font-size:12px;text-align:center;max-width:100%;padding:2px}
#mgScam .acts{flex:0 0 auto;max-height:46%;overflow:auto;padding:8px 12px max(12px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:6px}
#mgScam button{font:inherit;font-weight:700;color:#f4f0ff;background:#24203c;border:2px solid #3c3466;border-radius:12px;padding:8px 12px;cursor:pointer;text-align:left;line-height:1.45}
#mgScam button.sel{border-color:#ffd447;background:#332c54}
#mgScam button small{display:block;color:#a9a0d0;font-weight:500}
#mgScam .time{height:5px;border-radius:3px;background:#ff5a7a;flex:0 0 auto}
#mgScam .ov{position:absolute;inset:0;background:rgba(8,6,18,.92);display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;padding:22px 16px 40px;overflow:auto;box-sizing:border-box;z-index:3}
#mgScam .ov>*{max-width:520px;margin:0}#mgScam .ov>:first-child{margin-top:auto}#mgScam .ov>:last-child{margin-bottom:auto}
#mgScam .ov h2{font-size:30px;color:#ff8ad0;text-shadow:0 0 16px #a02a78}#mgScam .ov p{line-height:1.65;font-size:15px}
#mgScam .ov button{text-align:center;flex:0 0 auto;min-width:240px}#mgScam .ov button small{color:#c8c0ea}
@media (max-aspect-ratio:1/1){#mgScam{flex-direction:column}#mgScam .view{flex:0 0 27%}#mgScam .panel{flex:1 1 0;width:100%;border-left:0}#mgScam .hud{padding-top:6px}}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgScamCss')){const s=document.createElement('style');s.id='mgScamCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgScam';root.appendChild(wrap);
  const el=(tag,cls,html,par)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;(par||wrap).appendChild(d);return d};
  const view=el('div','view'),panel=el('div','panel'),bubble=el('div','bubble','',view);
  const hud=el('div','hud',['💗 호감도','🔍 의구심','💰 확보 자금'].map(n=>`<div>${n}<b></b><div class="bar"><i></i></div></div>`).join(''),panel);
  const per=el('div','per','',panel),tabs=el('div','tabs','',panel),log=el('div','log','',panel),timeBar=el('div','time','',panel),acts=el('div','acts','',panel);
  timeBar.style.display='none';

  /* ---- 3D: 원룸 모니터방 ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));view.insertBefore(renderer.domElement,bubble);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a1e3a);
  const cam=new THREE.PerspectiveCamera(42,1,.1,60);
  const hemi=new THREE.HemisphereLight(0xc8c0ff,0x302438,.85);scene.add(hemi);
  const lamp=new THREE.PointLight(0xffd0a0,.7,12);lamp.position.set(-3,3.6,1);scene.add(lamp);
  const ML=c=>new THREE.MeshLambertMaterial({color:c}),MB=c=>new THREE.MeshBasicMaterial({color:c});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  BX(16,.2,12,ML(0x3a2e3e),0,-.1,0);BX(16,8,.2,ML(0x2c2846),0,4,-3);BX(.2,8,12,ML(0x262240),-6,4,0);
  const sky=MB(0x1a1e3a);BX(2.4,1.8,.08,sky,-3.6,3.4,-2.86);BX(2.5,.08,.1,ML(0x6a5a80),-3.6,3.4,-2.8);BX(.08,1.9,.1,ML(0x6a5a80),-3.6,3.4,-2.8);
  for(const [x,y,c] of[[3.6,3.8,0xe05aa0],[4.7,2.6,0x5ac8e0]]){BX(.9,1.2,.05,MB(c),x,y,-2.87);BX(.5,.1,.06,MB(0xffffff),x,y-.35,-2.83)}
  BX(5.2,.16,1.7,ML(0x6a4a34),0,1.3,-.9);for(const x of[-2.4,2.4])BX(.16,1.3,1.5,ML(0x4a3424),x,.65,-.9);
  /* 원룸 꾸밈 */
  {
    const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
    const pl=(par,w,h,map,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);par.add(m);return m};
    const flat=(par,w,d,map,x,y,z,o)=>{const m=pl(par,w,d,map,x,y,z,o);m.rotation.x=-Math.PI/2;return m};
    const wood=(cols)=>cv(1024,704,(g,w,h)=>{for(let y=0,r=0;y<h;y+=44,r++){for(let x=-(r*131%240);x<w;x+=240){g.fillStyle=cols[(r+(x/240|0)+3)%3];g.fillRect(x,y,238,42);g.fillStyle='rgba(255,230,200,.1)';g.fillRect(x,y,238,3)}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,y+42,w,2)}});
    const rug=(c1,c2)=>cv(256,176,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c2;g.lineWidth=7;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);g.beginPath();g.ellipse(w/2,h/2,52,34,0,0,7);g.stroke()});
    const paper=cv(512,256,(g,w,h)=>{g.fillStyle='#4a4270';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.07)';for(let x=0;x<w;x+=30)g.fillRect(x,0,12,h);g.fillStyle='#2e2844';g.fillRect(0,h-56,w,56);g.fillStyle='#7a6a9a';g.fillRect(0,h-60,w,5)});
    pl(scene,16,8,paper,0,4,-2.89);const lw=pl(scene,12,8,paper,-5.89,4,0);lw.rotation.y=Math.PI/2;
    flat(scene,16,12,wood(['#6a4a40','#5c4038','#745246']),0,.012,0);flat(scene,5.4,3.4,rug('#7a3a6a','#f0b0d0'),-.4,.024,.7);
    const lights=[0xffd447,0xff6aa0,0x6ad8ff,0x8aff9a];for(let i=0;i<26;i++){const x=-5.4+i*.44,y=5.0-Math.abs(Math.sin(i*.5))*.28;BX(.09,.12,.06,MB(lights[i%4]),x,y,-2.78)}
    const cork=cv(320,240,(g,w,h)=>{g.fillStyle='#6a4a30';g.fillRect(0,0,w,h);g.fillStyle='#b8925a';g.fillRect(10,10,w-20,h-20);const pos=[[30,26],[130,40],[228,24],[50,132],[158,136],[240,120]];g.strokeStyle='#d83a3a';g.lineWidth=3;g.beginPath();pos.forEach(([x,y],i)=>i?g.lineTo(x+32,y+12):g.moveTo(x+32,y+12));g.stroke();pos.forEach(([x,y],i)=>{g.fillStyle='#fffaf0';g.fillRect(x,y,64,76);g.fillStyle=['#8ac8f0','#f0b0c8','#f0d888','#a8e0b0'][i%4];g.fillRect(x+6,y+6,52,48);g.fillStyle='#4a3a34';g.beginPath();g.arc(x+32,y+26,10,0,7);g.fill();g.fillRect(x+18,y+36,28,16);g.fillStyle='#d83a3a';g.beginPath();g.arc(x+32,y+4,5,0,7);g.fill()})});
    pl(scene,1.9,1.4,cork,3.9,3.4,-2.76);
    for(const y of[1.9,2.9]){BX(1.6,.09,.45,ML(0x8a6a50),-4.6,y,-2.65);for(let i=0;i<4;i++){const x=-5.2+i*.42;if((i+(y>2?1:0))%2){BX(.24,.5,.28,ML([0xe86a8a,0x6ab0e8,0xf0c860][i%3]),x,y+.3,-2.65)}else{BX(.28,.26,.24,ML(0xd8a878),x,y+.17,-2.65);BX(.2,.18,.2,ML(0xd8a878),x,y+.39,-2.65);for(const k of[-1,1])BX(.07,.07,.07,ML(0xb88858),x+k*.08,y+.52,-2.65)}}}
    for(const [x,c] of[[-2.35,0x3ae89a],[-2.05,0xe8c040],[2.25,0x3a9ae8]]){BX(.14,.34,.14,ML(c),x,1.55,-.5);BX(.08,.05,.08,ML(0xd8d8e0),x,1.75,-.5)}BX(.34,.28,.34,ML(0xe84a3a),1.95,1.52,-.9);BX(.38,.04,.38,ML(0xf4f0e0),1.95,1.68,-.9);
    BX(2.2,.5,2.4,ML(0x4a3a5a),4.9,.25,-1.4);BX(2.1,.22,2.3,ML(0x7a6ab0),4.9,.6,-1.4);BX(1.5,.24,.55,ML(0xe8e4f8),4.9,.82,-2.25);BX(1.3,.1,.9,ML(0x9a4a7a),5.1,.76,-.6);
    BX(.5,.6,.5,ML(0xc87a50),-4.8,.3,-1.8);for(let i=0;i<7;i++)BX(.4-i*.03,.16,.4-i*.03,ML(i%2?0x3a8a50:0x4aa060),-4.8+((i%3)-1)*.14,.7+i*.15,-1.8)}
  /* 큰 화면(대상의 방송) + 보조 화면 */
  BX(2.5,2.15,.12,ML(0x14121e),0,2.6,-1.65);const scr=MB(0x4a2a6a);BX(2.3,1.95,.04,scr,0,2.6,-1.57);BX(.2,.35,.2,ML(0x222030),0,1.5,-1.65);
  for(const s of[-1,1]){const m=BX(1.3,.85,.08,ML(0x14121e),s*2,1.95,-1.2);m.rotation.y=-s*.45;const f=BX(1.18,.73,.03,MB(0x223a5a),0,0,.06,m);for(let k=0;k<4;k++)BX(.7-(k%2)*.25,.06,.02,MB(0x7ac8ff),-.15,.24-k*.16,.03,f)}
  BX(1.2,.07,.45,ML(0x222030),0,1.42,-.35);BX(.22,.24,.22,ML(0xe8e0d0),1.5,1.5,-.45);
  const person=o=>{let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.7,1.1,.4,ML((o.outfit&&o.outfit.top)||0x3a6fb0),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    scene.add(p.g);return p};
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const me=person({male,age:28,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'로맨스 스캠 사기꾼',noProp:true,outfit:{top:0x4a4a5a,bottom:0x24242e,shoe:0x14141a,jacket:null,tie:null,ribbon:null,skirt:false}});
  me.g.position.set(-1.25,0,.75);me.g.rotation.y=Math.PI-.25;
  BX(.9,.14,.8,ML(0x8a3a5a),-1.25,.6,.75);BX(.9,.5,.12,ML(0x8a3a5a),-1.25,.9,1.25);
  const hari=person({male:false,age:23,skin:0xffe0cc,hair:0x6a3a2a,outfit:{top:0xff8ac0,bottom:0xf4f0ff,shoe:0xffffff,skirt:true,jacket:null,tie:null,ribbon:0xffd447}});
  hari.g.scale.setScalar(.72);hari.g.position.set(0,1.75,-1.45);

  /* ---- 상태 ---- */
  let P=null,day=0,aff=25,sus=10,funds=0,slot=2,mood='rest',today=null,state='ready',asked=false,probed=false,end=null,opts=[],sel=0,timer=null,clock=0;
  const facts={},clues=[],history={asks:0,lies:0,questions:0};
  const rnd=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const clamp=v=>Math.max(0,Math.min(100,v));
  const line=(c,t)=>{el('div','m '+c,t,log);log.scrollTop=log.scrollHeight};
  const say=(p,c)=>P&&P.polite?p:c;

  function hudDraw(){
    const v=[[aff,Math.round(aff),'#ff7ab8'],[sus,Math.round(sus),sus<50?'#7ae88a':sus<75?'#ffb84a':'#ff4a5a'],[funds/GOAL*100,funds.toLocaleString()+`만 / ${GOAL.toLocaleString()}만`,'#ffd447']];
    [...hud.children].forEach((d,i)=>{d.querySelector('b').textContent=v[i][1];d.querySelector('b').style.fontSize=i===2?'13px':'';const b=d.querySelector('i');b.style.width=clamp(v[i][0])+'%';b.style.background=v[i][2]});
    per.innerHTML=P?`🎭 <b>${P.n}</b> · ${P.place} · ${P.job} · 취미 ${P.hobby} · ${P.polite?'존댓말':'반말'}`:'';
  }
  /* 선택지: 누르거나 W S + K */
  function choose(list,limit){
    stopTimer();acts.innerHTML='';sel=0;
    opts=list.map((o,i)=>{const b=el('button','',o.html,acts);b.onclick=()=>pick(i);b.onpointerenter=()=>mark(i);return{b,fn:o.fn,off:o.off}});
    opts.forEach(o=>{if(o.off){o.b.disabled=true;o.b.style.opacity=.45}});
    mark(Math.max(0,opts.findIndex(o=>!o.off)));acts.scrollTop=0;
    if(limit){timeBar.style.display='';const t0=clock;timer={left:limit.s,t0,s:limit.s,fn:limit.fn}}
  }
  const stopTimer=()=>{timer=null;timeBar.style.display='none'};
  const mark=i=>{if(!opts[i])return;sel=i;opts.forEach((o,k)=>o.b.classList.toggle('sel',k===i));opts[i].b.scrollIntoView({block:'nearest'})};
  function pick(i){const o=opts[i];if(!o||o.off||state==='over')return;opts=[];acts.innerHTML='';stopTimer();o.fn();hudDraw()}

  function apply(da,ds){aff=clamp(aff+da);sus=clamp(sus+ds);hudDraw();
    const t=[da?`호감 ${da>0?'+':''}${Math.round(da)}`:'',ds?`의구심 ${ds>0?'+':''}${Math.round(ds)}`:''].filter(Boolean).join(' · ');if(t)line('sys',t)}
  function dead(){if(sus>=100){finish(false,'exposed');return true}if(aff<=0){finish(false,'cut');return true}return false}

  /* ---- 하루 ---- */
  function makeDay(){
    const st=shuffle(['busy','busy','rest','tired']);if(Math.random()<.35)st[st.indexOf('busy')]='rest';
    const post=shuffle(st.map((s,i)=>SLOTS[i].w+' '+rnd(POST[s]))).join(' · ');
    return{st,post}}
  function newDay(){
    day++;if(day>DAYS){finish(funds>=GOAL,'time');return}
    today=makeDay();asked=false;state='plan';slot=2;mood='rest';scene3();
    bubble.textContent=`📅 ${day}일차 / ${DAYS}일`;
    line('sys',`―― ${day}일차 ――`);line('t',`<small>📱 하리의 SNS</small><br>“${today.post}”`);
    clues.push(`${day}일차: ${today.post}`);
    choose(SLOTS.map((s,i)=>({html:`${s.i} ${s.n}에 연락한다`,fn:()=>contact(i)})).concat({html:'📵 오늘은 연락하지 않는다<small>의구심이 가라앉지만 마음도 식는다</small>',fn:()=>{line('sys','오늘은 조용히 지냈다.');apply(-7,-13);if(!dead())newDay()}}));
  }
  function contact(i){
    slot=i;mood=today.st[i];if(mood!=='busy'&&sus>=60&&Math.random()<(sus-40)/80)mood='wary';
    state='chat';scene3();
    if(mood==='busy'){line('me',say('지금 잠깐 괜찮아요?','지금 잠깐 괜찮아?'));line('sys','읽지 않음… 스케줄 중에 연락했다.');apply(-6,9);if(dead())return;choose([{html:'다음 날로',fn:newDay}]);return}
    line('t',rnd(mood==='rest'?['왔어요? 마침 심심했는데.','오늘은 좀 한가해요.','뭐 하고 있었어요?']:mood==='tired'?['…미안, 오늘 좀 지쳤어요.','하루가 너무 길었어요.','말할 힘이 없네요 ㅎ']:['…요즘 연락이 좀 신경 쓰여요.','매니저가 모르는 사람 조심하래요.','우리, 만난 적은 없잖아요.']));
    if(!probed&&sus>=60){probed=true;interrogate(()=>turn(1));return}
    if(Math.random()<.5)question(()=>turn(1));else turn(1);
  }
  function turn(n){
    if(dead())return;
    const list=shuffle(CARDS.slice()).slice(0,3).map(c=>({html:`${c.tag}<small>${say(c.p,c.c)}</small>`,fn:()=>{line('me',say(c.p,c.c));const f=c.fx[mood];
      line('t',rnd(f[0]>=8?['…그 말 좋다.','덕분에 힘 나요.','왠지 안심돼요.']:f[0]>0?['ㅎㅎ 고마워요.','그렇구나.','응응.']:['음… 갑자기요?','좀 부담스러워요.','…']));
      apply(f[0],f[1]);if(!dead())(n<2?turn(n+1):close())}}));
    if(n>=2&&!asked&&aff>=ASK[0].need)ASK.forEach(a=>{const off=aff<a.need;list.push({off,html:`${a.tag} — ${a.amt.toLocaleString()}만원<small>${off?`호감도 ${a.need} 필요`:'성공해도 의구심이 오른다. 클수록 크게'}</small>`,fn:()=>ask(a)})});
    choose(list);
  }
  function ask(a){
    asked=true;history.asks++;line('me',say('조심스럽지만… 부탁 하나 해도 될까요?','좀 그런데… 부탁 하나 해도 돼?'));
    const p=.68+(aff-a.need)/45-sus/180-(mood==='tired'?.25:0)-(mood==='wary'?.6:0);
    if(Math.random()<p){funds+=a.amt;line('t',say('…알겠어요. 한 번만이에요.','…알았어. 한 번만이야.'));line('sys',`💰 +${a.amt.toLocaleString()}만원`);apply(-a.cost,a.ok)}
    else{line('t','…그건 좀 이상한데요.');apply(-a.cost-4,a.no)}
    if(dead())return;if(funds>=GOAL){choose([{html:'💼 목표를 채웠다 — 흔적을 지우고 끝낸다',fn:()=>finish(true)}]);return}close();
  }
  function close(){line('sys','대화가 끝났다.');choose([{html:'다음 날로',fn:()=>{aff=clamp(aff-2);sus=clamp(sus-3);hudDraw();if(!dead())newDay()}}])}

  /* 확인 질문: 페르소나 · 앞서 한 말과 어긋나면 의구심 */
  function question(next){
    history.questions++;
    const useFact=Math.random()<.55;let q,list;
    if(useFact){const f=rnd(FACTS);q=f.q;list=f.v.map(v=>({v,ok:facts[f.k]===undefined||facts[f.k]===v,save:()=>{if(facts[f.k]===undefined)facts[f.k]=v},text:say(v+'요.',v+'.')}))}
    else{const k=rnd(['job','place','hobby']);q={job:'무슨 일 한다고 했죠?',place:'지금 어디에서 지내요?',hobby:'쉬는 날엔 뭐 해요?'}[k];
      list=PERSONA.map(o=>({ok:o.id===P.id,text:say(o[k]+(k==='place'?'에 있어요.':'요.'),o[k]+(k==='place'?'에 있어.':'.'))}))}
    line('t',q);
    choose(shuffle(list).map(o=>({html:o.text,fn:()=>{line('me',o.text);o.save&&o.save();
      if(o.ok){line('t',rnd(['아, 맞다.','그랬죠 ㅎㅎ','좋네요.']));apply(3,-3);next()}
      else{history.lies++;line('t','…어? 전에는 다르게 말했잖아요.');apply(-8,20);if(!dead())interrogate(next)}}})));
  }
  /* 추궁: 10초 안에 연달아 두 번 맞게 답해야 한다 */
  function interrogate(next){
    line('sys','⚠️ 추궁이 시작됐다. 10초 안에 대답해야 한다.');let n=0,wrong=0;
    const step=()=>{if(dead())return;if(n>=2){if(!wrong){line('t','…내가 예민했나 봐요.');apply(2,-14)}next();return}
      const k=['job','place','hobby'][Math.floor(Math.random()*3)];line('t',{job:'직업이 정확히 뭐라고요?',place:'사는 곳, 다시 말해 줄래요?',hobby:'취미가 뭐랬죠?'}[k]);n++;
      const fail=t=>{wrong++;line('sys',t);apply(-4,15);step()};
      choose(shuffle(PERSONA.map(o=>({html:o[k],fn:()=>{line('me',o[k]);if(o.id===P.id){line('t','음…');step()}else fail('말이 어긋났다.')}}))),{s:10,fn:()=>fail('대답이 늦었다.')})};
    step();
  }

  /* 메모 · 프로필 */
  const memoB=el('button','','📝 단서 메모',tabs),profB=el('button','','👤 대상 프로필',tabs);
  const sheet=(title,body)=>{if(wrap.querySelector('.ov')||state==='over')return;const held=timer;if(held)return;overlay(`<h2>${title}</h2>${body}`,[['닫기 (K)',()=>{}]])};
  memoB.onclick=()=>sheet('📝 단서 메모',`<p>${clues.slice(-4).join('<br><br>')||'아직 없다.'}</p><p style="color:#a9a0d0">내가 한 말은 적어 두지 않았다. 기억해야 한다.</p>`);
  profB.onclick=()=>sheet('👤 하리 (23)',`<p>데뷔 3년 차 솔로 가수(가상 인물).<br>지친 날에는 <b>공감</b>에, 쉬는 날에는 <b>응원·설렘</b>에 마음을 연다.<br>경계할 때는 <b>가벼운 일상 이야기</b>가 낫다.<br>스케줄 중에 연락하면 수상하게 여긴다.</p>`);

  function overlay(html,buttons){
    const o=el('div','ov',html),held=opts,hs=sel;let cur=0;
    const bs=buttons.map(([label,fn],i)=>{const b=el('button','',label,o);b.onclick=()=>go(i);return b});
    const mk=i=>{cur=(i+bs.length)%bs.length;bs.forEach((b,k)=>b.classList.toggle('sel',k===cur))};mk(0);
    const go=i=>{removeEventListener('keydown',kk,true);o.remove();opts=held;sel=hs;buttons[i][1]()};
    const kk=e=>{const c=e.code;if(c==='KeyK'||c==='Enter'){if(!e.repeat)go(cur)}else if(c==='KeyS'||c==='ArrowDown'){mk(cur+1);bs[cur].scrollIntoView({block:'nearest'})}else if(c==='KeyW'||c==='ArrowUp'){mk(cur-1);bs[cur].scrollIntoView({block:'nearest'})}else return;e.preventDefault();e.stopImmediatePropagation()};
    addEventListener('keydown',kk,true);wrap._ovOff=()=>removeEventListener('keydown',kk,true);
  }
  const kd=e=>{if(wrap.querySelector('.ov'))return;const c=e.code;
    const step=d=>{if(!opts.length)return;let i=sel;for(let n=0;n<opts.length;n++){i=(i+d+opts.length)%opts.length;if(!opts[i].off)break}mark(i)};
    if(c==='KeyK'||c==='Enter'){if(!e.repeat)pick(sel)}else if(c==='KeyS'||c==='ArrowDown')step(1);else if(c==='KeyW'||c==='ArrowUp')step(-1);else return;e.preventDefault();e.stopPropagation()};
  addEventListener('keydown',kd,true);

  function scene3(){const s=SLOTS[slot];scene.background.setHex(s.bg);sky.color.setHex(s.bg);hemi.intensity=.35+s.l*.65;
    scr.color.setHex(mood==='busy'?0x201a2a:mood==='tired'?0x2a3a6a:mood==='wary'?0x6a2a2a:0x5a2a78);
    hari.g.visible=state!=='chat'||mood!=='busy';
    if(state==='chat')bubble.textContent=`📅 ${day}일차 · ${s.i} ${s.n} · 하리 ${STATE[mood].e} ${STATE[mood].n}`}

  function finish(ok,why){
    if(end)return;state='over';stopTimer();opts=[];acts.innerHTML='';
    if(why==='time'&&ok)why=null;
    const got=ok?funds:0,grade=ok?(sus<45?'S':'A'):why==='time'&&funds>=GOAL/2?'B':'C';
    const score=Math.round(ok?1000+(100-sus)*5+(DAYS-Math.min(day,DAYS))*60:funds/GOAL*400);
    end={score,grade,stats:{escaped:ok,funds:got,sus:Math.round(sus),aff:Math.round(aff),days:Math.min(day,DAYS),lies:history.lies,reason:why||'goal'}};
    const T={exposed:['🚨 발각','소속사가 대화 기록을 통째로 경찰에 넘겼다. 새벽에 초인종이 울렸다.'],cut:['📵 차단','“이제 연락하지 마세요.” 그 뒤로 메시지는 영영 읽히지 않았다.'],time:['⏱️ 상납 기한 초과',`${funds.toLocaleString()}만원으로는 모자랐다. 조직은 모자란 만큼을 당신 앞으로 달아 두었다.`]};
    const [h,p]=ok?['💼 목표 달성','계정을 지우고 흔적을 끊었다. 며칠 뒤 하리의 활동 중단 기사가 떴다.']:T[why];
    setTimeout(()=>overlay(`<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:30px;color:#ffd447">${grade}</b><br>검은돈 <b>+${got.toLocaleString()}만원</b> · 최종 의구심 ${Math.round(sus)} · 말이 어긋난 횟수 ${history.lies}</p><p style="color:#ff9ab8">📉 도덕성·평판 하락 — ${ok?'돈은 남았고, 그 돈을 잃은 사람도 남았다.':'거짓말로 쌓은 것은 끝까지 버티지 못했다.'}</p>`,[['돌아가기 (K)',done]]),700);
  }
  function done(){cleanup();resolve(end)}

  let raf=0,last=performance.now(),cleaned=false,vw=0,vh=0;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);wrap._ovOff&&wrap._ovOff();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function tick(dt){
    clock+=dt;
    if(timer){timer.left-=dt;timeBar.style.width=Math.max(0,timer.left/timer.s*100)+'%';if(timer.left<=0){const f=timer.fn;stopTimer();opts=[];acts.innerHTML='';f();hudDraw()}}
  }
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.1,(now-last)/1000);last=now;tick(dt);
    const w=view.clientWidth,h=view.clientHeight;
    if(w&&h&&(w!==vw||h!==vh)){vw=w;vh=h;renderer.setSize(w,h,false);cam.aspect=w/h;const d=7.2*Math.max(1,1.15/cam.aspect);cam.position.set(.2,2.6+d*.24,d-1);cam.lookAt(0,1.95,-1.2);cam.updateProjectionMatrix()}
    pose(me,'idle',clock);me.g.position.y=.05;if(me.arms&&me.arms[0]){me.arms[0].rotation.x=-1.1;me.arms[1].rotation.x=-1.1}
    pose(hari,'idle',clock*1.3);hari.g.position.y=1.75+Math.sin(clock*2)*.02;hari.g.rotation.y=Math.sin(clock*.6)*(mood==='wary'?.9:.25);
    renderer.render(scene,cam);raf=requestAnimationFrame(frame)}
  wrap.__test={get state(){return state},get day(){return day},get aff(){return aff},get sus(){return sus},get funds(){return funds},get mood(){return mood},get today(){return today},get persona(){return P},facts,pick:i=>pick(i),get opts(){return opts.map(o=>({t:o.b.textContent,off:!!o.off}))},tick};
  hudDraw();raf=requestAnimationFrame(frame);

  overlay(`<h2 class="howh">🎭 페이크 뮤즈</h2><p>기한 ${DAYS}일, 상납금 ${GOAL.toLocaleString()}만원.<br>가짜 사람이 되어 가수 하리(가상 인물)에게 다가간다.</p><p>W S 고르기 · K 결정<br>말이 어긋나거나 부탁이 이르면 의심받는다.</p>`,[['시작하기 (K)',()=>overlay(`<h2>🎭 어떤 사람인 척할까?</h2><p>W S 고르기 · K 결정</p>`,
    PERSONA.map(o=>[`${o.n}<small>${o.place} · ${o.job} · ${o.hobby} · ${o.polite?'존댓말':'반말'}</small>`,()=>{P=o;hudDraw();line('sys','가짜 계정을 만들었다. 첫 답장이 왔다.');newDay()}]))]]);
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_scam={title:'페이크 뮤즈',run};
})();
