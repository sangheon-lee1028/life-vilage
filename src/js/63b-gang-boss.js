/* ===== 조직 루트 2: 단계별 행동 · 수금 · 정산금 · 간부/지역왕 전용 선택 · 인정 의식 =====
 * 63-gang.js 뒤에 실행되어 오늘의 행동(gg_do)을 단계별로 바꾸고, 간부(5)·지역왕(6)에게는 시키는 일 대신 판을 짜는 선택을 준다.
 * 모든 폭력은 흉내로만 보여 주고, 불법적인 돈에는 신고·단속 위험이 따른다. */
W3_MAP.gang_ceremony={scene:'gang_ceremony',pose:'idle'};
/* 인정 의식 장면 + 문구 (63-gang.js 의 승급 선택을 덮어쓴다) */
APPLY.gg_ladder.o0=()=>{
  const t=S.gang.tier;
  const ok=fightRoll(.5)||S.gang.rep>=70;
  if(ok){
    const nt=t===1?2:t+1;gangRank(nt,(x,c)=>addLog(x,c));gRep(8);applyFx({happy:4,mental:-2,money:t>=3?120:0});
    playD(nt>=4?'gang_ceremony':nt===3?'gang_turf':'gang_fight');
    if(nt===4)return '👏 식구들이 둘러서서 박수를 쳐 주었다. 형님이 직접 술잔을 건네며 "오늘부터 정식 식구다"라고 했다. 처음으로 인정받았다는 뜨거운 느낌과, 이제 빠져나가기 어렵다는 서늘함이 함께 왔다. (이름 ↑)';
    if(nt===5)return '👏 모두가 일어나 박수를 쳤다. 간부 자리를 맡게 된 날, 아랫사람들이 고개를 숙였다. 자리가 올랐다는 건 책임도 커졌다는 뜻이었다. (이름 ↑)';
    if(nt===6)return '👏 구역의 모든 식구가 모여 박수로 나를 추대했다. 가장 높은 자리, 더 이상 나에게 명령하는 사람이 없다. 그런데 그 자리가 이렇게 조용할 줄은 몰랐다. (이름 ↑)';
    return `${GANG_ICO[nt]} 자리가 올랐다. 부러움과 두려움이 섞인 시선을 받았다. (이름 ↑)`;
  }
  applyFx({health:-8,mental:-4});gRep(-6);playD('gang_fight');
  return '시험 같은 자리에서 밀렸다. 비웃음 속에서 한참 말이 없었다. (체력 -8, 멘탈 -4)';
};
/* 수금: 상가를 돌며 돈을 걷는다. 사실상 협박이라는 점, 신고 위험을 글로 분명히 한다 */
const collectMoney=()=>{
  const g=S.gang,t=g.tier,base=[0,0,0,60,100,160,260][t];
  playD('gang_turf');S.delinq=cl((S.delinq||0)+8);gHeat(12);gRep(3);
  if(Math.random()<.72-g.heat/300){
    const m=Math.round(base*(.8+Math.random()*.6));applyFx({money:m,mental:-2});
    return `상가를 돌며 이른바 "보호비"를 걷었다. 말이 보호비지 사실상 협박이었다. 주머니는 두둑해졌지만 가게 주인들의 굳은 얼굴이 남았다. (+${m}만원, 멘탈 -2, 주목도 ↑)`;
  }
  S._gb=1;gHeat(10);
  return '한 가게 주인이 끝내 돈을 내지 않고 신고했다. 곧 경찰이 움직일 것이다… (주목도 ↑↑)';
};
/* 오늘의 행동: 단계에 따라 선택지가 달라진다 */
CH.gg_do={title:'🥊 오늘의 행동',grid:3,
  text:()=>{const g=S.gang;return `${GANG_ICO[g.tier]} ${GANG_T[g.tier]} · 이름 ${g.rep} · 주목도 ${g.heat}. 오늘은 무엇을 할까?`},
  opts:()=>{
    const t=S.gang.tier,o=[
      {id:'fight',label:'👊 무리와 몸싸움',desc:'다 같이 맞붙는 흉내 · 이름 ↑ 주목도 ↑'},
      {id:'blade',label:'🔪 칼을 꺼내 겁을 준다',desc:'연극 소품처럼 흉내만 · 위험 ↑↑'}];
    if(t>=3)o.push({id:'collect',label:'💰 수금하러 다닌다',desc:'상가를 돌며 돈을 걷어요 · 돈 ↑ 신고 위험 ↑'});
    o.push({id:'round',label:'🌃 나와바리를 돈다',desc:'영역을 확인해요'},{id:'rest',label:'🍻 아지트에서 쉰다',desc:'다친 몸을 돌봐요'});
    return o}};
