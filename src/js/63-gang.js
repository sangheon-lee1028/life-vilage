/* ===== 일진 · 조폭 · 조직원 · 지역왕 루트 =====
 * 어두운 길의 한 갈래. 싸움은 "흉내"로만 보여 준다(주먹 / 짧은 칼을 내미는 몸짓 + 충격 표시). 피나 다친 몸은 나오지 않고 결과는 글로 전한다.
 * 모든 단계에는 법적 책임과 상처, 그리고 손을 씻고 나오는 길이 함께 있다. 폭력을 멋있게만 그리지 않는다.
 * S.gang = {tier:1~6, rep:0~100, heat:0~100, crew}  (1 일진 · 2 교내 짱 · 3 조폭(행동대원) · 4 조직원 · 5 간부 · 6 지역왕) */
const GANG_T=['','일진','교내 짱','조폭 행동대원','조직원','간부','지역왕'];
const GANG_ICO=['','🥊','👑','🕶️','🔱','💼','🏙️'];
const gT=()=>S.gang?GANG_T[S.gang.tier]:'';
const gAge=()=>S.year-2000;
const gStudent=()=>['middle','high'].includes(S.stage);
for(const [sc,po,n] of [['fight_brawl','punch','gang_fight'],['fight_stab','stab','gang_blade'],['gang_hq','idle','gang_hq'],['gang_turf','idle','gang_turf']])W3_MAP[n]={scene:sc,pose:po};
Object.assign(W3_MOOD,{gang_fight:'dim',gang_blade:'dim',gang_hq:'dim',gang_turf:'night'});
Object.assign(ACT,{gang:{n:'어둠의 세계',i:'🥊',fx:{}}});
Object.assign(SAY_OK,{gang:['…그쪽 사람들과 어울려 볼까.','힘이 있는 쪽에 서고 싶어.']});Object.assign(SAY_NO,{gang:['그런 데 엮이고 싶지 않아.','싸움은 싫어.']});
Object.assign(NARR,{gang:n=>S.gang?`${ga(n)} 오늘도 ${gT()} 신분으로 골목을 돌았다.`:`${ga(n)} 소문으로만 듣던 사람들 주변을 맴돌았다.`});
KEY.unshift(['gang',/조폭|깡패|건달|조직\s*(원|에\s*들|가입)|나와바리|지역\s*왕|일진\s*(무리|과|이랑|들과|이\s*되|가입)/]);
const gRep=(n)=>{if(S.gang)S.gang.rep=cl(S.gang.rep+n)};
const gHeat=(n)=>{if(S.gang)S.gang.heat=cl(S.gang.heat+n)};
const gangWarn=()=>{if(!S.warnedGang){S.warnedGang=1;addLog('※ 이 길은 폭력과 범죄로 이어져요. 맞은 사람에게는 오래 남는 상처가 되고, 처벌·전과·가족과의 단절이 따라와요. 학교폭력은 117, 도움이 필요하면 112·1388로 연락할 수 있어요. (이 이야기에서는 장면을 흉내로만 보여 줘요)','ev')}};
function gangJoin(tier,crew){S.gang={tier,rep:tier===1?10:30,heat:5,crew:crew||(tier===1?'우리 반 애들':'야간 조직')};S.delinqRoute=true;S.delinq=cl((S.delinq||0)+10);gangWarn();S.hist.push(`${S.year} ${GANG_ICO[tier]} ${GANG_T[tier]}(이)가 되었다`)}
/* 다른 직업(장기매매 브로커 등)을 얻은 뒤에는 조직 서열이 더 오르지 않는다 */
const gangSide=()=>!!(S.job&&S.job.title!=='지역의 왕');
function gangRank(t,L){if(!S.gang||S.gang.tier>=t||gangSide())return;S.gang.tier=t;S.hist.push(`${S.year} ${GANG_ICO[t]} ${GANG_T[t]}(으)로 올라섰다`);L(`${GANG_ICO[t]} 이제 나는 ${GANG_T[t]}(이)다. 걸음걸이를 보는 눈이 달라졌다.`,'big')}
/* 싸움 결과: 이기면 이름이 높아지고 주목도(heat)도 오른다. 질 수도 있고, 어느 쪽이든 마음에 남는다 */
function fightRoll(base){const p=Math.max(.15,Math.min(.85,(base||.5)+(S.health-50)/220+((S.gang||{}).rep||0)/400));return Math.random()<p}
const FIGHT_TXT=['주먹을 휘두르는 순간 상대가 비틀거렸다. 숨이 거칠게 올라왔다.','골목의 공기가 팽팽해졌다. 짧은 몸싸움 끝에 한쪽이 물러났다.','주먹이 오갔다. 끝나고 나서야 손이 떨리는 걸 알았다.'];
function gFight(win,scene){
  playD(scene||'gang_fight');S.delinq=cl((S.delinq||0)+6);gHeat(win?8:4);
  if(win){gRep(6);applyFx({health:-3,mental:-2,happy:2});return `${pick(FIGHT_TXT)} 이겼지만 마음 한구석이 서늘했다. (이름 ↑, 체력 -3, 멘탈 -2)`}
  gRep(-3);applyFx({health:-9,mental:-5,happy:-3});return `${pick(FIGHT_TXT)} 결국 밀려서 한동안 얼굴을 들 수 없었다. (체력 -9, 멘탈 -5)`}
