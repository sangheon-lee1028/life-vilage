/* ===== 👪 배우자 한 명·아이들의 모습 정하기 (인생 마을 전용) =====
 *  · 연인이 생기면 그 사람의 이름과 생김새를 한 번만 정해서 S.mate 에 둔다 → 3D 에서 늘 같은 사람으로 나온다.
 *  · 아이는 태어날 때 부모(주인공·배우자) 모습을 섞어 kid.look 을 한 번만 정한다.
 *  · 3D 쪽(world3d/src/06-stage.js rebuildBuddies)은 이 모습을 그대로 그린다. */
const MATE_NAMES_M=['민준','지훈','도윤','현우','준서','태양','서진','건우','시우','재현'],MATE_NAMES_F=['서연','지유','하은','수빈','예린','다은','채원','윤서','지아','소은'];
/* 이 모듈은 게임 전체의 난수 흐름(Math.random)을 건드리지 않는다: 모습을 정하는 동안만 이름·해에서 만든 자기만의 난수를 쓰고 곧 원래대로 돌려 둔다
 * (그래야 같은 저장본·같은 시드의 진행이 이 모듈 때문에 달라지지 않는다) */
function famRand(seedStr,fn){
  let h=2166136261;for(const c of String(seedStr)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  let x=(h>>>0)||1;const keep=Math.random;
  Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};
  try{return fn()}finally{Math.random=keep}
}
function ensureMate(){
  if(!S||!(S.partner||S.married))return null;
  if(!S.mate||!S.mate.look){
    const male=!S.male,cn=S.celeb&&S.celeb.n;
    S.mate=famRand((S.name||'')+'|mate|'+S.year,()=>{let nm=cn||pick(male?MATE_NAMES_M:MATE_NAMES_F),t=0;while(!cn&&nm===S.name&&t++<5)nm=pick(male?MATE_NAMES_M:MATE_NAMES_F);return {name:nm,male,look:randomLook(male)}});
  }
  S.partnerName=S.mate.name;
  return S.mate;
}
/* 부모 둘의 모습을 섞는다: 얼굴 생김새는 항목마다 한쪽을 닮고, 피부·머리색·눈색은 한쪽을 따른다 */
function kidLookOf(male){
  const A=S.look||randomLook(S.male),B=(S.mate&&S.mate.look)||randomLook(!S.male),base=randomLook(male),ps=Math.random()<.5?A:B,pk=ps===A?B:A;
  const L=Object.assign({},base);
  for(const k of ['skin','skinN','hair','hairN','eye','eyeN','eyeShape','eyeShapeN'])L[k]=ps[k];
  for(const k of ['faceShape','noseShape','mouthShape','eyeTilt','eyeGap','browShape','ears','brow'])if(ps[k]!==undefined||pk[k]!==undefined)L[k]=(Math.random()<.5?ps:pk)[k]??base[k];
  L.freckles=!!((Math.random()<.5?ps:pk).freckles);L.glasses=false;
  const gs=[A.grade,B.grade].filter(Boolean);L.grade=gs.length&&Math.random()<.6?pick(gs):'B';if(L.grade==='S')L.grade='A';
  return L;
}
function ensureFamilyLooks(){
  try{
    if(!S)return;
    ensureMate();
    for(const k of (S.kidsList||[]))if(k&&!k.look)k.look=famRand((S.name||'')+'|kid|'+k.name+'|'+k.born,()=>kidLookOf(k.male));
  }catch(e){console.warn('family-look',e)}
}
tickStep('family-look',function(){ensureFamilyLooks()});
