/* ===== 결정 버튼 5종: 휴학·전과 / 직장 결정(승진·부업) / 상담·치료 / 새 사람 되기 / 면허·차·집 =====
 * 15-life-actions.js 와 같은 방식(GO 패널 + 상황별 버튼 ctxBtns). 실행은 tick → decisionAction().
 * 장면은 76-scenes-decisions.js. 수치는 감으로 정한 값. */
Object.assign(ACT,{promote:{n:'승진 도전',i:'🏅',fx:{}},
 });
Object.assign(SAY_OK,{
 
  promote:['승진, 도전해 볼게.','한 번 해 보자.'],
 });
Object.assign(SAY_NO,{
 promote:['승진은 무슨… 지금도 힘들어.'],});
Object.assign(NARR,{
 
 promote:n=>`${ga(n)} 승진 심사를 앞두고 성과를 정리했다.`,
 
 });
KEY.unshift(
['promote',/승진/],['asset',/전세|집\s*(사|구)/]);

/* ---------- 패널 (GO 는 15-life-actions.js 에 정의) ---------- */
const GOX=(act,label,desc,detail,lk)=>({...GO(act,label,desc,detail),lock:()=>invalid(act)||(lk?lk():null)});
HOMES.jeonse={n:'전셋집',dep:0,rent:0};

/* ---------- 실행 ---------- */
function decisionAction(a,L,n){
  const id=S.lastDetailId;S.lastDetailId=null;
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  if(a==='promote'&&S.job){
    S.promoCool=3;const p=Math.max(.08,Math.min(.65,.18+S.spec/160+S.social/400-((S.flags&&S.flags.promo)||0)*.1));
    if(Math.random()<p){S.flags=S.flags||{};jobPromo(S);applyFx({happy:8,spec:2,mental:2});L('🏅 승진 심사에 통과했다! 월급이 올랐다. (행복 +8, 스펙 +2, 멘탈 +2)','big');play('promotion')}
    else{applyFx({mental:-3});L('🏅 승진 심사에서 이번에는 아쉽게 밀렸다. 다음 기회를 기다린다. (멘탈 -3)','big');play('meeting')}
  }
}
/* tick 에서 호출: 휴학 중 효과, 부업 수입, 상담·복학 후 시간 경과 */
function decisionUpkeep(){
  ['promoCool','backT'].forEach(k=>{if(S[k]>0)S[k]--});
}

/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('street',2,s=>s.stage==='univ'&&s.onLeave>0,s=>`친구들이 학교 이야기를 할 때 괜히 소외감이 들었다. 그래도 지금 선택을 믿어 보기로 했다. (멘탈 -2)`,{mental:-2}),
ES('jeonse',2,s=>civ(s)&&s.home==='jeonse',s=>`내 이름으로 계약한 집의 불을 켜고 들어서니 마음이 든든하다. 월세 걱정이 없다는 게 이렇게 큰 안정감이라니. (멘탈 +4, 행복 +3)`,{mental:4,happy:3})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