/* 주목도가 높으면 단속·신고로 이어진다 */
function gangBust(L,note){
  S.gang.heat=cl(S.gang.heat-35);
  if(gStudent()){L(`${note||'싸움이 신고됐다.'} 학교폭력 사안으로 학폭위에 불려 갔다. 부모님이 학교에 불려 오셨다. 📋`,'big');S.record=(S.record||0)+1;const pen=penalize();L(`처분: ${pen}`,'ev');S.hist.push(`${S.year} 학교폭력 사안으로 처분 (${pen})`);if(S.gang){gRep(-10);if(S.record>=3&&S.gang.tier<3){S.gang=null;L('거듭된 처분에 무리에서도 내쳐졌다. 남은 건 낙인뿐이었다.','ev')}}}
  else{L(`${note||'싸움이 커졌다.'} 경찰이 출동했다. 피해자는 병원으로 옮겨졌다…`,'big');startCrime('assault')}
}
/* ---------- 선택 이야기 ---------- */
const GGQ=(id,title,text,opts)=>{CH[id]={title,text:typeof text==='function'?text:()=>text,opts:opts.map((o,i)=>({id:'o'+i,label:o[0],desc:o[1]}))};APPLY[id]={};opts.forEach((o,i)=>APPLY[id]['o'+i]=o[3])};
/* 합류 제안 */
GGQ('gg_invite','🥊 일진 무리의 제안','쉬는 시간, 교실 뒤쪽 무리가 다가왔다. "너 괜찮아 보인다. 우리랑 다니자." 옆에서 아이들이 눈치를 보고 있다. 어떻게 할까?',[
 ['🤝 함께 다니기로 한다','센 척이 편해요 · 학폭 위험 ↑','',()=>{gangJoin(1);applyFx({social:3,happy:2,grade:-3,mental:-2});playD('gang_hq');return '무리에 끼는 순간 복도가 달라 보였다. 그런데 웃는 얼굴들 사이에서 마음 한쪽이 불편했다. (인맥 +3, 학업 -3, 멘탈 -2)'}],
 ['🙅 거절한다','평범한 길','',()=>{applyFx({mental:2});S.delinq=Math.max(0,(S.delinq||0)-2);return '"난 됐어"라고 했다. 한동안 눈총을 받았지만 마음은 편했다. (멘탈 +2)'}],
 ['🗣️ 선생님께 알린다','무리의 압박을 신고해요','',()=>{applyFx({mental:1,social:-2});return '담임 선생님께 조용히 이야기했다. 상담이 이어졌고, 무리는 한동안 나를 피했다. (멘탈 +1, 인맥 -2)'}]]);
