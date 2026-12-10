/* ===== 장면 대기열: 같은 달에 장면이 여러 개 생기면 하나씩 차례로 보여 준다 =====
 * 예) "여행 → 일본"을 골랐는데 같은 달 라면 파티 이벤트가 생기면, 일본 여행 장면을 끝까지 보여 준 뒤에 라면 파티 장면이 이어진다.
 * 달이 진행되는 동안(tick) V.act 에 쓰인 값을 모두 기록해 두었다가, 고른 행동의 장면을 맨 앞에 두고 나머지를 대기열에 넣는다. */
(function(){
  let _va=V.act;
  Object.defineProperty(V,'act',{get(){return _va},set(x){_va=x;if(V._rec)V._rec.push(x)},configurable:true,enumerable:true});
  V.queue=[];
  const _tick=hookIn('tick');
  _tick.wrap=function(){
    V.queue=[];V._rec=[];
    let r;try{r=_tick.apply(this,arguments)}finally{
      const seq=V._rec||[];V._rec=null;
      const q=[];for(const x of seq){if(x&&x!==q[q.length-1])q.push(x)}
      const main=(S.lastAct||null);
      if(q.length>1){
        const i=main?q.indexOf(main):-1;if(i>0){q.splice(i,1);q.unshift(main)}   // 고른 행동의 장면이 먼저
        const uniq=q.filter((x,k)=>q.indexOf(x)===k);
        V.act=uniq[0];V.start=performance.now();V.until=V.start+SCENE_MS;V.queue=uniq.slice(1);
      }
    }
    return r;
  };
})();
