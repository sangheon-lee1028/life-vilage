/* ===== 📷 인생 사진 추가: 스탯 칭호 · 달성하기 힘든 순간 · 동아리 (98-life-pics.js 의 lifePic 을 쓴다) =====
 * 한 인생에 한 번씩만 남긴다(S.lpOnce). 사진 파일은 assets/events/<id>_m · _f. */
(function(){
  const age=()=>S.year-2000;
  const once=(key,ico,t,rar)=>{S.lpOnce=S.lpOnce||{};if(S.lpOnce[key])return;S.lpOnce[key]=1;lifePic(ico,t,rar,[{kind:'events',id:key}])};
  /* 스탯 80 이상. 13살부터 높게 타고나는 체력·멘탈 등은 어른(20세)이 된 뒤에만, 학업은 언제든 */
  const STATS=[['grade','📖','전교 1등',0],['health','💪','몸짱',20],['look','✨','비주얼 담당',20],['social','🤝','마당발',20],['mental','🧘','강철 멘탈',20],['happy','😊','세상 다 가진',20],['spec','📝','스펙 괴물',20]];
  const TOP={'축구선수':1,'야구선수':1,'농구선수':1,'수영선수':1,'운동선수':1};
  function check(){
    if(!S||S.dead)return;
    for(const [k,ico,name,from] of STATS){if(age()>=from&&Math.round(CP_KEY[k]?CP_KEY[k].f(S):S[k])>=80)once('title_'+k,ico,'칭호 「'+name+'」',3)}
    if(S.money-(S.debt||0)>=100000)once('richlife','💰','자산 10억 원을 넘겼다',4);
    if(S.celeb&&['dating','married'].includes(S.celeb.stage))once('starcouple','💘','스타와 연애를 시작했다',4);
    if(S.celeb&&S.celeb.stage==='married')once('starwedding','💒','스타 부부가 되었다',5);
    if(S.athSch&&S.athSch.univ)once('athscholar','🏟️','대학 체육 특기자가 되었다',4);
    if(S.model&&S.model.lv>=2)once('runway','👠','패션위크 런웨이에 섰다',4);
    if(S.model&&S.model.lv>=3)once('covermodel','📰','잡지 표지 모델이 되었다',5);
    if(S.spAurSeen>0)once('spaceaurora','🌌','우주에서 오로라를 보았다',5);
    if(S.gang&&S.gang.tier>=6)once('power','🚩','지역의 왕이 되었다',5);
    if(S.job&&TOP[S.job.title]&&typeof rtOf==='function'&&rtOf(S.job.title).lv>=4)once('worldstage','🏅',S.job.title+' 세계 무대의 정상에 섰다',5);
  }
  const _r=hookIn('render');_r.wrap=function(){const v=_r.apply(this,arguments);try{check()}catch(e){}return v};
  /* 동아리: 동아리 이야기에서 성공했을 때 */
  for(const c of CLUBS){const A=APPLY['cb_'+c.id];if(!A)continue;
    for(const o in A){const f=A[o];A[o]=function(){const r=f.apply(this,arguments);try{if(S._lw)once('club_'+c.id,c.ico,c.n+'에서 빛난 순간',3)}catch(e){}return r}}}
})();
