/* ===== 💾 예전 저장본 불러오기 점검 =====
 * tools/saves/ 에 있는 예전 버전 저장본(그때 게임으로 만든 판)을 지금 게임에 불러와, 이어서 60달 진행해 본다.
 * 쓰는 법(빌드한 게임을 미리보기로 연 뒤, 새 페이지에서 — 게임 시작 화면에서 바로 불러도 된다):
 *   (0,eval)(await (await fetch('tools/life_audit.js')).text());     // 상태 규칙 표를 가져다 쓴다
 *   (0,eval)(await (await fetch('tools/save_compat.js')).text());
 *   await __saveCompat();                                           // 한 번에 끝난다(1분 안쪽)
 *   → {ok, n, bad:[{file, why}], fixes:{파일:[고친 내용]}}   ok 가 true 면 전부 통과
 * 한 저장본마다 보는 것: 판 모양 / 불러올 때 고치기(saveRepair) / 화면 그리기 / 60달 진행 중 오류·멈춤 / 상태 규칙.
 * 새 저장본을 더하려면: 그때 버전 게임으로 판을 돌려 localStorage 'god_life_v1' 글자를 tools/saves/ 에 넣는다.
 * 저장 형식이 바뀔 때(SAVE_V 를 올릴 때)는 바뀌기 전 게임으로 만든 저장본을 꼭 하나 더해 둔다. */
window.__saveCompat=async function(opts){
  opts=Object.assign({months:60},opts||{});
  const list=await (await fetch('tools/saves/')).text();
  const files=[...list.matchAll(/href="([^"]+\.json)"/g)].map(m=>decodeURIComponent(m[1]).split('/').pop()).sort();
  const bad=[],fixes={};const STATE=(window.__LIFE_RULES&&window.__LIFE_RULES.STATE)||[];
  const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const R0=Math.random;window.__userPaused=true;window.__auto=false;
  for(const n of ['save','endLife','finish']){try{window.eval(`${n}=function(){${n==='endLife'||n==='finish'?'if(S)S.over=true;':''}}`)}catch(e){}}   // 가짜 저장: 사용자 저장을 건드리지 않는다
  const err0=JSON.stringify(window.__tickErr||{});
  for(const f of files){
    const why=[];
    try{
      const raw=await (await fetch('tools/saves/'+f)).text();let s=null;try{s=JSON.parse(raw)}catch(e){}
      if(!saveShapeOk(s)){bad.push({file:f,why:'저장본이 판 모양이 아니다'});continue}
      S=s;window.__saveFix=[];
      try{await routeEnsure()}catch(e){why.push('재능 묶음 불러오기 오류: '+e.message)}
      let fx=[];try{fx=await saveRepair()}catch(e){why.push('saveRepair 오류: '+e.message)}
      fixes[f]=fx;
      try{render()}catch(e){why.push('화면 그리기 오류: '+e.message)}
      Math.random=mul(7);
      let m=0;
      while(m++<opts.months&&!S.over){
        let g=0;
        while(S.pending&&!S.over&&g++<6){
          const c=CH[S.pending];if(!c){why.push('없는 선택창 '+S.pending+' (판 '+S.year+')');S.pending=null;break}
          let os;try{os=typeof c.opts==='function'?c.opts(S):c.opts}catch(e){why.push('선택지 만들기 오류 '+S.pending+': '+e.message);S.pending=null;break}
          const ok=[];os.forEach((o,ix)=>{let lk=null;try{lk=o.lock&&o.lock(S)}catch(e){lk='E'}if(!lk)ok.push(ix)});
          if(!ok.length){S.pending=null;break}
          try{chooseOption(ok[Math.floor(Math.random()*ok.length)])}catch(e){why.push('선택 오류: '+e.message);S.pending=null}
        }
        try{tick()}catch(e){why.push('진행 오류(달 '+m+', '+S.year+'): '+e.message);break}
        for(const [nm,fn] of STATE){try{if(fn(S)){why.push('상태 규칙: '+nm+' ('+S.year+' '+S.stage+')');break}}catch(e){}}
        if(why.length>3)break;
      }
      Math.random=R0;
    }catch(e){why.push('예상 못한 오류: '+e.message)}
    Math.random=R0;
    if(why.length)bad.push({file:f,why:why.slice(0,4).join(' / ')});
  }
  const errNow=window.__tickErr||{};const newErr=Object.keys(errNow).filter(k=>!(JSON.parse(err0)[k]));
  if(newErr.length)bad.push({file:'(전체)',why:'틱 단계 오류: '+newErr.join(', ')});
  return {ok:!bad.length,n:files.length,bad,fixes};
};
