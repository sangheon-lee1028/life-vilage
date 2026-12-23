/* ===== ✅ 규칙 점검: 게임 규칙이 지금도 지켜지는지 몇 초 만에 확인 =====
 * 쓰는 법(빌드한 게임을 미리보기로 열고, 새 인생을 시작해 첫 화면까지 간 뒤, 그 페이지에서):
 *   (0,eval)(await (await fetch('tools/rules_check.js')).text());
 *   JSON.stringify(await __rulesCheck())     // {ok:true, n:통과 수} 이면 모두 통과. 아니면 fail 목록에 어느 규칙이 왜 틀렸는지 나온다
 * 점검 중에는 판의 값을 바꾸므로, 끝나면 원래 판으로 되돌린다(그래도 시험용 페이지에서 돌리는 것이 안전하다).
 * 규칙을 더할 때는 아래 T 에 한 줄 더하면 된다:  t('이름', ()=>조건) — 조건이 참이어야 통과. 판은 set({...}) 로 바꾼다. */
window.__rulesCheck=async function(){
  const fail=[];let n=0;
  try{if(window.routeLoadAll)await routeLoadAll()}catch(e){}   // 재능별 게임 코드(조직 길 포함)가 다 불러와진 뒤에 본다: 갓 연 페이지에서는 아직 오는 중일 수 있다
  for(let i=0;i<40&&window.__routeBusy&&window.__routeBusy();i++)await new Promise(r=>setTimeout(r,150));
  const snap=JSON.stringify(S);
  const restore=()=>{S=JSON.parse(snap)};
  const set=o=>{for(const k in o)S[k]=o[k]};
  const age=a=>set({year:2000+a});
  const t=(name,f)=>{n++;try{if(!f())fail.push(name)}catch(e){fail.push(name+' (오류: '+e.message+')')}};
  const blocked=a=>!!invalid(a);                       // 막히면 true
  const baseJob={title:'점검용 직원',tier:3,pay:300};
  try{
    S.pending=null;S.heldEv=null;S.queued=null;
    for(let i=0;i<2;i++){S.pending=null;S.heldEv=null;try{tick()}catch(e){}}   // 새 페이지의 첫 틱은 준비 단계라 건너뛰는 일이 있어, 먼저 한두 번 돌려 둔다
    /* ① 나이 규칙: 여행·쇼핑·공연은 스무 살부터 */
    set({stage:'high',job:null,gang:null,army:null});age(18);
    for(const a of ['travel','shop','concert'])t(`18살에 ${a} 은(는) 막혀야 한다`,()=>blocked(a));
    set({stage:'univ'});age(23);   // 2023: 코로나 거리두기 해(2020)를 피한다
    for(const a of ['travel','shop','concert'])t(`23살에 ${a} 은(는) 열려야 한다`,()=>!blocked(a));
    /* ② 일터 규칙 */
    set({stage:'univ'});t('대학생은 일(work) 카드가 막혀야 한다',()=>blocked('work'));
    set({stage:'job',job:baseJob});t('직장인은 일(work) 카드가 열려야 한다',()=>!blocked('work'));
    /* ③ 같이 공부 */
    set({stage:'job'});t('직장인은 같이 공부(groupstudy)가 막혀야 한다',()=>blocked('groupstudy'));
    set({stage:'high',job:null});age(17);t('고등학생은 같이 공부(groupstudy)가 열려야 한다',()=>!blocked('groupstudy'));
    /* ④ 조직 */
    set({gang:null});t('조직이 없으면 gang 행동이 막혀야 한다',()=>blocked('gang'));
    /* ⑤ 직업이 조직보다 우선: 직업을 얻으면 조직에서 빠진다(지역의 왕·조직 길은 예외) */
    const seeded=f=>{const R=Math.random;let x=12345;Math.random=()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296};try{return f()}finally{Math.random=R}};   // 무작위 사건이 결과를 흔들지 않게 씨앗을 고정한다
    const gangTest=(label,o,expect)=>seeded(()=>{
      set(Object.assign({stage:'job',gang:{tier:4,rep:60,heat:5,crew:'점검'},slAura:null,hist:[...S.hist]},o));age(26);
      S.pending=null;S.heldEv=null;
      for(let i=0;i<15;i++){S.pending=null;S.heldEv=null;try{tick()}catch(e){fail.push(label+' 틱 오류: '+e.message);return}if(!expect&&!S.gang)break}   // 선택창이 뜬 달은 탈퇴를 미루니, 빠질 때까지 여러 달 돌린다
      t(label,()=>expect?(!!S.gang||(!!S.job&&S.slAura!=='gang')):!S.gang)});   // 유지돼야 하는 경우: 점검 도중 무작위로 새 직업이 생겼다면 탈퇴가 맞으니 통과로 본다
    gangTest('다른 직업을 얻으면 조직에서 빠져야 한다',{job:baseJob,slAura:null},false);
    gangTest('조직 길(slAura=gang)이면 직업 칸이 달라도 조직이 유지돼야 한다',{job:null,stage:'gap',slAura:'gang'},true);
    gangTest('직업이 없으면 조직이 유지돼야 한다',{job:null,stage:'gap',slAura:null},true);
    /* ⑥ 규칙 하나가 다른 규칙을 통째로 끄지 않는지: 모든 행동 × 여러 단계에서 null 을 새어 보낸 규칙이 없어야 한다 */
    const acts=Object.keys(typeof ACT!=='undefined'?ACT:{});
    window.__invalidNull={};
    for(const st of ['middle','high','univ','job','gap','army'])for(const y of [15,18,23,28]){set({stage:st,job:st==='job'?baseJob:null,gang:null});age(y);for(const a of acts){try{invalid(a)}catch(e){fail.push(`invalid('${a}') 오류(${st},${y}): ${e.message}`)}}}
    t('null 로 뒤 규칙을 건너뛰는 규칙이 없어야 한다'+(Object.keys(window.__invalidNull).length?' → '+JSON.stringify(window.__invalidNull):''),()=>Object.keys(window.__invalidNull).length===0);
    /* ⑦ 훅 순서: 옛 방식으로 덮어써 순서 정리에서 빠진 함수, 순서 규칙 위반이 없어야 한다 */
    t('순서 정리에서 빠진 함수가 없어야 한다'+(window.__hookStray&&window.__hookStray().length?' → '+window.__hookStray().join(','):''),()=>!window.__hookStray||window.__hookStray().length===0);
    t('tick 단계 순서 규칙을 지켜야 한다'+(window.__tickCheck&&window.__tickCheck().length?' → '+window.__tickCheck().join(' / '):''),()=>!window.__tickCheck||window.__tickCheck().length===0);
  }finally{restore()}
  return {ok:fail.length===0,n,fail};
};
