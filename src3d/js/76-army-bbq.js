/* ===== 🍖 부대 고기 파티 (인생 마을 전용) =====
 * 병사로 복무하는 동안(군 1년)과 부사관·장교·특수부대 간부로 일하는 동안, 가끔 부대원들끼리 막사 앞에서 고기 파티를 연다.
 * 선택창으로 불판을 맡을지, 먹으며 수다를 떨지, 후임·동기를 챙길지 고른다. */
W3_MAP.bbq={scene:'army_bbq',pose:'idle'};
CH.sl_bbq={title:'🍖 부대 고기 파티',grid:1,
 text:s=>s.stage==='army'?'토요일 오후, 중대 막사 앞마당에 불판이 놓였다. 오늘은 전 부대원이 모여 고기를 구워 먹는 날이다. 연기가 피어오르고 군가 대신 웃음소리가 들린다. 나는 어디에 설까?':'분기 단결 행사로 부대원들과 막사 앞에서 고기 파티를 열었다. 훈련 때와는 다른 얼굴로 서로를 마주하는 날이다. 나는 어떻게 보낼까?',
 opts:s=>[
  {id:'grill',label:'🔥 불판을 맡아 고기를 굽는다',desc:'땀은 나도 모두가 좋아해요 · 인맥 ↑ · 행복 ↑'},
  {id:'eat',label:'🍖 맛있게 먹으며 수다를 떤다',desc:'오랜만의 여유 · 행복 ↑ · 체력 ↑'},
  {id:'care',label:'🥬 후임·부하들 쌈을 싸 주며 챙긴다',desc:'마음을 얻어요 · 멘탈 ↑ · 인맥 ↑'}]};
EVK.sl_bbq=[null,null,null,'bbq'];
APPLY.sl_bbq={
 grill:()=>{S.slBbq=(S.slBbq||0)+1;S.hist.push(`${S.year} 🍖 부대 고기 파티에서 불판을 맡았다`);applyFx({social:4,happy:6,health:1});return '🔥 불판 앞에서 연기를 맞으며 삼겹살을 뒤집었다. 땀범벅이 됐지만 "맛있습니다!"라는 소리에 웃음이 났다. (인맥 +4, 행복 +6, 체력 +1)'},
 eat:()=>{S.slBbq=(S.slBbq||0)+1;S.hist.push(`${S.year} 🍖 부대 고기 파티를 즐겼다`);applyFx({happy:8,health:2,social:2});return '🍖 상추에 고기와 쌈장을 얹어 한입 가득 먹었다. 훈련 이야기, 고향 이야기를 하다 보니 해가 졌다. (행복 +8, 체력 +2, 인맥 +2)'},
 care:()=>{S.slBbq=(S.slBbq||0)+1;S.hist.push(`${S.year} 🍖 부대 고기 파티에서 후임들을 챙겼다`);applyFx({mental:3,social:5,happy:4});return '🥬 쌈을 크게 싸 후임 입에 넣어 주었다. 어색해하던 신병이 처음으로 활짝 웃었다. (멘탈 +3, 인맥 +5, 행복 +4)'}
};
DEX.push({id:'sl_bbq',cat:'군',ico:'🍖',name:'부대 고기 파티',rar:2,hint:'부대원들과 막사 앞에서 고기 굽기',desc:'연기 속에서 웃음소리가 오가던 날, 훈련보다 오래 기억에 남았다.',test:()=>!!(S&&S.slBbq)});
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.pending)return r;
      const staff=S.stage==='job'&&S.job&&['부사관','장교','특수부대','전투기 조종사'].includes(S.job.title);
      if(S.stage!=='army'&&!staff)return r;
      if(S.slBbqCool>0){S.slBbqCool--;return r}
      const max=S.stage==='army'?1:3;
      if((S.slBbqN||0)>=(S.stage==='army'?1:3)&&S.stage!=='army')return r;
      if(S.stage==='army'){if(S.slBbqArmy)return r}
      const p=S.stage==='army'?.22:.12;
      if(Math.random()<p){S.pending='sl_bbq';S.slBbqCool=S.stage==='army'?99:14;if(S.stage==='army')S.slBbqArmy=1;else S.slBbqN=(S.slBbqN||0)+1}
    }catch(e){console.warn('army-bbq',e)}
    return r;
  };
})();
