/* ===== 🚀 우주 임무 (인생 마을 전용) =====
 * NASA 연구원이 4단계 우주비행사가 되면 지구에서 잠시 지낸 뒤 우주선(spaceship_ascent)을 타고 올라간다.
 * 우주에 있는 동안에는 우주 장면(정거장·달)만 나오고, 다른 활동 장면과 일반 인생 이벤트 선택창은 나오지 않는다.
 * 가끔 '지구로 복귀할까요?' 선택창이 뜨고, 복귀를 눌러야만 돌아온다(spaceship_return). 5단계로 돌아오면 무사 귀환 축하(space_welcome).
 * 지구에서는 평소처럼 살다가 가끔 '다시 우주로 갈까요?' 선택창이 뜬다. */
(function(){
  const SPACE3=['space_station','space_meal'],SPACE4=['space_station','space_meal','moon_explore','moon_base'];
  const SPACE_ONLY=['space_station','space_meal','moon_explore','moon_base','space_walk','space_ufo'];
  const EARTH=['launch_pad','mission_control'];
  const OKPEND=/^(rt_nasa_|rt_space_)/;
  W3_MAP.rt_space_return={scene:'space_station',pose:'idle'};W3_MAP.rt_space_go={scene:'launch_pad',pose:'idle'};
  W3_MAP.rt_space_aurora={scene:'space_aurora',pose:'idle'};W3_MAP.rt_space_call={scene:'space_call',pose:'idle'};
  const EVSCENE={rt_space_return:'space_station',rt_space_aurora:'space_aurora',rt_space_call:'space_call'};
  const playEv=(k)=>{V.act=k;V.start=performance.now();V.until=V.start+10000};   // 우주 이벤트 장면은 10초
  const play=(key,ms)=>{const k='wk:'+key;if(!W3_MAP[k])W3_MAP[k]={scene:key,pose:slPoseOf(key)};if(/^moon_/.test(key))W3_MOOD[k]='space';V.act=k;V.start=performance.now();V.until=V.start+(ms||7000)};
  const tpsNow=()=>{try{const c=window.__sceneCfg&&window.__sceneCfg();return Math.max(1,(c&&c.tps)||1)}catch(e){return 1}};
  /* 임무 장면은 '장면 하나가 지나가는 동안(여러 달 묶음이면 그 달 수만큼)' 그대로 보여 준다. 시간이 아니라 순서 기준이라 선택창을 오래 보고 있어도 건너뛰지 않는다 */
  const show=(key,ms)=>{S.spShow={key,ms:ms||7000,left:tpsNow()};play(key,ms)};
  const enforce=(allowed)=>{if(!V.act)return;const sc=slSceneOf(V.act);if(allowed.includes(sc))return;const cand=allowed.filter(x=>x!==S.slLastWork);const arr=cand.length?cand:allowed;const pick=arr[Math.floor(Math.random()*arr.length)];S.slLastWork=pick;play(pick)};
  /* ---- 선택창: 지구로 복귀할까요? / 다시 우주로 갈까요? ---- */
  CH.rt_space_return={title:'🌍 지구로 복귀할까요?',grid:3,text:()=>'우주에서 지낸 지도 꽤 됐다. 정거장 창밖으로 푸른 지구가 천천히 돈다. 관제센터에서 교신이 왔다. "복귀 우주선 준비가 끝났습니다. 복귀하시겠습니까, 아니면 임무를 더 이어가시겠습니까?"',opts:[
   {id:'home',label:'🌍 지구로 복귀한다',desc:'우주선을 타고 지구로 돌아가 다시 지구에서 지낸다'},
   {id:'stay',label:'🛰️ 우주에 더 머문다',desc:'임무를 이어간다 · 한동안 복귀 선택은 오지 않는다'}]};
  APPLY.rt_space_return={
   home:()=>{const lv=rtOf('NASA 연구원').lv;S.spaceOn=false;S.spEarth=0;S.spCool=0;S.spReturns=(S.spReturns||0)+1;S.hist.push(`${S.year} 🌊 ${lv>=4?'달 탐사 사령관으로서 ':''}우주선을 타고 지구로 돌아왔다`);S.spQueue=lv>=4?['space_welcome']:[];show('spaceship_return');return '복귀를 결정했다. 우주선에 올라 정거장과 작별했다. 푸른 지구가 점점 커진다.'+(lv>=4?' 돌아가면 많은 사람들이 기다리고 있을 것이다.':'')},
   stay:()=>{S.spCool=6;return '조금 더 우주에 남기로 했다. 동료들과 정거장 창가에 모여 앉아 지구를 바라보았다.'}};
  CH.rt_space_go={title:'🚀 다시 우주로 갈까요?',grid:3,text:()=>'지구에서의 생활도 편안해졌다. 그때 관제센터에서 연락이 왔다. "다음 우주선 발사 일정이 잡혔습니다. 다시 탑승하시겠습니까?"',opts:[
   {id:'go',label:'🚀 다시 우주로 간다',desc:'우주선을 타고 올라간다 · 우주에 있는 동안은 우주 장면만 나온다'},
   {id:'stay',label:'🏡 지구에 남는다',desc:'한동안 지구에서 지낸다 · 다시 선택이 올 수 있다'}]};
  APPLY.rt_space_go={
   go:()=>{S.spaceOn=true;S.spMonths=0;S.spCool=3;S.spAur=0;S.spCall=0;S.hist.push(`${S.year} 🚀 다시 우주선에 올라 우주로 떠났다`);show('spaceship_ascent');return '다시 우주로 가기로 했다. 우주복을 입고 우주선에 올랐다. 카운트다운이 시작된다.'},
   stay:()=>{S.spCool=8;return '이번에는 지구에 남기로 했다. 익숙한 일상이 편안했다.'}};
  /* ---- 우주 체류 중 이벤트 2개 ---- */
  CH.rt_space_aurora={title:'🌌 창밖에 오로라가 펼쳐졌다',grid:3,text:()=>'정거장이 지구의 밤쪽 하늘 위를 지나고 있다. 큐폴라 창밖으로 초록빛과 보랏빛 커튼이 하늘을 가르며 느리게 일렁인다. 발아래로 도시의 불빛이 점점이 흩어져 있다. 동료들이 하나둘 창가로 모여든다. 어떻게 할까?',opts:[
   {id:'photo',label:'📸 이 순간을 사진으로 남긴다',desc:'😊 행복 · 기록'},
   {id:'together',label:'🤝 동료들과 말없이 함께 바라본다',desc:'🤝 인맥 · 교감'},
   {id:'log',label:'📝 관찰 일지에 꼼꼼히 기록한다',desc:'📚 스펙 · 차분함'}]};
  APPLY.rt_space_aurora={
   photo:()=>{playEv('rt_space_aurora');S.spAur=1;S.spAurSeen=(S.spAurSeen||0)+1;applyFx({happy:8,spec:2,money:1500});S.hist.push(`${S.year} 🌌 정거장 창밖에서 오로라를 사진으로 남겼다`);return '장갑을 벗고 카메라를 들었다. 초록빛이 렌즈 가득 번졌고, 사진은 지구에서도 화제가 되었다. (행복 +8, 스펙 +2)'},
   together:()=>{playEv('rt_space_aurora');S.spAur=1;S.spAurSeen=(S.spAurSeen||0)+1;applyFx({happy:10,social:5,mental:4});S.hist.push(`${S.year} 🌌 동료들과 함께 정거장 창가에서 오로라를 바라봤다`);return '아무도 말하지 않았다. 창가에 둥둥 떠서 어깨를 맞대고 한참 하늘을 바라봤다. 그날 밤 우리는 가족 같았다. (행복 +10, 인맥 +5, 멘탈 +4)'},
   log:()=>{playEv('rt_space_aurora');S.spAur=1;S.spAurSeen=(S.spAurSeen||0)+1;applyFx({spec:5,mental:3,happy:4});S.hist.push(`${S.year} 🌌 오로라의 색과 움직임을 관찰 일지에 기록했다`);return '색과 방향, 흔들리는 주기를 하나하나 적었다. 이 기록은 나중에 지구의 연구팀에게 귀한 자료가 되었다. (스펙 +5, 멘탈 +3, 행복 +4)'}};
  CH.rt_space_call={title:'📞 지구에서 영상통화가 왔다',grid:3,text:()=>'통신 상태가 좋아서 지구와 영상통화가 연결됐다. 화면 속에 가족과 친구들이 모여 손을 흔든다. 어린 조카가 화면에 얼굴을 바싹 대고 묻는다. "삼촌(이모), 우주에서 뭐가 제일 신기해?" 무슨 이야기를 해 줄까?',opts:[
   {id:'story',label:'👨‍👩‍👧 우주에서 지낸 이야기를 들려준다',desc:'🤝 인맥 · 따뜻함'},
   {id:'earth',label:'🌍 창밖의 지구를 보여 준다',desc:'😊 행복 · 감동'},
   {id:'gift',label:'🎁 우주 기념품을 약속한다',desc:'😊 행복 · 약간의 지출'}]};
  APPLY.rt_space_call={
   story:()=>{playEv('rt_space_call');S.spCall=1;S.spCallSeen=(S.spCallSeen||0)+1;applyFx({happy:10,social:6,mental:5});S.hist.push(`${S.year} 📞 우주에서 지구의 가족과 영상통화를 했다`);return '무중력에서 밥 먹는 이야기, 하루에 열여섯 번 뜨는 해 이야기를 들려줬다. 가족들이 웃다가 눈가를 훔쳤다. (행복 +10, 인맥 +6, 멘탈 +5)'},
   earth:()=>{playEv('rt_space_call');S.spCall=1;S.spCallSeen=(S.spCallSeen||0)+1;applyFx({happy:12,social:4,mental:3});S.hist.push(`${S.year} 📞 가족에게 정거장 창밖의 지구를 보여 주었다`);return '카메라를 창 쪽으로 돌렸다. 푸른 지구가 화면 가득 찼고, 화면 너머에서 작은 탄성이 터졌다. "우리 집이 저기 있는 거지?" (행복 +12, 인맥 +4, 멘탈 +3)'},
   gift:()=>{playEv('rt_space_call');S.spCall=1;S.spCallSeen=(S.spCallSeen||0)+1;applyFx({happy:9,social:7,money:-500});S.hist.push(`${S.year} 📞 조카에게 우주 기념품을 약속했다`);return '지구로 돌아가면 우주에서 쓰던 작은 배지를 꼭 가져가겠다고 새끼손가락을 걸었다. 화면 속 조카가 폴짝폴짝 뛰었다. (행복 +9, 인맥 +7, 돈 -500)'}};
  DEX.push({id:'space_aurora',cat:'특별한 순간',ico:'🌌',name:'궤도에서 본 오로라',rar:3,hint:'우주에 머무는 동안 정거장 창밖의 오로라를 보기',desc:'정거장 창밖에서 초록빛과 보랏빛 오로라가 일렁이는 모습을 보았다.',test:()=>!!S.spAurSeen});
  DEX.push({id:'space_call',cat:'특별한 순간',ico:'📞',name:'우주에서 건 영상통화',rar:2,hint:'우주에 머무는 동안 지구의 가족과 영상통화하기',desc:'정거장에서 지구의 가족과 영상통화를 했다.',test:()=>!!S.spCallSeen});
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.stage!=='job'||!S.job||S.job.title!=='NASA 연구원')return r;
      const lv=rtOf('NASA 연구원').lv;if(lv<3){S.spaceOn=false;return r}
      /* 우주에 있는 동안, 그리고 발사·귀환 장면이 지나가는 동안에는 일반 이벤트 선택창이 뜨지 않는다 */
      const showing=(S.spShow&&S.spShow.left>0)||(S.spQueue&&S.spQueue.length>0);
      if((S.spaceOn||showing)&&typeof S.pending==='string'&&!OKPEND.test(S.pending))S.pending=null;
      if(S.pending){
        if(S.spaceOn){
          if(/^rt_nasa_(walk|ufo|grip\d)$/.test(S.pending)){V.act=S.pending;V.start=performance.now();V.until=V.start+7000}   // 블랙홀·UFO 이벤트는 그 장면 위에서
          else if(EVSCENE[S.pending])play(EVSCENE[S.pending])
          else if(!OKPEND.test(S.pending))enforce(lv>=4?SPACE4:SPACE3)}
        return r}
      /* 방금 정한 임무 장면(발사·귀환·귀환 축하)은 한 장면 분량 동안 그대로 보여 준다 */
      if(S.spShow&&S.spShow.left>0){S.spShow.left--;play(S.spShow.key,S.spShow.ms);return r}
      S.spShow=null;
      if(S.spQueue&&S.spQueue.length){const key=S.spQueue.shift();show(key);return r}
      S.spCool=Math.max(0,(S.spCool||0)-1);
      if(S.spaceOn){
        S.spMonths=(S.spMonths||0)+1;
        /* 우주에 오래 있으면 가끔 복귀 선택창이 뜬다 */
        {const x=Math.random();
         if(!S.spCool&&S.spMonths>=6&&x<.2){S.pending='rt_space_return';play('space_station');return r}
         if(S.spMonths>=2&&!S.spAur&&x>=.2&&x<.34){S.pending='rt_space_aurora';play('space_aurora');return r}
         if(S.spMonths>=3&&!S.spCall&&x>=.34&&x<.48){S.pending='rt_space_call';play('space_call');return r}}
        enforce(lv>=4?SPACE4:SPACE3);
      }else{
        S.spEarth=(S.spEarth||0)+1;
        if(!S.spLaunched){   // 처음 우주비행사가 되면 잠시 뒤 우주선에 오른다
          S.spWait=(S.spWait||0)+1;
          if(S.spWait>=4){S.spLaunched=true;S.spaceOn=true;S.spMonths=0;S.spCool=3;S.spAur=0;S.spCall=0;S.hist.push(`${S.year} 🚀 우주선에 올라 우주로 떠났다`);show('spaceship_ascent');return r}
        }else if(!S.spCool&&S.spEarth>=6&&Math.random()<.22){S.pending='rt_space_go';play('launch_pad');return r}
        /* 지구에서는 평소처럼 지내되, 우주 장면만 나오지 않게 한다 */
        if(V.act&&SPACE_ONLY.includes(slSceneOf(V.act)))enforce(EARTH);
      }
    }catch(e){console.warn('space-mission',e)}
    return r;
  };
})();
