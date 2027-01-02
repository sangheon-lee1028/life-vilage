/* ===== 🙏 믿음 · 🌑 카리스마 직업의 단계별 일터 장면 (인생 마을 전용) =====
 * 목사·스님·교주·지역의 왕은 일반 직업 사다리(rtOf)가 없어서 77f 의 단계 장면이 붙지 않았다.
 * 여기서 각 길의 단계(1~5)를 직접 읽고, 집처럼 밋밋한 달에 그 단계의 장면(77e SL_STAGE_PLAN)을 보여 준다.
 *  · 목사 : 신학생 1 · 전도사 2 · 목사 3 · 담임 목사 4 · 교단 총회장 5
 *  · 스님 : 행자 1 · 사미/사미니 2 · 스님 3 · 주지 스님 4 · 큰스님 5
 *  · 교주 : 대학을 가지 않으므로 2년마다 한 단계 (모임 인도자 → 교주 → 성전의 교주 → 대교단 교주 → 교단 총재)
 *  · 지역의 왕 : 2년마다 조직 서열이 한 단계 (교내 짱 1 · 행동대원 2 · 조직원 3 · 간부 4 · 지역왕 5)
 * 사건이 고른 장면(싸움·설교 등)은 건드리지 않고, 밋밋한 장면만 바꾼다. */
const FA_TITLE={'신학생':1,'전도사':2,'목사':3,'담임 목사':4,'교단 총회장':5,'행자':1,'사미':2,'사미니':2,'스님 (비구)':3,'스님 (비구니)':3,'주지 스님':4,'큰스님':5};
const CULT_RK=[[150,5,'교단 총재'],[80,4,'대교단 교주'],[40,3,'성전의 교주'],[15,2,'교주'],[0,1,'모임 인도자']];
const cultRkName=r=>(CULT_RK.find(x=>x[1]===r)||CULT_RK[4])[2];
/* ⚡ 3D 장면은 지금 키우는 아이의 재능에 맞는 직업 장면만 미리 만든다(build.py DEFER_TAIL).
 *    재능의 직업들 + 지금 가진 직업의 일터 장면을 window.__w3dWant 로 알려 주고, 바뀌면 __w3dWantV 를 올린다. */
const W3_TALENT_TITLES={'법조인 (변호사부터)':['변호사','검사','판사'],'목사 (신학생부터)':['목사'],'스님 (행자부터)':['스님'],'지역의 왕 (일진부터)':['지역의 왕']};
let w3dWantKey='';
/* ⚡ 3D 장면 미리 만들기의 '지금 단계'(build.py w3dLazy): 0 중학교 · 1 고등학교 · 2 대학·군대·방황 등 · 3 직장·교도소.
 * 단계가 바뀌면 w3dWantSync 의 열쇠가 바뀌어 __w3dWantV 가 오르고, 다음 단계 장면을 미리 만들기 시작한다 */
