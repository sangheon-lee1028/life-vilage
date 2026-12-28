/* ===== 🌑 지역의 왕 "조직" 길 (인생 마을 전용) =====
 * 지역의 왕(일진부터)을 고른 사람은 어두운 길의 조직 루트(일진 → 교내 짱 → 조폭 행동대원 → 조직원 → 간부 → 지역왕)를 걷는다.
 * 이 루트에는 오늘의 행동(몸싸움 · 칼로 겁주기 · 수금 · 나와바리 돌기 · 아지트에서 쉬기)과
 * 간부·지역왕의 판 짜기(세력 키우기 · 구역 다툼 · 연합 · 합법 사업 · 은퇴)가 이미 있다.
 * 마을 모드에서는 그 선택창이 거의 뜨지 않았으므로, 조직 길에서는 거의 매달 "오늘의 행동"이 뜨게 하고
 * 새 선택 "지역을 돌아다닌다"(동네마다 다른 장면)를 붙인다. 폭력은 모두 흉내로만 보여 주고 법적 책임이 따른다. */
const GT_PLACES={
 school:{ico:'🏫',n:'학교 앞',scene:'school',pose:'walk',tier:[1,2],txt:'교문 앞에서 아이들이 길을 비켰다. 눈이 마주치면 고개를 숙이는 아이도 있고, 일부러 시선을 피하는 아이도 있었다.'},
 store:{ico:'🏪',n:'편의점 앞 골목',scene:'smoke_alley',pose:'smoke',tier:[1,2,3],txt:'편의점 앞에 모여 앉았다. 담배 연기와 컵라면 냄새 사이로 시시한 이야기가 오갔다. 이게 편한지 외로운지 알 수 없었다.'},
 market:{ico:'🛒',n:'시장·상가 골목',scene:'mall',pose:'walk',tier:[3,4,5,6],txt:'상가 골목을 천천히 걸었다. 가게 주인들이 억지로 웃으며 인사했다. 그 웃음이 존경인지 두려움인지는 묻지 않았다.'},
 station:{ico:'🚉',n:'역 앞 밤거리',scene:'subway',pose:'walk',tier:[2,3,4,5,6],txt:'역 앞 밤거리에는 막차를 놓친 사람들과 호객꾼이 뒤섞여 있었다. 낯선 얼굴이 우리 쪽을 슬쩍 쳐다보다 돌아섰다.'},
 river:{ico:'🌉',n:'한강 둔치',scene:'hangang',pose:'walk',tier:[1,2,3,4,5,6],txt:'한강 둔치에 앉아 강 건너 불빛을 바라보았다. 이 도시의 어디까지가 내 구역인지, 그리고 그게 정말 내 것인지 생각했다.'},
 club:{ico:'🍸',n:'유흥가 뒷골목',scene:'club',pose:'idle',tier:[3,4,5,6],txt:'유흥가 뒷골목은 네온으로 번쩍였다. 문 앞 경비들이 먼저 고개를 숙였다. 이름이 크면 길도 넓어지지만 눈도 따라붙는다.'},
 alley:{ico:'🌃',n:'어두운 골목',scene:'alley',pose:'walk',tier:[1,2,3,4,5,6],txt:'가로등이 듬성듬성한 골목을 천천히 돌았다. 어디서 누가 지켜보는지 알 수 없는 밤이었다.'}
};
for(const [k,p] of Object.entries(GT_PLACES))W3_MAP['gt_'+k]={scene:p.scene,pose:p.pose};
CH.gg_tour={title:'🗺️ 어느 동네를 돌아볼까?',grid:2,
 text:()=>{const g=S.gang;return `${GANG_ICO[g.tier]} ${GANG_T[g.tier]} · 이름 ${g.rep} · 주목도 ${g.heat}. 발길 닿는 대로 동네를 돌아볼 시간이다. 어디로 갈까?`},
 opts:()=>{const t=S.gang.tier;const ks=Object.keys(GT_PLACES).filter(k=>GT_PLACES[k].tier.includes(t));for(let i=ks.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}
  return ks.slice(0,4).map(k=>({id:k,label:`${GT_PLACES[k].ico} ${GT_PLACES[k].n}`,desc:GT_PLACES[k].n==='한강 둔치'?'생각을 정리해요 · 주목도 ↓':'영역을 둘러봐요 · 이름 ↑ 주목도 ↑'}))}};
