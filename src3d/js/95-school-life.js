/* ===== 🏫 학창 시절 구조 (인생 마을 전용) =====
 * 중·고등학교 시절의 달마다 하는 일이 집안·운동 성향에 따라 달라진다.
 *  · 알바 / 친구와 놀기 : 잘사는 집 10:90 · 적당한 집 50:50 · 못사는 집 90:10
 *  · 공부             : 학원 / 집 자습 = 잘사는 집 80:20 · 적당한 집 50:50 · 못사는 집 20:80 (학원은 학업이 크게, 자습은 조금 오른다)
 *  · 운동             : 좋아하는 아이는 자주, 귀찮아하는 아이는 가끔만 끼어든다
 *  · 동아리           : 누구나 아무 동아리나 들 수 있고, 재능 분야와 맞는 동아리는 스펙이 더 오른다 */
const SL_FAM={rich:{work:.1,academy:.8},mid:{work:.5,academy:.5},poor:{work:.9,academy:.2}};
const slFam=()=>SL_FAM[S.family]||SL_FAM.mid;
const slSchool=()=>['middle','high'].includes(S.stage);
/* 달마다 하는 일 */
(function(){
  hookAround('freeChoice','school-life',_fc=>function(){
    if(!slSchool()||S.delinqRoute||!S.talent)return _fc.apply(this,arguments);
    const f=slFam(),opts=[],add=(a,w)=>{if(w>0&&!invalid(a))opts.push([a,w])};
    const ag=Math.max(13,S.year-2000);
    /* 중학교는 놀고, 고등학교는 공부한다 (단계별 가중치) */
    const mid=S.stage==='middle';
    add('study',mid?(hasT('diligent')?4.5:3):(hasT('diligent')?8:6.5));
    add('hangout',mid?5:2.5*(1-f.work));add('parttime',mid?0:3.5*f.work);
    add('exercise',S.sportLike?2.8:.5);
    add('rest',(S.mental<40||S.health<40)?6:1.2);
    add('game',hasT('lazy')||hasT('shy')?2:(mid?2.5:.9));
    if(ag>=15&&!S.partner)add('date',mid?.7:1);
    add('hobby',1);
    if(mid){add('amuse',1.6);add('pool',1.1);add('travel',.5)}
    if(S.pet)add('pet',2);
    const tot=opts.reduce((s,o)=>s+o[1],0);let r=Math.random()*tot;
    for(const [a,w] of opts){if((r-=w)<=0)return a}
    return 'rest';
  });
})();
/* 공부: 학원 / 집 자습 */
(function(){
  hookAround('pickDetailOpt','school-life-2',_pd=>function(a){
    if(a==='study'&&slSchool()&&S.talent&&!S.nextDetail){
      S.lastDetailId=null;
      const academy=Math.random()<slFam().academy;
      return academy
        ?{id:'sl_academy',act:false,sc:'cram',text:(n,s)=>bagPick('s_academy',[`${n}은(는) 방과 후 학원에서 늦게까지 문제를 풀었다. 선생님이 짚어 준 부분이 시험에 딱 나왔다.`,`${n}은(는) 학원 모의고사에서 처음으로 앞자리 점수를 받았다.`,`${n}은(는) 학원 쉬는 시간에 삼각김밥을 먹으며 단어를 외웠다.`,`${n}은(는) 학원 선생님께 남아서 질문하다 막차를 탈 뻔했다.`,`${n}은(는) 학원 숙제를 끝내느라 눈이 뻑뻑해졌다.`,`${n}은(는) 학원에서 어려운 유형 하나를 완전히 이해했다.`])+` (학업 +5, 멘탈 -1${s.family==='rich'?'':', -8만원'})`,fx:{grade:5,mental:-1,money:S.family==='rich'?0:-8}}
        :{id:'sl_self',act:false,sc:'study',text:(n,s)=>bagPick('s_self',[`${n}은(는) 집 책상에서 혼자 교재를 풀었다. 모르는 문제에서 한참 막혔지만 끝까지 붙들었다.`,`${n}은(는) 책상에 스탠드를 켜고 조용히 한 단원을 끝냈다.`,`${n}은(는) 인터넷 강의를 두 번 돌려 보고 겨우 알아들었다.`,`${n}은(는) 계획표를 새로 짜고 첫 칸에 동그라미를 쳤다.`,`${n}은(는) 공부하다 책상 정리를 시작할 뻔했지만 참았다.`,`${n}은(는) 틀린 문제를 다시 풀어 이번엔 맞혔다.`])+` (학업 +2, 멘탈 +1)`,fx:{grade:2,mental:1}};
    }
    return _pd.apply(this,arguments);
  });
})();
/* 동아리: 재능 분야와 맞으면 스펙이 더 오른다 */
const SL_CLUB_FIELD={band:['music','star'],science:['sci','it','med'],volunteer:['med','edu','law'],book:['art','edu','law'],cook:['cook'],film:['art','star','media'],theater:['star'],sports:['sport','army'],art:['art'],coding:['it'],debate:['law','fin'],animal:['med','sci','trip','care']};
const slClubFit=id=>!!(S&&S.talent&&(SL_CLUB_FIELD[id]||[]).includes(S.talent));
(function(){
  hookPost('clubStep','school-life-3',function(a,L){
    try{
      const mine=[S.club,S.club2].filter(Boolean);
      for(const id of mine){
        if(!slClubFit(id))continue;
        S.slClubDone=S.slClubDone||{};
        if(!S.slClubDone[id]){S.slClubDone[id]=1;const c=(typeof CLUBMAP!=='undefined'&&CLUBMAP[id])||{ico:'🌟',n:'동아리'};applyFx({spec:3});L(`🌟 ${c.ico} ${c.n}은(는) 타고난 재능과 잘 맞았다. 같은 시간을 해도 훨씬 빨리 배웠다. (스펙 +3)`,'big')}
        else if(Math.random()<.3)applyFx({spec:1});
      }
    }catch(e){}
  });
})();
