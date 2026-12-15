/* ===== 🧬 같은 씨앗 비교 도구: 코드를 옮기기 전과 후에 한 판의 결과가 똑같은지 본다 =====
 * 쓰는 법(새 페이지에서):  (0,eval)(await (await fetch('tools/life_audit.js')).text());
 *                          (0,eval)(await (await fetch('tools/seed_sig.js')).text());
 *                          await __sigRun(5000,40)   // 씨앗 5000~5039 의 판마다 지문(짧은 글자)을 돌려준다
 * 앞뒤 지문 배열이 같으면 그 판들은 한 달 한 달 똑같이 흘러간 것이다. 다르면 __sigDiff(앞,뒤) 로 어느 씨앗이 다른지 본다. */
(function(){
  const h=str=>{let a=2166136261;for(let i=0;i<str.length;i++){a^=str.charCodeAt(i);a=Math.imul(a,16777619)}return (a>>>0).toString(36)};
  window.__sigRun=async function(seed0,n){
    const out=[];
    for(let i=0;i<n;i++){
      await __lifeReplay(seed0+i);
      const logs=(S.log||[]).map(t=>(t.l||[]).map(r=>r.t).join('/')).join('|');
      out.push(h(JSON.stringify([S.year,S.season,S.stage,S.talent,S.job&&S.job.title,Math.round(S.money||0),S.health,S.mental,S.social,S.happy,S.spec,S.married?1:0,S.over?1:0])+logs));
      if(i%5===4)await new Promise(r=>setTimeout(r,0));
    }
    return out;
  };
  window.__sigDiff=(a,b)=>a.map((x,i)=>x===b[i]?null:i).filter(x=>x!==null);
})();