APPLY.gg_do={
  fight:()=>{const win=fightRoll(.5);const t=gFight(win,'gang_fight');if(S.gang.heat>=70||Math.random()<.12)S._gb=1;return t},
  blade:()=>{playD('gang_blade');S.delinq=cl((S.delinq||0)+14);gHeat(26);gRep(4);applyFx({mental:-8,happy:-4});S._gb=Math.random()<.65?2:0;return '짧은 칼을 내밀자 골목이 싸늘하게 굳었다. 상대는 비틀거리며 물러났고, 나는 손이 떨리는 걸 숨겼다. 이건 돌이킬 수 없는 선에 가까웠다. (멘탈 -8, 주목도 ↑↑)'},
  collect:collectMoney,
  round:()=>{playD('gang_turf');gRep(3);gHeat(3);if(S.gang.tier>=3)applyFx({money:40});return '네온 불빛이 번지는 거리를 천천히 돌았다. 사람들이 길을 비켜 주었다. 그게 힘인지 두려움인지 알 수 없었다. (이름 +3)'},
  rest:()=>{playD('gang_hq');applyFx({health:5,happy:3});gHeat(-8);return '아지트에서 당구를 치며 시간을 보냈다. 웃음소리가 크게 들렸지만 마음은 공허했다. (체력 +5, 주목도 ↓)'}};
/* 간부 · 지역왕: 시키는 사람이 아니라 판을 짜는 사람 */
CH.gg_boss={title:'🏙️ 판을 짜는 자리',grid:3,
  text:()=>{const g=S.gang;return `${GANG_ICO[g.tier]} ${GANG_T[g.tier]} · 이름 ${g.rep} · 주목도 ${g.heat} · 영역 ${g.turf||1}곳. 이제 시키는 사람이 아니라 정하는 사람이다. 무엇을 할까?`},
  opts:()=>{const g=S.gang;return [
    {id:'expand',label:'🏴 세력 키우기',desc:'-100만원 · 식구와 영역을 늘려요 · 주목도 ↑',lock:()=>S.money<100?'자금 100만원 필요':null},
    {id:'warlord',label:g.tier>=6?'⚔️ 다른 지역왕과 싸우기':'⚔️ 이웃 조직과 구역 다툼',desc:'다 같이 맞붙는 큰 싸움 흉내 · 이기면 영역 ↑ · 위험 ↑↑'},
    {id:'ally',label:'🤝 연합·협상',desc:'-50만원 · 싸움 대신 손잡아요 · 주목도 ↓',lock:()=>S.money<50?'자금 50만원 필요':null},
    {id:'biz',label:'🏢 합법 사업으로 포장',desc:'-150만원 · 매달 수입 ↑ 주목도 ↓',lock:()=>g.biz?'이미 사업을 하고 있어요':(S.money<150?'자금 150만원 필요':null)},
    {id:'collect',label:'💰 구역 수금',desc:'가게들을 돌며 돈을 걷어요 · 신고 위험 ↑'}]}};
APPLY.gg_boss={
  expand:()=>{const g=S.gang;applyFx({money:-100,mental:-2});g.turf=(g.turf||1)+1;if(g.turf>=5)S.gangTurf5=1;gRep(8);gHeat(10);playD('gang_turf');return `식구를 모으고 새 골목에 사람을 심었다. 영역이 ${g.turf}곳이 되었다. 세력이 커질수록 눈도 많아졌다. (이름 +8, 주목도 ↑, -100만원)`},
  warlord:()=>{
    const g=S.gang;playD('gang_fight');S.delinq=cl((S.delinq||0)+10);gHeat(22);
    const p=Math.max(.2,Math.min(.8,.45+g.rep/300+((g.turf||1)-2)*.04+(S.health-50)/300));
    if(Math.random()<p){g.turf=(g.turf||1)+1;if(g.turf>=5)S.gangTurf5=1;gRep(12);applyFx({money:200,health:-4,mental:-3});if(g.heat>=60)S._gb=1;return `양쪽 식구들이 뒤엉켜 몸싸움을 벌인 끝에 상대가 물러났다. 구역 하나가 우리 쪽으로 넘어왔다. 이겼지만 이 판에 끝은 없다. (영역 ${g.turf}곳, 이름 +12, +200만원, 체력 -4)`}
    g.turf=Math.max(1,(g.turf||1)-1);gRep(-12);applyFx({health:-12,money:-100,mental:-6});S._gb=1;
    return '크게 밀렸다. 식구 몇이 흩어지고 구역 하나를 내줬다. 체면이 땅에 떨어졌다. (이름 -12, 체력 -12, -100만원)'},
  ally:()=>{applyFx({money:-50});gHeat(-15);gRep(4);playD('gang_hq');return '상대 우두머리와 마주 앉아 구역을 나누기로 했다. 한동안은 조용하겠지만 서로 믿지는 않는다. (이름 +4, 주목도 ↓)'},
  biz:()=>{S.gang.biz=1;applyFx({money:-150,mental:1});gHeat(-12);playD('gang_hq');return '간판을 단 번듯한 사업체를 세웠다. 깨끗한 돈처럼 보이게 만드는 데 능숙해졌다. (매달 수입 ↑, 주목도 ↓)'},
  collect:collectMoney};
