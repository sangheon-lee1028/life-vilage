/* 장면 하나가 보이는 시간(ms). 인생 마을에서는 더 길게 쓴다 */
let SCENE_MS=2400;
/* ===== 유틸 ===== */
let MAX_POWER=3;   // 한 번에 쓸 수 있는 신력. 인생 마을에서는 한 달에 1번
let WHISPER_TAG='(신의 속삭임 없이) ',END_YEAR=2026,AGE_CAP=26,LIFE_YEARS=13,MIDDLE_LEN=12,UNIV_LEN=16,ARMY_YEAR=2021,ARMY_SEASONS=6;   /* 인생 마을 판이 13~30세로 바꾼다 */
let START_YEAR=2013;const SEASONS=['봄','여름','가을','겨울'];
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
/* 문장 돌려 뽑기: 묶음을 다 쓰기 전에는 같은 것이 다시 나오지 않고, 새 묶음 첫 장도 방금 것과 다르다 */
function bagPick(key,arr){
  if(typeof S==='undefined'||!S)return arr[Math.floor(Math.random()*arr.length)];
  const B=S.bags=S.bags||{};let b=B[key];
  if(!b||!b.q.length){const last=b&&b.last,q=arr.map((x,i)=>i);
    for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]]}
    if(q.length>1&&q[q.length-1]===last)q.reverse();
    b=B[key]={q,last}}
  const i=b.q.pop();b.last=i;return arr[i<arr.length?i:0];
}
const batch=n=>{const c=n.charCodeAt(n.length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0};
const eun=n=>n+(batch(n)?'은':'는'),ga=n=>n+(batch(n)?'이':'가'),eul=n=>n+(batch(n)?'을':'를');

