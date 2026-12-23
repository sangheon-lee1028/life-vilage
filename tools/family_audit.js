/* ===== 💍 결혼·자녀 점검: 결혼하고 아이를 맞이하는 판을 여러 번 돌려 앞뒤가 안 맞는 상태를 찾는다 =====
 * 쓰는 법(빌드한 게임을 미리보기로 연 뒤, 새 페이지에서):
 *   (0,eval)(await (await fetch('tools/life_audit.js')).text());
 *   (0,eval)(await (await fetch('tools/family_audit.js')).text());
 *   await __family({lives:60});    // 40초쯤. 백그라운드로 돈다 → 끝나면 __FAMILY.done
 *   JSON.stringify(__familyReport())
 * 판마다 연애→고백→결혼 행동을 달마다 예약하고, 결혼한 뒤에는 가족 계획(마음먹기·준비·입양)을 예약해 자녀까지 닿게 한다.
 * 보는 것: 자녀 수 표시와 목록 일치 · 식구 3명 제한 · 태어난 해 · 아이 유대(0~100)·이름·성별 · 결혼 나이 · 결혼·연인 짝 맞음 ·
 *   이별·이혼 흔적(없애기로 했으므로 나오면 안 된다) · 결혼 전 육아 말 · 오류. 판 돌리기와 기본 규칙은 tools/life_audit.js. */
(function(){
  if(!window.__life)console.warn('tools/life_audit.js 를 먼저 불러오세요');
  const age=()=>S.year-2000;
  const RULES=[
    ['자녀 수 표시와 목록이 다름',s=>(s.kids||0)!==(s.kidsList||[]).length],
    ['식구가 3명을 넘음',s=>(s.kidsList||[]).length>3],
    ['아이가 태어난 해가 미래',s=>(s.kidsList||[]).some(k=>k.born>s.year)],
    ['아이 이름·성별이 이상함',s=>(s.kidsList||[]).some(k=>!k||!k.name||typeof k.male!=='boolean')],
    ['아이 유대 값이 범위 밖',s=>(s.kidsList||[]).some(k=>!(typeof k.bond==='number'&&k.bond>=-1&&k.bond<=101))],
    ['결혼했는데 연인 표시가 없음',s=>s.married&&!s.partner],
    ['20세 미만 결혼',s=>s.married&&age()<20],
    ['결혼 안 했는데 아이가 있음',s=>!s.married&&(s.kidsList||[]).length>0],
    ['이별·이혼 기록이 남음',s=>(s.hist||[]).some(h=>/이혼|파혼|연인과 이별|헤어졌|이별 통보|바람으로 이별|오해로 이별/.test(String(h)))],
    ['결혼했는데 배우자 이름·모습이 정해지지 않음',s=>s.married&&(!s.mate||!s.mate.name||!s.mate.look||!s.partnerName)],
    ['아이 모습(look)이 정해지지 않음',s=>(s.kidsList||[]).some(k=>!k.look||!k.look.skin)],
    ['가족 계획 시간이 이상함',s=>[s.planT,s.adoptT,s.waitT].some(v=>v!=null&&!(typeof v==='number'&&v>=0&&v<=12))],
  ];
  const R=window.__FAMILY={done:false,lives:0,reach:{married:0,kid1:0,kid2:0,kid3:0},hits:{},ex:{},errs:null};
  const hit=(n,ex)=>{R.hits[n]=(R.hits[n]||0)+1;if(!R.ex[n])R.ex[n]=ex};
  window.__family=async function(cfg){
    cfg=Object.assign({lives:40,maxMonths:900},cfg||{});
    R.done=false;R.lives=0;R.reach={married:0,kid1:0,kid2:0,kid3:0};R.hits={};R.ex={};
    let mk={m:false,k:0},seen=0;
    const flush=()=>{if(mk.m)R.reach.married++;if(mk.k>=1)R.reach.kid1++;if(mk.k>=2)R.reach.kid2++;if(mk.k>=3)R.reach.kid3++;mk={m:false,k:0}};
    await window.__life({lives:cfg.lives,maxMonths:cfg.maxMonths,seed0:(Math.random()*1e9)|0,
      pick:(os,ok,id)=>{   // 결혼식·육아 선택창은 앞쪽 선택지(가장 무난한 것)를 고른다
        return null},
      onTick:s=>{
        if(window.__LIFE.lives!==seen){flush();seen=window.__LIFE.lives}
        for(const [n,f] of RULES){try{if(f(s))hit(n,`age ${age()} ${s.stage} 결혼 ${!!s.married} 아이 ${(s.kidsList||[]).length}`)}catch(e){}}
        const kn=(s.kidsList||[]).length;if(s.married)mk.m=true;mk.k=Math.max(mk.k,kn);
        if(s.pending||s.over||['army','prison'].includes(s.stage)||s.queued)return;
        try{
          if(!s.married){
            if(age()>=20){const a=s.partner?'marry':(!invalid('confess')?'confess':(!invalid('date')?'date':null));if(a&&!invalid(a))s.queued=a}
          }else if(age()>=19&&kn<3){
            if(!(s.planT>0)&&!(s.adoptT>0)){const id=Math.random()<.25?'adopt':'try';if(!invalid('familyplan')){s.lastDetailId=id;s.queued='familyplan'}}
          }else if(kn>0&&Math.random()<.4&&!invalid('family'))s.queued='family';
        }catch(e){}
      }});
    flush();R.done=true;
  };
  window.__familyReport=function(){
    const rep=window.__lifeReport();
    return {done:R.done,lives:R.lives||rep.lives,reach:R.reach,problems:Object.keys(R.hits).map(k=>k+' ×'+R.hits[k]+' (예: '+R.ex[k]+')'),errs:rep.errs,errSeeds:rep.errSeeds,rows:rep.rows.slice(0,8).map(x=>x.k+' ×'+x.n),stepErrs:rep.stepErrs};
  };
})();
