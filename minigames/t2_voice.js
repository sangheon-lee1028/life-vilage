/* ===== 📞 보이스피싱 총책 게임 — 보이스 파서: 070 라이브 도청 (음지 직업 전용 미니게임) =====
 * 전화 너머의 소리를 듣고 상대가 어떤 상황인지 맞혀, 어울리는 톤 카드를 고른다. 전화 3통 중 2통을 성공하면 된다.
 * 고르고 나면 '상대 쪽' 화면에 불이 켜져 실제 상황을 보여 주고, 왜 그런지 설명한다.
 * 시간제한 없음. 첫 통화는 힌트가 켜져 있고, 그 뒤로는 💡 힌트를 3번 쓸 수 있다.
 * 조작: 누르기 · W S 로 고르고 K 로 결정. 실패: 기회 3번을 다 잃으면 112 신고.
 * 실제 수법이나 대본은 넣지 않는다. 대사와 카드는 일부러 두루뭉술하게 두고, 끝에는 막는 법을 알려 준다. */
(function(){
const CALLS=3,NEED=2;
const TONES=[
  {id:'quiet',n:'🤫 은밀',when:'곁에 누가 있을 때',act:'당신은 목소리를 낮춰 말을 건넨다.'},
  {id:'cold',n:'🧊 냉철',when:'따져 물을 때',act:'당신은 감정 없는 사무적인 말투로 바꾼다.'},
  {id:'calm',n:'🕊️ 안심',when:'겁에 질렸을 때',act:'당신은 느리고 부드럽게 달래듯 말한다.'},
  {id:'turn',n:'🔀 전환',when:'밖에서 말릴 때',act:'당신은 말머리를 돌려 흐름을 바꾼다.'}];
/* 상태: 맞는 톤 · 겉 대사 · 신호 [글, 뜻, 소리] · 상대 쪽 모습 · 파형(진폭, 떨림) · 막는 법 */
const STATES={
  other:{tone:'quiet',who:'곁에 누가 있다',icon:'👨‍👩‍👦',say:['네, 듣고 있어요.','잠깐만요… 아니에요.','지금은 좀…'],
    sig:[['👂 누군가 이름을 부름','집 안에 다른 사람이 있다','call'],['🤏 목소리를 갑자기 낮춤','누가 들을까 봐 조심한다','hush'],['🚪 방문 여닫는 소리','누가 방으로 들어왔다','door'],['📺 TV 소리가 가까워짐','식구가 있는 거실 쪽이다','tv']],
    scene:'거실에 가족이 있다. 통화를 이상하게 여기기 시작했다.',wave:[.45,.2],tip:'“비밀로 하라”는 말이 나오면 바로 가족에게 말하세요.'},
  doubt:{tone:'cold',who:'따져 묻고 있다',icon:'🤔',say:['근데 그게 말이 되나요?','다시 한번 말해 보세요.','네… 그렇군요.'],
    sig:[['⌨️ 키보드로 검색하는 소리','방금 들은 말을 찾아보고 있다','type'],['✏️ 받아 적는 소리','나중에 확인하려고 남긴다','write'],['🗣️ 말끝이 또박또박해짐','믿지 않기 시작했다','talk'],['⏸️ 대답 전 긴 침묵','앞뒤가 맞는지 따져 본다','quiet']],
    scene:'컴퓨터로 검색하며 말의 앞뒤를 맞춰 보고 있다.',wave:[.35,.05],tip:'의심이 들면 끊고, 내가 찾은 공식 번호로 다시 거세요.'},
  panic:{tone:'calm',who:'겁에 질렸다',icon:'😱',say:['어떡해요, 어떡하지…','저 정말 아무것도 몰라요.','네, 네…'],
    sig:[['😮‍💨 숨이 가빠짐','몹시 놀란 상태다','breath'],['😢 울먹이는 목소리','감당이 안 되는 상태다','sob'],['💥 물건을 떨어뜨림','손이 떨리고 있다','crash'],['😵 말을 자꾸 더듬음','머리가 하얘졌다','talk']],
    scene:'컵을 떨어뜨리고 어쩔 줄 몰라 한다.',wave:[.9,.75],tip:'급하다며 겁을 주면 일단 끊으세요. 진짜 기관은 기다려 줍니다.'},
  stop:{tone:'turn',who:'밖에서 말린다',icon:'🏦',say:['아, 그냥 볼일 보러 온 거예요.','잠시만요, 누가…','별일 아니에요.'],
    sig:[['🔢 번호표 안내 방송','은행 창구에 와 있다','chime'],['🧑‍💼 낯선 사람이 말을 검','누가 이상하게 보고 말을 건다','talk'],['👣 걷던 발소리가 멈춤','누가 앞을 막아섰다','steps'],['🏦 창구 직원이 부르는 소리','직원이 눈치를 챘다','call']],
    scene:'은행 직원이 다가와 통화를 말리려 한다.',wave:[.55,.4],tip:'은행 직원이나 경찰이 말리면 그 말을 들으세요.'}};
/* 이름, 직업, 성별(남=1), 나이, 옷 색, 지금 하던 일, 당한 뒤 이야기 */
const PEOPLE=[
  ['김○○','분식집 사장',0,48,0xb8605a,'점심 장사를 막 끝냈다.','가게 월세 낼 돈이 사라졌다.'],
  ['이○○','은퇴한 교사',1,68,0x5a6a8a,'혼자 신문을 보던 중이었다.','수술비로 모은 돈을 잃고 한참 잠을 못 잤다.'],
  ['박○○','사회 초년생',1,25,0x4a8a6a,'첫 월급을 받은 지 한 달.','첫 월급과 적금이 한 번에 사라졌다.'],
  ['최○○','두 아이의 부모',0,39,0x8a6aaa,'아이 하원 시간을 기다리고 있다.','아이 학원비를 잃고 스스로를 탓했다.'],
  ['정○○','대학생',0,21,0xd08a4a,'도서관에서 과제를 하고 있었다.','등록금을 잃고 휴학했다.'],
  ['한○○','택시 기사',1,57,0x3a5a4a,'손님을 내려 주고 잠깐 쉬는 중.','차 할부금을 못 내 밤 근무를 늘렸다.']];
const NOTE=`<b>📖 단서 수첩</b><br>👨‍👩‍👦 사람 부르는 소리 · 문 · TV · 낮은 목소리 → 🤫 은밀<br>🤔 검색 · 받아 적기 · 또박또박 · 침묵 → 🧊 냉철<br>😱 거친 숨 · 울먹임 · 떨어뜨림 · 더듬음 → 🕊️ 안심<br>🏦 안내 방송 · 직원 · 낯선 사람 · 발소리 → 🔀 전환`;

const CSS=`#mgVoice{position:absolute;inset:0;background:#03080a;overflow:hidden;display:flex;color:#d8fff2;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;word-break:keep-all;user-select:none;-webkit-user-select:none}
#mgVoice .view{flex:1 1 0;min-width:0;min-height:0;position:relative}#mgVoice .view canvas{display:block;width:100%;height:100%}
#mgVoice .tagv{position:absolute;background:rgba(2,14,12,.86);border:1px solid #1f6a5a;border-radius:10px;padding:5px 11px;font-weight:800;font-size:13px;pointer-events:none;box-sizing:border-box;line-height:1.45}
#mgVoice .tagv.them{border-color:#8a7a2a;color:#ffe9a8}
#mgVoice button.snd{position:absolute;right:8px;top:max(8px,env(safe-area-inset-top));padding:4px 9px;font-size:15px}
#mgVoice .panel{flex:0 0 min(460px,54%);min-height:0;display:flex;flex-direction:column;background:#071211;border-left:1px solid #16403a}
#mgVoice .hud{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:max(8px,env(safe-area-inset-top)) 12px 8px}
#mgVoice .hud div{background:#0c1f1c;border-radius:9px;padding:5px 6px;text-align:center;font-size:11px;color:#8ac0b0}
#mgVoice .hud b{display:block;font-size:15px;color:#eafff8;white-space:nowrap}
#mgVoice .wave{display:block;width:calc(100% - 24px);height:58px;margin:0 12px;background:#020a09;border:1px solid #16403a;border-radius:8px;flex:0 0 auto}
#mgVoice .mid{flex:1 1 0;min-height:70px;overflow:auto;padding:8px 12px}
#mgVoice .say{font-size:18px;font-weight:800;line-height:1.5;margin:2px 0 8px}#mgVoice .say small{display:block;font-size:11px;color:#6aa898;font-weight:700}
#mgVoice .tags{display:flex;flex-direction:column;gap:5px}#mgVoice .tags span{font-size:14px;border:1px solid #2a7a6a;border-radius:9px;padding:5px 10px;color:#aef5e2;animation:vcIn .35s;background:#0a1c19}
#mgVoice .tags span i{display:block;font-style:normal;font-size:12px;color:#ffd447}
@keyframes vcIn{from{opacity:0;transform:translateY(5px)}}
#mgVoice .box{margin-top:8px;border-radius:10px;padding:8px 11px;font-size:13px;line-height:1.6;animation:vcIn .35s}
#mgVoice .box.hint{background:#2a2408;color:#ffe48a}#mgVoice .box.ok{background:#0b3326;color:#a8ffd8}#mgVoice .box.no{background:#3a1218;color:#ffc4cc}#mgVoice .box.info{background:#0c1f1c;color:#bfeee0}
#mgVoice .acts{flex:0 0 auto;max-height:52%;overflow:auto;padding:8px 12px max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;gap:6px}
#mgVoice button{font:inherit;font-weight:800;font-size:14px;color:#d8fff2;background:#0c201d;border:2px solid #1f5a4e;border-radius:11px;padding:8px 10px;cursor:pointer;text-align:left;line-height:1.4}
#mgVoice button.sel{border-color:#ffd447;background:#1a3c36;box-shadow:0 0 12px rgba(255,212,71,.25)}#mgVoice button:disabled{opacity:.4}
#mgVoice button small{display:block;color:#8ac0b0;font-weight:500;font-size:11px}
#mgVoice button.wide{grid-column:1/-1;text-align:center}#mgVoice button.util{text-align:center;font-size:12px;padding:6px}
#mgVoice .ov{position:absolute;inset:0;background:rgba(1,7,6,.95);display:flex;flex-direction:column;align-items:center;gap:11px;text-align:center;padding:20px 16px 40px;overflow:auto;box-sizing:border-box;z-index:3}
#mgVoice .ov>*{width:100%;max-width:480px;margin:0;box-sizing:border-box}#mgVoice .ov>:first-child{margin-top:auto}#mgVoice .ov>:last-child{margin-bottom:auto}
#mgVoice .ov h2{font-size:26px;color:#3affc0;text-shadow:0 0 16px #108a68}#mgVoice .ov p{line-height:1.7;font-size:15px}
#mgVoice .ov .card{background:#0a1c19;border:1px solid #1f5a4e;border-radius:12px;padding:10px 13px;text-align:left;font-size:14px;line-height:1.65}
#mgVoice .ov button{flex:0 0 auto;text-align:center;max-width:300px}
@media (max-aspect-ratio:1/1){#mgVoice{flex-direction:column}#mgVoice .view{flex:0 0 26%}#mgVoice .panel{flex:1 1 0;width:100%;border-left:0}#mgVoice .wave{height:40px}#mgVoice .hud{padding-top:6px}#mgVoice .tagv{font-size:11px;padding:3px 8px}#mgVoice .say{font-size:16px}}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgVoiceCss')){const s=document.createElement('style');s.id='mgVoiceCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgVoice';root.appendChild(wrap);
  const el=(tag,cls,html,par)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;(par||wrap).appendChild(d);return d};
  const view=el('div','view'),panel=el('div','panel');
  const capUs=el('div','tagv','🎧 070 콜 룸',view),capThem=el('div','tagv them','📍 상대 쪽',view),sndB=el('button','snd','🔊',view);
  const hud=el('div','hud',['📞 성공','❤️ 기회','🎯 이번 통화'].map(n=>`<div>${n}<b></b></div>`).join(''),panel);
  const wave=el('canvas','wave',null,panel),mid=el('div','mid','',panel),acts=el('div','acts','',panel);
  const sayE=el('div','say','',mid),tagsE=el('div','tags','',mid),boxE=el('div','','',mid);

  /* ---- 소리 (누른 뒤에만 난다) ---- */
  let ac=null,muted=false;
  const audio=()=>{if(muted)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){ac=null}return ac};
  function tone(f,d,at,vol,type,to){const a=audio();if(!a)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.linearRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol||.08,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
  function hiss(d,at,vol,f,q){const a=audio();if(!a)return;const t=a.currentTime+(at||0),n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f||1000;fl.Q.value=q||1;g.gain.value=vol||.1;s.connect(fl);fl.connect(g);g.connect(a.destination);s.start(t)}
  const SFX={
    ring:()=>{for(const at of[0,.6]){tone(440,.4,at,.05);tone(480,.4,at,.05)}},
    ok:()=>{tone(660,.14,0,.08,'triangle');tone(990,.3,.12,.08,'triangle')},
    no:()=>tone(220,.3,0,.09,'sawtooth',120),
    cash:()=>{for(let i=0;i<4;i++)tone(900+i*220,.12,i*.07,.06,'square')},
    call:()=>{tone(520,.16,0,.06,'triangle',600);tone(470,.3,.2,.06,'triangle',420)},
    hush:()=>hiss(.7,0,.12,3500,.7),
    door:()=>{tone(130,.18,0,.14,'square',60);hiss(.1,.02,.2,400)},
    tv:()=>{for(let i=0;i<6;i++)tone(300+Math.random()*400,.12,i*.11,.03,'square')},
    type:()=>{for(let i=0;i<9;i++)hiss(.03,i*.08+Math.random()*.02,.35,2800,3)},
    write:()=>{for(let i=0;i<4;i++)hiss(.14,i*.18,.16,5000,2)},
    talk:()=>{for(let i=0;i<5;i++)tone(180+Math.random()*120,.1,i*.13,.06,'sawtooth')},
    quiet:()=>{hiss(1,0,.02,800,.5);tone(1200,.05,.8,.03)},
    breath:()=>{for(let i=0;i<4;i++)hiss(.2,i*.26,.22,900,1)},
    sob:()=>{for(let i=0;i<3;i++)tone(520,.25,i*.3,.05,'sine',360)},
    crash:()=>{hiss(.25,0,.4,3000,1);tone(1800,.2,.03,.05,'triangle',900)},
    chime:()=>{tone(880,.35,0,.07);tone(660,.5,.3,.07)},
    steps:()=>{for(let i=0;i<3;i++)hiss(.08,i*.3,.3,250,2)}};
  const sfx=k=>{try{SFX[k]&&SFX[k]()}catch(e){}};
  sndB.onclick=()=>{muted=!muted;sndB.textContent=muted?'🔇':'🔊'};

  /* ---- 3D: 두 장면 (우리 콜 룸 · 상대 쪽) ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));view.insertBefore(renderer.domElement,capUs);
  const ML=c=>new THREE.MeshLambertMaterial({color:c}),MB=c=>new THREE.MeshBasicMaterial({color:c});
  const BX=(par,w,h,d,mt,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);par.add(m);return m};
  const person=(par,o)=>{let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(g,.7,1.1,.4,ML((o.outfit&&o.outfit.top)||0x3a6fb0),0,1.2,0);BX(g,.55,.55,.55,ML(0xffdcc0),0,2.05,0);p={g,arms:[],fake:true}}
    par.add(p.g);return p};
  const pose=(p,n,t)=>{if(p.fake)return;try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const dress=(top,bottom,jacket)=>({top,bottom,shoe:0x14141a,jacket:jacket||null,tie:null,ribbon:null,skirt:false});
  const arm=(p,i,x)=>{if(p.arms&&p.arms[i])p.arms[i].rotation.x=x};

  /* 우리 쪽: 총책, 뒤에 선 본부장, 파형 벽 */
  const us=new THREE.Scene();us.background=new THREE.Color(0x06100e);
  us.add(new THREE.HemisphereLight(0xa8e8d8,0x182420,.9));const lamp=new THREE.PointLight(0x3affc0,.55,12);lamp.position.set(0,3,0);us.add(lamp);
  const warm=new THREE.PointLight(0xffb060,.6,6);warm.position.set(1.8,2.4,.2);us.add(warm);
  BX(us,16,.2,11,ML(0x1c2826),0,-.1,0);BX(us,16,8,.2,ML(0x12201e),0,4,-3.2);
  BX(us,5.4,2.2,.1,ML(0x0a1412),0,3.2,-3.05);const eq=Array.from({length:22},(_,i)=>BX(us,.15,1,.04,MB(0x3affc0),-2.4+i*.228,3.2,-2.97));
  for(const [x,y] of[[-4.2,3.6],[4.2,3.6],[-4.2,2.1],[4.2,2.1]]){BX(us,1.7,1.1,.08,ML(0x0a1412),x,y,-3.05);for(let k=0;k<5;k++)BX(us,.5+((k*3+(x>0?1:0)+(y>3?2:0))%5)*.18,.07,.03,MB(0x1a8a70),x-.2,y+.34-k*.17,-2.99)}
  BX(us,3.6,.16,1.5,ML(0x3a2e26),0,1.25,-.7);for(const x of[-1.65,1.65])BX(us,.14,1.25,1.3,ML(0x2a201a),x,.62,-.7);
  BX(us,.9,.6,.08,ML(0x10201c),-.95,1.68,-1);BX(us,.78,.48,.03,MB(0x1a5a48),-.95,1.68,-.95);
  const phoneLamp=BX(us,.12,.08,.12,MB(0x3affc0),1.15,1.5,-.4);BX(us,.6,.14,.4,ML(0x14201e),1,1.4,-.5);
  for(let i=0;i<5;i++)BX(us,.22,.05,.4,ML(0x222c2a),.15+i*.1,1.36+i*.02,-.95);
  BX(us,.26,.3,.26,ML(0x8a5a3a),1.5,1.48,-.2);BX(us,.1,.5,.1,ML(0x555f5c),1.6,1.55,-1.1);BX(us,.4,.12,.26,MB(0xffd080),1.6,1.85,-1.05);
  for(let i=0;i<3;i++)BX(us,.55,.45,.5,ML(0x4a3a28),-3.2+i*.12,.23+i*.45,-1.8);
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const me=person(us,{male,age:34,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'보이스피싱 총책',noProp:true,outfit:dress(0x3a4a48,0x1e2826,0x2a3634)});
  me.g.position.set(-.1,0,.55);me.g.rotation.y=Math.PI-.35;
  const headTop=new THREE.Box3().setFromObject(me.g).max.y;
  BX(me.g,.98,.09,.14,ML(0x0a0e0e),0,headTop+.04,0);for(const s of[-1,1])BX(me.g,.14,.34,.28,ML(0x0a0e0e),s*.46,headTop-.3,0);
  const boss=person(us,{male:true,age:52,skin:0xe8c0a0,outfit:dress(0x1a1a20,0x14141a,0x22302e)});boss.g.position.set(2.5,0,-1.3);boss.g.rotation.y=-.5;
  const usCam=new THREE.PerspectiveCamera(40,1,.1,60);

  /* 콜 룸 꾸밈 */
  {
    const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
    const pl=(par,w,h,map,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);par.add(m);return m};
    const flat=(par,w,d,map,x,y,z,o)=>{const m=pl(par,w,d,map,x,y,z,o);m.rotation.x=-Math.PI/2;return m};
    const wood=(cols)=>cv(1024,704,(g,w,h)=>{for(let y=0,r=0;y<h;y+=44,r++){for(let x=-(r*131%240);x<w;x+=240){g.fillStyle=cols[(r+(x/240|0)+3)%3];g.fillRect(x,y,238,42);g.fillStyle='rgba(255,230,200,.1)';g.fillRect(x,y,238,3)}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,y+42,w,2)}});
    const rug=(c1,c2)=>cv(256,176,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c2;g.lineWidth=7;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);g.beginPath();g.ellipse(w/2,h/2,52,34,0,0,7);g.stroke()});
    const wall=cv(1024,512,(g,w,h)=>{g.fillStyle='#233a35';g.fillRect(0,0,w,h);for(let r=0;r*32<h;r++)for(let k=-1;k*72<w;k++){g.fillStyle=['#27413b','#2b4842','#213732'][(r+k+3)%3];g.fillRect(k*72+(r%2)*36+2,r*32+2,68,28)}for(let i=0;i<22;i++){g.fillStyle='rgba(5,14,12,.3)';g.beginPath();g.ellipse((i*191)%w,(i*83)%h,20+i%5*9,14+i%4*10,0,0,7);g.fill()}});
    pl(us,16,8,wall,0,4,-3.09);
    flat(us,16,11,cv(640,448,(g,w,h)=>{g.fillStyle='#33443f';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.fillStyle=i%2?'rgba(0,0,0,.22)':'rgba(190,220,205,.1)';g.fillRect((i*137.5)%w,(i*71.3)%h,3+i%4,2+i%3)}g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=3;for(let x=0;x<=w;x+=80){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=80){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}),0,.012,0);
    const board=cv(256,200,(g,w,h)=>{g.fillStyle='#8a9a94';g.fillRect(0,0,w,h);g.fillStyle='#e8f0ea';g.fillRect(8,8,w-16,h-16);g.fillStyle='#1a2a24';g.font='bold 26px sans-serif';g.fillText('이번 달 실적',22,42);g.fillStyle='#c83a3a';[[60,.4],[100,.7],[140,.55],[180,.9]].forEach(([x,v])=>g.fillRect(x,h-24-v*110,24,v*110));g.strokeStyle='#1a2a24';g.lineWidth=3;g.beginPath();g.moveTo(40,h-24);g.lineTo(w-24,h-24);g.stroke()});
    pl(us,1.7,1.3,board,-2.1,1.75,-2.98);
    BX(us,.9,2,.6,ML(0x4a5a56),3.4,1,-2.6);for(let i=0;i<4;i++){BX(us,.78,.4,.04,ML(0x627470),3.4,.35+i*.46,-2.29);BX(us,.22,.06,.04,ML(0xc8d0cc),3.4,.45+i*.46,-2.27)}
    for(const s of[-1,1]){BX(us,1.5,.1,1,ML(0x3a2e26),s*4.3,1.05,-1.4);BX(us,.1,1.05,.9,ML(0x2a201a),s*4.3,.52,-1.4);BX(us,.1,1.7,1.2,ML(0x1e3430),s*3.4,.85,-1.4);BX(us,.6,.42,.06,ML(0x10201c),s*4.4,1.42,-1.7);BX(us,.5,.32,.02,MB(0x1a6a50),s*4.4,1.42,-1.66);BX(us,.3,.1,.22,ML(0x14181a),s*4,1.15,-1.15)}
    for(let i=0;i<14;i++)BX(us,.24,.012,.32,MB(i%3?0xd8e0d8:0xe8d890),-2.6+(i*.83)%5,.03+i*.001,.9+(i*.37)%1.3).rotation.y=i*.7;
    BX(us,15,.14,.14,ML(0x4a5a56),0,4.75,-2.9)}

  /* 상대 쪽: 처음엔 어둡다. 고르고 나면 불이 켜지고 상황이 드러난다 */
  const them=new THREE.Scene();them.background=new THREE.Color(0x04080a);
  const hemi=new THREE.HemisphereLight(0xfff2dc,0x40342a,.12);them.add(hemi);
  const spot=new THREE.PointLight(0x80b0ff,.7,5);spot.position.set(-.3,2.6,1.2);them.add(spot);
  BX(them,16,.2,11,ML(0x6a5a4a),0,-.1,0);BX(them,16,8,.2,ML(0x8a8070),0,4,-2.6);
  {
    const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
    const pl=(par,w,h,map,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);par.add(m);return m};
    const flat=(par,w,d,map,x,y,z,o)=>{const m=pl(par,w,d,map,x,y,z,o);m.rotation.x=-Math.PI/2;return m};
    const wood=(cols)=>cv(1024,704,(g,w,h)=>{for(let y=0,r=0;y<h;y+=44,r++){for(let x=-(r*131%240);x<w;x+=240){g.fillStyle=cols[(r+(x/240|0)+3)%3];g.fillRect(x,y,238,42);g.fillStyle='rgba(255,230,200,.1)';g.fillRect(x,y,238,3)}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,y+42,w,2)}});
    const rug=(c1,c2)=>cv(256,176,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c2;g.lineWidth=7;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);g.beginPath();g.ellipse(w/2,h/2,52,34,0,0,7);g.stroke()});
    pl(them,16,8,cv(512,256,(g,w,h)=>{g.fillStyle='#c8bca4';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,90,60,.16)';for(let x=0;x<w;x+=26)g.fillRect(x,0,10,h);g.fillStyle='#8a6a4a';g.fillRect(0,h-40,w,40)}),0,4,-2.49);
    flat(them,16,11,wood(['#9a7450','#8a6644','#a8805a']),0,.006,0);flat(them,4.6,2.8,rug('#5a6a8a','#e8dcc0'),-.2,.008,.4);
    for(const [x,y] of[[-3.6,3.2],[3.6,3]]){BX(them,1.2,.9,.08,ML(0x5a3a24),x,y,-2.44);pl(them,1.04,.74,cv(104,74,(g,w,h)=>{g.fillStyle='#9ad0f0';g.fillRect(0,0,w,h);g.fillStyle='#5aa060';g.beginPath();g.moveTo(0,h);g.lineTo(36,30);g.lineTo(62,h);g.lineTo(80,40);g.lineTo(w,h);g.fill();g.fillStyle='#ffe07a';g.beginPath();g.arc(80,18,9,0,7);g.fill()}),x,y,-2.39)}}
  const sets={};for(const k of Object.keys(STATES)){sets[k]=new THREE.Group();sets[k].visible=false;them.add(sets[k])}
  const G=sets.other;BX(G,2.2,.7,.9,ML(0x4a6a8a),1.6,.5,-1.4);BX(G,2.2,.8,.25,ML(0x3a5a7a),1.6,1.15,-1.8);BX(G,1.7,1,.12,ML(0x16161a),-1.8,2,-2.45);const tvS=BX(G,1.55,.86,.04,MB(0x6ac8ff),-1.8,2,-2.37);BX(G,1.9,.6,.6,ML(0x7a5a3a),-1.8,.3,-2.2);
  const family=person(G,{male:true,age:44,skin:0xffd8b8,outfit:dress(0x4a8a5a,0x3a3a4a)});family.g.position.set(1.35,0,-.2);family.g.rotation.y=-.7;
  const D=sets.doubt;BX(D,2.2,.12,1,ML(0x8a6a4a),1.1,1.15,-.4);for(const x of[.15,2.05])BX(D,.1,1.1,.9,ML(0x5a4632),x,.55,-.4);BX(D,1,.66,.07,ML(0x1a1a1e),1.2,1.7,-.7);const pcS=BX(D,.88,.55,.03,MB(0xeef6ff),1.2,1.7,-.65);for(let i=0;i<4;i++)BX(D,.6-i*.07,.05,.01,MB(0x4a6aaa),1.14,1.88-i*.11,-.62);BX(D,.7,.05,.3,ML(0xdadada),1.15,1.24,-.15);BX(D,.34,.03,.44,MB(0xfff0a0),.45,1.23,-.2);
  const P=sets.panic;const cup=BX(P,.22,.26,.22,ML(0xe8e0d0),.75,.12,.7);cup.rotation.z=1.4;BX(P,.8,.01,.5,MB(0x6a3a1a),1.05,.01,.75);for(let i=0;i<5;i++)BX(P,.3,.01,.4,MB(0xf4f0e4),-1+i*.45,.02+i*.002,.5+(i%2)*.4).rotation.y=i;
  const bangs=[-.9,.35].map(x=>{const g=new THREE.Group();BX(g,.1,.34,.1,MB(0xff5a5a),0,.2,0);BX(g,.1,.1,.1,MB(0xff5a5a),0,-.08,0);g.position.set(x,2.7,.1);P.add(g);return g});
  const B=sets.stop;BX(B,2.4,1.2,.7,ML(0x9a7a5a),1.9,.6,-1.3);BX(B,2.5,.1,.85,ML(0xd8c8a8),1.9,1.25,-1.3);BX(B,1,.5,.1,ML(0x101418),1.4,2.6,-2.45);const numS=BX(B,.8,.32,.04,MB(0xff6a4a),1.4,2.6,-2.38);for(let i=0;i<4;i++)BX(B,.5,.9,.04,ML(0x3a6a9a),-2.6+i*.7,2.1,-2.47);
  const teller=person(B,{male:false,age:31,skin:0xffdcc0,outfit:dress(0xf0f0f4,0x2a3a5a,0x2a3a6a)});teller.g.position.set(1.15,0,0);teller.g.rotation.y=-1.1;
  let victim=null;
  function setVictim(p){if(victim)them.remove(victim.g);victim=person(them,{male:!!p[2],age:p[3],skin:0xffd4b4,outfit:dress(p[4],0x3a3a48)});victim.g.position.set(-.35,0,.15);victim.g.rotation.y=.25;
    const top=new THREE.Box3().setFromObject(victim.g).max.y;BX(victim.g,.12,.34,.12,MB(0x1a1a1e),.5,top-.4,.12)}
  const themCam=new THREE.PerspectiveCamera(40,1,.1,60);
  let shown=null;
  function reveal(k){shown=k;for(const n in sets)sets[n].visible=n===k;hemi.intensity=k?.95:.12;spot.intensity=k?.25:.7;them.background.setHex(k?0x2a2420:0x04080a);capThem.textContent=k?`📍 ${STATES[k].scene}`:`❓ ${who?who[0]+' · ':''}상대 쪽은 아직 안 보인다`}

  /* ---- 상태 ---- */
  let state='ready',callNo=0,got=0,lives=3,money=0,clock=0,cur=null,who=null,hints=3,hinted=false,end=null,opts=[],sel=0,lastState='',right=0,wrong=0,ok2=0,bad2=0,wait=0,typed=0,heard=0,sigT=0,note=false,story=[];
  const rnd=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const people=shuffle(PEOPLE.slice());

  function hudDraw(){
    const v=[`${got} / ${NEED}통`,'❤️'.repeat(lives)+'🖤'.repeat(3-lives),callNo?'🟢'.repeat(ok2)+'⚪'.repeat(Math.max(0,2-ok2)):'—'];
    [...hud.children].forEach((d,i)=>d.querySelector('b').textContent=v[i]);
  }
  function choose(list,at){
    acts.innerHTML='';opts=list.map((o,i)=>{const b=el('button',o.cls||'',o.html,acts);b.disabled=!!o.off;b.onclick=()=>pick(i);return{b,fn:o.fn,off:o.off}});
    mark(at||0);acts.scrollTop=0;
  }
  const mark=i=>{if(!opts[i])return;sel=i;opts.forEach((o,k)=>o.b.classList.toggle('sel',k===i));opts[i].b.scrollIntoView({block:'nearest'})};
  function pick(i){const o=opts[i];if(!o||o.off||state==='over')return;audio();o.fn();hudDraw()}
  const box=(cls,html)=>{boxE.innerHTML='';el('div','box '+cls,html,boxE)};

  /* ---- 통화 흐름: 상대 소개 → 신호음 → 듣고 고르기 → 상황 공개 ---- */
  function brief(){
    if(callNo>=CALLS){finish(got>=NEED?null:'short');return}
    callNo++;state='brief';who=people[callNo-1];ok2=0;bad2=0;lastState='';setVictim(who);reveal(null);hudDraw();
    sayE.innerHTML=`<small>${callNo} / ${CALLS}번째 번호</small>${who[0]} · ${who[1]} (${who[3]}세)`;tagsE.innerHTML='';mid.scrollTop=0;
    box('info',`${who[5]}<br>두 번 맞히면 통화 성공, 두 번 틀리면 상대가 끊는다.`);
    choose([{cls:'wide',html:'📞 전화를 건다',fn:dial}]);
  }
  function dial(){state='dial';wait=1.3;sfx('ring');sayE.innerHTML='<small>신호 가는 중</small>뚜루루루…';tagsE.innerHTML='';boxE.innerHTML='';opts=[];acts.innerHTML=''}
  function listen(){
    const k=rnd(Object.keys(STATES).filter(k=>k!==lastState));lastState=k;cur=STATES[k];cur.key=k;state='call';hinted=callNo===1;note=false;
    cur.tags=shuffle(cur.sig.slice()).slice(0,2);cur.line=rnd(cur.say);typed=0;heard=0;sigT=.5;
    reveal(null);tagsE.innerHTML='';sayE.innerHTML='<small>상대의 말</small><span></span>';mid.scrollTop=0;
    cardMenu();hudDraw();
  }
  function cardMenu(at){
    const best=TONES.findIndex(t=>t.id===cur.tone);
    if(note)box('info',NOTE);else if(hinted)box('hint',`💡 <b>${cur.icon} ${cur.who}</b><br>⭐ 표시된 카드를 골라 보세요.`);else boxE.innerHTML='';
    choose(TONES.map((t,i)=>({html:`${hinted&&i===best?'⭐ ':''}${t.n}<small>${t.when}</small>`,fn:()=>answer(i)})).concat([
      {cls:'util',off:hinted||!hints,html:hinted?'💡 힌트 켜짐':`💡 힌트 (${hints}번 남음)`,fn:()=>{hints--;hinted=true;note=false;cardMenu(best)}},
      {cls:'util',html:note?'📖 수첩 닫기':'📖 단서 수첩',fn:()=>{note=!note;cardMenu(5);if(note)boxE.scrollIntoView({block:'nearest'})}}]),at!==undefined?at:hinted?best:0);
  }
  function showSigs(explain){tagsE.innerHTML=cur.tags.slice(0,explain?2:heard).map(t=>`<span>${t[0]}${explain?`<i>→ ${t[1]}</i>`:''}</span>`).join('')}
  function answer(i){
    const t=TONES[i],ok=t.id===cur.tone,best=TONES.find(x=>x.id===cur.tone);
    typed=cur.line.length;sayE.querySelector('span').textContent=`“${cur.line}”`;heard=2;showSigs(true);reveal(cur.key);state='gap';
    if(ok){right++;ok2++;sfx('ok')}else{wrong++;bad2++;lives--;sfx('no')}
    box(ok?'ok':'no',`<b>${ok?'✅ 먹혔다!':'❌ 어긋났다'}</b><br>${t.act}<br>상대는 <b>${cur.icon} ${cur.who}</b> 상태였다.${ok?'':` 맞는 카드는 <b>${best.n}</b>.`}`);
    mid.scrollTop=0;hudDraw();
    let label='▶ 이어서 듣기',next=listen;
    if(lives<=0){label='🚨 …밖이 소란스럽다';next=()=>finish('report')}
    else if(ok2>=2||bad2>=2){label='▶ 통화 마무리';next=hang}
    choose([{cls:'wide',html:label,fn:next}]);
  }
  function hang(){
    state='between';const win=ok2>=2;reveal(null);tagsE.innerHTML='';mid.scrollTop=0;
    if(win){got++;const take=1000+Math.floor(Math.random()*5)*200;money+=take;story.push(`💸 ${who[0]} (${who[1]}) — ${who[6]}`);sfx('cash');sayE.innerHTML='<small>통화 종료</small>🎉 통화 성공';box('ok',`<b>+${take.toLocaleString()}만원</b><br><span style="color:#ffc4cc">전화 너머에서는: ${who[6]}</span>`)}
    else{story.push(`🛡️ ${who[0]} (${who[1]}) — 전화를 끊어 돈을 지켰다.`);sayE.innerHTML='<small>통화 종료</small>뚜… 뚜…';box('no',`상대가 먼저 끊었다.<br>${who[0]}의 돈은 무사하다.`)}
    hudDraw();choose([{cls:'wide',html:callNo<CALLS?'📇 다음 번호 보기':'🧾 정산하기',fn:brief}]);
  }

  function finish(why){
    if(end)return;state='over';opts=[];acts.innerHTML='';
    const ok=!why,pay=why==='report'?0:money;
    const grade=ok?(got===CALLS&&lives===3?'S':got===CALLS?'A':'B'):'C';
    const score=ok?1000+got*250+lives*150:why==='short'?150+got*150:100;
    end={score,grade,stats:{escaped:ok,net:pay,calls:got,right,wrong,reason:why||'goal'}};
    const [h,p]=why==='report'?['🚨 112 신고','상대가 전화를 끊고 곧바로 신고했다. 콜 룸의 문이 열렸다.']:why==='short'?['📒 상납 미달','성공한 통화가 모자란다. 본부장은 당신 몫에서 깎겠다고 한다.']:['💼 마감',`${got}통의 전화에서 돈을 챙기고 회선을 뽑았다.`];
    const tips=Object.values(STATES).map(s=>`• ${s.tip}`).join('<br>');
    setTimeout(()=>overlay([
      `<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:32px;color:#ffd447">${grade}</b><br>검은돈 <b>+${pay.toLocaleString()}만원</b> · 맞힌 응대 ${right} / ${right+wrong}</p>${story.length?`<div class="card">${story.join('<br>')}</div>`:''}<p style="color:#ff9aa8">📉 도덕성·평판 하락 — ${ok?'그 돈은 누군가의 월세였고, 병원비였다.':'전화 너머의 사람을 속인 대가는 결국 돌아온다.'}</p>`,
      `<h2>🛡️ 이렇게 막아요</h2><div class="card">${tips}</div><p>돈이나 개인정보를 요구하는 전화는<br><b style="color:#ffd447">일단 끊고 112</b>에 확인하세요.</p>`],'돌아가기 (K)',done),800);
  }
  function done(){cleanup();resolve(end)}

  /* 설명 창: 여러 쪽을 넘겨 본다 */
  let ovOff=null;
  function overlay(pages,lastLabel,after){
    let p=0,at=0,o=null,bs=[];
    const mk=i=>{at=(i+bs.length)%bs.length;bs.forEach((b,k)=>b.classList.toggle('sel',k===at))};
    function page(){
      if(o)o.remove();o=el('div','ov',pages[p]);const last=p===pages.length-1;
      const list=[[last?lastLabel:`다음 (${p+1}/${pages.length}) K`,()=>{audio();if(last){ovOff();o.remove();after()}else{p++;page()}}]];
      if(p>0)list.push(['◀ 이전',()=>{p--;page()}]);
      bs=list.map(([label,fn])=>{const b=el('button','',label,o);b.onclick=fn;return b});mk(0);
    }
    const kk=e=>{const c=e.code;if(c==='KeyK'||c==='Enter'){if(!e.repeat)bs[at].onclick()}else if(c==='KeyS'||c==='ArrowDown')mk(at+1);else if(c==='KeyW'||c==='ArrowUp')mk(at-1);else return;e.preventDefault();e.stopImmediatePropagation()};
    addEventListener('keydown',kk,true);ovOff=()=>removeEventListener('keydown',kk,true);page();
  }
  const kd=e=>{if(wrap.querySelector('.ov'))return;const c=e.code;
    const step=d=>{if(!opts.length)return;let i=sel;for(let n=0;n<opts.length;n++){i=(i+d+opts.length)%opts.length;if(!opts[i].off)break}mark(i)};
    if(c==='KeyK'||c==='Enter'){if(!e.repeat)pick(sel)}else if(c==='KeyS'||c==='ArrowDown')step(1);else if(c==='KeyW'||c==='ArrowUp')step(-1);else return;e.preventDefault();e.stopPropagation()};
  addEventListener('keydown',kd,true);

  function tick(dt){
    if(state==='dial'){wait-=dt;if(wait<=0)listen();return}
    if(state!=='call')return;
    if(typed<cur.line.length){typed=Math.min(cur.line.length,typed+dt*18);sayE.querySelector('span').textContent=`“${cur.line.slice(0,Math.floor(typed))}${typed<cur.line.length?'':'”'}`}
    if(heard<2){sigT-=dt;if(sigT<=0){heard++;sigT=1.3;showSigs(false);sfx(cur.tags[heard-1][2])}}
  }
  const amp=x=>{if(state!=='call'||!cur)return state==='dial'?.25:.05;const [a,j]=cur.wave;return a*(.45+.55*Math.abs(Math.sin(x*.11+clock*5)*Math.sin(x*.031-clock*2)))+j*.3*Math.sin(x*.9+clock*31)*Math.sin(x*.17+clock*13)};
  function draw(){
    const w=wave.clientWidth,h=wave.clientHeight;if(!w||!h)return;if(wave.width!==w||wave.height!==h){wave.width=w;wave.height=h}
    const g=wave.getContext('2d');g.clearRect(0,0,w,h);g.strokeStyle=lives<2?'#ff6a7a':'#3affc0';g.lineWidth=1.5;g.beginPath();
    for(let x=0;x<=w;x+=2){const y=h/2+amp(x)*(h/2-4)*Math.sin(x*.35+clock*14);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  }
  let raf=0,last=performance.now(),cleaned=false,vw=0,vh=0,panes=null;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);ovOff&&ovOff();try{ac&&ac.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  /* 화면 나누기: 넓으면 좌우, 높으면 위아래 */
  function layout(w,h){
    renderer.setSize(w,h,false);const side=w/h>1.3,pw=side?w/2:w,ph=side?h:h/2;
    panes={them:[0,side?0:h-ph,pw,ph],us:[side?pw:0,0,pw,ph]};
    const fit=(cam,x,y,z,tx,ty,dist)=>{cam.aspect=pw/ph;const d=dist*Math.max(1,1.05/cam.aspect);cam.position.set(x,y+(d-dist)*.2,z+d);cam.lookAt(tx,ty,z);cam.updateProjectionMatrix()};
    fit(themCam,.5,2.7,-.4,.35,1.55,5.8);fit(usCam,1.1,3,-.6,.3,1.7,6.2);
    const put=(e,x,y)=>{e.style.left=x+8+'px';e.style.top=y+8+'px';e.style.maxWidth=pw-(side?16:60)+'px'};
    put(capThem,0,0);put(capUs,side?pw:0,side?0:ph);
  }
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt;tick(dt);draw();
    const w=view.clientWidth,h=view.clientHeight;
    if(w&&h&&(w!==vw||h!==vh)){vw=w;vh=h;layout(w,h)}
    pose(me,'idle',clock);arm(me,0,-1.1);arm(me,1,-1.1);pose(boss,'idle',clock+1.3);
    eq.forEach((b,i)=>{b.scale.y=Math.max(.05,Math.abs(amp(i*23))*1.8);b.material.color.setHex(lives<2?0xff5a6a:0x3affc0)});
    phoneLamp.visible=state!=='dial'||Math.floor(clock*6)%2===0;
    if(victim){pose(victim,'idle',clock);arm(victim,1,-2.3);const scared=shown==='panic';victim.g.position.x=-.35+(scared?Math.sin(clock*34)*.035:0);if(scared)arm(victim,0,-2.6)}
    if(shown==='other'){pose(family,'idle',clock);tvS.material.color.setHex(Math.floor(clock*5)%2?0x6ac8ff:0x9ad8ff)}
    if(shown==='panic')bangs.forEach((m,i)=>m.position.y=2.7+Math.sin(clock*9+i*2)*.12);
    if(shown==='stop'){pose(teller,'idle',clock);arm(teller,0,-1.5);numS.visible=Math.floor(clock*2)%2===0}
    pcS.material.color.setHex(Math.floor(clock*3)%5?0xeef6ff:0xd8e8ff);
    if(panes){renderer.setScissorTest(true);for(const [sc,cam,r] of[[them,themCam,panes.them],[us,usCam,panes.us]]){renderer.setViewport(...r);renderer.setScissor(...r);renderer.render(sc,cam)}}
    raf=requestAnimationFrame(frame)}
  wrap.__test={get state(){return state},get cur(){return cur},get lives(){return lives},get got(){return got},pick:i=>pick(i),get opts(){return opts.map(o=>o.b.textContent)},tick,TONES};
  setVictim(people[0]);reveal(null);hudDraw();raf=requestAnimationFrame(frame);
  overlay([`<h2 class="howh">📞 보이스 파서</h2><p>창문 없는 콜 룸. "세 통 중 두 통만 건져."<br>전화 너머 소리 2개를 듣고 맞는 카드를 골라라.</p><p>🤫 은밀: 곁에 누가 있다 · 🧊 냉철: 따져 묻는다<br>🕊️ 안심: 겁에 질렸다 · 🔀 전환: 밖에서 말린다<br>W S 고르기 · K 결정 (세 번 틀리면 신고당한다)</p>`],'시작하기 (K)',brief);
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_voice={title:'보이스 파서',run};
})();
