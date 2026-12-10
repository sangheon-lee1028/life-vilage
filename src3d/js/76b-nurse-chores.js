/* ===== 🩺 간호사 병동 잡일 (인생 마을 전용) =====
 * 간호사로 일하는 동안 가끔 병동 회진·수액·잡일 이벤트가 열린다. 환자 상태 보기, 수액 갈아 주기, 끝없는 잡일을 선택으로 풀어 간다. */
W3_MAP.nu_ward={scene:'ward_round',pose:'idle'};
W3_MAP.nu_station={scene:'nurse_station',pose:'idle'};
const NU_EV=[
 {id:'sl_nu_vital',map:'nu_ward',title:'🩺 병동 회진: 환자 상태 보기',
  text:'오전 회진 시간. 병실 네 곳을 돌며 환자들의 체온, 혈압, 맥박, 산소포화도를 재고 차트에 적는다. 3호실 할머니의 혈압이 어제보다 높다.',
  opts:[
   {id:'a',label:'📋 수치를 꼼꼼히 재 두 번 확인하고 기록한다',desc:'정확함 · 스펙 ↑'},
   {id:'b',label:'💬 환자에게 어디가 불편한지 말을 걸며 살핀다',desc:'환자의 신뢰 · 인맥 ↑ · 행복 ↑'},
   {id:'c',label:'📣 이상 수치를 바로 담당 의사에게 보고한다',desc:'빠른 대응 · 멘탈 ↑ · 스펙 ↑'}],
  res:{a:['혈압을 두 번 재 보니 정말 높았다. 기록을 근거로 약 조정이 빨라졌다.',{spec:4,mental:1}],
       b:['"어제 밤새 머리가 아팠어요"라는 한마디를 들었다. 그 말이 진단의 단서가 됐다.',{social:3,happy:4}],
       c:['보고하고 10분 만에 의사가 왔다. "잘 잡았다"는 말을 들었다.',{mental:3,spec:3}]}},
 {id:'sl_nu_iv',map:'nu_ward',title:'💧 수액 걸기',
  text:'수액 시간이다. 처방과 환자 이름을 대조해 수액 팩을 걸고 속도를 맞춘다. 한 방울 한 방울이 떨어지는 속도가 곧 안전이다. 겁먹은 어린 환자가 팔을 움츠린다.',
  opts:[
   {id:'a',label:'🔍 이름·약·용량을 세 번 대조하고 수액 속도를 맞춘다',desc:'안전 최우선 · 스펙 ↑'},
   {id:'b',label:'🧸 이야기를 들려주며 겁먹은 환자를 안심시킨다',desc:'따뜻함 · 행복 ↑ · 인맥 ↑'},
   {id:'c',label:'⏱️ 침착하게 한 번에 혈관을 잡는다',desc:'숙련 · 멘탈 ↑'}],
  res:{a:['대조 중에 처방 용량이 한 칸 다른 것을 발견했다. 사고를 막았다.',{spec:5,mental:1}],
       b:['"선생님 덕분에 안 아팠어요" 아이가 웃었다. 보호자가 감사 인사를 했다.',{happy:5,social:3}],
       c:['한 번에 성공했다. 선배가 엄지를 들어 보였다.',{mental:4,health:1}]}},
 {id:'sl_nu_chore',map:'nu_station',title:'🧺 끝없는 잡일',
  text:'스테이션에 호출 램프가 동시에 세 개 켜졌다. 침대 시트 교체, 약 카트 채우기, 환자 이송, 차트 기록, 보호자 문의 전화까지 쌓였다. 점심은 서서 먹은 지 오래다.',
  opts:[
   {id:'a',label:'📝 우선순위를 정해 하나씩 처리한다',desc:'체계적 · 스펙 ↑ · 멘탈 ↑'},
   {id:'b',label:'🤝 동료와 나눠 맡으며 같이 해낸다',desc:'팀워크 · 인맥 ↑ · 행복 ↑'},
   {id:'c',label:'🏃 몸이 부서져라 뛰어다니며 다 해낸다',desc:'체력 소모 · 스펙 ↑ · 체력 ↓'}],
  res:{a:['급한 것부터 처리하니 정리가 됐다. 호출이 하나씩 꺼졌다.',{spec:3,mental:3}],
       b:['동료가 "내가 약 카트 할게"라며 손을 보탰다. 둘이 하니 절반이었다.',{social:4,happy:4}],
       c:['다 해냈지만 퇴근길에 다리가 풀렸다. 그래도 뿌듯했다.',{spec:4,health:-2,happy:2}]}}
];
for(const e of NU_EV){
  CH[e.id]={title:e.title,grid:1,text:()=>e.text,opts:()=>e.opts};
  EVK[e.id]=[null,null,null,e.map];
  APPLY[e.id]={};
  for(const k of Object.keys(e.res)){const [msg,fx]=e.res[k];APPLY[e.id][k]=()=>{S.nuChore=(S.nuChore||0)+1;S.hist.push(`${S.year} 🩺 ${e.title.replace(/^\S+\s/,'')}`);applyFx(fx);return msg}}
}
DEX.push({id:'sl_nu_chore',cat:'직업',ico:'🩺',name:'병동의 하루',rar:1,hint:'간호사로 병동 회진·수액·잡일 겪기',desc:'환자의 숨소리와 수액 방울 소리로 하루가 지나갔다.',test:()=>!!(S&&S.nuChore)});
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.pending||S.stage!=='job'||!S.job||S.job.title!=='간호사')return r;
      if(S.nuCool>0){S.nuCool--;return r}
      if((S.nuN||0)>=9)return r;
      if(Math.random()<.22){S.pending=NU_EV[Math.floor(Math.random()*NU_EV.length)].id;S.nuCool=2;S.nuN=(S.nuN||0)+1}
    }catch(e){console.warn('nurse-chores',e)}
    return r;
  };
})();