function w3dStageNow(){try{const st=S&&S.stage;return st==='middle'?0:st==='high'?1:['job','prison'].includes(st)?3:2}catch(e){return 0}}
window.__w3dStageNow=w3dStageNow;
function w3dWantSync(){
  if(!S)return;
  /* 재능 직업 장면은 학생일 때(중·고·대학)는 아직 쓰지 않으므로, 사회에 나갈 무렵(취업 준비·군대·첫 직장 등)부터 미리 만든다 */
  const adult=!['middle','high','univ'].includes(S.stage);
  const tal=S.talent||'',job=S.job?S.job.title:'',key=tal+'|'+job+'|'+adult+'|'+w3dStageNow();if(key===w3dWantKey)return;w3dWantKey=key;
  const set=new Set(),add=t=>{(SL_WORK[t]||[]).forEach(k=>set.add(k));const p=SL_STAGE_PLAN[t];if(p)Object.keys(p).forEach(k=>set.add(k))};
  const T=(typeof TALENTS!=='undefined'?TALENTS:[]).find(x=>x.id===tal);
  if(T&&adult)(T.jobs||[]).forEach(j=>(W3_TALENT_TITLES[j]||[j.replace(/\s*\(.*$/,'')]).forEach(add));
  if(job)add(job);
  window.__w3dWant=set;window.__w3dWantV=(window.__w3dWantV||0)+1;
  /* 학교를 다 마치고 사회에 나가면 중·고등학교 장면(교실·동아리방·징계 등)을 메모리에서 비운다.
   *  다시 필요해지면(아이의 학교 행사 등) 그 순간 다시 만든다. 교사·상담원처럼 학교가 일터인 사람은 그 장면을 남긴다. */
  if(adult&&!['dropM','dropH'].includes(S.stage)&&(S.year-2000)>=19&&!S.w3dSchoolGone&&typeof window.__w3dRelease==='function'){
    S.w3dSchoolGone=1;const keep=new Set(set);setTimeout(()=>{try{const r=window.__w3dRelease(keep);if(r&&r.length)console.info('[w3d] 학교 장면 비움',r.length,r)}catch(e){console.warn('w3d release',e)}},3000);
  }
}
/* 조직이 곧 직업일 때만 '지역의 왕'이다. 장기매매 브로커처럼 다른 직업이 있으면 학생 때 조직 기록이 남아 있어도 그 직업을 따른다 */
function gangIsJob(){return !!(S&&S.gang&&S.gang.tier>=2&&(!S.job||S.job.title==='지역의 왕'))}
function faRoute(){
  if(!S||S.over||!['job','gap'].includes(S.stage))return null;
  const J=S.job;
  if(J&&FA_TITLE[J.title]&&(J.tier==='종교'||J.tier==='수행'))return {key:J.tier==='수행'?'스님':'목사',st:FA_TITLE[J.title]};
  if(J&&J.title==='교주'&&S.lead)return {key:'교주',st:S.lead.rk||1};
  if(gangIsJob())return {key:'지역의 왕',st:Math.max(1,Math.min(5,S.gang.tier-1))};
  return null;
}
/* 4·5단계 전용 장면에서 주인공(목사·스님)의 자세 (world3d ...-faith-top.js) */
const FA_POSE={cult_lasttrain:'readst',cult_pyramid:'preach',gang_bridge_war:'idle',gang_port_clash:'wave',cult_basement:'preach',cult_funpark:'preach',cult_offering:'preach',pastor_crystal:'preach',pastor_campfire:'strum',pastor_breadtruck:'stir',pastor_island:'wave',pastor_dawn:'pray',pastor_cantata:'preach',pastor_crusade:'preach',pastor_dedication:'wave',monk_lantern:'pray',monk_bell:'swing',monk_dharma:'preach',monk_grotto:'sit'};
function faPose(key,sc,st){
  if(FA_POSE[sc])return FA_POSE[sc];
  if(sc==='church')return st>=3?'preach':'sit';
  if(sc==='cult')return st>=2?'preach':'sit';
  if(sc==='temple')return 'pray';
  if(sc==='zenhall')return 'sit';
  return typeof slPoseOf==='function'?slPoseOf(sc):'idle';
}
(function(){
  tickStep('faith-aura-stages',function(){
    try{window.__jobTitle=S&&S.job?S.job.title:''}catch(e){}   /* 3D 장면(의료 취임 축하 현수막)이 직업 이름을 읽는다 */
    try{w3dWantSync()}catch(e){}
    try{
      /* 교주·지역의 왕은 대학을 가지 않으므로 이 길에 들어선 해부터 2년마다 한 단계씩 오른다 */
      if(S&&!S.over&&['job','gap'].includes(S.stage)){
        const cult=S.lead&&S.job&&S.job.title==='교주',gang=!cult&&gangIsJob();
        if(cult||gang){
          if(S.faY0==null)S.faY0=S.year;S.faM=(S.year-S.faY0)*12;const st=Math.min(5,1+Math.floor((S.year-S.faY0)/2));
          if(cult){const ld=S.lead;if(!ld.rk)ld.rk=1;
            if(st>ld.rk){ld.rk=st;const nm=cultRkName(st);S.hist.push(`${S.year} 🌑 ${nm}의 자리에 올랐다`);
              addLog(`🌑 교단을 세운 지 ${Math.floor(S.faM/12)}년, 이제 사람들은 나를 "${nm}"(이)라 부른다. 따르는 사람이 늘수록 그들의 삶을 책임져야 할 무게도, 법의 눈길도 함께 커진다.`,'big')}}
          else if(S.gang.tier<st+1)gangRank(st+1,(x,c)=>addLog(x,c));
        }
      }
      if(!S||S.over||S.pending||!V.act)return;
      const ro=faRoute();if(!ro)return;
      const plan=SL_STAGE_PLAN[ro.key];if(!plan)return;
      const sc=slSceneOf(V.act);if(!SL_BLAND.includes(sc))return;
      const okAt=s=>Object.keys(plan).filter(x=>plan[x].includes(s));
      const scenes=W3D&&W3D.scenes?W3D.scenes():null;
      const ok=okAt(ro.st).filter(x=>!scenes||scenes[x]);if(!ok.length)return;
      const cand=ok.filter(x=>x!==S.slLastWork),arr=cand.length?cand:ok;
      const pick=arr[Math.floor(Math.random()*arr.length)];S.slLastWork=pick;
      const pose=faPose(ro.key,pick,ro.st),key='fa:'+pick+':'+pose;
      if(!W3_MAP[key])W3_MAP[key]={scene:pick,pose};
      if(/^(gang_|fight_|gamble|club|work_bar)/.test(pick)&&!W3_MOOD[key])W3_MOOD[key]=pick==='gang_turf'?'night':'dim';
      V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS;
    }catch(e){console.warn('faith-aura-stages',e)}
    });
})();
