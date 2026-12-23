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
 *  · 둘째 인자는 이름표(hookIn('invalid','부모-동의')): 하는 일은 없고 __hooks() 목록에 이름이 나온다. 새로 덧붙일 때는 붙인다.
 * 이 파일은 맨 앞(00a)에 있지만, function 선언이라 어디서 불러도 된다. */
function hookIn(name,label){
  const HK=hookIn.H||(hookIn.H={});hookIn.n=(hookIn.n||0)+1;
  const H=HK[name]||(HK[name]={base:window[name],list:[]});
  const r={pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,label:label||'',file:typeof __FILENAME!=='undefined'?__FILENAME:'',seq:hookIn.n,fn:null,next:H.base};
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
/* 점검용: 이름마다 감싼 순서 (안쪽 → 바깥쪽, 파일 이름). 예: __hooks().tick  /  __hooksReport() 로 많이 감싼 순 목록 */
window.__hooks=()=>Object.fromEntries(Object.entries(hookIn.H||{}).map(([k,H])=>[k,H.list.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq).map(r=>(r.label?r.label+' ← ':'')+(r.file||r.pos))]));
window.__hooksReport=()=>Object.entries(hookIn.H||{}).map(([k,H])=>[k,H.list.length]).sort((a,b)=>b[1]-a[1]).map(([k,n])=>k+': '+n+'겹');

/* ===== 🧱 한 달 진행(tick)의 단계 =====
 * tick 에는 일을 덧붙이는 코드가 30개 넘게 걸려 있다. 예전에는 파일마다 이렇게 썼다:
 *     const _tk=hookIn('tick');_tk.wrap=function(){const r=_tk.apply(this,arguments);try{ ...할 일... }catch(e){} return r};
 * 이제는 이름을 붙여 단계로 등록한다 (실행 순서는 hookIn 과 똑같이 파일 위치 순서이므로 결과는 그대로다):
 *     tickStep('이름', ()=>{ ...할 일... });                 // tick 이 끝난 뒤에 하는 일. 안에서 오류가 나면 이름과 함께 기록하고 넘어간다
 *     tickAround('이름', function(next){ ...앞일...; const r=next(); ...뒷일...; return r });   // 앞뒤로 감싸거나 tick 자체를 건너뛰는 일
 * 점검용: __tickSteps() 실행 순서 목록 · __tickOff('이름',true) 그 단계만 끄기 · __tickErr 단계별 오류 기록 */
const __TS=window.__TS=[];window.__tickErr={};
function __tsAdd(name,kind,h){if(__TS.some(x=>x.name===name))console.warn('[tick 단계] 이름이 겹침: '+name);
  __TS.push({name,kind,pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,file:typeof __FILENAME!=='undefined'?__FILENAME:'',seq:hookIn.n,off:false})}
function tickStep(name,fn){
  const h=hookIn('tick',name);__tsAdd(name,'뒤',h);const me=__TS[__TS.length-1];
  h.wrap=function(){const r=h.apply(this,arguments);
    if(!me.off){try{fn.call(this,r)}catch(e){const E=window.__tickErr;(E[name]=E[name]||{n:0,first:String(e&&e.stack||e).split('\n').slice(0,4).join(' | ')}).n++;console.warn('[tick:'+name+']',e)}}
    return r};
}
function tickAround(name,body){
  const h=hookIn('tick',name);__tsAdd(name,'감쌈',h);const me=__TS[__TS.length-1];
  h.wrap=function(){const a=arguments,self=this;
    return me.off?h.apply(self,a):body.call(self,function(){return h.apply(self,a)})};
}
/* 순서 규칙: [뒤에 와야 하는 단계, 그보다 먼저 와야 하는 단계들, 이유]. 파일 위치 순서가 이 규칙을 어기면 __tickCheck() 가 알려 주고 빠른 점검이 빌드를 막는다.
 * (규칙에 이름이 올라 있는데 그 재능 묶음이 아직 안 불러와져 단계가 없으면 그 줄은 건너뛴다) */
const TICK_RULES=[
  ['scene-pick',['scene-queue','work-scenes','stage-scenes','paint-branch','police-training','sport-grand','faith-aura-stages'],'장면을 다 정한 뒤에, 그 달에 쌓인 장면 중 보여 줄 것을 고른다'],
  ['month-pick',['scene-pick'],'장면 고르기를 하고도 집 장면이 남았을 때만 일터 장면으로 바꾼다'],
  ['dark-jobs',['aura-lock'],'오라가 졸업 진로 선택창을 먼저 닫은 뒤에 꿈 직업을 시작한다'],
  ['졸업-자동진로',['aura-lock'],'오라가 졸업 진로 선택창을 먼저 닫은 뒤에 자동으로 길을 정한다'],
  ['자격검사-GATE',['marry-kids','intern','졸업-자동진로','면허','일진-제안','대학문화-장면','dark-jobs','aura-lock','army-career'],'선택창을 만드는 단계가 다 끝난 뒤에 나이·상황이 안 맞는 선택창을 거른다'],
];
function __tickOrder(){return __TS.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq).map(x=>x.name)}
window.__tickCheck=()=>{const ord=__tickOrder(),at=n=>ord.indexOf(n),bad=[];
  for(const [name,before,why] of TICK_RULES){const i=at(name);if(i<0)continue;for(const b of before){const j=at(b);if(j>=0&&j>i)bad.push(`'${name}' 은(는) '${b}' 보다 뒤에 와야 한다 (${why})`)}}
  return bad};
window.__tickSteps=()=>__TS.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq).map(x=>x.name+(x.kind==='감쌈'?' (감쌈)':'')+(x.off?' [꺼짐]':'')+'  ← '+(x.file||x.pos));
window.__tickOff=(name,off)=>{const x=__TS.find(y=>y.name===name);if(!x)return false;x.off=off!==false;return true};

