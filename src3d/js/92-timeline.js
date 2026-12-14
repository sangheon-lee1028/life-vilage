/* ===== ⏳ 13~30세 타임라인 (인생 마을 전용) =====
 *  13세 초등학교 6학년(첫 해) → 14~16 중학교 → 17~19 고등학교 → 20~22 대학교(4학년부터 일) · 남자는 21살에 군대 1년 → 30세에 인생이 끝난다.
 *  (군 재능은 20살에 먼저 입대하고 대학은 그 뒤에 다닌다. 군복무는 모두 1년이다.) */
END_YEAR=2030;AGE_CAP=30;LIFE_YEARS=17;MIDDLE_LEN=16;UNIV_LEN=12;ARMY_YEAR=2021;ARMY_SEASONS=4;
/* 첫 해(13세)는 초등학교 6학년 */
(function(){const _l0=label0;label0=function(){if(S&&S.stage==='middle'&&S.year===2013)return '초등학교 6학년';return _l0.apply(this,arguments)}})();
(function(){
  const _nl=hookIn('newLife');_nl.wrap=function(){
    _nl.apply(this,arguments);
    try{
      S.hist[0]=S.hist[0].replace('중학교 입학','초등학교 6학년');
      if(S.speech)S.speech=S.speech.replace('(교복이 크다…)','(곧 중학생이 된다…)').replace(/어디선가[^.]*.?/,'');
      save();render();
    }catch(e){}
  };
  const _cs=hookIn('clubStep');_cs.wrap=function(a,L){
    _cs.apply(this,arguments);
    try{if(S.stage==='middle'&&S.year===2014&&!S.mid14){S.mid14=1;S.hist.push('2014 중학교 입학');L('🏫 교복을 입고 중학교에 입학했다. 새 교실, 새 친구들. 14살의 시작이다.','big')}}catch(e){}
  };
})();
/* 군복무는 모두 1년(4계절). 선택창과 결과 글에 남은 옛 기간 안내도 1년으로 바꾼다 */
const armyText=t=>String(t).replace(/조금 더 길지만 |복무가 길어지지만 /g,'').replace('환경은 좋지만 조금 더 길다','환경이 좋은 편이다').replace(/복무가 길어지지만/g,'').replace(/\d+계절( 복무)?/g,'1년$1');
if(Array.isArray(CH.army.opts))for(const o of CH.army.opts)o.desc=armyText(o.desc);
for(const k of Object.keys(APPLY.army||{})){const f=APPLY.army[k];if(typeof f!=='function')continue;APPLY.army[k]=function(){const m=f.apply(this,arguments);S.armyLeft=ARMY_SEASONS;return typeof m==='string'?armyText(m):m}}
