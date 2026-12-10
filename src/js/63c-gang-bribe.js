/* ===== 조직 루트 3: 간부·지역왕의 뇌물 — 경찰에게 돈을 건네 죄를 덮으려 한다 =====
 * 높은 자리에서는 수사가 닥쳐올 때 선택지가 생긴다. 하지만 뇌물은 그 자체로 범죄이고, 들통나면 훨씬 큰 처벌로 돌아온다.
 * 돈으로 덮는 길은 안전해 보여도 위험하고, 손을 씻는 길보다 훨씬 빨리 무너질 수 있다. */
const _gangBustReal=hookIn('gangBust');
_gangBustReal.wrap=function(L,note){
  const g=S.gang;
  if(g&&g.tier>=5&&S.money>=100&&!S.stopBribePrompt){
    S.bribeNote=note||'수사 소식이 들어왔다.';S.pending='gg_bribe';
    L(`🚔 ${S.bribeNote} 경찰 쪽에 선이 닿아 있는 사람이 조용히 귀띔을 해 왔다.`,'big');return}
  S.stopBribePrompt=0;_gangBustReal(L,note);
};
const bribeScandal=()=>{
  /* 뇌물이 들통났다: 원래 사건보다 큰 처벌 */
  S.hist.push(`${S.year} 경찰 뇌물 사건이 드러났다`);applyFx({mental:-8,happy:-6});
  if(S.gang)S.gang.rep=cl(S.gang.rep-15);
  startCrime('fraud');
  return '건넨 돈이 오간 사실이 드러났다. 사건을 덮으려던 시도가 오히려 더 큰 죄가 되어 돌아왔다. 경찰 수사관 한 명이 함께 입건됐다고 한다. (이름 -15, 멘탈 -8)';
};
CH.gg_bribe={title:'🚔 수사가 다가온다',
  text:()=>`${S.bribeNote||'수사 소식이 들어왔다.'} 윗선과 줄이 닿아 있는 사람이 "돈이면 정리할 수 있다"고 속삭였다. 어떻게 할까?`,
  opts:()=>[
    {id:'pay',label:'💰 경찰에게 돈을 건넨다',desc:'-300만원 · 사건을 덮어요 · 들통나면 훨씬 큰 처벌',lock:()=>S.money<300?'자금 300만원 필요':null},
    {id:'lawyer',label:'🧑‍⚖️ 변호사를 선임해 맞선다',desc:'-200만원 · 합법적으로 대응해요 · 처벌이 줄 수 있어요',lock:()=>S.money<200?'자금 200만원 필요':null},
    {id:'face',label:'🔥 그냥 맞선다',desc:'수사를 그대로 받아요'}]
};
APPLY.gg_bribe={
  pay:()=>{
    applyFx({money:-300});S.stopBribePrompt=0;S.bribed=(S.bribed||0)+1;
    const g=S.gang,p=Math.max(.3,.62-(g.heat-40)/300-(S.bribed-1)*.1);
    if(Math.random()<p){gHeat(-40);gRep(-2);applyFx({mental:-3});S.hist.push(`${S.year} 경찰에게 돈을 건넸다`);return '약속된 자리에서 봉투가 오갔다. 며칠 뒤 수사는 흐지부지됐다. 안도감보다 이 일을 계속 반복해야 한다는 생각이 더 무거웠다. (-300만원, 주목도 ↓↓, 멘탈 -3)'}
    return bribeScandal()},
  lawyer:()=>{
    applyFx({money:-200});gHeat(-20);S.stopBribePrompt=1;
    if(Math.random()<.5){applyFx({mental:-2});return '유능한 변호사를 붙여 수사에 응했다. 증거가 충분하지 않아 사건은 일단 불기소로 끝났다. (-200만원, 주목도 ↓)'}
    gangBust((x,c)=>addLog(x,c),S.bribeNote);return '변호사가 최선을 다했지만 사건은 결국 재판으로 넘어갔다…'},
  face:()=>{S.stopBribePrompt=1;gangBust((x,c)=>addLog(x,c),S.bribeNote);return '돈으로 덮지 않기로 했다. 수사를 그대로 받겠다고 마음먹었다.'}};
/* 간부·지역왕 판짜기 선택지에도 선제 로비를 추가한다 */
{const _o=CH.gg_boss.opts;CH.gg_boss.opts=()=>[..._o(),
  {id:'lobby',label:'🚔 경찰에 선을 대 둔다',desc:'-250만원 · 주목도 ↓↓ · 들통나면 큰 처벌',lock:()=>S.money<250?'자금 250만원 필요':null}]}
APPLY.gg_boss.lobby=()=>{
  applyFx({money:-250});S.bribed=(S.bribed||0)+1;
  const p=Math.max(.35,.72-(S.bribed-1)*.1);
  if(Math.random()<p){gHeat(-35);gRep(2);applyFx({mental:-2});S.hist.push(`${S.year} 경찰에 선을 대 두었다`);playD('gang_hq');return '경찰 쪽 사람에게 정기적으로 돈을 건네기로 했다. 한동안 우리 구역은 조용해졌다. 그 조용함이 얼마나 위태로운지 알고 있다. (-250만원, 주목도 ↓↓)'}
  return bribeScandal()};
DEX.push({id:'gangbribe',cat:'어두운 길',ico:'🕶️',name:'돈으로 덮으려 하다',rar:3,hint:'높은 자리에서 수사를 돈으로 덮으려 하기',desc:'봉투 하나로 사건을 덮을 수 있다고 믿었다. 그 믿음이 가장 위험했다.',test:()=>(S.bribed||0)>0});
