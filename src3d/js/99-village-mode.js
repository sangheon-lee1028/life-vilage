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

/* 3D 화면의 중심을 '패널에 가려지지 않은 빈 곳'의 가운데로 맞춘다.
 * 선택창이 떠 있는데 주인공 발이 그 아래로 가려지면, 머리가 위 막대에 닿지 않는 만큼까지 시점을 더 올린다 */
(function(){
  let cur=null,goal=[0,0],tm=0;
  const ease=()=>{cur=cur?[cur[0]+(goal[0]-cur[0])*.25,cur[1]+(goal[1]-cur[1])*.25]:goal.slice();
    if(Math.abs(goal[0]-cur[0])<1&&Math.abs(goal[1]-cur[1])<1){cur=goal.slice();clearInterval(tm);tm=0}
    W3D.shift(cur[0],cur[1])};
  const aim=(x,y)=>{goal=[x,y];if(!cur){ease();return}if(!tm)tm=setInterval(ease,30)};
  function recenter(){
    if(!window.W3D||!W3D.shift)return;
    const iw=innerWidth,ih=innerHeight,mid=document.querySelector('.mid');if(!mid)return;
    const m=mid.getBoundingClientRect();
    let bottom=m.bottom;
    for(const c of mid.children){if(c.hidden)continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.min(bottom,r.top)}
    const top=document.querySelector('.topbar').getBoundingClientRect().bottom+6;
    const cy=(top+Math.max(top+80,bottom-8))/2,cx=(m.left+m.right)/2;
    let sy=ih/2-cy;
    const ch=document.getElementById('choice');
    if(ch&&!ch.hidden&&W3D.meScreen&&getComputedStyle(ch).visibility!=='hidden'){
      const r=ch.getBoundingClientRect(),p=r.height>0&&W3D.meScreen();
      if(p){const now=cur?cur[1]:sy,need=p.feet+now-(r.top-16),room=p.head+now-(top+24);   // 지금 올린 만큼을 되돌려 계산
        sy=Math.max(sy,Math.min(need,room,sy+ih*.24))}
    }
    aim(iw/2-cx,sy);
  }
  setInterval(recenter,350);addEventListener('resize',recenter);setTimeout(recenter,120);
})();

