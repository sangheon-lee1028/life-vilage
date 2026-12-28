/* ===== 인생 마을 전용 설정 ===== */
const VILLAGE_MODE=true;
SCENE_MS=7000;   // 한 달이 지나가는 동안 장면을 7초 보여 준다(그동안 '한 달 지켜보기'는 잠깐 쉰다)
window.__W3D_SHIFT=.1;   // 3D 화면 중심을 조금 위로: 아래쪽 버튼 패널에 주인공이 가리지 않게
/* 패널 열고 닫기 · 넓게 보기 */
(function(){
  const b=document.body,narrow=()=>innerWidth<=1100,baseView=()=>({yaw:0,pitch:0,dist:narrow()?1.1:1.38});
  const setP=(cls,hide)=>b.classList.toggle(cls,hide);
  if(narrow()){b.classList.add('hl','hr')}
  const bind=(id,fn)=>{const e=document.getElementById(id);if(e)e.addEventListener('click',fn)};
  bind('bL',()=>{const hide=!b.classList.contains('hl');setP('hl',hide);if(narrow()&&!hide)setP('hr',true)});
  bind('bR',()=>{const hide=!b.classList.contains('hr');setP('hr',hide);if(narrow()&&!hide)setP('hl',true)});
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