GGQ('gg_recruit','🕶️ 조직의 스카우트','밤거리에서 낯선 형이 명함도 없이 말을 걸었다. "일 좀 해 볼래? 돈은 확실히 줘." 옆 승합차 안에 몇 명이 앉아 있다. 어떻게 할까?',[
 ['🕶️ 따라간다','조직에 몸담아요 · 큰 위험','',()=>{gangJoin(3,'밤의 조직');applyFx({money:60,happy:2,mental:-4,social:-3});playD('gang_hq');S.delinq=cl((S.delinq||0)+12);return '아지트의 어두운 조명 아래서 "이제 우리 식구다"라는 말을 들었다. 첫 월급봉투는 두꺼웠고, 속은 무거웠다. (돈 +60, 멘탈 -4)'}],
 ['🙅 거절하고 돌아선다','발걸음을 돌려요','',()=>{applyFx({mental:2});return '"안 합니다."라고 하고 뒤돌아 걸었다. 심장이 한참 뛰었지만 뒤는 쫓아오지 않았다. (멘탈 +2)'}],
 ['📞 경찰에 신고한다','112 · 위험할 수도 있어요','',()=>{applyFx({mental:-1,social:-2});return '자리를 벗어나 112에 신고했다. 조사에 협조하는 동안 불안했지만 한숨 돌렸다. (멘탈 -1, 인맥 -2)'}]]);
/* 승급 */
GGQ('gg_ladder','🏅 위로 올라갈 기회',()=>{const t=S.gang.tier;return t===1?'무리의 형이 말했다. "이번에 교내 정리해 보자. 네가 앞에 서." 아이들이 나를 바라본다.':t===3?'행동대 선배가 조용히 말했다. "정식으로 올려 줄까 해. 대신 책임도 따라온다."':t===4?'형님이 사무실로 불렀다. "한 구역을 맡아 볼래? 이름값이 올라갈 거다."':'큰 형님이 술잔을 건넸다. "이 구역, 네가 맡아라. 대신 뒤는 네 책임이다."'},[
 ['🔥 받아들인다','더 높은 자리, 더 큰 책임','',()=>{const t=S.gang.tier;const ok=fightRoll(.5)||S.gang.rep>=70;if(ok){const nt=t===1?2:t+1;gangRank(nt,(x,c)=>addLog(x,c));gRep(8);applyFx({happy:4,mental:-2,money:t>=3?120:0});playD(t<=2?'gang_fight':'gang_turf');return `${GANG_ICO[nt]} 자리가 올랐다. 부러움과 두려움이 섞인 시선을 받았다. (이름 ↑)`}applyFx({health:-8,mental:-4});gRep(-6);playD('gang_fight');return '시험 같은 자리에서 밀렸다. 비웃음 속에서 한참 말이 없었다. (체력 -8, 멘탈 -4)'}],
 ['🤔 아직 이르다고 사양한다','한 걸음 물러서요','',()=>{applyFx({mental:2});gRep(-2);return '"아직 아닙니다."라고 했다. 형은 피식 웃었지만 눈은 웃지 않았다. (멘탈 +2)'}]]);
