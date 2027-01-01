/* ===== 📹 사이버 렉카 게임 — 더블 플립: 렉카의 눈물 (음지 직업 전용 미니게임) =====
 * 남을 저격하던 렉카가 역풍을 맞았다. ① 유출된 증거와 어긋나지 않게 해명문을 짜고 ② 라이브 방송에서 채팅 질문을 받아넘긴다.
 * 목표: 방송이 끝날 때 동정 여론 80% 이상. 실패: 모순 100%(주작 확정) 또는 법적 압박 100%.
 * 조작: 누르기 · W S 로 고르고 K 로 결정.
 * 인물·사건은 모두 가짜이고 선택지는 두루뭉술하게 둔다. 끝에는 거짓 해명을 알아보는 법을 알려 준다. */
(function(){
const START=25,NEED=80,LIMIT=15,QUESTIONS=5;
const ACTS=[
  {id:'cry',n:'😢 눈물 호소',when:'실망한 팬에게',act:'고개를 숙이고 목소리를 떨며 말한다.'},
  {id:'sue',n:'⚖️ 강경 역고소',when:'헛소문을 퍼뜨릴 때',act:'정색하고 법적 대응을 꺼낸다.'},
  {id:'blame',n:'👉 제보자 탓',when:'“누가 시켰냐” 물을 때',act:'나도 속은 사람이라며 화살을 돌린다.'},
  {id:'mud',n:'🌀 타깃 물타기',when:'남 이야기를 궁금해할 때',act:'다른 사람의 이야기를 슬쩍 꺼낸다.'}];
/* 채팅 질문 [맞는 대응, 아이디, 글] */
const ASK={
  cry:[['cry','달빛고양이','믿었는데 진짜 실망이에요…'],['cry','초코라떼','3년 구독했는데 내가 뭘 본 거지'],['cry','새벽버스','솔직히 미안하단 말 한마디가 듣고 싶었어요'],['cry','감자돌이','응원했던 내가 바보 같아요']],
  sue:[['sue','익명7741','너 조폭이랑 친하다며? 다 아는 얘기임'],['sue','팩트폭격기','탈세도 했다던데? 증거는 없지만'],['sue','지나가던행인','얘 학력도 다 가짜래 ㅋㅋ'],['sue','음모론자','외국에 빌딩 샀다는 소문 진짜?']],
  blame:[['blame','탐정토끼','그 영상 누가 준 거야? 시킨 사람 있지?'],['blame','냉정한곰','확인은 하고 올린 거야? 원본 어디서 났어'],['blame','밤샘러','뒤에 누가 있는지부터 말해'],['blame','돋보기','제보 받았다며. 그 사람 누구야']],
  mud:[['mud','팝콘각','근데 A씨 건은 어떻게 됐어?'],['mud','구경꾼','옆 채널도 똑같은 짓 했다던데 아는 거 있어?'],['mud','다음떡밥','다음 폭로는 누구야?'],['mud','심심해','솔직히 업계에 더 심한 애들 있지 않음?']]};
/* 시나리오: 증거 · 해명 칸마다 카드 [글, 동정, 모순, 압박, 이유] */
const CASES=[
  {id:'a',n:'💰 뒷돈·입막음 녹취 유출',story:'“돈을 주면 영상을 내려 주겠다”는 당신 목소리가 퍼졌다.',frame:'피해자와 합의를 중재한 사람',
   proof:['🎙️ 녹취: 당신 목소리로 금액을 말한다','🧾 당신 계좌에 돈이 들어온 기록'],
   slots:[
    {q:'첫마디',cards:[['그 녹취 속 목소리는 제가 아닙니다.',0,35,0,'녹취의 목소리를 부정하면 음성 분석 한 번에 들통난다.'],['제 목소리가 맞습니다. 앞뒤가 잘린 것이 문제입니다.',14,0,0,'숨길 수 없는 것은 인정하고, 뜻만 바꿨다.'],['녹취를 퍼뜨린 사람부터 고소하겠습니다.',4,8,22,'첫마디부터 고소를 꺼내면 더 수상해 보인다.']]},
    {q:'돈 이야기',cards:[['돈은 한 푼도 받은 적이 없습니다.',0,35,0,'입금 기록이 있다. 바로 반박당한다.'],['양쪽 합의금을 잠시 맡아 전달하려던 것입니다.',14,6,0,'기록과 어긋나지 않는 핑계다.'],['개인 사정이라 말할 수 없습니다.',3,12,0,'피하는 모습은 의심을 키운다.']]},
    {q:'마무리',cards:[['피해자분께 먼저 확인받고 말씀드리겠습니다.',12,0,0,'시간을 벌면서 착해 보인다.'],['피해자도 고마워했습니다.',2,28,6,'확인되지 않은 남의 말을 지어내면 바로 반박이 온다.'],['여러분만은 저를 믿어 주세요.',7,4,0,'무난하지만 내용이 없다.']]}]},
  {id:'b',n:'🎬 악마의 편집 풀영상 공개',story:'당신이 잘라 붙인 영상의 원본이 통째로 올라왔다. 내용이 정반대였다.',frame:'나도 속은 사람 · 건강이 나빠진 사람',
   proof:['📼 원본 영상: 앞뒤 말을 잘라 낸 것이 보인다','💬 당신이 편집자에게 “여기 잘라”라고 보낸 메시지'],
   slots:[
    {q:'첫마디',cards:[['원본을 봤습니다. 제 영상에 문제가 있었습니다.',14,0,0,'원본이 있으니 인정이 가장 덜 다친다.'],['원본이 조작된 것입니다.',0,35,8,'원본을 가짜라고 하면 비교 영상이 바로 나온다.'],['요즘 몸이 많이 안 좋았습니다.',7,10,0,'사과 없이 아프다는 말부터 하면 핑계로 보인다.']]},
    {q:'편집 이야기',cards:[['편집에는 전혀 관여하지 않았습니다.',0,35,0,'당신이 보낸 메시지가 남아 있다.'],['제보만 믿고 급하게 잘랐습니다. 저도 속았습니다.',14,6,0,'자른 건 인정하고 이유를 남에게 돌렸다.'],['원래 방송은 다 편집합니다.',0,14,0,'뻔뻔하다는 반응이 쏟아진다.']]},
    {q:'마무리',cards:[['치료받으며 돌아보겠습니다.',12,0,0,'건강 이야기는 마지막에 해야 동정을 산다.'],['억울해서 잠도 못 잤습니다. 고소도 생각 중입니다.',3,6,20,'가해자가 억울하다고 하면 역풍이 분다.'],['앞으로도 진실만 전하겠습니다.',4,12,0,'방금 거짓이 드러났는데 하기엔 이른 말이다.']]}]},
  {id:'c',n:'⚔️ 경쟁 렉카 합동 저격',story:'경쟁 채널 셋이 동시에 당신의 과거를 터뜨렸다.',frame:'맞불 폭로 후 은퇴하는 척',
   proof:['📸 당신이 협찬을 숨기고 광고한 캡처','🗓️ 지난달 “은퇴는 절대 없다”고 한 방송'],
   slots:[
    {q:'첫마디',cards:[['광고 표시를 빠뜨린 것은 맞습니다.',14,0,0,'캡처가 있는 것은 먼저 인정한다.'],['협찬은 단 한 번도 받은 적 없습니다.',0,35,0,'캡처가 돌고 있다.'],['저를 깐 채널들 다 끝장내겠습니다.',2,8,24,'위협은 그대로 신고 사유가 된다.']]},
    {q:'상대 이야기',cards:[['저들이 왜 지금 터뜨렸는지 생각해 주세요.',13,4,6,'사실을 지어내지 않고 의심만 돌렸다.'],['저들은 모두 범죄자입니다.',0,14,30,'근거 없는 단정은 곧바로 고소감이다.'],['남 얘기는 하지 않겠습니다.',8,0,0,'안전하지만 분위기는 못 바꾼다.']]},
    {q:'마무리',cards:[['잠시 마이크를 내려놓고 생각하겠습니다.',13,0,0,'“은퇴”라는 말을 피하면서 은퇴처럼 보인다.'],['은퇴는 생각해 본 적도 없었는데, 오늘 끝냅니다.',9,18,0,'지난달 말과 비교 영상이 돈다.'],['여러분이 붙잡아 주면 남겠습니다.',4,14,0,'붙잡아 달라는 속이 훤히 보인다.']]}]}];

const CSS=`#mgWreck{position:absolute;inset:0;background:#08060c;overflow:hidden;display:flex;color:#f4eefc;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;word-break:keep-all;user-select:none;-webkit-user-select:none}
#mgWreck .view{flex:1 1 0;min-width:0;min-height:0;position:relative;overflow:hidden}#mgWreck .view canvas{display:block;width:100%;height:100%}
#mgWreck .live{position:absolute;left:10px;top:max(10px,env(safe-area-inset-top));background:rgba(10,6,16,.86);border:1px solid #5a3a7a;border-radius:10px;padding:5px 11px;font-weight:800;font-size:13px;pointer-events:none}
#mgWreck .live i{font-style:normal;color:#ff4a5a}
#mgWreck button.snd{position:absolute;right:8px;top:max(8px,env(safe-area-inset-top));padding:4px 9px;font-size:15px}
#mgWreck .donate{position:absolute;left:10px;bottom:10px;display:flex;flex-direction:column;gap:5px;pointer-events:none}
#mgWreck .donate span{background:linear-gradient(90deg,#ffcf4a,#ff9a4a);color:#201000;font-weight:800;font-size:13px;border-radius:9px;padding:5px 11px;animation:wrIn .3s,wrOut .5s 2.6s forwards}
@keyframes wrIn{from{opacity:0;transform:translateX(-20px)}}@keyframes wrOut{to{opacity:0;transform:translateY(-10px)}}
#mgWreck .panel{flex:0 0 min(470px,55%);min-height:0;display:flex;flex-direction:column;background:#120c1c;border-left:1px solid #2e2046}
#mgWreck .hud{display:grid;grid-template-columns:1fr 1fr;gap:5px 12px;padding:max(8px,env(safe-area-inset-top)) 12px 6px;font-size:12px;color:#b8a8d0}
#mgWreck .hud b{float:right;color:#fff}#mgWreck .bar{clear:both;height:7px;border-radius:4px;background:#2a1e3e;overflow:hidden;position:relative}#mgWreck .bar i{display:block;height:100%;transition:width .4s}#mgWreck .bar u{position:absolute;top:0;bottom:0;width:2px;background:#fff}
#mgWreck .chat{flex:0 0 78px;margin:0 12px;overflow:hidden;background:#0a0712;border:1px solid #2e2046;border-radius:9px;padding:4px 9px;font-size:12px;line-height:1.55;display:flex;flex-direction:column;justify-content:flex-end;color:#c8bedc}
#mgWreck .chat div{animation:wrIn .25s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 0 auto}#mgWreck .chat b{color:#8ad8ff;margin-right:6px}
#mgWreck .mid{flex:1 1 0;min-height:70px;overflow:auto;padding:8px 12px}
#mgWreck .ttl{font-size:11px;color:#a890c8;font-weight:800}
#mgWreck .q{font-size:17px;font-weight:800;line-height:1.5;margin:2px 0 6px;background:#1e1430;border-radius:11px;padding:9px 12px;animation:wrIn .3s}#mgWreck .q b{color:#8ad8ff;display:block;font-size:12px}
#mgWreck .proof{font-size:13px;border:1px solid #7a5a2a;background:#241a0c;color:#ffe0a0;border-radius:9px;padding:6px 10px;margin-bottom:5px}
#mgWreck .box{margin-top:8px;border-radius:10px;padding:8px 11px;font-size:13px;line-height:1.6;animation:wrIn .3s}
#mgWreck .box.ok{background:#103222;color:#b0ffd0}#mgWreck .box.no{background:#3a1220;color:#ffc4d0}#mgWreck .box.info{background:#1a1230;color:#d8ccf0}#mgWreck .box.hint{background:#2a2408;color:#ffe48a}
#mgWreck .time{height:5px;margin:0 12px;border-radius:3px;background:#c87aff;flex:0 0 auto}
#mgWreck .acts{flex:0 0 auto;max-height:54%;overflow:auto;padding:8px 12px max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;gap:6px}
#mgWreck button{font:inherit;font-weight:800;font-size:14px;color:#f4eefc;background:#1e1430;border:2px solid #4a3268;border-radius:11px;padding:8px 10px;cursor:pointer;text-align:left;line-height:1.45}
#mgWreck button.sel{border-color:#ffd447;background:#33214e;box-shadow:0 0 12px rgba(255,212,71,.25)}#mgWreck button:disabled{opacity:.4}
#mgWreck button small{display:block;color:#b0a0c8;font-weight:500;font-size:11px}
#mgWreck button.wide{grid-column:1/-1}#mgWreck button.util{grid-column:1/-1;text-align:center;font-size:12px;padding:5px}
#mgWreck .ov{position:absolute;inset:0;background:rgba(8,4,14,.95);display:flex;flex-direction:column;align-items:center;gap:11px;text-align:center;padding:20px 16px 40px;overflow:auto;box-sizing:border-box;z-index:3}
#mgWreck .ov>*{width:100%;max-width:490px;margin:0;box-sizing:border-box}#mgWreck .ov>:first-child{margin-top:auto}#mgWreck .ov>:last-child{margin-bottom:auto}
#mgWreck .ov h2{font-size:26px;color:#d89aff;text-shadow:0 0 16px #7a2ac8}#mgWreck .ov p{line-height:1.7;font-size:15px}
#mgWreck .ov .card{background:#1a1030;border:1px solid #4a3268;border-radius:12px;padding:10px 13px;text-align:left;font-size:14px;line-height:1.75}
#mgWreck .ov button{flex:0 0 auto;text-align:center;max-width:340px}
@media (max-aspect-ratio:1/1){#mgWreck{flex-direction:column}#mgWreck .view{flex:0 0 27%}#mgWreck .panel{flex:1 1 0;width:100%;border-left:0}#mgWreck .chat{flex-basis:44px}#mgWreck .hud{padding-top:6px}#mgWreck .q{font-size:15px}#mgWreck button{font-size:13px}}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgWreckCss')){const s=document.createElement('style');s.id='mgWreckCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgWreck';root.appendChild(wrap);
  const el=(tag,cls,html,par)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;(par||wrap).appendChild(d);return d};
  const view=el('div','view'),panel=el('div','panel');
  const liveE=el('div','live','⚫ 방송 준비',view),sndB=el('button','snd','🔊',view),donE=el('div','donate','',view);
  const hud=el('div','hud',['💜 동정 여론','🧩 모순','⚖️ 법적 압박','💰 후원·합의금'].map(n=>`<div>${n}<b></b><div class="bar"><i></i></div></div>`).join(''),panel);
  el('u','',null,hud.children[0].querySelector('.bar')).style.left=NEED+'%';
  const chatE=el('div','chat','',panel),mid=el('div','mid','',panel),timeBar=el('div','time','',panel),acts=el('div','acts','',panel);

  /* ---- 소리 ---- */
  let ac=null,muted=false;
  const audio=()=>{if(muted)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){ac=null}return ac};
  function tone(f,d,at,vol,type,to){const a=audio();if(!a)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.linearRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol||.07,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
  const sfx={ok:()=>{tone(660,.14,0,.07,'triangle');tone(990,.3,.12,.07,'triangle')},no:()=>tone(220,.35,0,.09,'sawtooth',110),coin:()=>{for(let i=0;i<3;i++)tone(1100+i*260,.14,i*.07,.05,'square')},ask:()=>tone(520,.12,0,.05,'triangle',700),tick:()=>tone(880,.05,0,.04,'square')};
  sndB.onclick=()=>{muted=!muted;sndB.textContent=muted?'🔇':'🔊'};

  /* ---- 3D: 방송 방 ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));view.insertBefore(renderer.domElement,liveE);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0c0814);
  const cam=new THREE.PerspectiveCamera(40,1,.1,60);
  const hemi=new THREE.HemisphereLight(0xa890e8,0x20142c,.75);scene.add(hemi);
  const key=new THREE.PointLight(0xfff0e0,.8,9);key.position.set(0,2.6,2.6);scene.add(key);
  const neon=new THREE.PointLight(0xc04aff,.8,10);neon.position.set(-2.6,3.4,-1.6);scene.add(neon);
  const ML=c=>new THREE.MeshLambertMaterial({color:c}),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const mesh=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const BX=(w,h,d,mt,x,y,z,par)=>mesh(new THREE.BoxGeometry(w,h,d),mt,x,y,z,par);
  BX(16,.2,11,ML(0x1c1426),0,-.1,0);BX(16,8,.2,ML(0x1a1228),0,4,-3);
  function signTex(text,color){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='bold 62px sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor=color;g.shadowBlur=22;g.fillStyle='#fff';g.fillText(text,256,66);g.fillText(text,256,66);return new THREE.CanvasTexture(c)}
  mesh(new THREE.PlaneGeometry(3,.75),new THREE.MeshBasicMaterial({map:signTex('진실 렉카 TV','#c04aff'),transparent:true}),0,3.72,-2.88);
  /* 증거 보드 · 구독자 상패 · 선반 */
  BX(2,1.5,.08,ML(0x6a4a2a),-1.9,2.6,-2.85);const papers=[[-2.4,2.95],[-1.6,2.85],[-2.1,2.3],[-1.35,2.35]].map(([x,y],i)=>{const p=BX(.55,.42,.02,MB([0xf4f0e0,0xffe08a,0xf4f0e0,0xffb0b0][i]),x,y,-2.79);p.rotation.z=(i-1.5)*.09;return p});
  for(const [x,c] of[[1.35,0xd8d8e0],[2.1,0xe8c050]]){BX(.62,.82,.06,ML(0x14101c),x,2.8,-2.86);BX(.34,.34,.03,MB(c),x,2.85,-2.8)}
  BX(1.8,.1,.5,ML(0x3a2a4a),1.8,1.9,-2.6);for(let i=0;i<5;i++)BX(.18,.45-i%3*.06,.3,ML([0xc04a6a,0x4a8ac0,0xc0a04a][i%3]),1.2+i*.24,2.17-i%3*.03,-2.6);
  /* 방음벽 · 네온 띠 · 방송 살림 */
  {
    const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
    const pl=(par,w,h,map,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map},o||{})));m.position.set(x,y,z);par.add(m);return m};
    const flat=(par,w,d,map,x,y,z,o)=>{const m=pl(par,w,d,map,x,y,z,o);m.rotation.x=-Math.PI/2;return m};
    const wood=(cols)=>cv(1024,704,(g,w,h)=>{for(let y=0,r=0;y<h;y+=44,r++){for(let x=-(r*131%240);x<w;x+=240){g.fillStyle=cols[(r+(x/240|0)+3)%3];g.fillRect(x,y,238,42);g.fillStyle='rgba(255,230,200,.1)';g.fillRect(x,y,238,3)}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,y+42,w,2)}});
    const rug=(c1,c2)=>cv(256,176,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c2;g.lineWidth=7;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);g.beginPath();g.ellipse(w/2,h/2,52,34,0,0,7);g.stroke()});
    const foam=cv(1024,512,(g,w,h)=>{for(let y=0;y*64<h;y++)for(let x=0;x*64<w;x++){const X=x*64,Y=y*64,hor=(x+y)%2;g.fillStyle='#2a2038';g.fillRect(X,Y,64,64);for(let k=0;k<4;k++){g.fillStyle='#3d3054';hor?g.fillRect(X+2,Y+3+k*16,60,6):g.fillRect(X+3+k*16,Y+2,6,60);g.fillStyle='#181222';hor?g.fillRect(X+2,Y+9+k*16,60,6):g.fillRect(X+9+k*16,Y+2,6,60)}}});
    pl(scene,16,8,foam,0,4,-2.89);
    flat(scene,16,11,wood(['#3a2838','#322232','#422e40']),0,.012,0);flat(scene,6,3.6,rug('#2a1a4a','#c04aff'),0,.024,.6);
    BX(8.4,.07,.06,MB(0xc04aff),0,4.28,-2.82);BX(8.4,.07,.06,MB(0x3ad8ff),0,.9,-2.82);for(const x of[-4.2,4.2])BX(.07,3.4,.06,MB(0xff3a8a),x,2.6,-2.82);
    const thumb=(t,c)=>cv(256,160,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#ffe23a';g.font='900 54px sans-serif';g.textAlign='center';g.lineWidth=9;g.strokeStyle='#14101c';g.strokeText(t,w/2,104);g.fillText(t,w/2,104);g.fillStyle='#fff';g.beginPath();g.moveTo(20,18);g.lineTo(54,36);g.lineTo(20,54);g.fill()});
    pl(scene,1.45,.9,thumb('충격!','#c83a4a'),-3.4,3.2,-2.8).rotation.z=.07;pl(scene,1.45,.9,thumb('단독','#3a5ac8'),-3.5,2.0,-2.8).rotation.z=-.06;pl(scene,1.45,.9,thumb('실화?','#8a3ac8'),3.4,3.1,-2.8).rotation.z=-.07;
    for(const s of[-1,1]){BX(.07,2.6,.07,ML(0x4a4654),s*3.3,1.3,-.5);BX(.9,.9,.28,ML(0x14121a),s*3.3,2.85,-.5).rotation.y=-s*.5;BX(.74,.74,.04,MB(s<0?0xffe8c8:0xd8c8ff),s*3.24,2.85,-.34).rotation.y=-s*.5;BX(.8,.06,.8,ML(0x2a2830),s*3.3,.06,-.5)}
    for(let i=0;i<4;i++)BX(.8,.1,.8,ML(i%2?0xc8a870:0xb89860),-2.9+i*.03,.08+i*.11,1.1).rotation.y=i*.2;for(let i=0;i<6;i++)BX(.15,.3,.15,ML([0x3ae89a,0xe84a5a,0x3a9ae8][i%3]),2.7+(i%3)*.22,.16,.9+Math.floor(i/3)*.25);
    BX(1.4,1.1,.7,ML(0x3a2a4a),-4.6,.55,-2.4);BX(1.5,.08,.8,ML(0x5a4470),-4.6,1.14,-2.4);BX(.5,.5,.5,ML(0xc87a50),4.6,.25,-2.3);for(let i=0;i<6;i++)BX(.38-i*.03,.18,.38-i*.03,ML(i%2?0x3a7a50:0x4a9060),4.6+((i%3)-1)*.14,.6+i*.16,-2.3)}
  /* 책상과 장비 */
  BX(4.2,.14,1.5,ML(0x2a1e38),0,1.15,.75);for(const x of[-1.95,1.95])BX(.12,1.15,1.3,ML(0x1a1226),x,.57,.75);
  BX(1.1,.7,.07,ML(0x0c0a12),-1.35,1.75,.35).rotation.y=.45;const scr=BX(1,.6,.02,MB(0x4a2a7a),-1.33,1.75,.39);scr.rotation.y=.45;
  BX(.05,.55,.05,ML(0x44404c),.75,1.5,.95);BX(.17,.3,.17,ML(0x14121a),.68,1.86,.9).rotation.z=.4;
  const ring=mesh(new THREE.TorusGeometry(.42,.055,10,32),MB(0xfff4e0),1.25,2.1,.55);ring.rotation.y=-.4;BX(.06,.7,.06,ML(0x222028),1.25,1.45,.55);
  const rec=BX(.11,.11,.11,MB(0xff2a3a),1.25,2.62,.55);
  BX(.2,.26,.2,ML(0xd8d0e8),-.55,1.36,1.05);
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  let me=null;try{if(W3.person)me=W3.person({male,age:29,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'사이버 렉카',noProp:true,outfit:{top:0x2a2236,bottom:0x1a1620,shoe:0x101014,jacket:0x3a2a52,tie:null,ribbon:null,skirt:false}})}catch(e){me=null}
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,ML(0x3a2a52),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);me={g,arms:[],fake:true}}
  scene.add(me.g);me.g.position.set(0,0,-.15);
  const headTop=new THREE.Box3().setFromObject(me.g).max.y;
  const tears=[-1,1].map(s=>mesh(new THREE.SphereGeometry(.055,8,8),MB(0x8ad8ff),s*.14,headTop-.55,.42,me.g));
  const anger=new THREE.Group();anger.position.set(.5,headTop+.05,.2);me.g.add(anger);for(const a of[0,Math.PI/2]){BX(.34,.08,.05,MB(0xff3a3a),0,0,0,anger).rotation.z=a+.78}
  let emo='idle',emoT=0;

  /* ---- 상태 ---- */
  let state='ready',phase='',cs=null,symp=START,contra=0,law=0,money=0,slot=0,qn=0,cur=null,left=LIMIT,clock=0,opts=[],sel=0,end=null,hints=2,hinted=false,cries=0,right=0,wrong=0,chatT=0,picks=[],deck=null;
  const rnd=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const clamp=v=>Math.max(0,Math.min(100,v));
  const NAMES=['라면먹는곰','고구마','익명12','새싹','퇴근요정','붕어빵','민트초코','다람쥐'];
  const CHAT={bad:['또 거짓말이네','영상 박제함','신고 눌렀다','구독 취소','변명 그만','ㅋㅋ 연기 어색'],mid:['일단 들어보자','뭐가 맞는 거야','팝콘 가져옴','해명 언제 함?','양쪽 다 봐야지','음…'],good:['힘내세요 ㅠㅠ','저는 믿어요','얼마나 힘들었을까','악플 너무하네','후원 갑니다','돌아오세요']};
  function chat(name,text){el('div','',`<b>${name}</b>${text}`,chatE);while(chatE.children.length>5)chatE.firstChild.remove()}
  function idleChat(){const k=symp>=65?'good':symp<35||contra>=50?'bad':'mid';chat(rnd(NAMES),rnd(CHAT[k]))}
  function donate(n){money+=n;el('span','',`💰 ${rnd(NAMES)} 님 +${n.toLocaleString()}만원`,donE);while(donE.children.length>3)donE.firstChild.remove();setTimeout(()=>{if(donE.firstChild)donE.firstChild.remove()},3200);sfx.coin()}

  function hudDraw(){
    const v=[[symp,`${Math.round(symp)}% / ${NEED}%`,symp>=NEED?'#7affae':'#c87aff'],[contra,Math.round(contra)+'%',contra<50?'#8ab8ff':contra<75?'#ffb84a':'#ff4a5a'],[law,Math.round(law)+'%',law<50?'#8ab8ff':law<75?'#ffb84a':'#ff4a5a'],[money/30,money.toLocaleString()+'만','#ffd447']];
    [...hud.children].forEach((d,i)=>{d.querySelector('b').textContent=v[i][1];const b=d.querySelector('i');b.style.width=clamp(v[i][0])+'%';b.style.background=v[i][2]});
  }
  function choose(list,at){
    acts.innerHTML='';opts=list.map((o,i)=>{const b=el('button',o.cls||'',o.html,acts);b.disabled=!!o.off;b.onclick=()=>pick(i);return{b,fn:o.fn,off:o.off}});
    mark(at||0);acts.scrollTop=0;
  }
  const mark=i=>{if(!opts[i])return;sel=i;opts.forEach((o,k)=>o.b.classList.toggle('sel',k===i));opts[i].b.scrollIntoView({block:'nearest'})};
  function pick(i){const o=opts[i];if(!o||o.off||state==='over')return;audio();o.fn();hudDraw()}
  const box=(cls,html)=>el('div','box '+cls,html,mid);
  const gain=(a,b,c)=>{symp=clamp(symp+a);contra=clamp(contra+b);law=clamp(law+c)};
  const delta=(a,b,c)=>[a?`💜 동정 ${a>0?'+':''}${a}`:'',b?`🧩 모순 +${b}`:'',c?`⚖️ 압박 +${c}`:''].filter(Boolean).join(' · ')||'변화 없음';
  const busted=()=>contra>=100?'contra':law>=100?'law':null;

  /* ---- 1단계: 해명문 조립 ---- */
  function startCase(c){cs=c;state='play';phase='write';slot=0;picks=[];chatE.innerHTML='';chat('알림','역풍 감지 · 구독자 이탈 중');chat(rnd(NAMES),rnd(CHAT.bad));chat(rnd(NAMES),rnd(CHAT.bad));liveE.innerHTML='📝 해명문 작성 중';papers.forEach(p=>p.visible=true);writeSlot()}
  function writeSlot(){
    const s=cs.slots[slot];hinted=false;timeBar.style.width='0';
    mid.innerHTML=`<div class="ttl">① 해명문 조립 ${slot+1}/3 · 목표 프레임: ${cs.frame}</div>`;
    for(const p of cs.proof)el('div','proof',p,mid);
    el('div','q',`<b>증거와 어긋나지 않게 고르기</b>${s.q}에 뭐라고 쓸까?`,mid);mid.scrollTop=0;
    s.order=s.order||shuffle(s.cards.slice());slotMenu();
  }
  function slotMenu(){
    const s=cs.slots[slot],best=s.order.indexOf(s.cards.reduce((a,b)=>b[1]-b[2]-b[3]>a[1]-a[2]-a[3]?b:a));
    choose(s.order.map((c,i)=>({cls:'wide',html:`${hinted&&i===best?'⭐ ':''}“${c[0]}”`,fn:()=>write(c)})).concat([{cls:'util',off:hinted||!hints,html:hinted?'💡 ⭐ 카드가 가장 안전하다':`💡 힌트 (${hints}번 남음)`,fn:()=>{hints--;hinted=true;slotMenu()}}]),hinted?best:0);
  }
  function write(c){
    const [text,a,b,d,why]=c,good=b<15&&d<15&&a>=10;gain(a,b,d);picks.push(text);state='play';
    mid.innerHTML=`<div class="ttl">① 해명문 조립 ${slot+1}/3</div>`;el('div','q',`<b>내가 쓴 문장</b>“${text}”`,mid);
    box(good?'ok':b>=15||d>=15?'no':'info',`<b>${good?'✅ 빈틈이 없다':b>=15||d>=15?'❌ 구멍이 생겼다':'➖ 무난하다'}</b><br>${why}<br>${delta(a,b,d)}`);
    good?sfx.ok():b>=15||d>=15?sfx.no():sfx.tick();chat(rnd(NAMES),rnd(CHAT[good?'mid':'bad']));
    const fail=busted();
    choose([{cls:'wide',html:fail?'🚨 …터졌다':slot<2?'▶ 다음 문장':'🔴 라이브 켜기',fn:()=>{if(fail)return finish(fail);slot++;slot<3?writeSlot():goLive()}}]);
  }

  /* ---- 2단계: 라이브 해명 방송 ---- */
  function goLive(){
    phase='live';qn=0;cries=0;chatE.innerHTML='';chat('알림','방송이 시작되었습니다');
    /* 다섯 질문: 네 종류가 한 번씩 + 하나 더 */
    const types=shuffle(['cry','sue','blame','mud']);types.push(rnd(types.slice(0,3)));const used={};
    deck=types.map(t=>{used[t]=used[t]||shuffle(ASK[t].slice());return used[t].pop()});
    mid.innerHTML='';el('div','q','<b>② 라이브 해명 방송</b>준비한 해명문을 읽었다. 이제 채팅이 쏟아진다.',mid);
    box('info',`질문의 <b>속뜻</b>을 보고 대응을 고른다.<br>버튼 밑에 언제 쓰는지 적혀 있다. 한 질문에 ${LIMIT}초.`);
    choose([{cls:'wide',html:'▶ 첫 질문 받기',fn:ask}]);
  }
  function ask(){
    cur=deck[qn];qn++;state='ask';left=LIMIT;hinted=false;sfx.ask();
    mid.innerHTML=`<div class="ttl">② 돌발 질문 ${qn}/${QUESTIONS}</div>`;el('div','q',`<b>💬 ${cur[1]}</b>${cur[2]}`,mid);mid.scrollTop=0;
    chat(cur[1],cur[2]);askMenu();
  }
  function askMenu(){
    const best=ACTS.findIndex(a=>a.id===cur[0]);
    choose(ACTS.map((a,i)=>({html:`${hinted&&i===best?'⭐ ':''}${a.n}<small>${a.when}</small>`,fn:()=>react(i)})).concat([{cls:'util',off:hinted||!hints,html:hinted?'💡 ⭐ 를 골라 보자':`💡 힌트 (${hints}번 남음)`,fn:()=>{hints--;hinted=true;askMenu()}}]),hinted?best:0);
  }
  function react(i){
    if(state!=='ask')return;state='play';timeBar.style.width='0';
    const a=i===null?null:ACTS[i],ok=!!a&&a.id===cur[0],best=ACTS.find(x=>x.id===cur[0]);
    let s=ok?10:-5,c=ok?0:a?22:14,d=0,note='';
    if(a){emo=a.id;emoT=2.6;
      if(a.id==='cry'){cries++;if(cries>2){c+=12;note='눈물이 너무 잦다. “또 우냐”는 반응이 나온다.'}}
      if(a.id==='sue'){d=ok?12:22}if(a.id==='blame'){d=ok?8:12}if(a.id==='mud'){d=ok?10:16}}
    gain(s,c,d);ok?right++:wrong++;
    mid.innerHTML=`<div class="ttl">② 돌발 질문 ${qn}/${QUESTIONS}</div>`;el('div','q',`<b>💬 ${cur[1]}</b>${cur[2]}`,mid);
    box(ok?'ok':'no',`<b>${ok?'✅ 여론이 넘어온다':a?'❌ 역효과':'⏱️ 말문이 막혔다'}</b><br>${a?a.act:'화면 속의 당신은 한참 입만 벙긋거린다.'}${ok?'':`<br>이 질문에는 <b>${best.n}</b>이 맞았다.`}${note?'<br>'+note:''}<br>${delta(s,c,d)}`);
    if(ok){sfx.ok();donate(150+Math.round(symp)*3);chat(rnd(NAMES),rnd(CHAT.good))}else{sfx.no();chat(rnd(NAMES),rnd(CHAT.bad))}
    hudDraw();
    const fail=busted();
    choose([{cls:'wide',html:fail?'🚨 …터졌다':qn<QUESTIONS?'▶ 다음 질문':'⏹ 방송 끝내기',fn:()=>{if(fail)return finish(fail);qn<QUESTIONS?ask():finish(symp>=NEED?null:'cold')}}]);
  }

  function finish(why){
    if(end)return;state='over';opts=[];acts.innerHTML='';timeBar.style.width='0';
    const ok=!why;if(ok){const bonus=800+Math.round(symp)*8;money+=bonus}
    const got=ok?money:0,grade=ok?(symp>=95&&contra<20&&law<50?'S':symp>=88&&contra<50?'A':'B'):'C';
    const score=ok?1000+Math.round((symp-NEED)*20+(100-contra)*4+(100-law)*2):why==='cold'?Math.round(symp*5):100;
    end={score,grade,stats:{escaped:ok,net:got,sympathy:Math.round(symp),contradiction:Math.round(contra),legal:Math.round(law),right,wrong,scenario:cs.id,reason:why||'goal'}};
    liveE.innerHTML='⚫ 방송 종료';hudDraw();
    const [h,p]=why==='contra'?['🧨 주작 확정','앞뒤가 안 맞는 말이 편집돼 퍼졌다. 구독자가 빠져나가고 채널이 정지됐다.']:why==='law'?['⚖️ 고소장 도착','협박과 근거 없는 폭로가 그대로 증거가 됐다. 경찰 조사를 받게 됐다.']:why==='cold'?['🧊 싸늘한 채팅창','터지지는 않았지만 아무도 믿지 않는다. 후원은 환불 요청으로 바뀌었다.']:['💜 여론 뒤집기 성공',cs.id==='c'?'“잠시 쉬겠다”고 하고 2주 뒤 새 폭로 영상으로 돌아왔다.':'동정 댓글이 1위에 올랐고 후원이 쏟아졌다.'];
    setTimeout(()=>overlay([
      `<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:32px;color:#ffd447">${grade}</b><br>검은돈 <b>+${got.toLocaleString()}만원</b><br>💜 ${end.stats.sympathy}% · 🧩 ${end.stats.contradiction}% · ⚖️ ${end.stats.legal}%</p><p style="color:#ff9ab0">📉 도덕성·평판 하락 — ${ok?'당신이 저격했던 사람은 여전히 악플 속에 있다.':'남의 삶을 팔아 번 돈은 오래가지 않는다.'}</p>`,
      `<h2>🛡️ 가짜 해명 알아보기</h2><div class="card">• 사과보다 “나도 피해자”가 먼저 나온다<br>• 증거에 있는 것만 인정하고 나머지는 흐린다<br>• 갑자기 건강·눈물·은퇴 이야기를 한다<br>• 다른 사람 이야기로 화제를 돌린다</div><p>자극적인 폭로는 <b style="color:#ffd447">원본과 당사자 말</b>을 확인하기 전까지 퍼 나르지 마세요.</p>`],'돌아가기 (K)',done),700);
  }
  function done(){cleanup();resolve(end)}

  let ovOff=null;
  function overlay(pages,lastLabel,after){
    let p=0,at=0,o=null,bs=[];
    const mk=i=>{at=(i+bs.length)%bs.length;bs.forEach((b,k)=>b.classList.toggle('sel',k===at));bs[at].scrollIntoView({block:'nearest'})};
    const close=()=>{ovOff();o.remove()};
    function page(){
      if(o)o.remove();const pg=pages[p];o=el('div','ov',pg.html||pg);const last=p===pages.length-1;
      const list=pg.choices?pg.choices.map(c=>[c[0],()=>{audio();close();c[1]()}]):[[last?lastLabel:`다음 (${p+1}/${pages.length}) K`,()=>{audio();if(last){close();after()}else{p++;page()}}]];
      if(p>0)list.push(['◀ 이전',()=>{p--;page()}]);
      bs=list.map(([label,fn])=>{const b=el('button','',label,o);b.onclick=fn;return b});at=0;bs.forEach((b,k)=>b.classList.toggle('sel',!k));o.scrollTop=0;
    }
    const kk=e=>{const c=e.code;if(c==='KeyK'||c==='Enter'){if(!e.repeat)bs[at].onclick()}else if(c==='KeyS'||c==='ArrowDown')mk(at+1);else if(c==='KeyW'||c==='ArrowUp')mk(at-1);else return;e.preventDefault();e.stopImmediatePropagation()};
    addEventListener('keydown',kk,true);ovOff=()=>removeEventListener('keydown',kk,true);page();
  }
  const kd=e=>{if(wrap.querySelector('.ov'))return;const c=e.code;
    const step=d=>{if(!opts.length)return;let i=sel;for(let n=0;n<opts.length;n++){i=(i+d+opts.length)%opts.length;if(!opts[i].off)break}mark(i)};
    if(c==='KeyK'||c==='Enter'){if(!e.repeat)pick(sel)}else if(c==='KeyS'||c==='ArrowDown')step(1);else if(c==='KeyW'||c==='ArrowUp')step(-1);else return;e.preventDefault();e.stopPropagation()};
  addEventListener('keydown',kd,true);

  function tick(dt){
    if(state==='over'||state==='ready')return;
    chatT-=dt;if(chatT<=0){chatT=phase==='live'?1.5+Math.random():4;idleChat()}
    if(state!=='ask')return;
    const before=Math.ceil(left);left-=dt;if(Math.ceil(left)!==before&&left<4&&left>0)sfx.tick();
    timeBar.style.width=Math.max(0,left/LIMIT*100)+'%';timeBar.style.background=left<4?'#ff4a5a':'#c87aff';
    if(left<=0){react(null);hudDraw()}
  }
  let raf=0,last=performance.now(),cleaned=false,vw=0,vh=0;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);ovOff&&ovOff();try{ac&&ac.close()}catch(e){}try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  function scenery(dt){
    if(emoT>0){emoT-=dt;if(emoT<=0)emo='idle'}
    if(!me.fake){try{W3.pose(me,'idle',clock)}catch(e){}}
    const arm=(i,x,z)=>{if(me.arms&&me.arms[i]){me.arms[i].rotation.x=x;me.arms[i].rotation.z=z||0}};
    me.g.rotation.set(0,0,0);me.g.position.x=0;me.g.position.y=0;
    if(emo==='cry'){me.g.rotation.x=.16;arm(0,-2.2,.35);me.g.position.x=Math.sin(clock*22)*.012}
    else if(emo==='sue'){arm(1,-2.5,0);me.g.position.y=Math.abs(Math.sin(clock*9))*.04}
    else if(emo==='blame'){arm(1,-1.5,-.55);me.g.rotation.y=-.28}
    else if(emo==='mud'){arm(0,-1.2,-.9);arm(1,-1.2,.9);me.g.rotation.z=Math.sin(clock*4)*.05}
    else{arm(0,-.9,0);arm(1,-.9,0)}
    tears.forEach((t,i)=>{t.visible=emo==='cry';const k=(clock*.9+i*.5)%1;t.position.y=headTop-.5-k*.75;t.scale.set(1,1.5,1)});
    anger.visible=emo==='sue';anger.scale.setScalar(1+Math.sin(clock*12)*.2);
    const mad=contra>=60||law>=60;neon.color.setHex(mad?0xff2a3a:symp>=NEED?0x4affa0:0xc04aff);
    rec.visible=phase==='live'&&state!=='over'&&Math.floor(clock*2)%2===0;ring.material.color.setHex(phase==='live'?0xfff4e0:0x6a6478);key.intensity=phase==='live'?.9:.45;
    scr.material.color.setHex(Math.floor(clock*3)%2?0x4a2a7a:0x5a3490);
    if(phase==='live'&&state!=='over')liveE.innerHTML=`<i>● LIVE</i> · 시청 ${(3000+qn*1700+Math.round(contra*40+symp*25+Math.sin(clock)*90)).toLocaleString()}명`;
  }
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt;if(!wrap.querySelector('.ov'))tick(dt);scenery(dt);
    const w=view.clientWidth,h=view.clientHeight;
    if(w&&h&&(w!==vw||h!==vh)){vw=w;vh=h;renderer.setSize(w,h,false);cam.aspect=w/h;const d=5.1*Math.max(1,.8/cam.aspect);cam.position.set(.35,2.45+(d-5.1)*.15,d);cam.lookAt(0,cam.aspect>1.3?2.15:2.2,-.4);cam.updateProjectionMatrix()}
    renderer.render(scene,cam);raf=requestAnimationFrame(frame)}
  wrap.__test={get state(){return state},get phase(){return phase},get symp(){return symp},get contra(){return contra},get law(){return law},get money(){return money},get cur(){return cur},get slot(){return slot},get cs(){return cs},pick:i=>pick(i),get opts(){return opts.map(o=>o.b.textContent)},tick,CASES,ACTS};
  papers.forEach(p=>p.visible=false);hudDraw();raf=requestAnimationFrame(frame);
  overlay([`<h2 class="howh">📹 더블 플립</h2><p>남을 저격하던 당신에게 화살이 돌아왔다.<br>피해자인 척 여론을 뒤집어라!</p><p>해명문 문장 셋을 고르고, 방송 질문 다섯에 답한다<br>W S 고르기 · K 결정. 동정은 ${NEED}% 이상, 모순과 고소는 100%면 끝.</p>`],'시작하기 (K)',()=>overlay([{html:`<h2>🔥 어떤 역풍인가</h2>${CASES.map(c=>`<div class="card"><b>${c.n}</b><br>${c.story}</div>`).join('')}`,choices:CASES.map(c=>[c.n,()=>startCase(c)])}],'',()=>{}));
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_wreck={title:'더블 플립',run};
})();
