/* ===== 📚🎮🎨 공부·게임·취미 장소 나누기 (인생 마을 전용) =====
 *  공부: 못사는 집은 도서관·독서실, 잘사는 집은 학원·스터디카페 (보통은 네 곳 모두).
 *        '학원을 다닌다'는 어느 집이든 학원, '집에서 자습'은 못사는 집은 도서관·독서실, 그 밖에는 집 공부방·스터디카페.
 *  게임: PC방 · 거실 게임방 · 방송 부스 · 지하철(모바일)
 *  취미: 미술=화실 · 음악=연습실 · 사진=스튜디오 · 요리=주방 · 글쓰기=작업실
 * 한 장면이 보이는 동안은 같은 장소가 유지된다. (장면이 시작된 시각으로 장소를 고른다) */
const SL_STUDY_ACTS=['study','studykor','studymath','studyeng','studysci','studysoc','studycode','cram','sl_academy','sl_self'];
const SL_STUDY_PLACES={poor:['library','study_room'],rich:['cram_school','study_cafe'],mid:['library','study_room','study_cafe','cram_school']};
const SL_GAME={game:['pcbang','living_game','stream_booth'],gamepc:['pcbang'],gameconsole:['living_game'],gamestream:['stream_booth'],gamemobile:['subway']};
const SL_HOBBY={hobbyart:['work_atelier','idle'],hobbymusic:['practice_room','strum'],hobbyphoto:['work_photo','idle'],hobbycook:['work_kitchen','idle'],hobbywrite:['work_writer','study']};
const slPickBy=(list)=>list[Math.abs(Math.floor((V&&V.start)||0))%list.length];
(function(){
  hookAround('world3dTarget','study-places',_wt=>function(sc){
    const t=_wt.apply(this,arguments);
    try{
      if(!t||!S)return t;
      if(SL_STUDY_ACTS.includes(sc)){
        let pool=SL_STUDY_PLACES[S.family]||SL_STUDY_PLACES.mid;
        if(sc==='sl_academy'||sc==='cram')pool=['cram_school'];
        else if(sc==='sl_self')pool=S.family==='poor'?['library','study_room']:['home_study','study_cafe'];
        return {...t,scene:slPickBy(pool),pose:'study'};
      }
      if(sc==='groupstudy'){   // 친구랑 공부: 누를 때마다 다른 곳(스터디카페·도서관·독서실·학원, 대학생은 스터디 모임방도)을 돈다
        const pool=S.stage==='univ'?['library','study_cafe','studygroup','study_room']:['study_cafe','library','study_room','cram_school'],st=Math.floor((V&&V.start)||0);
        if(window.__gsS!==st){window.__gsS=st;window.__gsI=(window.__gsI==null?Math.abs(st)%pool.length:window.__gsI+1)}
        return {...t,scene:pool[window.__gsI%pool.length],pose:'study'};
      }
      if(SL_GAME[sc])return {...t,scene:slPickBy(SL_GAME[sc]),pose:'game'};
      if(sc==='hobby'){const k=Object.keys(SL_HOBBY);const h=SL_HOBBY[slPickBy(k)];return {...t,scene:h[0],pose:h[1]}}
      if(SL_HOBBY[sc])return {...t,scene:SL_HOBBY[sc][0],pose:SL_HOBBY[sc][1]};
    }catch(e){console.warn('study-places',e)}
    return t;
  });
})();
