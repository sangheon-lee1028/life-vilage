/* ===== 🎨 화면의 글 다듬기 =====
 * 글 앞에 붙은 장식 이모지를 화면에서만 걷는다. 색과 모양은 src3d/style.css 에 있다. */
(function(){
  if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@400;500;700;800&display=swap';document.head.appendChild(l)}
  /* 그림 하나뿐인 칸(얼굴·도감 그림)과 집 형편 표시는 그대로 둔다 */
  const EMO=/(?:[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}][\u{FE0F}\u{1F3FB}-\u{1F3FF}]?(?:\u200D[\p{Extended_Pictographic}♂♀]\u{FE0F}?)*)[ \t]*/gu;
  const WHERE='.topbar,.panel,#promoHud,#monthPick,#choice,#cap,#ask,#end';
  const KEEP='.avatar,#meta,.mc .ic,.dxico,#dexov';
  function clean(n){const p=n.parentElement;if(!p||!p.closest(WHERE)||p.closest(KEEP))return;
    const s=n.nodeValue;EMO.lastIndex=0;if(!EMO.test(s))return;
    let t=s.replace(/🍺[ \t]*/gu,'음주 ').replace(EMO,'');
    const box=p.closest('button,h2,h3,h4,p,li,div')||p;
    if(!t.trim()&&!/[\p{L}\p{N}]/u.test(box.textContent))return;   // 아이콘만 있는 칸은 남긴다
    if(t!==s)n.nodeValue=t}
  function sweep(r){if(r.nodeType===3){clean(r);return}if(r.nodeType!==1)return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))clean(n)}
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')clean(m.target);else for(const a of m.addedNodes)sweep(a)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
  sweep(document.body);
})();