/* 지역왕만의 일: 부하의 사고 수습 · 젊은 도전자 (지역왕에게 명령하는 사람은 없다) */
GGQ('gg_subject','😰 부하의 사고','어린 식구 하나가 사고를 쳤다는 소식이 들어왔다. 피해자가 신고하겠다고 한다. 맨 위에 있는 사람이 마무리해야 한다. 어떻게 할까?',[
  ['💰 합의금으로 덮는다','돈으로 정리해요','',()=>{applyFx({money:-120,mental:-3});gHeat(-5);gRep(2);return '합의금을 건네 마무리했다. 돈으로 덮을 수 있는 일이었다는 사실이 오히려 씁쓸했다. (-120만원)'}],
  ['🙇 부하에게 자수를 권한다','책임을 지게 해요','',()=>{gRep(-3);gHeat(-12);applyFx({mental:2});return '그 아이에게 직접 자수를 권했다. 원망 섞인 눈빛 뒤에 안도하는 얼굴이 스쳤다. (멘탈 +2, 주목도 ↓)'}],
  ['🤫 모른 척한다','위험을 키워요','',()=>{gHeat(14);gRep(-2);S._gb=Math.random()<.4?1:0;return '못 들은 척했다. 그런데 이야기는 밖으로 새고 있었다. (주목도 ↑)'}]]);
GGQ('gg_challenge','🔥 젊은 도전자','패기 넘치는 젊은 놈이 우리 구역에 와서 "이제 내가 왕이다"라고 외치고 다닌다. 식구들이 나를 쳐다본다. 어떻게 할까?',[
  ['⚔️ 직접 나서서 보여 준다','다 같이 붙어요','',()=>{const w=fightRoll(.6);const t=gFight(w,'gang_fight');if(w){gRep(6);if(S.gang.heat>=70)S._gb=1}return t}],
  ['🤝 자리를 하나 내준다','품어요','',()=>{gHeat(-6);gRep(3);applyFx({money:-40,mental:2});return '그 놈에게 자리를 하나 내줬다. 칼이 아니라 자리가 더 큰 무기일 때도 있다. (-40만원, 멘탈 +2)'}]]);
/* 간부(5)는 큰 형님의 심부름을 받지만, 지역왕(6)에게는 시키는 사람이 없다 */
CH.gg_order.text=()=>{const t=S.gang?S.gang.tier:1;return t<=2?'선배가 말했다. "저 애 좀 혼내 줘라. 말 안 듣잖아." 대상은 같은 학교 후배다.':t===5?'큰 형님이 낮게 말했다. "저 가게 사장, 간부인 네가 직접 가서 좀 겁줘라."':'형님이 낮게 말했다. "저 가게 사장 좀 겁줘라. 말을 안 듣는다."'};
/* 도감 */
DEX.push(
  {id:'gang5',cat:'어두운 길',ico:'💼',name:'조직의 간부',rar:3,hint:'정식 조직원에서 한 단계 더 올라서기',desc:'식구들이 박수로 간부 자리를 맡겼다. 책임이 훨씬 무거워졌다.',test:()=>(S.gang&&S.gang.tier>=5)||(S.hist||[]).some(h=>/간부/.test(h)&&/올라섰다/.test(h))},
  {id:'gangturf',cat:'어두운 길',ico:'🗺️',name:'다섯 개의 영역',rar:4,hint:'세력을 키워 영역 5곳 가지기',desc:'지도 위에 다섯 개의 영역이 생겼다. 그만큼 적도 많아졌다.',test:()=>!!S.gangTurf5});

/* 조직을 떠난 뒤(졸업·손 씻기)에 남아 있던 조직 선택창은 걷는다. 맡아 둔 것·이어질 것까지 (합류 제안 두 개는 조직이 없을 때 뜨는 것이라 둔다) */
(function(){
  const stale=id=>!!S&&!S.gang&&/^gg_(?!invite|recruit)/.test(String(id||''));
  hookAround('render','조직-선택-정리',next=>function(){
    if(S){if(stale(S.pending))S.pending=null;if(stale(S.heldEv))S.heldEv=null;if(S.chainQs)S.chainQs=S.chainQs.filter(q=>!stale(q.id))}
    return next.apply(this,arguments)});
  hookAround('chooseOption','조직-선택-정리',next=>function(){if(S&&stale(S.pending)){S.pending=null;render();return}return next.apply(this,arguments)});
})();
