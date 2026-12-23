/* ===== 🔎 인생 점검: 말이 안 되는 상황 자동 찾기 =====
 * 쓰는 법(빌드한 게임을 미리보기로 연 뒤, 새 페이지에서):
 *   (0,eval)(await (await fetch('tools/life_audit.js')).text());
 *   __life({lives:200});            // 백그라운드로 돈다. 끝났는지: __LIFE.done
 *   JSON.stringify(__lifeReport())  // 규칙별 건수와 예시. 오류가 나면 errSeeds 에 씨앗·단계·직업·스택이 남는다
 *   __lifeReplay(씨앗)               // 오류가 난 판을 똑같이 다시 돌린다(Math.random 을 씨앗으로 고정)
 * 한 판을 끝까지 돌리며 매 틱마다 두 가지를 본다.
 *   · 상태 규칙: 나이·단계·결혼·직업이 서로 안 맞는 순간 (S 값만 본다)
 *   · 글 규칙: 그 달 로그에 찍힌 글이 지금 나이·단계에 안 맞는 말을 하는가 (낱말로 찾는다)
 * 규칙은 아래 STATE / TEXT 표에 한 줄씩 더하면 된다. 게임 코드는 건드리지 않는다. */
(function(){
  const age=()=>S.year-2000;
  /* 상태 규칙: [이름, s=>어긋나면 true] */
  const STATE=[
    ['18세미만 결혼',s=>age()<20&&s.married],
    ['17세미만 직장인',s=>age()<17&&s.stage==='job'],
    ['직장인인데 직업 없음',s=>s.stage==='job'&&!s.job],
    ['19세미만 대학생',s=>age()<19&&s.stage==='univ'],
    ['결혼 안 했는데 자녀(19세 미만)',s=>age()<19&&s.kidsList&&s.kidsList.length>0],
    ['연인 없이 결혼',s=>s.married&&!s.partner&&!(s.kidsList&&s.kidsList.length)&&!s.spouseGone],
    ['능력치 범위 밖',s=>['health','mental','social','happy','spec'].some(k=>typeof s[k]==='number'&&(s[k]<-1||s[k]>101))],
    ['돈 음수',s=>typeof s.money==='number'&&s.money<-1],
    ['사망 상태로 진행',s=>s.dead&&!s.over],
    ['단계 값 없음',s=>!s.stage],
    ['멈춘 선택창',s=>typeof s.pending==='string'&&!CH[s.pending]],
  ];
  /* 글 규칙: [이름, 낱말, s=>이 상황이면 어긋남] (게임의 GATE 와 따로 두어 서로 검증한다) */
  const MID=s=>['middle','high'].includes(s.stage),JOB=s=>s.stage==='job'||s.stage==='biz';
  const TEXT=[
    ['미성년 알바',/알바|아르바이트/,s=>age()<17],
    ['미성년 결혼·신혼',/신혼|남편|아내|배우자|혼인신고/,s=>age()<19&&!s.married],
    ['미성년 술·담배',/소주|맥주|막걸리|칵테일|음주|흡연/,s=>age()<19&&!s.delinqRoute&&!['army','prison'].includes(s.stage)],
    ['학생인데 직장말',/^(?!.*부모님).*(출근|퇴근|야근|사수|연봉|사직서|회식)/,s=>MID(s)&&!s.delinqRoute],
    ['직장인인데 교복·수능',/교복|수능|중간고사|기말고사/,s=>JOB(s)],
    ['직장인인데 학점·캠퍼스',/학점|캠퍼스|전공 수업|수강신청/,s=>JOB(s)],
    ['학생인데 대학생활',/수강신청|학점 관리|과 선배|새내기|MT에/,s=>MID(s)],
    ['군인 아닌데 군대말',/훈련소|소대장|말년 병장|전역일|내무반|이등병/,s=>!['army'].includes(s.stage)&&!(s.job&&/군|병|장교|부사관|특수|직업군/.test(s.job.title))],
    ['결혼 안 했는데 육아',/육아|기저귀|분유|돌잔치|어린이집 등원/,s=>!s.married&&!(s.kidsList&&s.kidsList.length)&&age()<24],
    ['직업 없는데 퇴사·승진',/사표|퇴사했|승진했|인사 발령/,s=>!JOB(s)&&!['biz'].includes(s.stage)&&!s.job],
  ];
  window.__LIFE_RULES={STATE,TEXT};   // tools/event_lint.js 가 같은 규칙을 가져다 쓴다
  const R=window.__LIFE={cfg:null,lives:0,done:false,ticks:0,errs:{},errSeeds:{},hits:{},ex:{}};
  const hit=(kind,name,src,ex)=>{const k=kind+'|'+name+'|'+src;R.hits[k]=(R.hits[k]||0)+1;if(!R.ex[k]||R.ex[k].length<2)(R.ex[k]=R.ex[k]||[]).push(ex)};
  const scan=(st0)=>{
    const a=age(),st=S.stage;
    for(const [n,f] of STATE){try{if(f(S))hit('상태',n,st,`age ${a} stage ${st}`)}catch(e){}}
    if(st0&&st0!==st)return;   // 이 달에 단계가 바뀌었으면(전역·졸업 등) 지난 단계의 글이 섞여 있으니 글 규칙은 건너뛴다
    const turn=S.log&&S.log[0];if(!turn||!turn.l)return;
    for(const row of turn.l){const t=String(row.t||'');if(!t)continue;
      for(const [n,re,f] of TEXT){try{if(re.test(t)&&f(S))hit('글',n,row.sc||'-',`age ${a} ${st}: ${t.slice(0,60)}`)}catch(e){}}}
  };
  /* 씨앗 고정: 한 판마다 씨앗(seed)을 정해 Math.random 을 대신한다 → 오류가 난 판을 __lifeReplay(씨앗) 로 똑같이 다시 돌릴 수 있다 */
  const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const RND0=Math.random;
  const oneLife=async(seed,cfg)=>{
    Math.random=mulberry(seed);
    try{newLife();{const tl=cfg.talents&&cfg.talents.length?cfg.talents:null;S.talent=tl?tl[Math.floor(Math.random()*tl.length)]:TALENTS[Math.floor(Math.random()*TALENTS.length)].id}   // cfg.talents: 이 재능들만 뽑는다(길 점검용)
    try{await window.routeEnsure()}catch(e){}
      let lastKey='';
      let m=0;while(m++<cfg.maxMonths&&!S.over){let g=0;
        try{
          while(S.pending&&!S.over&&g++<6){
            const id=S.pending,c=CH[id];if(!c){hit('상태','없는 선택창',id,'pending '+id);S.pending=null;break}
            const os=typeof c.opts==='function'?c.opts(S):c.opts;const ok=[];os.forEach((o,ix)=>{let lk=null;try{lk=o.lock&&o.lock(S)}catch(e){lk='E'}if(!lk)ok.push(ix)});
            if(!ok.length){S.pending=null;break}
            try{const a=age();
              if(/marry/.test(id)&&(a<20||S.married||!S.partner))hit('선택창','결혼 선택창이 안 맞는 때',id,`age ${a} married ${!!S.married} partner ${!!S.partner}`);
              if(/^(career|after|sl_plan)$/.test(id)&&(S.stage==='job'||S.stage==='biz'))hit('선택창','일하는 사람에게 진로',id,`stage ${S.stage} job ${S.job&&S.job.title}`);
              if(/^mt_(blind|club|hunt)$/.test(id)&&a<19)hit('선택창','미성년 소개팅·클럽',id,`age ${a}`);
            }catch(e){}
            try{let ix=ok[Math.floor(Math.random()*ok.length)];if(cfg.pick){try{const w=cfg.pick(os,ok,id);if(w!=null&&ok.includes(w))ix=w}catch(e){}}chooseOption(ix)}catch(e){logErr(seed,'chooseOption',e);S.pending=null}
          }
          const st0=S.stage;tick();R.ticks++;scan(st0);if(cfg.onTick)try{cfg.onTick(S)}catch(e){}
          /* 직업이나 길이 바뀌면 그 재능 묶음이 다 불러와질 때까지 기다린다(실제 게임은 사람이 누르는 사이에 불러와지지만, 이 도구는 쉬지 않고 돌아 아직 안 불러온 직업 코드를 부르는 가짜 오류가 난다) */
          {const k=(S.talent||'')+'|'+(S.job&&S.job.title)+'|'+(S.gang?1:0)+(S.cult?1:0)+(S.lead?1:0);if(k!==lastKey){lastKey=k;try{await window.routeEnsure()}catch(e){}}}
        }catch(e){logErr(seed,'tick',e);S.pending=null}
      }
    }catch(e){logErr(seed,'life',e)}
    Math.random=RND0;
  };
  const logErr=(seed,where,e)=>{const k=where+': '+String(e&&e.message).slice(0,70);R.errs[k]=(R.errs[k]||0)+1;
    if(!R.errSeeds[k])R.errSeeds[k]=[];if(R.errSeeds[k].length<3&&!R.errSeeds[k].some(x=>x.seed===seed))R.errSeeds[k].push({seed,stage:S&&S.stage,year:S&&S.year,talent:S&&S.talent,job:S&&S.job&&S.job.title,pending:S&&S.pending,stack:String(e&&e.stack).split('\n').slice(0,6).join(' | ')})};
  const stubs=()=>{window.__userPaused=true;window.__auto=false;try{W3D.coverStop()}catch(e){}
    for(const n of ['render','save','endLife','finish']){try{window.eval(`${n}=function(){${n==='endLife'||n==='finish'?'if(S)S.over=true;':''}}`)}catch(e){}}};
  /* cfg 에 더 줄 수 있는 것(길 점검용, tools/route_audit.js 가 쓴다): talents=[재능id…] 이 재능만 뽑기, pick(옵션들,고를수있는번호들,선택창id)=번호 로 고르는 쪽을 정하기, onTick(S) 매 달 호출 */
  /* 한 판만 다시: __lifeReplay(씨앗)  → 그 판의 오류 기록(R.errSeeds)이 새로 쌓인다 */
  window.__lifeReplay=async function(seed){stubs();R.errs={};R.errSeeds={};await oneLife(seed,{maxMonths:900});return {errs:R.errs,seeds:R.errSeeds}};
  window.__life=async function(cfg){
    cfg=Object.assign({lives:100,maxMonths:900,seed0:(Math.random()*1e9)|0},cfg||{});R.cfg=cfg;R.lives=0;R.done=false;R.ticks=0;R.errs={};R.errSeeds={};R.hits={};R.ex={};
    stubs();
    for(let i=0;i<cfg.lives;i++){
      await oneLife(cfg.seed0+i,cfg);
      R.lives++;if(i%4===3)await new Promise(r=>setTimeout(r,0));
    }
    R.done=true;
  };
  window.__lifeReport=function(){
    const rows=Object.entries(R.hits).sort((a,b)=>b[1]-a[1]).map(([k,n])=>({k,n,ex:R.ex[k]}));
    return {lives:R.lives,ticks:R.ticks,done:R.done,seed0:R.cfg&&R.cfg.seed0,errs:R.errs,errSeeds:R.errSeeds,stepErrs:window.__tickErr||{},kinds:rows.length,rows:rows.slice(0,40)};
  };
})();
