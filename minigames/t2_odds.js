/* ===== ⚽ 승부조작 브로커 게임 — 오즈 브레이커: 90분 각본 (음지 직업 전용 미니게임) =====
 * 각본 3개 중 2개만 성공하면 된다. 경기는 저절로 흐르고, 일이 생기면 멈춰서 둘 중 하나를 고른다(⭐ 추천 표시).
 * 조작: 누르기 · W S 로 고르고 K 로 결정. 팀·선수는 모두 가상이고, 수법은 일부러 두루뭉술하게 둔다.
 * 실패: 들킬 위험 100(체포) · 각본 성공이 2개 미만. */
(function(){
const NEED=2;
/* 각본: 매수 대상 · 받는 돈(만원) · 결판나는 시각(분) */
const ITEMS=[
  {id:'card',n:'30분 전에 홈 선수가 경고',who:'미드필더',pay:2500,at:25,col:'#ffd447'},
  {id:'half',n:'전반은 원정이 앞선 채 끝',who:'골키퍼',pay:5000,at:42,col:'#ff7a5a'},
  {id:'late',n:'70분 이후에 홈이 실점',who:'수비수',pay:3500,at:80,col:'#5ac8ff'}];
/* 돌발 상황 [분, 종류, 대상 번호, 알림] — shaky: 선수가 흔들린다 · heat: 눈길이 쏠린다 */
const PLOT=[
  [10,'shaky',0,['😰 미드필더가 벤치 눈치를 본다.','😰 미드필더의 다리에 쥐가 났다.']],
  [18,'heat',-1,['📺 해설위원: “오늘 수비가 이상한데요?”','📈 배당판이 갑자기 출렁인다.']],
  [31,'shaky',1,['😰 골키퍼 가족이 관중석에서 이름을 부른다.','😰 감독이 골키퍼에게 고함을 친다.']],
  [54,'heat',-1,['🕵️ 연맹 감시관이 터치라인으로 내려왔다.','📱 누가 당신 쪽을 촬영한다.']],
  [66,'shaky',2,['😰 수비수가 당신을 노골적으로 쳐다본다.','😰 수비수가 숨을 헐떡인다.']]];

const CSS=`#mgOdds{position:absolute;inset:0;background:#07100c;overflow:hidden;display:flex;color:#eafff2;font-family:'Noto Sans KR','Malgun Gothic',system-ui,sans-serif;word-break:keep-all;user-select:none;-webkit-user-select:none}
#mgOdds .view{flex:1 1 0;min-width:0;min-height:0;position:relative}#mgOdds canvas{display:block}#mgOdds .view canvas{width:100%;height:100%}
#mgOdds .score{position:absolute;left:12px;right:12px;top:max(8px,env(safe-area-inset-top));text-align:center;font-weight:800;pointer-events:none}
#mgOdds .score span{display:inline-block;background:rgba(6,14,10,.82);border:1px solid #2a6a4a;border-radius:10px;padding:5px 12px}
#mgOdds .panel{flex:0 0 min(430px,50%);min-height:0;display:flex;flex-direction:column;background:#0f1a15;border-left:1px solid #234434}
#mgOdds .hud{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;padding:max(8px,env(safe-area-inset-top)) 12px 6px;font-size:12px}
#mgOdds .hud b{float:right;font-size:13px}#mgOdds .bar{clear:both;height:6px;border-radius:4px;background:#1f3328;overflow:hidden}#mgOdds .bar i{display:block;height:100%}
#mgOdds .line{height:8px;margin:0 12px 6px;background:#1f3328;border-radius:4px;position:relative;flex:0 0 auto}#mgOdds .line i{display:block;height:100%;background:#5affa0;border-radius:4px}
#mgOdds .line u{position:absolute;top:-2px;width:3px;height:12px;border-radius:2px}
#mgOdds .graph{display:block;width:calc(100% - 24px);height:74px;margin:0 12px 6px;flex:0 0 auto;background:#0a120e;border-radius:8px}
#mgOdds .who{padding:0 12px 6px;font-size:12px;line-height:1.7;flex:0 0 auto}
#mgOdds .log{flex:1 1 0;min-height:36px;overflow:auto;padding:6px 12px;background:#0a120e;font-size:13px;line-height:1.55}
#mgOdds .log div{padding:2px 0}#mgOdds .log .warn{color:#ffb86a}#mgOdds .log .good{color:#7affae}#mgOdds .log .bad{color:#ff7a8a}
#mgOdds .acts{flex:0 0 auto;max-height:56%;overflow:auto;padding:8px 12px max(12px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:7px}
#mgOdds .ask{font-size:16px;font-weight:800;line-height:1.5}#mgOdds .hint{font-size:13px;color:#ffd447;line-height:1.5}
#mgOdds .banner{position:absolute;left:0;right:0;top:38%;text-align:center;font-size:30px;font-weight:900;text-shadow:0 3px 14px #000;pointer-events:none;opacity:0;transition:opacity .25s;padding:0 10px}#mgOdds .banner.on{opacity:1}
#mgOdds button{font:inherit;font-weight:700;font-size:15px;color:#eafff2;background:#17281f;border:2px solid #2c5440;border-radius:11px;padding:7px 10px;cursor:pointer;text-align:left;line-height:1.4}
#mgOdds button.sel{border-color:#ffd447;background:#24402f}#mgOdds button:disabled{opacity:.4;cursor:default}
#mgOdds button small{display:block;color:#98c4ac;font-weight:500;font-size:11px}
#mgOdds .ov{position:absolute;inset:0;background:rgba(4,10,7,.93);display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:20px 16px 40px;overflow:auto;box-sizing:border-box;z-index:3}
#mgOdds .ov>*{max-width:520px;margin:0}#mgOdds .ov>:first-child{margin-top:auto}#mgOdds .ov>:last-child{margin-bottom:auto}
#mgOdds .ov h2{font-size:28px;color:#7affae;text-shadow:0 0 16px #1a8a4a}#mgOdds .ov p{line-height:1.6;font-size:15px}
#mgOdds .ov button{flex:0 0 auto;text-align:center;min-width:260px;font-size:15px}
@media (max-aspect-ratio:1/1){#mgOdds{flex-direction:column}#mgOdds .view{flex:0 0 27%}#mgOdds .panel{flex:1 1 0;width:100%;border-left:0}#mgOdds .graph{height:56px}#mgOdds .hud{padding-top:6px}}`;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgOddsCss')){const s=document.createElement('style');s.id='mgOddsCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{},SS=(typeof S!=='undefined'&&S)||{};
  const wrap=document.createElement('div');wrap.id='mgOdds';root.appendChild(wrap);
  const el=(tag,cls,html,par)=>{const d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;(par||wrap).appendChild(d);return d};
  const view=el('div','view'),panel=el('div','panel'),scoreE=el('div','score','',view),banner=el('div','banner','',view);
  const hud=el('div','hud',['🎬 각본 성공','🚨 들킬 위험'].map(n=>`<div>${n}<b></b><div class="bar"><i></i></div></div>`).join(''),panel);
  const tline=el('div','line','<i></i>',panel),whoE=el('div','who','',panel),log=el('div','log','',panel),acts=el('div','acts','',panel);

  /* ---- 3D: 경기장 ---- */
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));view.insertBefore(renderer.domElement,scoreE);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0c1a2a);
  const cam=new THREE.PerspectiveCamera(42,1,.1,120);
  scene.add(new THREE.HemisphereLight(0xdfeaff,0x2a3a2a,1.05));const sun=new THREE.DirectionalLight(0xffffff,.35);sun.position.set(6,14,8);scene.add(sun);
  const ML=c=>new THREE.MeshLambertMaterial({color:c}),MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  for(let i=0;i<8;i++)BX(3,.2,14,ML(i%2?0x3a9a4a:0x348a42),-10.5+i*3,-.1,0);
  const white=MB(0xf4fff4);
  for(const z of[-6.6,6.6])BX(23,.03,.1,white,0,.02,z);for(const x of[-11.5,0,11.5])BX(.1,.03,13.2,white,x,.02,0);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2,2.1,36),white);ring.rotation.x=-Math.PI/2;ring.position.y=.03;scene.add(ring);
  for(const s of[-1,1]){for(const z of[-1.6,1.6])BX(.14,1.7,.14,white,s*11.6,.85,z);BX(.14,.14,3.34,white,s*11.6,1.7,0);BX(.05,1.6,3.2,MB(0xffffff,{transparent:true,opacity:.18}),s*12.4,.8,0)}
  for(let row=0;row<3;row++){BX(26,.5,1,ML(0x3a4250),0,.25+row*.6,-8.2-row);for(let x=-12;x<=12;x+=.9)BX(.45,.55,.3,ML([0xd8503a,0x3a7ad8,0xf4d03a,0xe8e8f0,0x8a5ac8][Math.floor(Math.random()*5)]),x+Math.random()*.2,.8+row*.6,-8.2-row)}
  /* 트랙과 광고판 · 골망 · 코너 깃발 · 조명탑 · 벤치 · 지붕 */
  {const flatP=(geo,mt,x,y,z)=>{const m=new THREE.Mesh(geo,mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m);return m};
    flatP(new THREE.PlaneGeometry(40,26),ML(0x8a4a3a),0,-.22,0);flatP(new THREE.PlaneGeometry(26,15),ML(0x2f7a3c),0,-.19,0);
    for(const z of[8.6,9.6])flatP(new THREE.PlaneGeometry(40,.08),MB(0xd8c0b0),0,-.17,z);
    const ad=(t,bg,fg)=>{const c=document.createElement('canvas');c.width=256;c.height=48;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,256,48);g.fillStyle=fg;g.font='900 28px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,25);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)})};
    const ads=[ad('마을 은행','#1a4a9a','#fff'),ad('시원 콜라','#c82a3a','#fff'),ad('LIFE VILLAGE','#14141c','#ffd447'),ad('든든 건설','#e8e4d8','#2a2a34'),ad('빠른 택배','#ffd447','#2a1a0e')];
    for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(3.5,.65),ads[i%5]);m.position.set(-10.9+i*3.62,.33,-7.25);scene.add(m)}
    const net=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.45});
    for(const s of[-1,1]){const p=[];for(let z=-1.6;z<=1.61;z+=.4)p.push(s*11.6,1.7,z,s*12.4,1.5,z,s*12.4,1.5,z,s*12.4,0,z);for(let y=0;y<=1.51;y+=.375)p.push(s*12.4,y,-1.6,s*12.4,y,1.6);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));scene.add(new THREE.LineSegments(g,net));
      for(const z of[-6.6,6.6]){BX(.06,1,.06,white,s*11.5,.5,z);BX(.4,.26,.04,MB(0xffd447),s*11.5-s*.2,.9,z)}
      for(const x of[s*11.52,s*8.4])BX(.1,.03,x===s*8.4?6.4:.1,white,x,.021,0);for(const z of[-3.2,3.2])BX(3.1,.03,.1,white,s*9.95,.021,z);
      const tx=s*14.6,tz=-9.4;BX(.3,7,.3,ML(0x6a7080),tx,3.5,tz);BX(2.4,1.3,.3,ML(0x3a4050),tx,7.4,tz);for(let r=0;r<2;r++)for(let k=0;k<4;k++)BX(.4,.4,.1,MB(0xfffbe0),tx-.8+k*.54,7.1+r*.55,tz+.2);
      BX(3.4,.16,1.2,ML(0x2a3a6a),s*4,1.5,8.2);for(const dx of[-1.6,1.6])BX(.12,1.5,.12,ML(0x8a90a0),s*4+dx,.75,8.7);BX(3.2,.16,.5,ML(0x8a6a40),s*4,.4,8.2)}
    BX(27,.18,1.6,ML(0x2a3040),0,3.1,-10.6);for(let x=-12;x<=12;x+=4)BX(.16,3.1,.16,ML(0x5a6272),x,1.55,-11.2)}
  const person=o=>{let p=null;if(W3.person){try{p=W3.person(o)}catch(e){p=null}}
    if(!p){const g=new THREE.Group();BX(.7,1.1,.4,ML((o.outfit&&o.outfit.top)||0x3a6fb0),0,1.2,0,g);BX(.55,.55,.55,ML(0xffdcc0),0,2.05,0,g);p={g,body:new THREE.Group(),head:new THREE.Group(),legs:[],arms:[]}}
    scene.add(p.g);return p};
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const kit=(top,bottom)=>({top,bottom,shoe:0x14141a,jacket:null,tie:null,ribbon:null,skirt:false});
  /* 홈(흰·파랑) 5명, 원정(빨강) 5명. 홈의 0·1·2번이 골키퍼·수비수·미드필더 */
  const HOME=[[-10.4,0],[-6,-2.5],[-2.5,2],[-3,-4],[-1,4]],AWAY=[[10.4,0],[6,2.5],[2.5,-2],[3,4],[1,-4]];
  const mkTeam=(list,o)=>list.map(([x,z],i)=>{const p=person({male:true,age:24+i,outfit:o(i)});p.g.scale.setScalar(.8);return{p,bx:x,bz:z,x,z,ph:i*1.7}});
  const home=mkTeam(HOME,i=>i?kit(0xf4f8ff,0x2a4a9a):kit(0xf4d03a,0x222228)),away=mkTeam(AWAY,i=>i?kit(0xd83a3a,0xf4f4f4):kit(0x3ac87a,0x222228));
  const look=ctx.look||SS.look||null,male=ctx.male!==undefined?ctx.male:(SS.male!==undefined?SS.male:true);
  const me=person({male,age:30,skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'승부조작 브로커',noProp:true,outfit:{top:0x2a2a34,bottom:0x1c1c24,shoe:0x101014,jacket:0x3a3a48,tie:null,ribbon:null,skirt:false}});
  me.g.position.set(-9,0,7.6);me.g.rotation.y=Math.PI*.9;
  const marks={};[['half',0],['late',1],['card',2]].forEach(([id,i])=>{const m=new THREE.Mesh(new THREE.RingGeometry(.55,.75,24),MB(0xffd447,{side:THREE.DoubleSide,transparent:true,opacity:.95}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);marks[id]={m,i}});
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.24,10,8),MB(0xffffff));scene.add(ball);
  let ballTo=home[2],ballT=0,shot=null;
  const card=BX(.34,.5,.05,MB(0xffd447),0,3,0);card.visible=false;let cardT=0;

  /* ---- 상태 ---- */
  let state='ready',min=0,risk=10,acc=0,step=0,score=[0,0],end=null,clock=0,opts=[],sel=0,bannerT=0;
  const bets=ITEMS.map(it=>({it,stab:60,done:null}));
  const clamp=v=>Math.max(0,Math.min(100,v));
  const rnd=a=>a[Math.floor(Math.random()*a.length)];
  const hits=()=>bets.filter(b=>b.done===true).length;
  const money=()=>bets.reduce((a,b)=>a+(b.done===true?b.it.pay:0),0);
  const note=(t,c)=>{el('div',c||'',`<b>${Math.floor(min)}'</b> ${t}`,log);log.scrollTop=log.scrollHeight};
  const shout=(t,col)=>{banner.textContent=t;banner.style.color=col;banner.classList.add('on');bannerT=2};

  function hudDraw(){
    const rows=[[hits()/NEED*100,`${hits()} / ${NEED}개 필요`,hits()>=NEED?'#7affae':'#ffd447'],[risk,Math.round(risk)+'%',risk<50?'#7affae':risk<75?'#ffb84a':'#ff4a5a']];
    [...hud.children].forEach((d,i)=>{d.querySelector('b').textContent=rows[i][1];const e=d.querySelector('i');e.style.width=clamp(rows[i][0])+'%';e.style.background=rows[i][2]});
    tline.firstChild.style.width=(min/90*100)+'%';
    whoE.innerHTML=bets.map(b=>{const f=b.stab>=70?'😎 든든':b.stab>=45?'😐 보통':'😰 흔들림';return `<span style="color:${b.it.col}">●</span> <b>${b.it.who}</b> ${b.it.n} — ${b.done===null?f:b.done?'<b style="color:#7affae">✅ 성공</b>':'<b style="color:#ff7a8a">❌ 실패</b>'}`}).join('<br>');
    scoreE.innerHTML=`<span>${Math.floor(min)}' · 한강 FC <b>${score[0]} : ${score[1]}</b> 항만 유나이티드</span>`;
  }
  /* 선택지: 누르거나 W S + K */
  function choose(head,list,rec){
    acts.innerHTML='';if(head)el('div','',head,acts);
    opts=list.map((o,i)=>{const b=el('button','',(i===rec?'⭐ ':'')+o.html,acts);b.onclick=()=>pick(i);return{b,fn:o.fn}});
    mark(rec||0);acts.scrollTop=0;
  }
  const mark=i=>{if(!opts[i])return;sel=i;opts.forEach((o,k)=>o.b.classList.toggle('sel',k===i));opts[i].b.scrollIntoView({block:'nearest'})};
  function pick(i){const o=opts[i];if(!o||state==='over')return;o.fn();hudDraw()}

  function idle(){opts=[];acts.innerHTML='<div class="hint">⏱️ 경기가 흐른다… 일이 생기면 멈춘다.</div>'}
  function kickoff(){state='live';bets.forEach(b=>marks[b.it.id].m.visible=true);note('휘슬! 각본 3개 중 2개만 성공하면 된다.','good');idle()}
  function resume(){if(risk>=100)return finish('arrest');state='live';acc=0;idle()}
  function event([, kind, who, lines]){
    state='ask';const line=rnd(lines);note(line,'warn');
    if(kind==='shaky'){const b=bets[who];if(b.done!==null)return resume();b.stab=clamp(b.stab-22);
      const rec=risk<70?0:1;
      choose(`<div class="ask">${line}</div><div class="hint">💡 ${rec===0?`${b.it.who}를 붙들어야 각본이 산다.`:'지금은 위험이 너무 높다. 참는 게 낫다.'}</div>`,[
        {html:'📩 눈짓으로 붙든다<small>선수 😎 든든해짐 · 위험 +14</small>',fn:()=>{b.stab=clamp(b.stab+50);risk=clamp(risk+14);shout('🤝 붙들었다!','#7affae');resume()}},
        {html:'🙈 모른 척한다<small>선수는 흔들린 채 · 위험 그대로</small>',fn:()=>{shout('…','#ffffff');resume()}}],rec);
    }else{risk=clamp(risk+22);const rec=risk>=45?0:1;
      choose(`<div class="ask">${line}</div><div class="hint">💡 ${rec===0?'위험이 높다. 잠깐 몸을 숙여라.':'아직 괜찮다. 선수를 위해 아껴 두자.'}</div>`,[
        {html:'🧊 잠깐 손을 뗀다<small>위험 −30 · 선수들 살짝 흔들림</small>',fn:()=>{risk=clamp(risk-30);bets.forEach(x=>x.stab=clamp(x.stab-6));shout('🧊 식혔다','#8ad8ff');resume()}},
        {html:'😏 그냥 버틴다<small>위험 +8</small>',fn:()=>{risk=clamp(risk+8);resume()}}],rec);
    }
    hudDraw();
  }
  function resolveBet(b){
    const ok=Math.random()<Math.min(.95,b.stab/100+.05),id=b.it.id;b.done=ok;marks[id].m.visible=false;
    if(id==='card'){if(ok){card.visible=true;cardT=4;note('🟨 미드필더, 거친 태클로 경고!','good')}else note('미드필더가 태클을 참았다.','bad')}
    else if(ok)goal(1,id==='half'?'골키퍼가 평범한 슛을 흘렸다.':'수비수가 뒷공간을 내줬다.','good');
    else if(id==='half')goal(0,'골키퍼가 몸을 날려 막고 역습!','bad');
    else note('수비수가 마지막 순간 걷어 냈다.','bad');
    shout(ok?`✅ 각본대로! +${b.it.pay.toLocaleString()}만`:'❌ 각본이 틀어졌다',ok?'#7affae':'#ff7a8a');
  }
  function goal(team,why,c){score[team]++;shot={x:team?-12:12,z:(Math.random()-.5)*2,t:1.4};note(`⚽ ${why} ${team?'원정':'홈'} 득점!`,c)}
  function minute(){
    min++;
    if(PLOT[step]&&min>=PLOT[step][0])return event(PLOT[step++]);
    for(const b of bets)if(b.done===null&&min>=b.it.at)resolveBet(b);
    if(min>=90)finish('full');
  }

  function finish(why){
    if(end)return;state='over';opts=[];acts.innerHTML='';
    const arrest=why==='arrest',ok=!arrest&&hits()>=NEED,pay=arrest?0:money();
    const grade=ok?(hits()===3&&risk<60?'S':hits()===3?'A':'B'):'C';
    const sc=ok?1000+hits()*250+Math.round(100-risk)*3:100+(arrest?0:hits()*100);
    end={score:sc,grade,stats:{escaped:ok,net:pay,exposure:Math.round(risk),hits:hits(),reason:why}};
    const [h,p]=arrest?['🚔 체포','너무 티가 났다. 경기장 주차장에서 손목에 수갑이 채워졌다.']:ok?['💼 상납 성공',`각본 ${hits()}개가 그대로 흘러갔다.`]:['📒 상납 실패','각본이 너무 많이 틀어졌다. 조직은 손해를 당신의 빚으로 적었다.'];
    hudDraw();setTimeout(()=>overlay(`<h2>${h}</h2><p>${p}</p><p>등급 <b style="font-size:30px;color:#ffd447">${grade}</b><br>검은돈 <b>+${pay.toLocaleString()}만원</b></p><p style="color:#ff9aa8">📉 도덕성·평판 하락 — ${ok?'돈을 번 대신, 경기를 믿던 사람들을 팔았다.':'각본을 쓴 사람은 각본 밖에서 값을 치른다.'}</p>`,[['돌아가기 (K)',done]]),1200);
  }
  function done(){cleanup();resolve(end)}

  let ovOff=null;
  function overlay(html,buttons){
    const o=el('div','ov',html);let cur=0;
    const bs=buttons.map(([label],i)=>{const b=el('button','',label,o);b.onclick=()=>go(i);return b});
    const mk=i=>{cur=(i+bs.length)%bs.length;bs.forEach((b,k)=>b.classList.toggle('sel',k===cur))};mk(0);
    const go=i=>{ovOff();o.remove();buttons[i][1]()};
    const kk=e=>{const c=e.code;if(c==='KeyK'||c==='Enter'){if(!e.repeat)go(cur)}else if(c==='KeyS'||c==='ArrowDown')mk(cur+1);else if(c==='KeyW'||c==='ArrowUp')mk(cur-1);else return;e.preventDefault();e.stopImmediatePropagation()};
    addEventListener('keydown',kk,true);ovOff=()=>removeEventListener('keydown',kk,true);
  }
  const kd=e=>{if(wrap.querySelector('.ov'))return;const c=e.code;
    const step=d=>{if(!opts.length)return;let i=sel;for(let n=0;n<opts.length;n++){i=(i+d+opts.length)%opts.length;if(!opts[i].off)break}mark(i)};
    if(c==='KeyK'||c==='Enter'){if(!e.repeat)pick(sel)}else if(c==='KeyS'||c==='ArrowDown'||c==='KeyD'||c==='ArrowRight')step(1);else if(c==='KeyW'||c==='ArrowUp'||c==='KeyA'||c==='ArrowLeft')step(-1);else return;e.preventDefault();e.stopPropagation()};
  addEventListener('keydown',kd,true);

  let raf=0,last=performance.now(),cleaned=false,vw=0,vh=0;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);ovOff&&ovOff();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}wrap.remove()}
  /* 경기 1분 = 0.5초. 일이 생기면 멈춘다 */
  function tick(dt){
    if(state!=='live')return;acc+=dt;
    while(acc>=.5&&state==='live'){acc-=.5;minute()}
    hudDraw();
  }
  function animate(dt){
    clock+=dt;const live=state==='live';if(bannerT>0){bannerT-=dt;if(bannerT<=0)banner.classList.remove('on')}
    for(const t of[home,away])t.forEach((q,i)=>{const k=i?1:.25,nx=q.bx+(live?Math.sin(clock*.7+q.ph)*2.2*k+(ball.position.x-q.bx)*.18*k:0),nz=q.bz+(live?Math.cos(clock*.9+q.ph)*1.6*k+(ball.position.z-q.bz)*.18*k:0);
      const dx=nx-q.x,dz=nz-q.z;q.x+=dx*Math.min(1,dt*3);q.z+=dz*Math.min(1,dt*3);q.p.g.position.set(q.x,0,q.z);q.p.g.rotation.y=Math.atan2(ball.position.x-q.x,ball.position.z-q.z);pose(q.p,live?'walk':'idle',clock*1.4+q.ph)});
    pose(me,'idle',clock);
    if(shot){shot.t-=dt;ball.position.x+=(shot.x-ball.position.x)*Math.min(1,dt*5);ball.position.z+=(shot.z-ball.position.z)*Math.min(1,dt*5);ball.position.y=.5;if(shot.t<=0){shot=null;ball.position.set(0,.25,0);ballTo=home[2]}}
    else{ballT-=dt;if(ballT<=0&&live){ballT=.6+Math.random()*.8;ballTo=rnd(Math.random()<.5?home:away)}
      ball.position.x+=(ballTo.x+.4-ball.position.x)*Math.min(1,dt*4);ball.position.z+=(ballTo.z-ball.position.z)*Math.min(1,dt*4);ball.position.y=.25+(live?Math.abs(Math.sin(clock*7))*.25:0)}
    for(const b of bets){const mk=marks[b.it.id],q=home[mk.i];mk.m.position.set(q.x,.06,q.z);mk.m.material.color.setHex(b.done===null&&b.stab<40?0xff3a4a:parseInt(b.it.col.slice(1),16));mk.m.scale.setScalar(1+Math.sin(clock*(b.stab<40?10:3))*.12)}
    if(card.visible){cardT-=dt;card.position.set(home[2].x,2.9,home[2].z);card.rotation.y=clock*3;if(cardT<=0)card.visible=false}
  }
  function frame(now){
    if(cleaned)return;if(!wrap.isConnected){cleanup();return}
    const dt=Math.min(.1,(now-last)/1000);last=now;if(!wrap.querySelector('.ov'))tick(dt);animate(dt);
    const w=view.clientWidth,h=view.clientHeight;
    if(w&&h&&(w!==vw||h!==vh)){vw=w;vh=h;renderer.setSize(w,h,false);cam.aspect=w/h;const d=Math.max(17,25/cam.aspect*1.15);cam.position.set(0,d*.82,d*.78);cam.lookAt(0,0,-.6);cam.updateProjectionMatrix()}
    renderer.render(scene,cam);raf=requestAnimationFrame(frame)}
  wrap.__test={get state(){return state},get min(){return min},get risk(){return risk},bets,hits,pick:i=>pick(i),get opts(){return opts.map(o=>o.b.textContent)},tick};
  hudDraw();raf=requestAnimationFrame(frame);

  overlay(`<h2 class="howh">⚽ 오즈 브레이커</h2><p>오늘 각본은 셋. 둘만 성공하면 된다.<br>경기는 흐르고, 일이 생기면 멈춘다.</p><p>W S 고르기 · K 결정 (⭐은 추천)<br>흔들리는 선수는 붙들고, 위험이 높으면 손을 떼라.</p>`,[['시작하기 (K)',kickoff]]);
})}
window.MINIGAMES=window.MINIGAMES||{};
window.MINIGAMES.t2_odds={title:'오즈 브레이커',run};
})();
