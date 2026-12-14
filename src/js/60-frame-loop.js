/* 연인·배우자가 함께 나오는 장면 (이미 연인이 그려지는 데이트·가족·결혼 장면은 제외) */
const PARTNER_SC=new Set(['room','school','campus','dept','library','street','travel','exercise','rest','hangout','game','study','amuse','pool','sad','lawnnap','cherry','campuscafe','parkwalk','drama','hangang','pcroom','bowling','karaoke','photobooth','shopmall','secondhand','fangoods','online','hobbyart','hobbymusic','hobbyphoto','hobbycook','hobbywrite','petwalk','petplay','restday','moveout','driving','newcar']);
const OUTDOOR_SC=new Set(['street','campus','travel','parkwalk','hangang','amuse','pool','petwalk','cherry','lawnnap','exercise','school']);
const partnerWith=sc=>!!(S&&S.partner&&PARTNER_SC.has(sc)&&!['army','prison'].includes(S.stage));
/* 연인·배우자가 있으면 활동을 함께 한다: 글귀와 작은 보너스 */
const partnerWord=s=>s.married?(s.male?'아내':'남편'):(s.male?'여자친구':'남자친구');
const WITH={
 travel:['와 함께 떠난 여행이라 어디를 가도 특별했다.','와 손을 잡고 낯선 거리를 걸었다. 사진 속 둘이 환하게 웃고 있다.','와 지도를 거꾸로 들고 한참 헤맸다. 그것도 추억이 됐다.','와 바닷가에서 신발을 벗고 걸었다.'],
 game:['와 같이 게임을 했다. 서로 편을 먹고 티격태격하는 것도 재미있었다.','와 내기 게임을 해서 진 사람이 아이스크림을 샀다.','가 옆에서 훈수를 두는 바람에 웃다가 졌다.','와 둘만의 팀 이름을 정하고 밤까지 놀았다.'],
 hangout:['도 자리에 함께해서 분위기가 한층 즐거웠다.','가 친구들 앞에서 챙겨 줘서 놀림을 받았다.','와 일행에서 살짝 빠져 둘이 편의점에 다녀왔다.','도 친구들과 금세 친해졌다.'],
 exercise:['와 같이 운동했다. 서로 응원하며 땀을 흘렸다.','와 달리기 내기를 하다 둘 다 주저앉아 웃었다.','가 자세를 봐 주다가 같이 넘어질 뻔했다.','와 운동 끝에 시원한 물을 나눠 마셨다.'],
 study:['와 나란히 앉아 공부했다. 서로 졸면 깨워 주었다.','와 문제를 내고 맞히며 간식 내기를 했다.','가 건넨 쪽지 한 장에 집중력이 돌아왔다.','와 각자 책을 펴고 말없이 한참을 앉아 있었다.','가 어려운 문제를 천천히 설명해 주었다.','와 도서관이 닫을 때까지 남아 있었다.'],
 rest:['와 집에서 뒹굴며 쉬었다. 아무것도 안 해도 좋은 하루였다.','와 배달 음식을 고르다 삼십 분이 지났다.','가 고른 영화를 보다 둘 다 잠들었다.','와 이불 하나를 나눠 덮고 수다를 떨었다.','와 서로 머리를 말려 주며 느긋하게 보냈다.','와 낮잠을 자고 일어나니 창밖이 노을이었다.'],
 amuse:['와 놀이기구를 타며 소리를 질렀다. 손을 꼭 잡았다.','와 머리띠를 나눠 쓰고 사진을 찍었다.'],pool:['와 튜브를 타고 둥둥 떠다녔다.','와 물장구를 치다 둘 다 흠뻑 젖었다.'],
 shop:['와 쇼핑하며 서로 옷을 골라 주었다.','가 몰래 골라 둔 작은 선물을 건넸다.'],hobby:['가 곁에서 취미 시간을 함께해 주었다.','가 서툰 솜씨로 따라 하다 웃음을 터뜨렸다.'],pet:['와 함께 반려동물을 돌봤다.','와 산책줄을 번갈아 잡고 동네를 걸었다.']
};
function withPartner(a,L){
  if(!S.partner||['army','prison'].includes(S.stage)||!WITH[a])return;
  const w=partnerWord(S),b=batch(w);let t=bagPick('w_'+a,WITH[a]);
  if(t.startsWith('와 '))t=(b?'과 ':'와 ')+t.slice(2);else if(t.startsWith('가 '))t=(b?'이 ':'가 ')+t.slice(2);
  if(Math.random()<.3)L(`💕 ${w}${t} (행복 +2, 멘탈 +1)`,'');applyFx({happy:2,mental:1});   // 매번 적으면 같은 말만 쌓인다
}
function idleScene(){
  const st=S.stage;
  if(st==='middle'||st==='high')return 'school';
  if(st==='univ'&&S.onLeave>0)return 'street';
  if(st==='univ')return (S.major&&DEPT[S.major]&&Math.floor(performance.now()/12000)%2)?'dept':'campus';
  if(st==='army')return 'barracks';
  if(st==='job'&&S.job&&S.job.tier==='정치')return 'assembly';
  if(st==='job')return 'office';
  if(st==='biz'||st==='trainee')return 'startup';
  if(st==='hunt')return 'library';
  if(st==='grad')return 'grad';
  if(st==='prep')return S.prep&&S.prep.kind==='artist'?'artistRoom':'prep';
  if(st==='dropM'||st==='dropH'||st==='gap')return 'street';
  return 'room';
}
const SNAME={room:'🏠 집',school:'🏫 학교',campus:'🎓 캠퍼스',barracks:'🪖 부대',office:'🏢 회사',street:'🌆 거리',library:'📖 도서관',bullied:'😞 괴롭힘',cheat:'💔 충격',police:'🚔 경찰서',court:'⚖️ 재판',prison:'⛓️ 수감 생활',period:'🌙 힘든 날',grad:'🔬 대학원 연구실',prep:'📚 독서실',artistRoom:'🎨 연습실',guide:'🧳 여행 가이드',cabin:'✈️ 기내',startup:'🏪 가게',sad:'🌧️ 힘든 시기'};
function drawFx(t){
  const f=V.fx;
  if(f==='luck'){for(let i=0;i<14;i++)star((i*37)%W,((t*40+i*23)%H))}
  else if(f==='trial'){if(Math.floor(t*6)%4===0){cx.globalAlpha=.5;R(0,0,W,H,'#fff');cx.globalAlpha=1}
    R(100,0,4,20,'#ffe066');R(96,20,4,16,'#ffe066');R(100,36,4,20,'#ffe066');R(96,52,4,12,'#ffe066')}
  else if(f==='inspire'){R(92,40,10,10,'#ffe066');R(94,50,6,4,'#999');for(let a=0;a<8;a++){const x=97+Math.cos(a*.785)*10,y=45+Math.sin(a*.785)*10;R(x,y,2,2,'#ffe066')}}
  else if(f==='cheer'){cx.globalAlpha=.3;R(74,0,44,100,'#fff3b0');cx.globalAlpha=1;for(let i=0;i<4;i++)heart(80+i*10,80-((t*20+i*14)%60))}
}
const capEl=document.getElementById('cap');
function frame(){
  requestAnimationFrame(frame);
  if(!S)return;
  const now=performance.now(),t=now/1000;
  if(V.queue&&V.queue.length&&V.act&&now>=V.until){const nx=V.queue.shift();V.act=nx;V.start=now;V.until=now+SCENE_MS}   // 대기열의 다음 장면
  let sc='room';
  /* 직업을 얻기 전에는 활동 장면이 끝나도 교실·거리로 돌아가지 않고, 방금 한 그 자리에서 다음 선택지가 뜬다.
   * V.until=0 은 장면을 일부러 걷어 낸 것(표지·자기소개)이라 붙잡지 않는다 */
  const stay=V.until>0&&(!['job','biz','trainee'].includes(S.stage)||!!S.pending||!!document.getElementById('monthPick'));   // 선택지가 떠 있는 동안에도 배경을 바꾸지 않는다
  if(V.act&&now<V.until)sc=V.act;else if(S.crisis>0||S.dep>0)sc='sad';else sc=(stay&&V.act)||idleScene();
  if(S.stage==='prison'&&sc!=='court'&&sc!=='police'&&!/^pr_/.test(sc))sc='prison';
  const p=Math.min(1,Math.max(0,(now-V.start)/3600));
  const V3=typeof VILLAGE_MODE!=='undefined'&&VILLAGE_MODE;   // 3D 마을 전용 판: 도트 장면은 그리지 않는다
  if(!V3){PSC=partnerWith(sc);PSCOUT=OUTDOOR_SC.has(sc);
  (SC[sc]||SC.room)(t,p);PSC=false;}
  if(!V3&&hasT('extro')&&S.stage!=='prison'&&S.stage!=='army'&&['school','campus','dept','street','hangout','amuse','pool','library','office'].includes(sc)){
    const fl=[[14,106,'stand'],[32,108,'cheer'],[158,106,'stand'],[176,108,'walk'],[8,100,'stand']];
    fl.forEach((f,i)=>char(f[0],f[1],{pose:f[2],t:t+i*.6,dir:f[0]<96?1:-1,l:FR[i%3]}));
  }
  if(V.fx&&now<V.fxUntil){if(V3)villageFx(V.fx);else drawFx(t)}
  const playing=V.act&&now<V.until;
  {const sn=S.seen||(S.seen={});if(playing&&V.act&&!sn[V.act])sn[V.act]=S.year;if(S.dep>0&&!sn.depression)sn.depression=S.year;if(S.crisis>0&&!sn.crisis)sn.crisis=S.year}   /* 겪은 장면 기록: 엔딩 사진첩에 쓴다 */
  const cap=(playing&&sc==='exercise'&&SPORTS[S.sport])?`${SPORTS[S.sport].ico} ${SPORTS[S.sport].n}`:(playing&&sc==='travel'&&DEST[S.dest])?`✈️ ${DEST[S.dest].n} 여행`:(!playing&&sc==='startup'&&bizKindNow())?`${SHOPS[bizKindNow()].ico} ${SHOPS[bizKindNow()].n}${S.stage==='trainee'?' (수련 중)':''}`:sc==='dept'?`🔬 ${S.major} 실습실`:sc==='campus'&&S.tier?`🎓 ${S.tier}`:(!(V.act&&now<V.until)&&SNAME[sc])||(ACT[sc]?`${ACT[sc].i} ${ACT[sc].n}`:SNAME[sc]);
  if(cap!==V.cap){V.cap=cap;capEl.textContent=cap}
  if(!V3)updateSceneImage(sc);
  world3dSync(typeof eraScene==='function'?eraScene(sc):sc);
}
requestAnimationFrame(frame);