APPLY.gg_tour={};
for(const k of Object.keys(GT_PLACES))APPLY.gg_tour[k]=()=>{
  const g=S.gang,p=GT_PLACES[k];playD('gt_'+k);
  if(k==='river'){gHeat(-6);gRep(1);applyFx({mental:2,happy:1});return `${p.ico} ${p.txt} (이름 +1, 주목도 ↓, 멘탈 +2)`}
  gRep(2+(g.tier>=3?1:0));gHeat(3+(Math.random()<.4?3:0));
  let extra='';
  if(g.tier>=3&&k!=='school'&&k!=='store'){const m=Math.round(([0,0,0,20,35,60,100][g.tier])*(.6+Math.random()*.8));applyFx({money:m});extra=` (+${m}만원)`}
  /* 돌다가 시비가 붙기도 한다: 선택이 아니라 결과로만 이어진다 */
  if(Math.random()<.22+g.heat/400){
    const win=fightRoll(.5);const t=gFight(win,'gang_fight');if(g.heat>=70||Math.random()<.12)S._gb=1;
    return `${p.ico} ${p.txt}\n그런데 낯선 무리가 길을 막고 시비를 걸었다. ${t}`}
  return `${p.ico} ${p.txt} (이름 ↑, 주목도 ↑)${extra}`};
/* 오늘의 행동 · 판 짜기에 새 선택을 붙인다 */
{const _o=CH.gg_do.opts;CH.gg_do.opts=()=>[..._o(),{id:'tour',label:'🗺️ 동네를 돌아다닌다',desc:'어느 동네를 돌지 골라요 · 이름 ↑ 주목도 ↑'}]}
APPLY.gg_do.tour=()=>{S.pending='gg_tour';return '발길 닿는 대로 동네를 돌아보기로 했다.'};
{const _o=CH.gg_boss.opts;CH.gg_boss.opts=()=>[..._o(),{id:'tour',label:'🗺️ 구역을 돌아본다',desc:'어느 동네를 돌지 골라요 · 이름 ↑ 주목도 ↑'}]}
APPLY.gg_boss.tour=()=>{S.pending='gg_tour';return '내 구역을 직접 걸어 보기로 했다.'};
/* 지역의 왕 길: 거의 매달 오늘의 행동이 뜬다 */
(function(){
  tickStep('gang-route',function(){
    try{
      if(!S||S.over||S.dead||S.pending||!S.gang||S.slAura!=='gang')return;
      if(['prison','army'].includes(S.stage))return;
      if(S.ggCool>0){S.ggCool--;return}
      if(Math.random()<.6){S.pending=S.gang.tier>=5?'gg_boss':'gg_do';S.ggCool=1}
    }catch(e){console.warn('gang-route',e)}
    });
})();
DEX.push({id:'gang_tour',cat:'어두운 길',ico:'🗺️',name:'동네를 걷다',rar:1,hint:'조직 길에서 동네를 돌아다니기',desc:'내 구역의 골목을 하나씩 걸었다. 눈길이 따라붙었다.',test:()=>!!(S&&S.gang&&S.ggTourN)});
{const _a=APPLY.gg_tour;for(const k of Object.keys(GT_PLACES)){const f=_a[k];_a[k]=()=>{S.ggTourN=(S.ggTourN||0)+1;return f()}}}
/* ===== 😠 눈엣가시를 처리한다: 말로 물러서게 · 때린다 · 칼 들고 협박한다 · 돌이킬 수 없는 선을 넘는다 =====
 * 조직 길의 가장 무거운 선택. 폭력은 장면 없이 글로만 전하고, 어느 쪽을 고르든 대가가 따라온다.
 * 마지막 선택은 되돌릴 수 없고 곧바로 체포·재판·수감으로 이어진다. */
CH.gg_target={title:'😠 눈엣가시를 처리한다',grid:2,
 text:()=>{const g=S.gang;return `${GANG_ICO[g.tier]} ${GANG_T[g.tier]} · 이름 ${g.rep} · 주목도 ${g.heat}. 말을 안 듣고 자꾸 눈에 밟히는 사람이 하나 있다. 사람들이 내 선택을 지켜보고 있다. 어떻게 할까?`},
 opts:()=>[
  {id:'talk',label:'🗣️ 말로 눌러서 물러나게 한다',desc:'이름이 높을수록 통해요 · 가장 안전한 길'},
  {id:'hit',label:'👊 때린다',desc:'몸싸움 · 이기면 이름 ↑ · 신고·학폭·폭행 위험 ↑'},
  {id:'knife',label:'🔪 칼을 들고 협박한다',desc:'겁을 주는 흉내 · 돌이킬 수 없는 선에 가까워요 · 위험 ↑↑'},
  {id:'kill',label:'☠️ 돌이킬 수 없는 선을 넘는다',desc:'되돌릴 수 없어요 · 곧바로 체포·재판·긴 수감 · 인생이 무너져요'}]};