/* ===== 🚫 행동을 막는 규칙(invalid) =====
 * invalid(a) 는 "이 행동을 지금 해도 되는가"를 묻는다(막으면 이유 글, 괜찮으면 null). 규칙 하나를 이렇게 등록한다:
 *     invalidRule('이름', a=>{ ...; return '막는 이유';  // 막음
 *                                 // 아무것도 안 돌려주면(undefined) 다음 규칙으로 넘어감 });
 *     invalidRule('이름', a=>..., true);   // 마지막 인자 true: 다른 규칙·기본 검사가 다 괜찮다고 한 뒤에 본다(나이·상황 자격 검사처럼)
 *  ⚠ 막는 게 아니라 "이 행동은 괜찮다"고 못 박고 싶을 때(뒤 규칙을 안 보게 할 때)만 null 을 돌려주는데,
 *    그러면 다른 규칙이 전부 꺼진다. 그래서 null 을 돌려주는 규칙은 적용할 행동을 4번째 인자로 꼭 밝힌다:
 *     invalidRule('이름', a=>..., false, ['work'])        // 이 행동일 때만 규칙을 부른다. 다른 행동은 그냥 지나간다
 *     invalidRule('이름', a=>..., false, a=>!!MIL[a])     // 함수로 적어도 된다
 *    밝히지 않고 null 을 돌려주면 그 행동은 지금처럼 동작하지만, 목록 window.__invalidNull 에 이름이 남고 콘솔에 경고가 한 번 뜬다
 *    (tools/rules_check.js 가 이 목록이 비어 있는지 본다).
 * 순서는 hookIn 과 같다(파일 위치 순서, 바깥쪽 규칙이 먼저). 목록: __invalidRules() */
const __IR=window.__IR=[];window.__invalidNull={};
function invalidRule(name,fn,late,acts){
  const h=hookIn('invalid',name);__IR.push({name,late:!!late,pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,seq:hookIn.n,file:typeof __FILENAME!=='undefined'?__FILENAME:''});
  const mine=a=>!acts||(typeof acts==='function'?acts(a):acts.includes(a));
  const leak=(a,m)=>{if(m===null&&!acts){const L=window.__invalidNull;if(!L[name]){L[name]=[];console.warn('[invalid 규칙] '+name+' 이(가) null 을 돌려줘 뒤 규칙을 모두 건너뜁니다. 적용할 행동을 4번째 인자로 밝혀 주세요.')}if(!L[name].includes(a))L[name].push(a)}};
  h.wrap=function(a){
    if(!late){if(!mine(a))return h.apply(this,arguments);const m=fn.call(this,a);leak(a,m);if(m!==undefined)return m;return h.apply(this,arguments)}
    const r=h.apply(this,arguments);if(r)return r;if(!mine(a))return r;const m=fn.call(this,a);return m===undefined?r:m};
}
window.__invalidRules=()=>__IR.slice().sort((a,b)=>a.pos-b.pos||a.seq-b.seq).reverse().map(x=>x.name+(x.late?' (마지막)':'')+'  ← '+(x.file||x.pos));

/* ===== 🧱 그 밖의 함수(routeStep·clubStep·render·advance·newLife…)에 일을 덧붙일 때 =====
 *     hookPost('routeStep','이름',function(a,L){ ...원래 함수가 끝난 뒤에 할 일(같은 인자를 받는다)... });
 * 원래 함수를 먼저 부르고 그 결과를 그대로 돌려준다. 안에서 오류가 나면 예전처럼 그대로 위로 던지되, 오류에 단계 이름(e.hookStep)을 달아 어디서 났는지 보인다.
 * 앞뒤를 감싸거나 결과를 바꾸는 것은 지금처럼 hookIn(함수, 이름) 을 쓴다. 목록: __hookSteps() */
const __HS=window.__HS=[];
function hookPost(fnName,name,fn){
  const h=hookIn(fnName,name);__HS.push({fn:fnName,name,pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,seq:hookIn.n,file:typeof __FILENAME!=='undefined'?__FILENAME:''});
  h.wrap=function(){const r=h.apply(this,arguments);
    try{fn.apply(this,arguments)}catch(e){if(e&&typeof e==='object'&&!e.hookStep)try{e.hookStep=fnName+':'+name}catch(_){}throw e}
    return r};
}
window.__hookSteps=fnName=>__HS.filter(x=>!fnName||x.fn===fnName).sort((a,b)=>a.pos-b.pos||a.seq-b.seq).map(x=>x.fn+': '+x.name+(x.kind?' (감쌈)':'')+'  ← '+(x.file||x.pos));

/* ===== 🧱 앞뒤를 감싸거나 결과·인자를 바꾸는 덧붙이기 =====
 *     hookAround('freeChoice','이름', next=>function(a,L){ ...앞일...; const r=next.apply(this,arguments); ...뒷일...; return r });
 * 쓰는 법은 예전 hookIn 과 똑같고 바깥에 이름만 붙는다: 안쪽 함수를 부르는 것이 next 이고, 안의 코드는 그대로 둔다.
 * (일을 끝낸 뒤 덧붙이기만 하는 것은 hookPost 가 더 간단하다.) 목록: __hookSteps() */
function hookAround(fnName,name,make){
  const h=hookIn(fnName,name);__HS.push({fn:fnName,name,kind:'감쌈',pos:typeof __FILEPOS!=='undefined'?+__FILEPOS||0:0,seq:hookIn.n,file:typeof __FILENAME!=='undefined'?__FILENAME:''});
  h.wrap=make(h);
}
