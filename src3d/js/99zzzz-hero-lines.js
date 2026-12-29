/* 💬 장면마다 주인공 한마디. (…) 는 속생각, 괄호가 없으면 입 밖으로 낸 말.
 * 대사 글은 tools/hero/lines/*.txt 에 적고, tools/make_hero_lines.py 가 99zzzz-hero-data.js 로 만든다.
 *  - 사건: 이번 달에 일어난 사건 글에 맞는 대사(HERO_EV). 그 사건의 장면이 보일 때 먼저 말한다.
 *  - 그 밖: 지금 보이는 배경 장면의 대사(HERO_SC). 같은 장면에 다시 오면 다음 줄을 말한다.
 * 신이 내린 명령에 대한 대답(S.speech)은 다음 장면으로 바뀔 때까지 그대로 둔다. */
const heroNorm=(t,josa='')=>{let s=String(t).replace(/\([^()]*\)/g,'');
  const names=[S&&S.name,S&&S.partnerName,S&&S.pet&&S.pet.name,...((S&&S.kidsList)||[]).map(k=>k&&k.name)].filter(Boolean);
  for(const n of names){if(josa)s=s.split(n+josa).join('');s=s.split(n).join('')}
  return s.replace(/[^가-힣A-Za-z]/g,'')};
/* 이름 뒤에 붙은 조사가 남아도 맞도록, 사건 글 끝부분(24자)으로 찾는다 */
/* 사건 글에는 이름 뒤 조사(이·을·에게)가 붙어 있어, 그대로와 조사까지 뺀 것 둘 다 찾아본다 */
function heroEvLine(text){
  for(const j of['','이','을','은','의','에게']){const h=heroFind(heroNorm(text,j));if(h)return h}
  return null;
}
function heroFind(k){
  if(k.length<6)return null;
  const hit=HERO_EV[k.slice(-24)];if(hit)return hit;
  for(let i=1;i<=4&&k.length-i>=8;i++){const h=HERO_EV[k.slice(i).slice(-24)];if(h)return h}   // 짧은 글은 이름 뒤 조사(이·에게)가 앞에 남는다
  if(k.length<10)return null;
  const tail=k.slice(-14);
  if(!heroFind.t){heroFind.t={};for(const key in HERO_EV)heroFind.t[key.slice(-14)]=HERO_EV[key]}
  return heroFind.t[tail]||null;
}
/* "어린 대사 / 어른 대사" 처럼 나이에 따라 나뉜 것은 [아이·학생, 어른] 두 묶음 */
const heroPick=(e,adult)=>Array.isArray(e[0])?e[adult?1:0]:e;
const HERO={s:null,turn:null,fresh:false,queue:[],scene:'',seen:{},base:null};
function heroSay(line){
  if(!line||!S)return;S.speech=line;
  const b=typeof $==='function'&&$('bubble');if(b)b.innerHTML=`<b>${S.name}</b>: ${line}`;
}
/* 사건마다 따로 만든 장면 이름(EVV)은 바탕 장면의 대사를 쓴다 */
function heroBase(key){
  if(typeof EVV==='undefined')return key;
  if(!HERO.base||HERO.base.n!==EVV.length){HERO.base={n:EVV.length,m:new Map(EVV.map(v=>[v.key,v.base]))}}
  return HERO.base.m.get(key)||key;
}
/* 집·마을은 여러 행동이 함께 쓰는 화면이라, 하고 있는 행동(act_…)과 분위기(_dim)에 맞는 대사를 고른다 */
function heroSpot(key,sc,t){
  const home=key==='home'||/^home_(newly|goshiwon|share|oneroom|jeonse)$/.test(key);
  if(!home&&key!=='village')return key;
  if(HERO_SC['act_'+sc])return 'act_'+sc;
  if(t.pose==='sad'||(S.crisis>0||S.dep>0)||t.mood==='dim')return home?'home_dim':'village_dim';
  return key;
}
/* 지금 장면에서 말할 사건 대사: 그 장면의 사건 → 장면이 없는 사건 → 장면이 나오지 않을 사건 순서 */
/* 입 밖으로 낸 말은 누구에게 하는 말이라, 그 사건의 장면이 아니면 집·마을·병원에서만 한다(체육대회에서 "많이 아파?" 방지). 속생각은 어디서나 */
const HERO_ANY=/^(home|village$|hospital|ill_)/;
function heroTake(sc,scene){
  const ok=x=>String(x.line).startsWith('(')||HERO_ANY.test(scene);
  const q=HERO.queue;if(!q.length)return null;
  const act=V.act&&performance.now()<V.until?V.act:null,later=V.queue||[];
  let i=q.findIndex(x=>x.sc&&(x.sc===act||x.sc===sc));
  if(i<0)i=q.findIndex(x=>!x.sc&&ok(x));
  if(i<0)i=q.findIndex(x=>!later.includes(x.sc)&&ok(x));
  return i<0?null:q.splice(i,1)[0].line;
}
function heroStep(sc){
  if(!S||S.over)return;
  const t=typeof world3dTarget==='function'?world3dTarget(sc):null;if(!t)return;
  const key=heroBase(t.scene),turn=S.log&&S.log[0],mark=key+'|'+sc;
  if(S!==HERO.s){          // 새 게임·불러오기: 지금 말풍선(자기소개)은 그대로 둔다
    HERO.s=S;HERO.turn=turn;HERO.queue=[];HERO.seen={};HERO.fresh=false;
    HERO.scene=turn&&turn.l&&turn.l.length?'':mark;
  }else if(turn!==HERO.turn){   // 달이 바뀌면 장면이 같아도 새로 말한다
    HERO.turn=turn;HERO.fresh=true;HERO.queue=[];
    for(const l of(turn&&turn.l)||[]){const line=heroEvLine(l.t);if(line)HERO.queue.push({line,sc:l.sc})}
  }
  if(!HERO.fresh&&mark===HERO.scene)return;
  HERO.fresh=false;HERO.scene=mark;
  const ev=heroTake(sc,key);if(ev){heroSay(ev);return}
  const k=heroSpot(key,sc,t),e=HERO_SC[k];if(!e)return;
  const lines=heroPick(e,typeof age==='function'&&age()>=20),n=HERO.seen[k]||0;
  HERO.seen[k]=n+1;heroSay(lines[n%lines.length]);
}
(function(){
  hookPost('world3dSync','hero-lines',function(sc){try{heroStep(sc)}catch(e){console.warn('hero-line',e)}});
})();
