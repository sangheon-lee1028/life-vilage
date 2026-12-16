/* ===== 🗓️ 학교 행사 정리 (인생 마을 전용) =====
 * 학교 축제·체육대회는 중학교·고등학교·대학교에서 딱 한 번씩만 나온다. (예전에는 중·고 6년 동안 매년 나왔다)
 * 추석(친척 모임)은 중학교·고등학교에서만 나오고 대학생 때는 나오지 않는다. */
CH.cl_festival_u={title:'🎪 대학 축제(대동제)',text:()=>'캠퍼스에 천막 주점과 무대가 들어섰다. 올해 대동제는 어떻게 즐길까?',opts:CH.cl_festival.opts.map(o=>({...o}))};
CH.cl_festival_u.opts[0].label='🍢 과·동아리 주점을 운영한다';CH.cl_festival_u.opts[2].label='🎡 친구들과 주점을 돌며 논다';CH.cl_festival_u.opts[3].label='🏠 일찍 자취방으로 돌아간다';
APPLY.cl_festival_u=APPLY.cl_festival;
CH.cl_sports_u={title:'🏃 단과대 체육대회',text:()=>'단과대 체육대회 날. 잔디 운동장에 과 점퍼들이 모였다. 어떻게 보낼까?',opts:CH.cl_sports.opts.map(o=>({...o}))};
CH.cl_sports_u.opts[0].label='🏃 과 대표 이어달리기로 뛴다';CH.cl_sports_u.opts[1].label='⚽ 과 대항 축구·피구에 나간다';CH.cl_sports_u.opts[3].label='🧃 그늘에서 동기와 구경한다';
APPLY.cl_sports_u=APPLY.cl_sports;
(function(){
  hookAround('calendarMoment','calendar-trim',_cm=>function(a,L){
    if(!S||S.pending||S.over||!S.name)return _cm.apply(this,arguments);
    const f=(S.cal=S.cal||{}),st=S.stage,y=S.year;f.done=f.done||{};
    const mn=monthNo();
    if(st==='middle'||st==='high'){
      if(f.done['sp'+st])f.sp=y;      // 이미 한 번 했으면 올해는 건너뛴다
      if(f.done['fe'+st])f.fe=y;
    }else if(st==='univ'){
      f['chuniv']=1;                   // 대학생 추석 없음
      if(S.stageT>=4&&mn===5&&!f.done.feuniv){
        f.done.feuniv=1;
        /* 대동제 무대: 아이돌·래퍼·가수 중 한 팀이 무작위로 올라와 공연한다 (선택창 없이 장면으로 보여 준다) */
        const ACTS=[['gcc_idol','💖','아이돌','NOVA-9','칼군무와 응원 구호가 운동장을 가득 채웠다. 응원봉 대신 휴대폰 불빛이 물결쳤다.'],
                    ['gcc_rap','🎤','래퍼','블랙박스 크루','붐뱁 비트가 쿵 울리자 잔디밭 전체가 두 팔을 흔들었다. 마지막 벌스에서 함성이 터졌다.'],
                    ['gcc_singer','🎵','가수','소담','잔잔한 발라드가 흐르자 학과 점퍼를 입은 학생들이 어깨동무를 하고 따라 불렀다.']];
        const a2=ACTS[Math.floor(Math.random()*ACTS.length)];
        playD(a2[0]);applyFx({happy:6,social:2,mental:1});
        S.hist.push(`${S.year} 🎪 대동제에서 ${a2[2]} ${a2[3]}의 공연을 봤다`);
        L(`🎪 대동제 밤, 초청 ${a2[2]} <${a2[3]}>이(가) 무대에 올랐다. ${a2[4]} (행복 +6, 인맥 +2, 멘탈 +1)`,'big');
        return;
      }
      if(S.stageT>=4&&mn===10&&!f.done.spuniv){f.done.spuniv=1;S.pending='cl_sports_u';L('🏃 오늘은 단과대 체육대회 날이다.','big');return}
    }
    const r=_cm.apply(this,arguments);
    if(S.pending==='cl_sports')f.done['sp'+st]=1;
    if(S.pending==='cl_festival')f.done['fe'+st]=1;
    return r;
  });
})();