/* 오늘 무엇을 할까 (직접 고른 행동) */
GGQ('gg_do','🥊 오늘의 행동',()=>{const g=S.gang;return `${GANG_ICO[g.tier]} ${GANG_T[g.tier]} · 이름 ${g.rep} · 주목도 ${g.heat}. 오늘은 무엇을 할까?`},[
 ['👊 시비 붙은 상대와 몸싸움','주먹을 흉내 내요 · 이름 ↑ 주목도 ↑','',()=>{const win=fightRoll(.5);const t=gFight(win,'gang_fight');if(S.gang.heat>=70||Math.random()<.12)S._gb=1;return t}],
 ['🔪 칼을 꺼내 겁을 준다','연극 소품처럼 흉내만 · 위험 ↑↑','',()=>{playD('gang_blade');S.delinq=cl((S.delinq||0)+14);gHeat(26);gRep(4);applyFx({mental:-8,happy:-4});S._gb=Math.random()<.65?2:0;return '짧은 칼을 내밀자 골목이 싸늘하게 굳었다. 상대는 비틀거리며 물러났고, 나는 손이 떨리는 걸 숨겼다. 이건 돌이킬 수 없는 선에 가까웠다. (멘탈 -8, 주목도 ↑↑)'}],
 ['🍻 아지트에서 쉰다','다친 몸을 돌봐요','',()=>{playD('gang_hq');applyFx({health:5,happy:3});gHeat(-8);return '아지트에서 당구를 치며 시간을 보냈다. 웃음소리가 크게 들렸지만 마음은 공허했다. (체력 +5, 주목도 ↓)'}],
 ['🌃 나와바리를 돈다','영역을 확인해요','',()=>{playD('gang_turf');gRep(3);gHeat(3);if(S.gang.tier>=3)applyFx({money:40});return '네온 불빛이 번지는 거리를 천천히 돌았다. 사람들이 길을 비켜 주었다. 그게 힘인지 두려움인지 알 수 없었다. (이름 +3)'}]]);
