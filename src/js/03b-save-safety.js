/* ===== 💾 저장 데이터 안전장치 (인생 마을) =====
 * 게임 코드가 바뀌면 예전에 저장해 둔 판에 지금은 없는 선택창 id·직업·재능이 남아 있을 수 있다.
 * 그대로 불러오면 없는 선택창에서 멈추거나(화면에 아무 선택지도 안 뜸) 오류가 난다. 그래서:
 *  1) 저장할 때 판 버전(S.v)을 함께 적는다. 저장 형식을 바꿀 땐 SAVE_V 를 올리고 SAVE_MIGRATE 에 옮기는 법을 적는다.
 *  2) 불러올 때(재능별 묶음까지 불러온 뒤) saveRepair 가 판을 살펴, 고칠 수 있는 건 고치고 고친 내용을 기록에 남긴다.
 *  3) 저장된 글자가 깨져서 읽을 수 없으면 버리지 않고 'god_life_v1_bad' 에 따로 보관한 뒤 새 인생을 시작한다.
 *  4) 저장 공간이 꽉 차 저장이 안 되면 한 번 알려 준다(조용히 저장이 멈추지 않게).
 * 고친 내역은 window.__saveFix 에 남는다(자동 점검 7번이 쓴다). */
var SAVE_V=1;   // 지금 판 형식의 버전
/* 판 버전을 올릴 때: SAVE_MIGRATE[새 버전] = s => { 예전 판 s 를 새 형식으로 바꾸기 }  (차례대로 적용된다) */
const SAVE_MIGRATE={
  1:s=>{ /* 버전 표시가 없던 예전 판: 형식은 같다. 아래 saveRepair 가 내용만 점검한다 */ }
};
/* 불러온 판이 '판' 모양인지: 해와 단계가 있어야 이어 갈 수 있다 (03-state.js load 가 쓴다) */
function saveShapeOk(s){return !!(s&&typeof s==='object'&&typeof s.year==='number'&&isFinite(s.year)&&typeof s.stage==='string')}
/* 불러온 판 점검·고치기. 재능별 묶음을 불러온 뒤에 부른다(그 묶음에만 있는 선택창이 있으므로). 고친 내용 목록을 돌려준다 */
async function saveRepair(){
  const fix=[];if(!S)return fix;
  /* 1) 버전 올리기 */
  const from=+S.v||0;
  for(let v=from+1;v<=SAVE_V;v++){try{SAVE_MIGRATE[v]&&SAVE_MIGRATE[v](S)}catch(e){fix.push(`판 버전 ${v} 로 옮기다 오류: ${e.message}`)}}
  if(from<SAVE_V){S.v=SAVE_V;if(from>0)fix.push(`판 버전 ${from} → ${SAVE_V}`)}
  if(from>SAVE_V)fix.push(`이 판은 더 새 버전(${from})에서 저장됐어요. 일부가 맞지 않을 수 있어요.`);
  /* 대학·학과 고르기는 없앴다: 그 창에서 저장한 판은 바로 입학시킨다 */
  if(S.pending==='admit'){S.pending=null;startAdmission(addLog,'normal');fix.push('대학에 바로 입학했어요')}
  if(S.pending==='major'){S.pending=null;APPLY.major[majorOfPlan()]();fix.push('학과를 직업에 맞춰 정했어요')}
  /* 2) 없어진 선택창: 다른 재능 묶음에 있을 수도 있으니 모두 불러와 본 뒤에도 없으면 비운다 */
  const lost=id=>id&&typeof id==='string'&&!CH[id];
  if((lost(S.pending)||lost(S.heldEv)||(S.chainQs||[]).some(q=>lost(q&&q.id)))&&window.routeLoadAll){try{await routeLoadAll()}catch(e){}}
  if(lost(S.pending)){fix.push(`없어진 선택창을 닫았어요: ${S.pending}`);S.pending=null}
  if(lost(S.heldEv)){fix.push(`맡아 둔 이벤트가 없어져 지웠어요: ${S.heldEv}`);S.heldEv=null;S.heldAt=0}
  if(Array.isArray(S.chainQs)){const n=S.chainQs.length;S.chainQs=S.chainQs.filter(q=>q&&CH[q.id]);if(S.chainQs.length<n)fix.push(`없어진 이어지는 이야기 ${n-S.chainQs.length}개를 지웠어요`)}
  if(S.talent==='pol')S.talent='law';   // 정치 재능은 법·행정에 합쳤다
  if(S.talent==='aura')S.talent=S.slAura==='cult'?'edu':'law';   // 카리스마 재능은 없앴다(고른 나쁜 길은 그대로)
  /* 3) 재능: 없어진 재능이면 재능 표시만 지운다(직업 후보는 비지만 판은 계속된다) */
  if(S.talent&&typeof TALENTS!=='undefined'&&!TALENTS.some(t=>t.id===S.talent)){fix.push(`없어진 재능을 지웠어요: ${S.talent}`);S.talent=null}
  /* 4) 꼭 있어야 하는 목록·숫자 */
  for(const k of ['hist','log'])if(!Array.isArray(S[k])){S[k]=[];fix.push(`${k} 목록을 새로 만들었어요`)}
  for(const k of ['money','health','mental','happy','social','spec','grade'])if(k in S&&!(typeof S[k]==='number'&&isFinite(S[k]))){S[k]=k==='money'?0:50;fix.push(`${k} 값이 이상해 기본값으로 바꿨어요`)}
  if(S.job&&typeof S.job!=='object'){S.job=null;fix.push('직업 정보가 이상해 비웠어요')}
  /* 직업 이름이 없는 건 정상이다(title:null) — 건드리지 않는다 */
  window.__saveFix=(window.__saveFix||[]).concat(fix);
  if(fix.length){console.info('[save] 불러온 판을 고쳤어요',fix);
    try{addLog('🔧 게임이 바뀌어 저장된 판의 일부를 맞춰 고쳤어요: '+fix.slice(0,3).join(' · ')+(fix.length>3?` 외 ${fix.length-3}개`:''),'')}catch(e){}
    try{save()}catch(e){}}
  return fix;
}
window.saveRepair=saveRepair;
