/* 💥 능력치 팝업: 값이 바뀌면 주인공 머리 위로 "📖 학업 +5" 가 튀어 올라 상태창으로 날아간다.
 *  render() 끝에서 부른다. 직전 값과 비교하므로 어떤 일로 바뀌었든 모두 잡는다. */
(()=>{
  let snap=null,queue=[],timer=0,waited=0,party=false,hurt=false;
  /* 성공 연출(색종이)은 기록에 큰 성공이 새로 적혔을 때만. 반응 동작은 능력치가 한꺼번에 크게 바뀌었을 때만 */
  const WIN=/합격(했|!|선이다| 문구)|취업(했|에 성공)|(?<!후배가 )입사(했|!)|승진(했|!|시켰)|(으로|로) 승진|승진$|우승(했|!|컵)|당선(됐|되었|!|했)|데뷔(했|!)|[금은동]메달(을 땄|!|을 목에)|1위(를 (했|차지)|에 올|!)|대상을 (받|탔)|임용(됐|되었|!)|수상(했|!)|졸업(했다|식 날이 왔다)|🏆|🥇/;
  const LOSE=/불합격|실패|떨어|탈락|못 |못했|놓쳤|무산|취소|해고|포기|패배|좌절|누락|엔딩|🎬|후배|선배|룸메이트/;
  /* 화면 흔들림은 능력치가 크게 내리거나, 사고·싸움·큰 실패가 기록에 새로 적혔을 때 */
  const HURT=/교통사고|사고를 당|몸싸움|싸움에 휘말|싸움이 신고|폭행|다쳤|다쳐|부상으로|부상을 (당|입)|구급차|불합격|탈락|해고(됐|되었|당|!)|사기(를 )?당|파산|부도(가|를|났)|체포|구속(됐|되었)|돌며 쓰러|눈을 뜨니 병원/;
  /* 너무 자주 나오면 금방 질려서: 능력치 합이 크게 바뀔 때만, 반응·흔들림은 게임 시간 1년에 한 번, 색종이는 세 계절에 한 번까지 (자동 플레이 60판으로 맞춘 값) */
  const UP=12,DOWN=-12,CALM=4,PARTY=3;let lastAct=-99,lastParty=-99;
  const lines=()=>[...(S.log||[]).slice(0,2).flatMap(g=>(g.l||[]).map(x=>x.t)),...(S.hist||[]).slice(-6)].filter(t=>typeof t==='string');
  const wins=seen=>{let hit=false;for(const t of lines()){if(seen.has(t))continue;seen.add(t);if(WIN.test(t)&&!LOSE.test(t))hit=true;if(HURT.test(t))hurt=true}return hit};
  const read=()=>{const v={money:Math.round(S.money||0)};for(const[k]of STAT)v[k]=Math.round(S[k]||0);return v};
  const covered=()=>document.body.classList.contains('oping')||document.body.classList.contains('isheet')||['end','ask'].some(id=>{const e=document.getElementById(id);return e&&!e.hidden});
  function targetOf(k){   // 날아갈 곳: 보이는 능력치 칸(돈은 이름 아래 줄). 상태창을 닫아 두었으면 연표 단추
    const el=k==='money'?document.getElementById('meta'):document.querySelectorAll('#stats .st')[STAT.findIndex(s=>s[0]===k)];
    const r=el&&el.getBoundingClientRect();if(r&&r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden')return{el,x:r.left+r.width/2,y:r.top+r.height/2};
    const b=document.getElementById('bL'),q=b&&b.getBoundingClientRect();return q&&q.width?{el:b,x:q.left+q.width/2,y:q.top+q.height/2}:null}
  function pop(it,i,at){
    const d=document.createElement('div');d.className='statpop'+(it.d<0?' minus':'');d.textContent=`${it.label} ${it.d>0?'+':''}${it.d}${it.k==='money'?'만원':''}`;
    document.body.appendChild(d);
    const x=at.x+(i%2?1:-1)*Math.ceil(i/2)*56,y=at.y-i*24,to=targetOf(it.k),tf=(px,py,s)=>`translate(${px}px,${py}px) translate(-50%,-50%) scale(${s})`;
    const up=d.animate([{transform:tf(x,y+22,.4),opacity:0},{transform:tf(x,y-10,1.15),opacity:1,offset:.18},{transform:tf(x,y-6,1),opacity:1,offset:.34,easing:'ease-in'},
      {transform:to?tf(to.x,to.y,.55):tf(x,y-70,.8),opacity:to?.9:0}],{duration:850,delay:i*110,fill:'both'});
    up.onfinish=()=>{d.remove();if(to&&to.el.isConnected)to.el.animate([{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(1.8)',transform:'scale(1.12)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:380})}}
  function flush(){
    timer=0;if(!queue.length&&!party&&!hurt)return;
    if(covered()){if(waited++<60)timer=setTimeout(flush,300);else{queue=[];party=hurt=false;waited=0}return}   // 창이 떠 있으면 닫힐 때까지(최대 18초) 기다린다
    let at=window.W3D&&W3D.heroScreen?W3D.heroScreen():null;
    if(!at&&waited++<72){timer=setTimeout(flush,250);return}   // 장면이 바뀌는 중이면 끝난 뒤에
    at=at||{x:innerWidth/2,y:innerHeight*.42};waited=0;
    const score=queue.reduce((n,q)=>n+(q.k==='money'?0:q.d),0);
    const now=(S.year||0)*4+(S.season||0);
    if(party&&now-lastParty>=PARTY){lastParty=now;if(window.celebrate)celebrate()}
    else if(!party&&now-lastAct>=CALM&&(hurt||score>=UP||score<=DOWN)){lastAct=now;
      if((hurt||score<=DOWN)&&window.shake)shake();
      if((score>=UP||score<=DOWN)&&window.W3D&&W3D.react)W3D.react(score>0?'joy':'sad')}
    party=hurt=false;
    queue.sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).splice(0,5).forEach((it,i)=>pop(it,i,at));queue=[]}
  window.statPop=function(){
    if(!S)return;const v=read();
    if(!snap||snap.S!==S||snap.who!==S.full){snap={S,who:S.full,v,seen:new Set()};wins(snap.seen);queue=[];party=hurt=false;lastAct=lastParty=-99;return}   // 새 인생·불러오기 때는 띄우지 않는다
    for(const k in v){const d=v[k]-snap.v[k];if(!d)continue;
      const label=k==='money'?'💰':STAT.find(s=>s[0]===k)[1],old=queue.find(q=>q.k===k);if(old)old.d+=d;else queue.push({k,d,label})}
    snap.v=v;queue=queue.filter(q=>q.d);if(wins(snap.seen))party=true;
    if((queue.length||party||hurt)&&!timer)timer=setTimeout(flush,350)};
})();
