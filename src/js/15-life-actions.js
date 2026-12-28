/* ===== 상황별 인생 행동 =====
 *
 * 장면은 75-scenes-life.js. */
/* ---------- 패널 ---------- */
const GO=(act,label,desc,detail)=>({id:detail?act+'_'+detail:act,act:true,actId:act,detail:detail||null,label,desc,lock:()=>invalid(act)});

/* ---------- 실행 ---------- */
/* tick 에서 호출: 퇴사 후 시간 경과 */
function lifeUpkeep(){
  if(S.quitT>0)S.quitT--;
}
/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('restday',2,s=>civ(s)&&(s.quitT||0)>0,s=>`퇴사 후 처음 맞는 평일 아침. 낯설지만 홀가분하다. (멘탈 +4, 행복 +3)`,{mental:4,happy:3}),
ES('tuition',2,s=>civ(s)&&(s.quitT||0)>0&&s.money<150,s=>`통장 잔고를 보고 한숨이 나왔다. 슬슬 다음 일을 알아봐야겠다. (멘탈 -3)`,{mental:-3}),
ES('firstday',2,s=>isJob(s)&&s.hist&&s.hist.some(h=>h.includes('이직 성공'))&&(s.stageT||0)<=2,s=>`새 회사에서 첫 출근. 이름표를 새로 달고 다시 막내가 됐지만 경력 덕에 금방 적응했다. (행복 +4, 스펙 +2)`,{happy:4,spec:2})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
