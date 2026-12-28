/* ===== 💇 미용실: 머리 스타일과 염색을 내가 고른다 =====
 * 미용실 버튼 → 스타일 선택 → 염색 색 선택. 컷 15만원 · 염색 25만원. 바꾼 머리는 3D 캐릭터에 바로 반영된다. */
Object.assign(ACT,{salon:{n:'미용실',i:'💇',fx:{happy:2}}});
NARR.salon=n=>`${ga(n)} 미용실 의자에 앉아 거울 속 자신을 바라봤다. 💇`;
W3_MAP.salon={scene:'beauty_salon',pose:'sit'};
const SALON_COLORS=[{n:'검은색',c:0x15151a},{n:'남색',c:0x2c3856},{n:'짙은 갈색',c:0x2b1d14},{n:'갈색',c:0x5a3a22},{n:'밤색',c:0x7a4a2a},{n:'적갈색',c:0x8a3a22},{n:'금발',c:0xe8c868},{n:'애쉬 그레이',c:0xb8b8c4},{n:'분홍',c:0xf08ab8},{n:'하늘색',c:0x8ac8f0},{n:'민트',c:0x7ad8c0},{n:'보라',c:0x9a6ad8},{n:'푸른빛',c:0x4a8ad8}];
const salonStyles=()=>S.male?LOOK_STYLE_M:LOOK_STYLE_F;
/* 미용실 화면: 스타일·염색 색을 눌러 보면 3D 캐릭터에 바로 미리 보기로 반영된다. "이대로 확정"을 눌러야 비용이 나간다. */
CH.salon_ui={title:'',text:()=>'',opts:[]};APPLY.salon_ui={};
let SAL=null;
/* 창이 떠 있는 동안에는 머리가 선택창 위로 보이게 카메라를 물린다 */
let salonCamWas=null;
function salonCam(on){
  if(!window.W3D||on===!!salonCamWas)return;
  if(on){salonCamWas={...W3D.home};Object.assign(W3D.home,{dist:1.75,pitch:.2,yaw:.5})}else{Object.assign(W3D.home,salonCamWas);salonCamWas=null}
  W3D.resetView();
}
function salonRender(){
  const el=$('choice');if(!el)return;
  S.salonLater=0;
  if(!SAL)SAL={od:S.look.dyed,os:S.look.style,osn:S.look.styleN,oh:S.look.hair,ohn:S.look.hairN};
  const cost=(S.look.style!==SAL.os?15:0)+(S.look.hair!==SAL.oh?25:0),poor=cost>S.money;
  salonCam(true);
  el.hidden=false;
  el.innerHTML=`<div class="box salonui"><h2>💇 미용실 — 눌러 보면서 골라요</h2>
   <div class="shead">✂️ 스타일 <span>(누르면 바로 미리 보기)</span></div>
   <div class="sg">${salonStyles().map(x=>`<button class="sbtn${x.id===S.look.style?' on':''}" data-s="${x.id}">${x.n}</button>`).join('')}</div>
   <div class="shead">🎨 염색 <span>(누르면 바로 미리 보기)</span></div>
   <div class="cg">${SALON_COLORS.map(x=>`<button class="cbtn${x.c===S.look.hair?' on':''}" data-c="${x.c}" title="${x.n}" style="background:#${x.c.toString(16).padStart(6,'0')}"></button>`).join('')}</div>
   <div class="sbar"><span>지금: ${S.look.hairN} ${S.look.styleN} · 비용 ${cost}만원${poor?' (자금 부족)':''}</span><button class="sno">↩ 원래대로</button><button class="sok primary" ${poor?'disabled':''}>✅ 이대로 확정</button></div></div>`;
  el.querySelectorAll('.sbtn').forEach(b=>b.onclick=()=>{const x=salonStyles().find(y=>y.id===b.dataset.s);S.look={...S.look,style:x.id,styleN:x.n};salonRender()});
  el.querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>{const x=SALON_COLORS.find(y=>y.c===+b.dataset.c);S.look={...S.look,hair:x.c,hairN:x.n,dyed:true};salonRender()});
  el.querySelector('.sno').onclick=()=>{S.look={...S.look,style:SAL.os,styleN:SAL.osn,hair:SAL.oh,hairN:SAL.ohn,dyed:SAL.od};S.pending=null;SAL=null;salonCam(false);el.hidden=true;addLog('💇 마음이 바뀌어 머리는 그대로 두고 미용실을 나왔다.','');save();render()};
  el.querySelector('.sok').onclick=()=>{
    if(cost>S.money)return;
    const sChg=S.look.style!==SAL.os,cChg=S.look.hair!==SAL.oh;
    S.pending=null;salonCam(false);el.hidden=true;
    if(cost)applyFx({money:-cost,happy:5,social:1});
    S.hist.push(`${S.year} 💇 미용실에서 ${sChg?S.look.styleN+' 스타일로 ':''}${cChg?S.look.hairN+' 염색':'머리를 다듬'}했다`);
    addLog(`💇 ${sChg?`${S.look.styleN} 스타일로 자르고 `:''}${cChg?`${S.look.hairN}으로 염색했다. `:''}거울 속에 새로운 내가 앉아 있었다. 스타일리스트가 "너무 잘 어울려요!"라며 웃었다. (${cost?`-${cost}만원, `:''}행복 +5, 인맥 +1)`,'big');
    SAL=null;playD('salon');save();render()};
}
{hookAround('showChoice','salon',_sc=>function(){if(S&&S.pending==='salon_ui'&&!S.over){salonRender();return}_sc()})}
function salonStep(a,L){
  if(a==='salon'&&S.look&&!S.over)S.salonLater=1;}
/* 다른 선택창이 끼어들면 미뤄 두었다가, 창이 실제로 그려질 때(salonRender) 방문을 끝낸다 */
tickStep('salon',function(){
  if(!S.salonLater||!S.look||S.over||S.pending||S.heldEv||['army','prison'].includes(S.stage))return;
  SAL=null;S.pending='salon_ui';playD('salon');addLog('💇 미용실 문을 열고 들어갔다.','')});
DEX.push({id:'salon1',cat:'특별한 순간',ico:'💇',name:'스타일 체인지',rar:1,hint:'미용실에서 머리 스타일과 염색을 바꾸기',desc:'미용실에서 새 머리로 거울 앞에 섰다.',test:()=>(S.hist||[]).some(h=>/미용실에서/.test(h))});
