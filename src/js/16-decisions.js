/* ===== 결정 버튼 5종: 휴학·전과 / 사업 결정 / 직장 결정(승진·부업) / 상담·치료 / 새 사람 되기 / 면허·차·집 =====
 * 15-life-actions.js 와 같은 방식(GO 패널 + 상황별 버튼 ctxBtns). 실행은 tick → decisionAction().
 * 장면은 76-scenes-decisions.js. 수치는 감으로 정한 값. */
Object.assign(ACT,{
 
 bizgrow:{n:'사업 확장',i:'📈',fx:{}},bizclose:{n:'폐업',i:'🔒',fx:{}},promote:{n:'승진 도전',i:'🏅',fx:{}},
 });
Object.assign(SAY_OK,{
 
 bizgrow:['한 단계 키워 보자!','승부를 걸어 볼까.'],bizclose:['…접어야 할 때인 것 같아.'],promote:['승진, 도전해 볼게.','한 번 해 보자.'],
 });
Object.assign(SAY_NO,{
 bizgrow:['지금도 벅차.'],bizclose:['아직 포기 못 해.'],
 promote:['승진은 무슨… 지금도 힘들어.'],});
Object.assign(NARR,{
 
 bizgrow:n=>`${ga(n)} 가게를 키울 방법을 고민했다.`,bizclose:n=>`${ga(n)} 오래 고민 끝에 가게를 정리하기로 했다.`,promote:n=>`${ga(n)} 승진 심사를 앞두고 성과를 정리했다.`,
 
 });
KEY.unshift(
['bizclose',/폐업|가게\s*(문\s*)?(닫|접)/],
 ['bizgrow',/(가게|사업)\s*(확장|키워|넓혀)|2호점|분점|프랜차이즈/],['promote',/승진/],['asset',/면허|운전|자동차|차\s*(사|구입|뽑)|전세|집\s*(사|구)/]);

/* ---------- 패널 (GO 는 15-life-actions.js 에 정의) ---------- */
const GOX=(act,label,desc,detail,lk)=>({...GO(act,label,desc,detail),lock:()=>invalid(act)||(lk?lk():null)});
DETAIL.bizdec={group:true,title:'🏪 사업 결정',opts:()=>{const b=S.biz||{};const lk=id=>()=>{const o=CH.bizManage.opts(S).find(x=>x.id===id);return o&&o.lock?o.lock():null};
 return [GOX('bizgrow','🧑‍🍳 직원 고용','매출 +110, 인건비 60','hire',lk('hire')),GOX('bizgrow','📣 SNS·광고 홍보','-40만원 · 4계절 매출 ↑','sns',lk('sns')),GOX('bizgrow','🍽️ 신메뉴 개발','-30만원 · 매출 영구 ↑','menu',lk('menu')),
  GOX('bizgrow','🛵 배달앱 입점','음식점만','delivery',lk('delivery')),GOX('bizgrow','🏬 분점 확장','-400만원 · 크게 늘지만 부담도 ↑','expand',lk('expand')),GOX('bizgrow','🏙️ 그룹 설립 (재벌 루트)','-3000만원 · 3호점 이상 · 매출 폭발','group',lk('group')),GOX('bizclose','🔒 폐업하고 정리','설비·보증금을 회수하고 가게를 닫아요')]}};
HOMES.jeonse={n:'전셋집',dep:0,rent:0};

