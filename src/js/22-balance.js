/* ===== 난이도 조정 (밸런스) =====
 * 좋은 효과가 쌓여 행복·멘탈·돈이 항상 만점 근처가 되던 문제를 잡는다.
 *  - 행복·멘탈 상승분을 줄인다(applyFx 에서 BAL.happyGain/mentalGain 곱)
 *  - 만족에 익숙해지는 효과: 높을수록 매 계절 조금씩 내려간다
 *  - 스트레스: 학업·일·취업 준비는 계절마다 멘탈이 닳는다
 *  - 생활비: 성인은 계절마다 기본 지출이 있다
 * 숫자는 BAL 한 곳에서 고친다. tests/smoke.js 의 평균 통계로 확인한다. */
const BAL={
  happyGain:.5, mentalGain:.6,                              /* 한 달 단위가 되면서 결정이 더 자주 반영돼 예전보다 낮췄다 */
  adaptHappy:62, adaptMental:78, adaptDrop:2,                 /* 이 수치를 넘으면 매 계절 adaptDrop 만큼 내려감 */
  stress:{job:{mental:-1,happy:-1},biz:{mental:-2,happy:-1},hunt:{mental:-1},prep:{mental:-2},grad:{mental:-1},gap:{happy:-1}},
  rebound:{below:50,gain:2},                                  /* 멘탈이 바닥이면 어느 정도 되살아난다 */
  living:{job:260,biz:200,hunt:100,gap:100,prep:100,grad:100,trainee:80,univ:50}, marriedExtra:100
};
function balanceUpkeep(){
  if(!S||['army','prison'].includes(S.stage))return;
  const st=BAL.stress[S.stage];
  if(st){if(st.mental)S.mental=cl(S.mental+st.mental);if(st.happy)S.happy=cl(S.happy+st.happy)}
  if(S.happy>BAL.adaptHappy)S.happy=cl(S.happy-1-Math.round((S.happy-BAL.adaptHappy)/4));
  if(S.mental>BAL.adaptMental)S.mental=cl(S.mental-1-Math.round((S.mental-BAL.adaptMental)/6));
  if(S.mental<BAL.rebound.below&&!(S.dep>0)&&!(S.crisis>0))S.mental=cl(S.mental+BAL.rebound.gain);
  if(S.social>70)S.social=cl(S.social-1-Math.round((S.social-70)/9));   /* 인맥도 가만두면 흩어진다 */
  const age=S.year-2000;
  if(age>=19&&!(S.job&&S.job.tier==='수행')){const c=BAL.living[S.stage];if(c)S.money=Math.max(0,S.money-c-(S.married?BAL.marriedExtra:0))}
}
