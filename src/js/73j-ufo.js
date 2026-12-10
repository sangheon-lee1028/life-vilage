/* ===== 🛸 우주비행사 루트 특별 이벤트: 선외 활동 중 블랙홀의 위협 → 정체불명의 비행체(UFO)가 나타나 도와준다 =====
 * 우주비행사(정거장) 단계 이상에서 평생 한 번 일어난다. 블랙홀에 빨려 갈 위기에서 '꽉 잡는다 / 놓는다'를 세 번 고른다.
 * 놓으면 우주 미아가 되어 이야기가 끝나고(되돌리기 가능), 끝까지 꽉 잡으면 정체불명의 비행체(UFO)가 나타나 구해 준다. */
for(const [k,sc,po] of [['rt_nasa_walk','space_walk','idle'],['rt_nasa_ufo','space_ufo','wave']])W3_MAP[k]={scene:sc,pose:po};
/* 선외 활동·UFO 장면은 7초씩 보여 준다(장면 자체는 계속 도는 연출이라 길게 늘리지는 않는다) */
const playS7=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+7000};
const playS10=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+10000};   // UFO 구조 연출은 10초
W3_MOOD.rt_nasa_walk='space';W3_MOOD.rt_nasa_ufo='space';
CH.rt_nasa_walk={title:'🛰️ 선외 활동: 정거장 외부 정비',grid:3,text:()=>'우주복을 입고 정거장 바깥에서 태양광 패널 교체 작업을 하던 중이었다. 교신 상태가 갑자기 잡음으로 가득 찼다. 지구 반대편 하늘에서 별빛이 휘어지더니, 검은 구체가 나타나 주위의 먼지와 파편을 빨아들이기 시작한다. 블랙홀이다. 안전줄이 팽팽하게 당겨진다. 어떻게 할까?',opts:[
 {id:'rope',label:'🧗 안전줄을 단단히 붙잡고 해치로 이동한다',desc:'💪 체력 · 버티는 힘'},
 {id:'ctrl',label:'📡 관제센터와 교신해 비상 절차를 따른다',desc:'📚 스펙 · 절차 숙지'},
 {id:'calm',label:'🧘 팔다리를 모으고 침착하게 버틴다',desc:'🧘 멘탈 · 평정심'}]};
APPLY.rt_nasa_walk={
 rope:()=>{playS7('rt_nasa_walk');applyFx({health:-2,mental:-3});S.pending='rt_nasa_grip1';return '손바닥이 아플 만큼 안전줄을 움켜쥐고 한 칸씩 해치로 나아갔다. 그러나 끌어당기는 힘이 점점 세졌고, 정거장이 조금씩 흔들렸다. 갑자기 안전줄 고리가 "딸깍" 풀렸다. (체력 -2, 멘탈 -3)'},
 ctrl:()=>{playS7('rt_nasa_walk');applyFx({spec:2,mental:-3});S.pending='rt_nasa_grip1';return '관제센터의 목소리가 잡음 사이로 간신히 들렸다. "지금 즉시 선내 복귀 절차를…" 하지만 끌어당기는 힘은 절차보다 빨랐다. 안전줄 고리가 "딸깍" 풀렸다. (스펙 +2, 멘탈 -3)'},
 calm:()=>{playS7('rt_nasa_walk');applyFx({mental:2});S.pending='rt_nasa_grip1';return '호흡을 가다듬고 몸을 최대한 작게 웅크렸다. 헬멧 안에서 심장 소리만 들렸다. 눈앞의 별들이 빨려 가는 가운데, 안전줄 고리가 "딸깍" 풀렸다. (멘탈 +2)'}};
CH.rt_nasa_ufo={title:'🛸 하늘에서 내려온 빛',grid:3,text:()=>'칠흑 같은 우주 한쪽에서 거대한 은빛 원반이 소리 없이 나타났다. 가장자리마다 푸른 불빛이 천천히 돌고, 아래로 청록색 빛줄기가 내려와 정거장과 나를 감싼다. 블랙홀의 끌어당김이 거짓말처럼 약해진다. 관제센터는 말이 없고, 동료는 헬멧 속에서 숨을 멈추고 있다. 어떻게 반응할까?',opts:[
 {id:'hand',label:'🖐️ 천천히 손을 뻗어 인사한다',desc:'🤝 인맥 · 교감'},
 {id:'signal',label:'📡 감사의 신호를 보낸다',desc:'📚 스펙 · 침착한 대응'},
 {id:'watch',label:'🧘 움직이지 않고 조용히 지켜본다',desc:'🧘 멘탈 · 담담한 태도'}]};
