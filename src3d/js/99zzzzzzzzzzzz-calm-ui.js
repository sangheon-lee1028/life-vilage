/* ===== 🎨 담백한 화면 (unslop 정리) =====
 * 색은 한 가지 어두운 바탕 + 크림 글자 + 노란 강조 하나. 상자 테두리·금색·무지개 막대·장식 이모지를 걷어 3D 마을이 보이게 한다.
 * 화면 모양만 덮어쓴다(게임 규칙은 그대로). 되돌리려면 이 파일만 지우면 된다. */
(function(){
  const F="'Do Hyeon','Noto Sans KR','Malgun Gothic',sans-serif", B="'Noto Sans KR','Malgun Gothic',sans-serif";
  const BG='rgba(22,19,16,.74)', SOLID='#201c18', HAIR='rgba(247,243,234,.12)', INK='#f7f3ea', SUB='#cfc8b8', ACC='#ffd447';
  if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@400;500;700&display=swap';document.head.appendChild(l)}
  const st=document.createElement('style');st.id='calmUi';st.textContent=`
body{--card:${SOLID};--bg:#2b2621;--ink:${INK};--sub:${SUB};--line:${HAIR};--gold:${ACC};--gold2:#3a3220;--blue:#a9c4e8;--good:#a8d5a2;--bad:#ef9a8c;--glass:${BG};color:${INK};font-family:${B};word-break:keep-all;color-scheme:dark}
button.primary,.tb[aria-pressed="true"]{background:${ACC}!important;border-color:${ACC}!important;color:#2a1a08!important}
button:focus-visible{outline:2px solid ${ACC};outline-offset:2px}

/* 위 줄 */
.topbar{background:${BG}!important;border:0!important;box-shadow:none!important;backdrop-filter:blur(6px);color:${INK}}
.topbar .tb{background:transparent!important;border:0!important;color:${INK}!important}
.topbar .tb:hover{background:rgba(247,243,234,.1)!important}
.topbar .date{font-family:${F};font-size:17px!important;font-weight:400}
.topbar .stage{color:${SUB}!important}
#cap,#promoHud{background:${BG}!important;border:0!important;box-shadow:none!important;color:${INK}!important}
#promoHud .pb i,#promoHud .pb i.full{background:${INK}!important}
#promoHud .gr{background:transparent!important;color:${ACC}!important}
#promoTip{background:${SOLID}!important;border-color:${HAIR}!important}

/* 옆 판: 바깥 상자는 없애고 칸만 남긴다. 아래쪽은 마을이 보이게 비워 둔다 */
.panel{width:240px!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;overflow:visible!important;display:flex;flex-direction:column;gap:8px}
body.hl .left,body.hr .right{display:none}
.panel .card{background:${BG}!important;border:0!important;border-radius:12px!important;padding:12px 14px!important;margin:0!important;box-shadow:none!important;backdrop-filter:blur(6px)}
.panel h3{font:400 17px ${F};margin:0 0 8px}
.panel .card:has(#log),.panel .tlcard{max-height:calc(50vh - 130px);min-height:120px;overflow:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(#000 80%,transparent)}
.panel .card:has(#log):hover,.panel .tlcard:hover{-webkit-mask-image:none;mask-image:none}
#hist{display:flex;flex-direction:column-reverse;justify-content:flex-end;list-style:none;padding:0!important}
#hist li{color:${SUB}!important;font-weight:400!important;font-size:12px;line-height:1.5;padding:4px 0;margin:0!important;border-top:1px solid ${HAIR}}
#hist li:last-child{color:${INK}!important;border-top:0}
#log h4{color:${SUB}!important;font-weight:500;font-size:11.5px}
#log p,#log p.ev,#log p.god{color:${INK}!important;font-size:12px;line-height:1.55}
#situ p{font-size:12px!important;line-height:1.55!important;margin:0!important}
.who h2{font:400 19px ${F}}
.who p{color:${SUB}!important}
.avatar{background:rgba(247,243,234,.1)!important;box-shadow:none!important;border:0!important}
.trait{color:${SUB}!important;margin-top:8px!important}
.card button:not(.tb){background:transparent!important;border:0!important;border-top:1px solid ${HAIR}!important;border-bottom:1px solid ${HAIR}!important;border-radius:0!important;box-shadow:none!important;color:${INK}!important;width:100%;text-align:left;padding:8px 0!important;animation:none!important}
.card button:not(.tb) *{color:${INK}!important}
.st{color:${SUB}!important;font-size:11.5px!important}
.bar{height:4px!important;background:rgba(247,243,234,.16)!important}
.bar i,.bar i.hi{background:#e9e2d0!important}
.bar i.lo{background:var(--bad)!important}

/* 아래 말 칸 */
.dock{background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;justify-items:center}
.dock .chat{justify-content:center}
.dock .chat button{background:${BG}!important;border:0!important;color:${INK}!important;height:30px!important;padding:0 16px!important}
.mid .bubble{background:${BG}!important;border:0!important;text-align:center}
.mid .bubble b{color:${ACC}!important}

/* 이번 달 선택 */
#monthPick h3{font:400 21px ${F}!important;color:${ACC}!important;background:${BG}!important;border-radius:12px!important;padding:6px 18px!important}
#monthPick .mc{background:${BG}!important;border:1px solid ${HAIR}!important;border-radius:12px!important;box-shadow:none!important;padding:16px 12px!important;width:164px}
#monthPick .mc .ic{display:none}
#monthPick .mc b{font:400 21px ${F};margin:0 0 8px}
#monthPick .mc span{font-size:12.5px;line-height:1.6;color:${SUB};opacity:1;word-break:keep-all}
#monthPick .mc:hover,#monthPick .mc:focus-visible{border-color:${ACC}!important;transform:none;background:rgba(48,41,30,.86)!important}
#monthPick .mc.work{border-color:${ACC}!important}
#monthPick .mc.work b{color:${ACC}}
#monthPick .mc.sm{width:136px;padding:10px 8px!important}
#monthPick .mc.sm b{font-size:17px;margin-bottom:4px}
#monthPick .auto{background:${BG}!important;border:0!important;border-radius:10px!important;padding:6px 14px!important}

/* 사건 선택창 */
#choice .box{background:${BG}!important;border:0!important;border-radius:14px!important;box-shadow:none!important;padding:14px!important;gap:8px!important;backdrop-filter:blur(8px)}
#choice .box h2{font:400 21px ${F};color:${ACC};text-align:center}
#choice .box>p{font-size:13px!important;line-height:1.6!important;opacity:1!important;text-align:center;color:${INK}}
#choice .opt{background:rgba(247,243,234,.07)!important;border:1px solid ${HAIR}!important;border-radius:10px!important;padding:9px 12px!important;color:${INK}!important;text-align:center!important;box-shadow:none!important}
#choice .opt:hover:not(:disabled),#choice .opt:focus-visible{border-color:${ACC}!important;background:rgba(255,212,71,.12)!important}
#choice .opt b{font:400 16px ${F}!important}
#choice .opt span{font-size:11.5px!important;color:${SUB}!important;opacity:1!important}
#choice .box.grid3{gap:6px!important}

/* 알림·결과·보관함 창 */
#ask,#end,#dexov,#lpov{backdrop-filter:blur(6px)}
#ask .box,#end .box,.lpbox,.dexbox{background:${SOLID}!important;border:1px solid ${HAIR}!important;border-radius:16px!important;box-shadow:none!important;color:${INK}}
#ask h2,#end h1,#end h2,#end h3{font-family:${F};font-weight:400}
#end h1{color:${ACC}}
.tlbox{background:${SOLID}!important;border:1px solid ${HAIR}!important;border-radius:16px!important;box-shadow:none!important;color:${INK}!important}
.tlhd b{font-family:${F};font-weight:400}
.tljobs span{background:rgba(247,243,234,.08)!important;border:1px solid ${HAIR}!important;color:${INK}!important}
.lsbox{background:rgba(247,243,234,.06)!important}
.dextoast,#mixToast{background:${SOLID}!important;border:1px solid ${HAIR}!important;box-shadow:none!important;border-radius:12px!important;color:${INK}!important}
.dextoast b{color:${ACC}}
.dexhd b,.dxdet h3,.lphd b{font-family:${F};font-weight:400}
.dxc{background:rgba(247,243,234,.04)!important;box-shadow:none!important;animation:none!important}
.dxc.on{background:rgba(247,243,234,.09)!important;border:1px solid var(--rc)!important}
.dxc:hover{transform:none!important}
.dexbar i{background:${ACC}!important}
.dxbig{filter:none!important}
`;document.head.appendChild(st);

  /* 글 앞에 붙은 장식 이모지를 화면에서만 걷는다. 그림 하나뿐인 칸(얼굴·도감 그림)과 집 형편 표시는 그대로 둔다. */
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
