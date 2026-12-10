/* ===== 🎬 특별 에피소드 공통 도구 (본 묶음). 에피소드 본문은 그 직업일 때만 불러오는 routes/ep_*.js 에 있다 ===== */
const EPKIT=(function(){
  const gauge=()=>{const p=(S.ep&&S.ep.pts)||0;return `\n\n📊 지금 형세: ${p>=4?'🟢 유리':p>=2?'🟡 팽팽':'🔴 불리'}`};
  const roll=p=>Math.random()<Math.max(.05,Math.min(.92,p));
  const stat=k=>((S[k]||0)-50)/200;          // 능력치가 높으면 조금 유리
  /* 선택창 한 개: opts = [id, 라벨, 설명, 성공 확률, 점수, 성공문, 실패문] */
  const step=(id,title,text,opts,next)=>{
    CH[id]={title,grid:3,text:()=>text+(id.endsWith('1')?'':gauge()),opts:opts.map(o=>({id:o[0],label:o[1],desc:o[2]}))};
    APPLY[id]={};
    for(const o of opts)APPLY[id][o[0]]=()=>{
      const ok=roll(o[3]());S.ep=S.ep||{pts:0};if(ok)S.ep.pts+=o[4];
      const line=ok?o[5]:o[6];
      if(typeof next==='function')return next(line);
      playD(next);S.pending=next;return line+gauge();
    };
  };
  const finish=(line,win,lose)=>{
    const pts=(S.ep&&S.ep.pts)||0,ok=roll(.12+pts*.14);S.ep=null;
    const e=ok?win:lose;playD(e.scene);applyFx(e.fx);S.hist.push(`${S.year} ${e.hist}`);if(ok&&e.flag)S[e.flag]=1;if(!ok&&e.flag2)S[e.flag2]=1;
    return `${line}\n\n${e.text}`;
  };

  const chain=(id,flag,first,line)=>{
    if(!APPLY[id])return;
    for(const k of Object.keys(APPLY[id])){const orig=APPLY[id][k];
      APPLY[id][k]=function(){
        const msg=orig.apply(this,arguments);
        if(S[flag])return msg;
        S[flag]=1;S.ep={pts:0};S.pending=first;playD(first);
        return msg+'\n\n'+line;
      };}
  };
  return {step,finish,chain,stat};
})();