function ufoEnd(msg,fx){playS10('rt_nasa_ufo');S.alienHelp=S.year;applyFx(fx);S.hist.push(`${S.year} 🛸 선외 활동 중 블랙홀 앞에서 정체불명의 비행체에게 구조됐다`);return msg+` 정거장 해치로 돌아오자 동료들이 헬멧을 맞대고 한참 울었다. 관제센터는 이 일을 기밀로 분류했다. 그날 밤, 정거장 창밖의 별 하나가 두 번 깜박였다.`}
APPLY.rt_nasa_ufo={
 hand:()=>ufoEnd('손을 뻗자 빛줄기가 장갑 끝을 따뜻하게 감쌌다. 말은 없었지만 마음속으로 "괜찮아"라는 소리가 들렸다. 원반은 정거장을 안전한 방향으로 부드럽게 밀어낸 뒤, 블랙홀의 가장자리를 접듯이 닫았다. 🛸',{happy:20,social:6,mental:6,spec:3,money:2000}),
 signal:()=>ufoEnd('손전등으로 세 번 깜박여 감사의 신호를 보냈다. 원반이 같은 박자로 세 번 불빛을 깜박였다. 이윽고 빛줄기가 해치까지 길을 열어 주었고, 블랙홀은 스스로 구겨지듯 사라졌다. 🛸',{happy:18,spec:6,mental:5,money:2500}),
 watch:()=>ufoEnd('움직이지 않고 모든 것을 눈에 담았다. 원반은 오래도록 정거장 곁에 머물다가 별빛 속으로 사라졌다. 블랙홀이 있던 자리에는 아무것도 남지 않았다. 마음이 이상하리만큼 고요했다. 🛸',{happy:16,mental:9,spec:4,money:1500})};

/* ===== 버티기: 꽉 잡는다 / 놓는다 (세 번) — 놓으면 우주 미아로 이야기가 끝나고, 끝까지 버티면 UFO가 온다 ===== */
for(const k of['rt_nasa_grip1','rt_nasa_grip2','rt_nasa_grip3'])W3_MAP[k]={scene:'space_walk',pose:'idle'},W3_MOOD[k]='space';
const GRIP=[
 ['😰 손끝에 걸린 난간','고리가 풀린 몸이 블랙홀 쪽으로 미끄러진다. 마지막 순간, 장갑 끝에 정거장 난간이 걸렸다. 팔이 빠질 것처럼 당겨진다. 무전기 너머로 동료가 외친다. "놓지 마! 절대 놓지 마!"'],
 ['🧤 장갑 실밥이 터진다','블랙홀이 더 가까워졌다. 끌어당기는 힘이 두 배가 됐다. 장갑의 실밥이 하나둘 터지는 소리가 헬멧 안까지 들린다. 손가락이 저려 온다. 별빛이 길게 늘어나 소용돌이친다.'],
 ['💔 한 번만 더','손가락 감각이 거의 없다. 산소 경고음이 울린다. 지구가 저 아래 푸르게 돌고 있다. 가족의 얼굴이 떠오른다. 이제 정말 마지막 힘이다.']];
