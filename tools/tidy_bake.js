/* 정리 결과 저장(개발 전용). 게임 화면(village.html)에서 불러 쓴다. 장면을 열어 규칙(tidyScene)을 직접 돌린 뒤 결과를 받는 서버로 보낸다.
 *   (0,eval)(await (await fetch('tools/scene_audit.js')).text());  (0,eval)(await (await fetch('tools/tidy_bake.js')).text());
 *   await __bake(['장면',...], 'http://localhost:8799')
 * 받는 서버: python tools/tidy_recv.py  → world3d/tidy_bake.json 에 쌓는다. */
window.__bake=async(keys,url)=>{window.__TIDY_LIVE=true;const res={};let bad=[];
  for(const k of keys){try{await __go(k,'idle');await new Promise(r=>setTimeout(r,200));const o=W3D.scenes()[k];const d=o&&window.__tidyDump(o);if(d)res[k]=d;else bad.push(k)}catch(e){bad.push(k)}}
  await fetch(url,{method:'POST',body:JSON.stringify(res)});return {ok:Object.keys(res).length,bad}};