/* ---------- 실행 ---------- */
function decisionAction(a,L,n){
  const id=S.lastDetailId;S.lastDetailId=null;
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  if(a==='bizgrow'&&S.biz){const f=APPLY.bizManage[id];if(f){L(`📈 ${f()}`,'big');play({hire:'bizhire',sns:'bizsns',menu:'bizmenu',delivery:'bizdelivery',expand:'bizopen',group:'chairman'}[id]||'startup')}}
  if(a==='bizclose'&&S.biz){
    const b=S.biz,refund=60+(b.lvl||0)*50+(b.branches||1)*40;S.money+=refund;S.biz=null;S.stage='gap';S.stageT=0;S.prog=0;S.closedT=4;applyFx({mental:-8,happy:-4});
    S.hist.push(`${S.year} 스스로 폐업을 결정`);L(`🔒 스스로 가게 문을 닫기로 했다. 설비와 보증금을 정리해 ${refund}만원을 돌려받았다. 마지막 날 간판을 내리며 눈물이 났다. (멘탈 -8, 행복 -4, +${refund}만원)`,'big');play('bizclose');
  }
  if(a==='promote'&&S.job){
    S.promoCool=3;const p=Math.max(.08,Math.min(.65,.18+S.spec/160+S.social/400-((S.flags&&S.flags.promo)||0)*.1));
    if(Math.random()<p){S.flags=S.flags||{};jobPromo(S);applyFx({happy:8,spec:2,mental:2});L('🏅 승진 심사에 통과했다! 월급이 올랐다. (행복 +8, 스펙 +2, 멘탈 +2)','big');play('promotion')}
    else{applyFx({mental:-3});L('🏅 승진 심사에서 이번에는 아쉽게 밀렸다. 다음 기회를 기다린다. (멘탈 -3)','big');play('meeting')}
  }
}
/* tick 에서 호출: 휴학 중 효과, 부업 수입, 차 유지비, 상담·복학 후 시간 경과 */
function decisionUpkeep(){
  ['promoCool','backT','closedT','therT','reformT','licT'].forEach(k=>{if(S[k]>0)S[k]--});
  if(S.car&&!['army','prison'].includes(S.stage))applyFx({money:-(S.carKind==='new'?30:20),happy:1});
}

/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('street',2,s=>s.stage==='univ'&&s.onLeave>0,s=>`친구들이 학교 이야기를 할 때 괜히 소외감이 들었다. 그래도 지금 선택을 믿어 보기로 했다. (멘탈 -2)`,{mental:-2}),
ES('tuition',2,s=>civ(s)&&s.closedT>0&&s.money<150,s=>`가게를 정리하고 나니 통장 잔고가 마음에 걸린다. 다음 길을 서둘러 찾아야 한다. (멘탈 -3)`,{mental:-3}),
ES('restday',3,s=>civ(s)&&s.closedT>0,s=>`가게 간판을 내린 지 얼마 안 됐다. 아침에 눈을 뜨면 아직도 문 열 시간을 계산하게 된다. 하지만 새로 시작할 힘이 조금씩 생긴다. (멘탈 +3)`,{mental:3}),
ES('counseling',3,s=>civ(s)&&s.therT>0,s=>`상담 선생님이 건넨 한마디를 곱씹었다. "당신 잘못이 아니에요." 마음이 조금씩 가벼워진다. (멘탈 +4)`,{mental:4}),
ES('heartfelt',2,s=>civ(s)&&s.therT>0,s=>`말하지 못했던 이야기를 털어놓은 뒤 주변 사람들과 더 가까워진 기분이다. (인맥 +2, 행복 +3)`,{social:2,happy:3}),
ES('volunteer',3,s=>civ(s)&&s.reformT>0,s=>`봉사활동 현장에서 감사하다는 인사를 들었다. 오랜만에 가슴이 따뜻해졌다. (멘탈 +4, 인맥 +2)`,{mental:4,social:2}),
ES('newpath',2,s=>civ(s)&&s.reformT>0,s=>`예전 무리와 마주쳐 마음이 철렁했지만 고개를 끄덕이고 지나쳤다. 이제 다른 길을 걷는다. (멘탈 -1, 행복 +2)`,{mental:-1,happy:2}),
ES('driving',2,s=>civ(s)&&s.licT>0,s=>`도로 연수 중 급정거에 식은땀을 흘렸다. 운전은 긴장의 연속이다. (멘탈 -1, 스펙 +1)`,{mental:-1,spec:1}),
ES('newcar',3,s=>civ(s)&&s.car,s=>`친구들을 태우고 드라이브를 나갔다. 창문을 내리고 노래를 따라 불렀다. (행복 +5, 인맥 +3)`,{happy:5,social:3}),
ES('tuition',2,s=>civ(s)&&s.car&&s.money<100,s=>`주유비와 보험료 고지서가 날아왔다. 차는 사는 게 끝이 아니었다. (멘탈 -2)`,{mental:-2}),
ES('jeonse',2,s=>civ(s)&&s.home==='jeonse',s=>`내 이름으로 계약한 집의 불을 켜고 들어서니 마음이 든든하다. 월세 걱정이 없다는 게 이렇게 큰 안정감이라니. (멘탈 +4, 행복 +3)`,{mental:4,happy:3})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