GRIP.forEach(([title,text],i)=>{const id='rt_nasa_grip'+(i+1),next=i<2?'rt_nasa_grip'+(i+2):'rt_nasa_ufo';
  CH[id]={title,grid:2,text:()=>text,opts:[{id:'hold',label:'✊ 꽉 잡는다',desc:i<2?'있는 힘을 다해 버틴다':'마지막 힘을 짜낸다'},{id:'let',label:'🫳 놓는다',desc:'⚠️ 우주 미아가 되어 이야기가 끝나요'}]};
  APPLY[id]={
   hold:()=>{playS7(id);applyFx({health:-2,mental:-2});S.pending=next;
     return ['이를 악물고 난간을 더 세게 움켜쥐었다. 몸이 떨리지만 아직 붙어 있다. (체력 -2, 멘탈 -2)','두 손으로 난간을 끌어안았다. 터진 장갑 사이로 손바닥이 얼얼하다. 그래도 놓지 않았다. (체력 -2, 멘탈 -2)','소리를 지르며 마지막 힘을 짜냈다. 손가락 하나하나에 온 생을 걸었다. 그 순간 — 하늘이 번쩍였다. (체력 -2, 멘탈 -2)'][i]},
   let:()=>{const snap=JSON.stringify(Object.assign({},S,{pending:id}));S.hist.push(`${S.year} 🌌 블랙홀 앞에서 손을 놓아 우주 미아가 되었다`);S.pending=null;setTimeout(()=>spaceLostEnd(snap),50);
     return '손가락이 하나씩 풀렸다. 난간이 천천히 멀어진다. 무전기 너머 동료의 목소리가 점점 작아지고, 별빛만이 조용히 나를 감싼다…'}};
});
function spaceLostEnd(snap){
  window._L=null;S.over=true;S.dead='space';S.spaceLost=1;save();
  const e=$('end');e.hidden=false;
  e.innerHTML=`<div class="box"><div style="font-size:46px">🌌</div><h1>${S.full}, ${S.year-2000}세</h1>
   <p><b>우주 미아 — 별들 사이로 천천히 멀어졌다</b></p>
   <p class="hint">정거장의 불빛이 점처럼 작아지고, 지구는 푸른 구슬처럼 멀어졌다. 관제센터는 오랫동안 신호를 보냈지만 대답은 돌아오지 않았다. 사람들은 밤하늘의 어느 별 하나를 ${S.name}의 별이라고 부른다.</p>
   <ul>${S.hist.slice(-5).map(x=>`<li>${x}</li>`).join('')}</ul>
   <button class="primary" style="width:100%;margin-bottom:8px" id="undo">⏪ 손을 놓기 직전으로 돌아가기</button>
   <button style="width:100%" id="again">🔄 새 인생 뽑기</button></div>`;
  $('undo').onclick=()=>{S=JSON.parse(snap);S.queued=null;S.over=false;S.dead=null;e.hidden=true;save();render()};
  $('again').onclick=()=>{try{localStorage.removeItem('god_life_v1')}catch(x){}e.hidden=true;newLife()};
}
DEX.push({id:'space_lost',cat:'어두운 길',ico:'🌌',name:'우주 미아',rar:4,hint:'블랙홀 앞에서 손을 놓기',desc:'별들 사이로 천천히 멀어졌다. 밤하늘 어딘가에 그 별이 있다.',test:()=>!!S.spaceLost});
/* 우주비행사(정거장) 단계 이상에서 평생 한 번 */
const _routeStepUFO=hookIn('routeStep');
_routeStepUFO.wrap=function(a,L){
  _routeStepUFO(a,L);
  if(S.over||S.dead||S.pending||S.stage!=='job'||!S.job||S.job.title!=='NASA 연구원')return;
  if(S.alienHelp||rtOf('NASA 연구원').lv<3||!S.spaceOn)return;   // 우주에 올라가 있는 동안에만
  S.ufoWait=(S.ufoWait||0)+1;   // 우주비행사가 된 뒤 3개월째에 반드시 한 번 일어난다(평생 한 번)
  if(S.ufoWait>=3){S.ufoWait=0;S.pending='rt_nasa_walk';L('🛰️ 오늘은 정거장 바깥에서 선외 활동이 예정돼 있다.','big')}
};
DEX.push({id:'alien_help',cat:'특별한 순간',ico:'🛸',name:'외계인의 도움',rar:5,hint:'우주정거장 선외 활동 중 위기의 순간을 맞기',desc:'블랙홀 앞에서 정체불명의 비행체가 나타나 구해 주었다. 이 일은 지금도 기밀이다.',test:()=>!!S.alienHelp});
