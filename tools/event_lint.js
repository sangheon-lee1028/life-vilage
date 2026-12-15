/* ===== 🧪 이벤트 정적 검사: 운에 기대지 않고 "이 이벤트가 나올 수 있는 모든 나이·단계"를 직접 따져 본다 =====
 * 쓰는 법(빌드한 게임을 연 새 페이지에서):
 *   (0,eval)(await (await fetch('tools/life_audit.js')).text());
 *   (0,eval)(await (await fetch('tools/event_lint.js')).text());
 *   JSON.stringify(__eventLint())
 * 일하는 방식: EVENTS 의 이벤트마다, 단계(중·고·갭·대학·군대·직장·감옥·사업…) × 나이(13~26) 칸에 상태를 만들어
 *   ok(S) 가 참인 칸을 모은다. 그 칸 하나하나에서 이벤트 글을 만들어 life_audit 의 글 규칙(TEXT)에 걸리면 위반이다.
 *   → 200판을 돌려도 우연히 안 나올 수 있는 나쁜 조합을 한 번에 다 찾는다.
 * 또 하나: 어떤 단계·나이에서도 늘 참인 '조건 없는 이벤트'를 센다(글이 평범하면 문제 아님, 참고용). */
(function(){
  window.__eventLint=function(opt){
    opt=opt||{};
    const R=window.__LIFE_RULES;if(!R)throw new Error('먼저 tools/life_audit.js 를 불러오세요');
    const stages=opt.stages||['middle','high','gap','univ','army','job','prison','biz','dropH'];
    /* 단계마다 실제로 있을 수 있는 나이만 본다(중학생 19살 같은 칸은 만들지 않는다) */
    const AGE={middle:[13,15],high:[16,18],univ:[19,25],army:[19,25],job:[18,26],gap:[16,26],dropM:[14,26],dropH:[16,26],prison:[16,26],biz:[19,26]};
    const real=stages;
    const out={events:0,cells:0,bad:{},always:[],throws:0};
    const save=window.save;window.save=function(){};
    const rnd0=Math.random;Math.random=()=>.5;
    try{
      newLife();
      const base=JSON.parse(JSON.stringify(S));
      for(const e of EVENTS){
        out.events++;let okCells=0,total=0;const bad={};
        for(const st of real){
          const [a0,a1]=AGE[st]||[13,26];
          for(let age=a0;age<=a1;age++){
            total++;
            let ok=false;
            try{Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,JSON.parse(JSON.stringify(base)));
              S.stage=st;S.year=2000+age;S.stageT=3;S.season=0;if(st==='job'||st==='biz'){S.job=S.job||{title:'직장인',tier:1}}
              ok=!!e.ok(S)}catch(er){out.throws++;continue}
            if(!ok)continue;
            okCells++;out.cells++;
            let txt='';try{const t=e.t(S);txt=String(typeof t==='string'?t:(t&&t.t)||'')}catch(er){continue}
            if(!txt)continue;
            for(const [name,re,f] of R.TEXT){
              try{if(re.test(txt)&&f(S)){(bad[name]=bad[name]||[]).push(st+age)}}catch(er){}
            }
          }
        }
        for(const name in bad){
          const k=name+' | '+(e.sc||'-')+' | '+String(e.t).slice(0,70).replace(/\s+/g,' ');
          out.bad[k]=bad[name].slice(0,4).join(',')+(bad[name].length>4?' …'+bad[name].length+'칸':'');
        }
        if(okCells===total&&total>0)out.always.push((e.sc||'-')+': '+String(e.t).slice(0,50).replace(/\s+/g,' '));
      }
    }finally{Math.random=rnd0;window.save=save}
    out.badCount=Object.keys(out.bad).length;out.alwaysCount=out.always.length;out.always=out.always.slice(0,8);
    return out;
  };
})();
