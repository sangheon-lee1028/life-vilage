/* ===== 인생 마을 전용 설정 ===== */
const VILLAGE_MODE=true;
MAX_POWER=1;   // 신력은 한 달에 한 번만
SCENE_MS=7000;   // 한 달이 지나가는 동안 장면을 7초 보여 준다(그동안 '한 달 지켜보기'는 잠깐 쉰다)
window.__W3D_SHIFT=.1;   // 3D 화면 중심을 조금 위로: 아래쪽 버튼 패널에 주인공이 가리지 않게
/* 신의 손길(행운·시련·영감·응원) 연출: 3D 화면 위로 떠오르는 이모지 */
const FXE={luck:['🍀','⭐','✨'],trial:['⚡','🌩️','💥'],inspire:['💭','💡','✨'],cheer:['💌','💖','🌟']};
let _fxLast=0;
function villageFx(kind){
  const now=performance.now();if(now-_fxLast<260)return;_fxLast=now;
  const L=document.getElementById('fxlayer');if(!L)return;
  const e=document.createElement('span');e.className='fxp';e.textContent=(FXE[kind]||['✨'])[Math.floor(Math.random()*3)];
  e.style.left=(8+Math.random()*84)+'%';L.appendChild(e);setTimeout(()=>e.remove(),2500);
}
/* 패널 열고 닫기 · 넓게 보기 */
(function(){
  const b=document.body,narrow=()=>innerWidth<=1100,baseView=()=>({yaw:0,pitch:0,dist:narrow()?1.1:1.38});
  const setP=(cls,hide)=>b.classList.toggle(cls,hide);
  if(narrow()){b.classList.add('hl','hr')}
  const bind=(id,fn)=>{const e=document.getElementById(id);if(e)e.addEventListener('click',fn)};
  bind('bL',()=>{const hide=!b.classList.contains('hl');setP('hl',hide);if(narrow()&&!hide)setP('hr',true)});
  bind('bR',()=>{const hide=!b.classList.contains('hr');setP('hr',hide);if(narrow()&&!hide)setP('hl',true)});
  bind('bD',()=>{const hide=!b.classList.contains('hd');b.classList.toggle('hd',hide);document.getElementById('bD').setAttribute('aria-pressed',String(hide))});
  bind('bOver',()=>{
    const e=document.getElementById('bOver'),on=e.getAttribute('aria-pressed')!=='true';
    e.setAttribute('aria-pressed',String(on));
    if(window.W3D){Object.assign(W3D.home,on?{yaw:0,pitch:.28,dist:2.5}:baseView());W3D.resetView()}
  });
  /* 처음 시작할 때 기록·연표가 바로 보이게: 넓은 화면은 둘 다, 좁은 화면은 연표를 먼저 연다 */
  document.addEventListener('opening-done',()=>{setP('hl',false);if(!narrow())setP('hr',false)});
  /* 기본 시점: 양옆 패널이 열려 있으면 가운데 빈 곳에 장면이 다 들어오도록 조금 넓게 */
  setTimeout(()=>{if(window.W3D){Object.assign(W3D.home,baseView());W3D.resetView()}},60);
})();

/* 3D 화면의 중심을 '패널에 가려지지 않은 빈 곳'의 가운데로 맞춘다 */
(function(){
  function recenter(){
    if(!window.W3D||!W3D.shift)return;
    const iw=innerWidth,ih=innerHeight,mid=document.querySelector('.mid');if(!mid)return;
    const m=mid.getBoundingClientRect();
    let bottom=m.bottom;
    for(const c of mid.children){if(c.hidden)continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.min(bottom,r.top)}
    const top=document.querySelector('.topbar').getBoundingClientRect().bottom+6;
    const cy=(top+Math.max(top+80,bottom-8))/2,cx=(m.left+m.right)/2;
    W3D.shift(iw/2-cx,ih/2-cy);
  }
  setInterval(recenter,350);addEventListener('resize',recenter);setTimeout(recenter,120);
})();

/* 버튼 글씨를 짧게: 한 줄에 다 들어가도록 (선택창 안의 글씨는 그대로) */
const SHORT_LABEL={'만남·고백':'만남','인생 결정':'결정','파혼·이혼':'이혼','가족 계획':'가족','직장 결정':'직장','사업 결정':'사업','휴학·전과':'휴학','상담·치료':'치료','새 사람 되기':'새출발','면허·차·집':'차·집','성직 루트':'성직','아이와 놀기':'아이와','친구와 놀기':'친구','종교 활동':'종교','교단 운영':'교단'};
(function(){
  const _rq=hookIn('renderQuick');
  _rq.wrap=function(){
    _rq.apply(this,arguments);
    document.querySelectorAll('#quick button').forEach(b=>{
      for(const k in SHORT_LABEL){if(b.textContent.includes(k)){b.textContent=b.textContent.replace(k,SHORT_LABEL[k]);break}}
    });
  };
})();

/* 한 달이 지나가는 동안 다음 달 버튼을 잠깐 막고 진행 막대를 보여 준다 */
(function(){
  const nx=document.getElementById('next');if(!nx)return;let lock=0;
  nx.addEventListener('click',e=>{
    const now=performance.now();
    if(now<lock){e.stopImmediatePropagation();e.preventDefault();return}
    lock=now+SCENE_MS;nx.style.setProperty('--dur',SCENE_MS+'ms');
    nx.classList.remove('wait');void nx.offsetWidth;nx.classList.add('wait');setTimeout(()=>nx.classList.remove('wait'),SCENE_MS);
  },true);
  /* 버튼(명령)을 누르면 한 달 지켜보기를 따로 누르지 않아도 바로 그 일을 하러 간다 */
  let waiting=false;
  window.__goMonth=function(){
    if(waiting||S.over)return;
    const run=()=>{waiting=false;if(!S||S.over||S.pending||!S.queued)return;nx.click()};
    const wait=lock-performance.now();
    if(wait>0){waiting=true;setTimeout(run,wait+60)}else run();
  };
  const _issue=issue;
  issue=async function(r,text,detail){
    const before=S.power;
    await _issue.apply(this,arguments);
    if(S&&!S.over&&S.queued&&S.power<before)window.__goMonth();
  };
})();

/* 예전에 저장된 인생의 신력이 1보다 많으면 1로 맞춘다 */
setTimeout(()=>{if(typeof S!=='undefined'&&S&&S.power>MAX_POWER){S.power=MAX_POWER;if(typeof render==='function')render()}},150);