/* 보스의 부름 · 경쟁 조직 · 단속 등 무작위 사건 */
const GEV=[
 ['gg_rival','⚔️ 경쟁 무리의 시비',t=>t<=2?'옆 학교 무리가 우리 구역에 와서 시비를 건다. 아이들이 나를 쳐다본다.':'경쟁 조직 사람들이 나와바리 앞에서 길을 막았다. 팽팽한 정적이 흐른다.',[
  ['👊 맞붙는다','몸싸움을 흉내 내요','',()=>{const w=fightRoll(.5);const t=gFight(w,'gang_fight');if(S.gang.heat>=75)S._gb=1;return t}],
  ['🗣️ 말로 정리한다','체면 vs 안전','',()=>{if(Math.random()<.55){gRep(3);applyFx({mental:2});return '말만으로 정리됐다. 상대가 물러나자 오히려 이름이 올랐다. (이름 +3, 멘탈 +2)'}gRep(-2);return '말이 통하지 않아 서로 노려보다 흩어졌다. 뒷맛이 씁쓸했다.'}],
  ['🏃 자리를 피한다','체면을 잃어요','',()=>{gRep(-4);applyFx({mental:-1});return '발길을 돌렸다. 등 뒤로 비웃음이 들렸다. (이름 -4)'}]]],
 ['gg_order','📞 형님의 심부름',t=>t<=2?'선배가 말했다. "저 애 좀 혼내 줘라. 말 안 듣잖아." 대상은 같은 학교 후배다.':'형님이 낮게 말했다. "저 가게 사장 좀 겁줘라. 말을 안 들어."',[
  ['😈 시키는 대로 한다','죄책감이 남아요 · 처벌 위험 ↑','',()=>{gRep(5);gHeat(14);S.delinq=cl((S.delinq||0)+8);applyFx({mental:-6,happy:-3,money:S.gang.tier>=3?80:0});playD('gang_fight');if(S.gang.heat>=60)S._gb=1;return '시킨 대로 했다. 겁에 질린 눈빛이 이후로도 오래 떠올랐다. 그 눈빛은 되돌릴 수 없었다. (멘탈 -6, 주목도 ↑)'}],
  ['🙅 못 하겠다고 한다','위계 vs 양심','',()=>{gRep(-8);applyFx({mental:3,health:-4});return '"그건 못 합니다."라고 했다. 한 대 맞고 한참 말이 없었다. 이름은 깎였지만 양심은 지켰다. (이름 -8, 멘탈 +3)'}],
  ['📣 몰래 상대에게 알려 준다','양쪽에 배신자','',()=>{gRep(-5);applyFx({mental:2});return '몰래 귀띔해 주었다. 일은 흐지부지됐지만 눈치를 보는 시선이 따가웠다. (멘탈 +2)'}]]],
 ['gg_police','🚔 단속 소문','경찰이 동네를 훑는다는 소문이 돌았다. 아지트에 모인 사람들이 서로 눈치를 본다.',[
  ['🕶️ 한동안 조용히 숨는다','주목도를 낮춰요','',()=>{gHeat(-20);applyFx({happy:-2});return '한동안 밖에 나가지 않았다. 숨죽인 시간이 길게 느껴졌다. (주목도 ↓↓)'}],
  ['😎 평소처럼 돌아다닌다','위험을 무릅써요','',()=>{gHeat(10);gRep(3);if(S.gang.heat>=65)S._gb=1;return '아무렇지 않은 척 거리를 걸었다. 경찰차가 지나갈 때마다 등줄기가 서늘했다. (주목도 ↑)'}]]],
 ['gg_family','👪 가족의 눈물',()=>S.partner?'연인이 눈물을 글썽이며 말했다. "이대로면 나, 못 기다려."':'집에 들어가니 부모님이 식탁에 앉아 계셨다. 어머니는 아무 말 없이 밥을 차리고, 아버지는 오래 한숨을 쉬셨다.',[
  ['😔 약속하고 노력한다','가족의 신뢰를 되찾아요','',()=>{gHeat(-6);gRep(-4);applyFx({mental:3,happy:2});S.parentRift=Math.max(0,(S.parentRift||0)-1);return '"조금씩 바꿔 볼게요."라고 했다. 부모님은 말 없이 내 손을 잡아 주었다. (멘탈 +3, 주목도 ↓)'}],
  ['🙄 대꾸하지 않고 나간다','거리는 더 멀어져요','',()=>{applyFx({mental:-3,happy:-2});S.parentRift=(S.parentRift||0)+1;return '문을 닫고 나가며 뒤돌아보지 않았다. 그 뒤로 집이 낯설어졌다. (멘탈 -3)'}]]]
];
for(const [id,t,tx,op] of GEV)GGQ(id,t,typeof tx==='function'?(()=>tx(S.gang?S.gang.tier:1)):tx,op);
CH.gg_family.text=()=>S.partner?'연인이 눈물을 글썽이며 말했다. "이대로면 나, 못 기다려."':'집에 들어가니 부모님이 식탁에 앉아 계셨다. 어머니는 아무 말 없이 밥을 차리고, 아버지는 오래 한숨을 쉬셨다.';
/* ---------- 달마다 ---------- */
function gangStep(a,L){
    if(S.over||S.dead||S.pending||['prison','army'].includes(S.stage))return;
  // 직접 이끈 행동: 속삭임 '일진/조폭'
  if(a==='gang'){if(!S.gang){S.pending=gStudent()?'gg_invite':(gAge()>=19?'gg_recruit':'gg_invite');L('🥊 소문 속의 사람들이 눈에 들어왔다.','big')}else S.pending=S.gang.tier>=5?'gg_boss':'gg_do';return}
  const g=S.gang;
  if(!g){
    // 자연스러운 접근: 일탈 지수가 높은 학생·성인에게 제안이 온다
    if(false){if(gStudent()&&!S.gangDeclined){S.pending='gg_invite';L('🥊 교실 뒤쪽 무리가 눈여겨보고 있다.','ev')}else if(!gStudent()&&gAge()>=19&&Math.random()<.5){S.pending='gg_recruit';L('🕶️ 밤거리에서 누군가 말을 걸어 왔다.','ev')}}
    return}
  // 소속 중: 달마다 이름이 조금 쌓이고, 해결되지 않은 주목도는 사고로 이어진다
  gRep(1);
  if(g.tier>=3){const inc=[0,0,0,20,40,70,120][g.tier]+(g.biz?40:0)+(g.turf||0)*15;applyFx({money:inc});g.n=(g.n||0)+1;g.acc=(g.acc||0)+inc;if(g.n%3===0){L(`💰 조직 정산금이 들어왔다. 최근 석 달 약 ${g.acc}만원. 깨끗한 돈이 아니라는 걸 알고 있다.`,'');g.acc=0}if(g.biz)gHeat(-2)}
  if(S._gb){const k=S._gb;S._gb=0;if(k===1||k===2)gangBust(L,k===2?'칼을 꺼냈다는 신고가 접수됐다.':'싸움이 신고됐다.');return}
  // 학생 일진은 어른이 되면 길이 갈린다
  if(g.tier<=2&&!gStudent()){S.gang={tier:3,rep:Math.max(30,g.rep-10),heat:g.heat,crew:'야간 조직'};S.hist.push(`${S.year} 졸업 후 조직과 이어졌다`);L('🕶️ 학교를 벗어나자 선배들이 조직 이야기를 꺼냈다. 어느새 나는 행동대원이 되어 있었다.','big');return}
  if(!gangSide()&&g.tier<6&&g.rep>=[0,40,0,60,75,90][g.tier]&&Math.random()<.4){S.pending='gg_ladder';L(`${GANG_ICO[g.tier]} 이름이 퍼지자 윗선이 부른다.`,'ev');return}
  if(g.tier===2&&g.rep>=55&&gAge()>=19)return;

  if(g.heat>=85&&Math.random()<.5){gangBust(L,'오랜 주목도가 쌓여 결국 단속에 걸렸다.');return}
  if(Math.random()<.5){const tt=g.tier,pool=['gg_rival','gg_police','gg_family',tt>=5?'gg_boss':'gg_do'];if(tt<=5)pool.push('gg_order');if(tt>=5)pool.push('gg_boss');if(tt===6)pool.push('gg_subject','gg_challenge');S.pending=pick(pool);L('🥊 어둠의 세계에서 일이 생겼다.','ev')}
}
/* 도감 */
DEX.push(
 {id:'gang1',cat:'어두운 길',ico:'🥊',name:'일진 무리의 일원',rar:2,hint:'교실 뒤쪽 무리와 어울리기',desc:'센 척이 편했던 시절, 무리에 끼었다. 그 대가는 마음 한구석에 남았다.',test:()=>!!S.gang||S.gangQuit},
 {id:'gang2',cat:'어두운 길',ico:'👑',name:'교내 짱',rar:3,hint:'일진 무리에서 맨 앞에 서기',desc:'교내에서 이름을 날렸다. 그러나 왕관은 가볍지 않았다.',test:()=>(S.gang&&S.gang.tier>=2)||(S.hist||[]).some(h=>/교내 짱/.test(h))},
 {id:'gang3',cat:'어두운 길',ico:'🕶️',name:'조폭 행동대원',rar:3,hint:'조직의 스카우트에 응하기',desc:'아지트의 네온 불빛 아래 식구가 되었다.',test:()=>(S.gang&&S.gang.tier>=3)||(S.hist||[]).some(h=>/조폭 행동대원/.test(h))},
 {id:'gang4',cat:'어두운 길',ico:'🔱',name:'정식 조직원',rar:3,hint:'조직에서 정식으로 인정받기',desc:'정식 조직원이 되었다. 위계와 책임이 함께 왔다.',test:()=>(S.gang&&S.gang.tier>=4)||(S.hist||[]).some(h=>/조직원/.test(h)&&/올라섰다|되었다/.test(h))},
 {id:'gang6',cat:'어두운 길',ico:'🏙️',name:'지역왕',rar:4,hint:'조직의 가장 높은 자리에 오르기',desc:'한 지역을 손에 쥐었다. 그러나 그 자리에서 가장 많이 보이는 것은 외로움이었다.',test:()=>(S.gang&&S.gang.tier>=6)||(S.hist||[]).some(h=>/지역왕/.test(h))}
);

/* 어두운 길 패널에 조직 갈래를 붙인다 */
{const _o=DETAIL.dark2.opts;DETAIL.dark2.opts=()=>[..._o(),GOX('gang',S.gang?`🥊 ${gT()} — 오늘의 행동`:(gStudent()?'🥊 일진 무리에 어울리기':'🕶️ 조직(조폭)에 접근하기'),S.gang?'싸움 흉내 · 나와바리 · 아지트 · 법적 위험 ↑↑':'폭력·범죄의 길 · 처벌과 상처가 따라요',null,()=>(S.year-2000<13?'아직 일러요':null))]}
