/* ===== 복학 뒤 시간 계산 · 선택지 만들기(GOX) · 내 집 이야기 ===== */

/* ---------- 패널 (GO 는 15-life-actions.js 에 정의) ---------- */
const GOX=(act,label,desc,detail,lk)=>({...GO(act,label,desc,detail),lock:()=>invalid(act)||(lk?lk():null)});

/* tick 에서 호출: 휴학 중 효과, 부업 수입, 상담·복학 후 시간 경과 */
function decisionUpkeep(){
  ['backT'].forEach(k=>{if(S[k]>0)S[k]--});
}

/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('street',2,s=>s.stage==='univ'&&s.onLeave>0,s=>`친구들이 학교 이야기를 할 때 괜히 소외감이 들었다. 그래도 지금 선택을 믿어 보기로 했다. (멘탈 -2)`,{mental:-2}),
ES('jeonse',2,s=>civ(s)&&s.home==='jeonse',s=>`내 이름으로 계약한 집의 불을 켜고 들어서니 마음이 든든하다. 월세 걱정이 없다는 게 이렇게 큰 안정감이라니. (멘탈 +4, 행복 +3)`,{mental:4,happy:3})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
