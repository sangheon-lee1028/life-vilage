/* ===== 🎁 일반 직업 사건에 소품 얹기 =====
 * 사건 동안에는 '일터열쇠@소품' 을 써서 일터 장면 위에 소품이 나온다(world3d/src/05-2900-ev-props.js).
 * 평소 일하는 날에는 원래 열쇠를 쓰므로 소품이 없다. */
(function(){
  for(const [job,title,prop] of[
    ['은행원','동전 3천 개','coins'],['제빵사','두 배가 됐다','dough'],['큐레이터','거꾸로 걸렸다','upside'],['화가','파리가 앉았다','fly'],
    ['애니메이터','눈이 짝짝이다','eyes'],['심리상담사','식물에게 먼저','plant'],['파일럿','노래를 시작했다','baby'],['반려동물 미용사','푸들이','poodle']]){
    const q=(JSTORY[job]||[]).find(x=>CH[x.id].title.includes(title));
    if(!q){console.warn('job-props: 사건 없음',job,title);continue}
    const act=EVK[q.id]?EVK[q.id][3]:actOfJob(job),key=act+'@'+prop;   // 장소를 바꾼 사건은 그 장면 위에
    Object.defineProperty(W3_MAP,key,{get:()=>W3_MAP[act]&&Object.assign({},W3_MAP[act]),configurable:true,enumerable:false});
    EVK[q.id]=[key,key,key,key];
  }
})();