APPLY.gg_target={
 talk:()=>{const g=S.gang;const ok=Math.random()<.35+g.rep/160;playD('gang_turf');
  if(ok){gRep(4);gHeat(2);applyFx({mental:1});return '낮은 목소리로 몇 마디 건넸다. 상대는 눈을 피하더니 말없이 물러났다. 손 하나 대지 않고 끝났다. (이름 +4)'}
  gRep(-3);applyFx({mental:-2});return '말이 먹히지 않았다. 상대가 코웃음을 치자 주변이 웅성거렸다. 체면이 깎였다. (이름 -3, 멘탈 -2)'},
 hit:()=>{const g=S.gang;const win=fightRoll(.55);const t=gFight(win,'gang_fight');S.delinq=cl((S.delinq||0)+6);
  if(win){S._gb=1;return `${t}\n상대는 바닥에 주저앉아 한참 일어나지 못했다. 이 일이 신고되지 않기만을 바랐다. (이름 ↑, 주목도 ↑↑)`}
  return t},
 knife:()=>{playD('gang_blade');S.delinq=cl((S.delinq||0)+14);gHeat(26);gRep(4);applyFx({mental:-8,happy:-4});S._gb=Math.random()<.7?2:0;
  return '품에서 칼을 꺼내 상대 앞에 들이댔다. 골목이 싸늘하게 굳었고, 상대는 하얗게 질려 뒷걸음질 쳤다. 손이 떨리는 걸 숨겼다. 이건 돌이킬 수 없는 선에 가까웠다. (이름 +4, 멘탈 -8, 주목도 ↑↑)'},
 kill:()=>{const g=S.gang;S.hist.push(`${S.year} ☠️ 돌이킬 수 없는 선을 넘었다`);S.ggLine=1;gRep(-30);gHeat(40);S.gang.tier=Math.max(1,g.tier);
  addLog('☠️ 눈앞이 하얘졌다. 정신을 차렸을 때 모든 것이 끝나 있었다. 돌이킬 수 없었다. 손이 떨리고 귀가 울렸다.','big');
  applyFx({mental:-25,happy:-20});startCrime('homicide');
  return '한 번 넘은 선은 두 번 다시 돌아갈 수 없었다. 곧 사이렌 소리가 가까워졌다.'}
};
/* 오늘의 행동 · 판 짜기에 새 선택을 붙인다 */
{const _o=CH.gg_do.opts;CH.gg_do.opts=()=>[..._o(),{id:'target',label:'😠 눈엣가시를 처리한다',desc:'말 · 주먹 · 칼 · 돌이킬 수 없는 선 · 큰 대가가 따라요'}]}
APPLY.gg_do.target=()=>{S.pending='gg_target';return '눈에 거슬리는 사람 하나를 어떻게 할지 정해야 했다.'};
{const _o=CH.gg_boss.opts;CH.gg_boss.opts=()=>[..._o(),{id:'target',label:'😠 눈엣가시를 처리한다',desc:'말 · 주먹 · 칼 · 돌이킬 수 없는 선 · 큰 대가가 따라요'}]}
APPLY.gg_boss.target=()=>{S.pending='gg_target';return '눈에 거슬리는 사람 하나를 어떻게 할지 정해야 했다.'};
DEX.push({id:'gang_line',cat:'어두운 길',ico:'☠️',name:'돌이킬 수 없는 선',rar:2,hint:'조직 길에서 되돌릴 수 없는 선택을 하기',desc:'한 번 넘은 선은 돌아갈 수 없었다. 모든 것이 그 순간에 멈췄다.',test:()=>!!(S&&S.ggLine)});

/* 다른 직업(회사원·장기매매 브로커 등)을 얻으면 조직에서 발을 뺀다.
 * 조직원인 채로 직업까지 가지면 지역의 왕·직업 두 길이 겹쳐 서열이 오르고 조직 선택창이 계속 뜬다.
 * (직업 없이 조직만 걷는 지역의 왕 길은 그대로 이어진다) */
tickStep('gang-leave-on-job',function(){
  try{
    if(!S||S.over||!S.gang||!S.job||S.job.title==='지역의 왕'||S.slAura==='gang')return;
    if(/^gg_/.test(String(S.pending||S.heldEv||'')))return;   // 조직 선택창이 떠 있으면 그걸 끝낸 뒤에 빠진다(안 그러면 고르는 순간 조직이 없어 오류). 다른 선택창은 상관없다
    const t=GANG_T[S.gang.tier]||'조직원';
    S.gang=null;
    S.hist.push(`${S.year} 🚪 ${t} 자리를 내려놓고 조직에서 발을 뺐다`);
    addLog(`🚪 새 일을 시작하면서 ${t} 자리를 내려놓고 조직에서 발을 뺐다. 예전 식구들의 연락이 한동안 이어졌지만, 이제 내 길은 따로 있다.`,'big');
  }catch(e){console.warn('gang-leave-on-job',e)}
});

/* 조직이 없는데 조직 선택창(gg_*)이 남아 있으면 치운다 — 조직에서 발을 뺀 달에 같은 달 사건이 이미 올라와 있던 경우(고르는 순간 S.gang 이 없어 오류) */
tickStep('gang-orphan-pending',function(){
  try{if(S&&!S.over&&!S.gang&&/^gg_/.test(String(S.pending||'')))S.pending=null}catch(e){console.warn('gang-orphan-pending',e)}
});
