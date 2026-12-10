/* ===== 🪝 함수 덧씌우기 순서 정리 (hookIn) =====
 * 게임 곳곳에서 tick(한 달 진행)·clubStep·routeStep·render 같은 함수를 "앞뒤에 일을 덧붙여" 감싼다.
 * 예전에는 이렇게 썼다:   const _tk=tick;   tick=function(){ ...; const r=_tk.apply(this,arguments); ...; return r };
 * 이러면 '나중에 실행된 코드가 바깥'이 된다. 재능별 묶음(routes/*.js)은 게임이 켜진 뒤에 불러오므로
 * 원래 파일 순서와 다르게 맨 바깥에 감싸져서, 같은 판이라도 결과가 달라질 수 있었다.
 *
 * 이제는 이렇게 쓴다:     const _tk=hookIn('tick');   _tk.wrap=function(){ ...; const r=_tk.apply(this,arguments); ...; return r };
 *  · hookIn(이름) 은 '내 안쪽 함수'를 돌려준다. 몸통은 예전과 똑같이 _tk 를 부르면 된다.
 *  · .wrap 에 감쌀 함수를 넣으면, 원래 파일 위치(__FILEPOS, build.py 가 적음) 순서대로 다시 쌓는다.
 *    파일 번호가 작은 것이 안쪽, 큰 것이 바깥. 같은 파일 안에서는 적힌 순서대로.
 *  · 그래서 묶음을 언제 불러오든 한 파일로 합쳐 있던 때와 같은 순서가 된다.
 * 이 파일은 맨 앞(00a)에 있지만, function 선언이라 어디서 불러도 된다. */
function hookIn(name){
  const HK=hookIn.H||(hookIn.H={});hookIn.n=(hookIn.n||0)+1;
  const H=HK[name]||(HK[name]={base:window[name],list:[]});
  const r={pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,seq:hookIn.n,fn:null,next:H.base};
  const inner=function(){return r.next.apply(this,arguments)};
  Object.defineProperty(inner,'wrap',{get(){return r.fn},set(f){if(r.fn)return;r.fn=f;H.list.push(r);hookBuild(name)}});
  return inner;
}
function hookBuild(name){
  const H=hookIn.H[name];
  const L=H.list.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq);
  let f=H.base;for(const r of L){r.next=f;f=r.fn}
  window[name]=f;H.top=f;
}
/* 객체 속성판: 함수가 아니라 CH.career.opts 같은 속성을 감쌀 때.
 *   const o0=hookProp(CH.career,'opts');   o0.wrap=function(s){ const arr=o0(s); ...; return arr };
 * 졸업 뒤 진로 목록(CH.career.opts)은 여러 파일이 감싸는데, 그중 73e(여행 가이드·고고학자)가 탐험 묶음이라
 * 나중에 불러오면 94(꿈의 길만 남기기)보다 바깥이 되어, 꿈을 정한 아이 목록에도 가이드·고고학자가 끼어들었다. */
function hookProp(obj,key){
  const M=hookProp.M||(hookProp.M=new Map());let byKey=M.get(obj);if(!byKey){byKey={};M.set(obj,byKey)}
  hookIn.n=(hookIn.n||0)+1;
  const H=byKey[key]||(byKey[key]={base:obj[key],list:[]});
  const r={pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,seq:hookIn.n,fn:null,next:H.base};
  const inner=function(){return r.next.apply(this,arguments)};
  Object.defineProperty(inner,'wrap',{get(){return r.fn},set(f){if(r.fn)return;r.fn=f;H.list.push(r);
    const L=H.list.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq);let g=H.base;for(const x of L){x.next=g;g=x.fn}obj[key]=g;H.top=g}});
  return inner;
}
/* 점검용: 감싼 뒤에 누가 옛날 방식(tick=function…)으로 덮어써서 순서 정리에서 빠진 함수 이름 */
window.__hookStray=()=>{
  const out=Object.entries(hookIn.H||{}).filter(([k,H])=>window[k]!==H.top).map(([k])=>k);
  for(const [obj,byKey] of (hookProp.M||new Map()))for(const [k,H] of Object.entries(byKey))if(obj[k]!==H.top)out.push('(속성) '+k);
  return out};
/* 점검용: 이름마다 감싼 순서 (파일 위치) */
window.__hooks=()=>Object.fromEntries(Object.entries(hookIn.H||{}).map(([k,H])=>[k,H.list.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq).map(r=>r.pos)]));
