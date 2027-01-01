/* ===== 상담원 게임 — 화난 손님 세 명을 웃게 하기 (직업별 미니게임 · 상담원) =====
 * 통화마다: ① 경청(손님이 숨 고를 때 K) ② 답변 고르기(W A S D) ③ 직접 출동(케이크 배달 · 공유기 복구 · 거품 치우기) ④ 화해와 별점. 마지막은 시상식.
 * 시간 제한 없음, 점프 없음. 실수 = 말 끊기 · 나쁜 답변 · 배달 충돌 · 잘못 누른 코드 / 등급 0~1 S · 2~4 A · 5~7 B · 8+ C */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgAg{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgAg canvas.main{display:block;width:100%;height:100%}
#mgAg .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgAg .hud b{font-size:20px;white-space:nowrap}
#mgAg .hud .mid{text-align:center;font-size:17px}
#mgAg .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgAg .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgAg .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgAg .bar.f i{background:#7ed957}


#mgAg .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgAg .msg.on{opacity:1}
#mgAg .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgAg .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgAg .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgAg .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgAg .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgAg .ov b{font-weight:800;color:#fff3b0}
#mgAg .ov .keys{font-size:15px;color:#ffe9a8}
#mgAg .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgAg .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgAg .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgAg .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgAg .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgAg .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgAg .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgAg .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgAg .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgAg .ic ul.rl li.w{border-left-color:#ff5a48}
#mgAg .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgAg .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgAg .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgAg .ov{padding:20px 16px 44px}#mgAg .ic{gap:10px;padding:26px 22px 22px}#mgAg .ic h2{font-size:34px}#mgAg .ic p.lead{font-size:18px;line-height:1.4}#mgAg .ic ul.rl{gap:6px}#mgAg .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgAg .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgAg .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgAg .ic h2{font-size:36px}#mgAg .ic ul.rl li{font-size:16px}}
#mgAg .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgAg .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgAg .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgAg .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgAg .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgAg .bar{height:5px;margin-top:2px}#mgAg .hud b{font-size:16px}}
@media (pointer:coarse){#mgAg .stick{display:block}#mgAg .btn{display:flex}}







#mgAg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgAg .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgAg .radio.on{opacity:1}
#mgAg .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgAg .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgAg .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgAg .radio{top:36px;font-size:11.5px}#mgAg canvas.map{top:34px;width:90px;height:58px}#mgAg .hud b{font-size:16px}}

#mgAg .ov{background:rgba(6,10,6,.94)}
#mgAg .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgAg .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgAg .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgAg .ic ul.rl li b{color:#ffe27a}
#mgAg .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgAg .ic p.lead{font-size:20px}#mgAg .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgAg .ic ul.rl li{font-size:16px}}
#mgAg canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgAg .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgAg .fade.on{opacity:.85}
#mgAg .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgAg .bigmsg.on{opacity:1;transform:scale(1)}
#mgAg .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgAg .gauge.on{display:block}
#mgAg .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgAg .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgAg .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgAg .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgAg .msg{font-size:28px;color:#fff}
#mgAg .hud b{font-size:22px}
@media (max-width:600px){#mgAg .bigmsg{font-size:44px}}
`;
const CSS2=`#mgAg{background:#1a1830}
#mgAg .flashw{position:absolute;inset:0;background:#fff6c8;opacity:0;pointer-events:none}
#mgAg .hud .mid{background:#0a0e1ac0;border-radius:12px;padding:3px 14px}
#mgAg .anger{position:absolute;left:50%;top:58px;transform:translateX(-50%);width:min(360px,80vw);pointer-events:none;font:800 13px 'Noto Sans KR',sans-serif;text-align:center;text-shadow:0 1px 3px #000;display:none}#mgAg .anger.on{display:block}
#mgAg .anger div{height:16px;border-radius:8px;border:2px solid #fff;background:#000a;overflow:hidden;margin-top:2px}#mgAg .anger u{display:block;height:100%;width:0;background:linear-gradient(90deg,#7aff9a,#ffd447,#ff4a3a);background-size:360px 100%;text-decoration:none;transition:width .3s}
#mgAg .bub{position:absolute;left:50%;top:104px;transform:translateX(-50%);width:min(560px,92vw);box-sizing:border-box;padding:12px 18px;border-radius:18px;background:#fffdf6;color:#2a1a10;border:3px solid #ff6a4a;font:800 20px 'Noto Sans KR',sans-serif;line-height:1.45;text-align:center;box-shadow:0 8px 24px #0007;pointer-events:none;display:none;word-break:keep-all}
#mgAg .bub.on{display:block}#mgAg .bub small{display:block;font-size:12px;color:#c0392b;margin-bottom:2px}#mgAg .bub.calm{border-color:#4ac87a}
#mgAg .me{position:absolute;right:12px;bottom:128px;max-width:min(320px,62vw);padding:9px 14px;border-radius:16px 16px 4px 16px;background:#2a5ac0;border:2px solid #9ad0ff;font:800 17px 'Noto Sans KR',sans-serif;pointer-events:none;display:none}#mgAg .me.on{display:block}
#mgAg .ear{position:absolute;left:50%;bottom:max(20px,env(safe-area-inset-bottom));transform:translateX(-50%);min-width:min(340px,70vw);padding:14px 20px;border-radius:32px;background:#000b;border:3px solid #666;font:900 21px 'Noto Sans KR',sans-serif;text-align:center;display:none;pointer-events:none;color:#aaa;white-space:nowrap}
#mgAg .ear.on{display:block}#mgAg .ear.go{border-color:#5aff8a;color:#06301a;background:#5aff8a;box-shadow:0 0 30px #5aff8a;animation:agb .3s infinite alternate}@keyframes agb{to{transform:translateX(-50%) scale(1.08)}}
#mgAg .picks{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(620px,96vw);display:none;grid-template-columns:1fr 1fr;gap:8px}
#mgAg .picks.on{display:grid}#mgAg .picks button{font:800 16px 'Noto Sans KR',sans-serif;line-height:1.35;color:#fff;background:#16223eee;border:3px solid #9ad0ff;border-radius:14px;padding:10px;display:flex;align-items:center;gap:10px;text-align:left;cursor:pointer;word-break:keep-all}
#mgAg .picks button i{flex:0 0 auto;width:34px;height:34px;border-radius:9px;background:#ffd447;color:#1a1004;font-style:normal;font-size:22px;display:grid;place-items:center}
#mgAg .picks button.w{grid-column:1/3;justify-self:center;width:60%}#mgAg .picks button.s{grid-column:1/3;justify-self:center;width:60%}
#mgAg .picks button.good{border-color:#5aff8a;background:#0c4a24}#mgAg .picks button.bad{border-color:#ff5a4a;background:#4a1010;opacity:.6}
#mgAg .picks .q{grid-column:1/3;text-align:center;font:900 15px 'Noto Sans KR',sans-serif;color:#ffd447;justify-self:center;background:#0a0e1ad0;border-radius:12px;padding:4px 14px}
#mgAg .obj{position:absolute;left:50%;top:104px;transform:translateX(-50%);width:min(520px,90vw);text-align:center;font:900 22px 'Noto Sans KR',sans-serif;text-shadow:0 2px 6px #000;pointer-events:none;display:none;word-break:keep-all}
#mgAg .obj.on{display:block}#mgAg .obj .bar2{height:14px;border:2px solid #fff;border-radius:7px;background:#000a;overflow:hidden;margin:6px auto 0;width:80%}#mgAg .obj .bar2 u{display:block;height:100%;background:#5aff8a;text-decoration:none}
#mgAg .seq{display:flex;gap:8px;justify-content:center;margin-top:10px}#mgAg .seq b{width:46px;height:46px;border-radius:10px;background:#16223e;border:3px solid #fff;display:grid;place-items:center;font-size:28px}#mgAg .seq b.ok{background:#1a9a4a;border-color:#9affc8}#mgAg .seq b.cur{background:#ffd447;color:#1a1004;transform:scale(1.15)}
#mgAg .stars{position:absolute;left:0;right:0;top:18%;text-align:center;font-size:56px;letter-spacing:6px;color:#ffd447;text-shadow:0 0 18px #ff9a2a,0 4px 0 #7a3a00;pointer-events:none;display:none}#mgAg .stars.on{display:block}
#mgAg .stars small{display:block;font:800 19px 'Noto Sans KR',sans-serif;color:#fff;letter-spacing:0;text-shadow:0 2px 5px #000;margin-top:4px}
#mgAg .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#eef4ff;background:#0a122a;border:2px solid #9ad0ff;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgAg .rep b{color:#ffe27a}
@media (pointer:coarse){#mgAg .ear{bottom:176px}#mgAg .picks{bottom:176px}#mgAg .me{bottom:250px}}
@media (max-width:600px){#mgAg .bub{font-size:16px;top:100px}#mgAg .picks button{font-size:13px;padding:8px;gap:6px}#mgAg .picks button.w,#mgAg .picks button.s{width:74%}#mgAg .picks button i{width:26px;height:26px;font-size:17px}#mgAg .seq b{width:36px;height:36px;font-size:22px}#mgAg .stars{font-size:40px}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* 손님 세 명. rant 의 한 칸이 끝날 때마다 숨을 고른다(맞장구 타이밍). picks 의 첫 답이 정답. */
const CALLS=[
 {nm:'생일 케이크 실종 사건',who:'민지 엄마',
  rant:['아니, 케이크가 아직도 안 왔어요!','오늘이 우리 애 생일이라고요!','친구들이 벌써 다 와 있는데!','촛불 끌 케이크가 없잖아요!!'],
  picks:[{q:'먼저 뭐라고 할까?',a:['아이 생일인데 많이 속상하셨겠어요. 정말 죄송합니다.','배송은 원래 조금 늦을 수 있어요.','주문 번호부터 부르세요.','저희 잘못은 아닌 것 같은데요.']},
         {q:'어떻게 해결할까?',a:['지금 제가 직접 새 케이크를 가져다드릴게요!','환불해 드릴게요. 끊겠습니다.','내일 다시 보내 드릴게요.','근처 빵집에서 사 드세요.']}],
  go:'🛵 케이크 배달 출동!',happy:'“세상에, 직접 와 주시다니! 우리 애가 너무 좋아해요!”'},
 {nm:'인터넷 끊김 대폭발',who:'게이머 준호',
  rant:['인터넷이 또 끊겼어요!','하필 결승전 마지막 판에!','껐다 켜라는 말만 세 번째예요!','오늘 안 고치면 진짜 해지합니다!!'],
  picks:[{q:'먼저 뭐라고 할까?',a:['중요한 순간에 끊겨서 정말 화나셨겠어요.','게임은 다음에 또 하면 되잖아요.','혹시 요금 안 내신 거 아니에요?','일단 껐다가 켜 보세요.']},
         {q:'어떻게 해결할까?',a:['원격으로 지금 바로 공유기를 다시 잡아 드릴게요.','기사 방문은 2주 뒤에 가능합니다.','한 번 더 껐다 켜 보시겠어요?','해지 부서로 연결해 드릴게요.']}],
  go:'💻 원격 복구 시작!',happy:'“와, 핑이 3이에요! 상담원님이 제 은인이에요!”'},
 {nm:'세탁기 비눗물 대홍수',who:'박 할머니',
  rant:['아이고, 세탁기에서 거품이 넘쳐!','온 집 안이 비누 바다가 됐어!','버튼을 눌러도 멈추질 않아!','나 혼자라 어쩔 줄을 모르겠어!!'],
  picks:[{q:'먼저 뭐라고 할까?',a:['많이 놀라셨죠. 다치신 데는 없으세요?','설명서는 읽어 보셨어요?','세제를 너무 많이 넣으셨네요.','영업시간이 거의 끝나서요.']},
         {q:'어떻게 해결할까?',a:['제가 바로 가서 치우고 밸브도 잠가 드릴게요.','걸레로 닦고 계세요.','새 세탁기를 안내해 드릴까요?','접수번호를 문자로 보낼게요.']}],
  go:'🫧 비눗물 긴급 출동!',happy:'“아이고 고마워라. 손주보다 낫네! 밥 먹고 가!”'}];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgAgCss')){const s=document.createElement('style');s.id='mgAgCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgAg';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a1830);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xfff4ea,0x5a5070,.95);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0e0,.55);sun.position.set(-5,14,9);scene.add(sun);
  const redL=new THREE.PointLight(0xff2a10,0,12,1.5);redL.position.set(0,3,1.5);scene.add(redL);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||16),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const floorP=(w,d,mt,x,z,par)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mt);m.rotation.x=-Math.PI/2;m.position.set(x,0,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndGood=()=>[523,659,784].forEach((f,i)=>tone(f,f,.4,'triangle',.12,i*.06));
  const sndBad=()=>{tone(220,90,.35,'sawtooth',.16);tone(233,95,.35,'sawtooth',.1)};
  const sndWin=()=>[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,f,.8,'sine',.13,i*.12));
  const sndRing=()=>{[0,.1,.2,.5,.6,.7].forEach(d=>tone(1500,1500,.07,'square',.04,d))};
  const sndTick=()=>tone(rnd(420,700),rnd(380,640),.04,'square',.025);
  const sndPop=()=>tone(700,1400,.12,'sine',.16);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{if(p&&p.p)try{W3.pose&&W3.pose(p.p,n,t)}catch(e){}};
  function actor(o,h){const g=new THREE.Group(),p=person(o);if(p){const b=new THREE.Box3().setFromObject(p.g);p.g.scale.multiplyScalar(h/Math.max(1.2,b.max.y-b.min.y));g.add(p.g)}else{BX(.6,1.2,.4,M((o.outfit&&o.outfit.top)||0x888888),0,.9,0,g);BX(.5,.5,.5,M(0xffdcc0),0,1.8,0,g)}return{g,p}}
  const outfit=(top,bottom,o)=>Object.assign({top,jacket:null,tie:null,bottom,shoe:0x1a1a1a},o||{});
  const myOpt={male,age:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'상담원',noProp:true,outfit:Object.assign({},SS.outfit||{})};
  function headset(a,h){if(a.p&&a.p.costume)return;const t=new THREE.Mesh(new THREE.TorusGeometry(h*.17,.04,6,18,Math.PI),M(0x22222a));t.position.y=h*.84;a.g.add(t);for(const x of[-1,1])SP(h*.045,M(0x3a6ae0),x*h*.17,h*.83,0,a.g);BX(.04,.04,h*.14,M(0x22222a),h*.15,h*.76,h*.09,a.g)}

  /* ---- 손님 세트 3개 ---- */
  const soft=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,.95)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  const wallTex=(a,b,draw)=>canvasTex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h);draw&&draw(g,w,h)});
  const room=(wall,floor)=>{const g=new THREE.Group();g.visible=false;scene.add(g);const w=new THREE.Mesh(new THREE.PlaneGeometry(34,17),MB(0xffffff,{map:wall}));w.position.set(0,7,-4.6);g.add(w);floorP(34,20,M(floor),0,4,g);return g};
  const SETS=[
    room(wallTex('#ffb8cc','#ffe0e8',(g,w,h)=>{for(let i=0;i<70;i++){g.fillStyle=['#ffffff','#ffd447','#8ad0ff','#ff6a9a'][i%4];g.fillRect(Math.random()*w,Math.random()*h*.8,6,10)}g.fillStyle='#c02a6a';g.font='900 34px sans-serif';g.textAlign='center';g.fillText('HAPPY BIRTHDAY',w/2,60)}),0xc89a6a),
    room(wallTex('#141a3a','#2a2a5a',(g,w,h)=>{for(let i=0;i<9;i++){g.fillStyle=['#4a3aa0','#1a8aa0','#a03a7a'][i%3];g.fillRect(20+i*56,40+(i%2)*36,40,56)}g.strokeStyle='#4ae8ff';g.lineWidth=4;g.beginPath();g.moveTo(0,200);g.lineTo(w,200);g.stroke()}),0x2a2a40),
    room(wallTex('#d8eef4','#f4fbfd',(g,w,h)=>{g.strokeStyle='#a8ccd8';g.lineWidth=2;for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}),0x9ab4be)];
  const CUSTS=[actor({male:false,age:38,skin:0xf2c9a8,hair:0x3a2014,outfit:outfit(0xe84a7a,0x3a3a5a)},2.9),actor({male:true,age:21,skin:0xffdcc0,hair:0x1a1410,outfit:outfit(0x2aa06a,0x22222a)},2.9),actor({male:false,age:72,skin:0xe6b48c,hair:0xd8d8d8,outfit:outfit(0x8a5ac0,0x5a4a3a)},2.7)];
  CUSTS.forEach((c,i)=>{SETS[i].add(c.g);c.g.position.set(.2,0,-.6)});
  /* 생일 파티 */
  const kid=actor({male:false,age:8,skin:0xffdcc0,hair:0x2a1a10,outfit:outfit(0xffd447,0x4a6ac8)},1.6);kid.g.position.set(2.7,0,.2);kid.g.rotation.y=-.3;SETS[0].add(kid.g);
  {const g=SETS[0];BX(2.2,.14,1.2,M(0xf4f4f8),-2.5,1.05,-.6,g);CY(.08,.08,1,M(0x8a6a4a),-2.5,.5,-.6,g);CY(.62,.62,.05,M(0xffffff),-2.5,1.15,-.6,g);for(let i=0;i<9;i++){const c=[0xff4a6a,0xffd447,0x4aa0ff,0x5ad08a][i%4],x=-4.6+i*1.15,y=3.6+(i%3)*.45;SP(.34,M(c),x,y,-3.6,g).scale.y=1.25;BX(.02,1.6,.02,M(0x888888),x,y-1.2,-3.6,g)}}
  const cakeSpot=new THREE.Group();cakeSpot.position.set(-2.5,1.18,-.6);SETS[0].add(cakeSpot);{CY(.48,.48,.32,M(0xfff2e0),0,.16,0,cakeSpot);CY(.5,.5,.08,M(0xff6a9a),0,.33,0,cakeSpot);CY(.3,.3,.24,M(0xfff2e0),0,.48,0,cakeSpot);for(const x of[-.14,0,.14]){CY(.02,.02,.22,M(0x4aa0ff),x,.7,0,cakeSpot);SP(.05,MB(0xffb020),x,.86,0,cakeSpot)}}
  /* 방 꾸미기: 바닥 무늬와 뒷벽 앞 살림 */
  {const flat=(g,w,d,map,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map,transparent:true}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);g.add(m);return m};
    const pic=(g,w,h,map,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,transparent:true}));m.position.set(x,y,z);g.add(m)};
    const floorMap=draw=>canvasTex(1024,600,draw);
    const planks=(g,w,h,a)=>{for(let y=0,r=0;y<h;y+=40,r++){for(let x=-(r*97%200);x<w;x+=200){g.fillStyle=a[(r+(x/200|0)+3)%3];g.fillRect(x,y,198,38);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y,198,3)}g.fillStyle='rgba(60,30,10,.35)';g.fillRect(0,y+38,w,2)}};
    const rug=(c1,c2)=>canvasTex(256,160,(g,w,h)=>{g.fillStyle=c1;g.beginPath();g.ellipse(w/2,h/2,w/2-2,h/2-2,0,0,7);g.fill();g.strokeStyle=c2;g.lineWidth=8;for(const k of[.82,.55]){g.beginPath();g.ellipse(w/2,h/2,w/2*k,h/2*k,0,0,7);g.stroke()}});
    const A=SETS[0];flat(A,34,20,floorMap((g,w,h)=>planks(g,w,h,['#d9a972','#cf9c66','#e2b47e'])),0,.012,4);flat(A,6.4,3.6,rug('#ff9ab8','#fff2c8'),.2,.022,.2);
    const bunt=canvasTex(1024,96,(g,w,h)=>{g.strokeStyle='#8a4a5a';g.lineWidth=3;g.beginPath();g.moveTo(0,8);g.quadraticCurveTo(w/2,40,w,8);g.stroke();for(let i=0;i<22;i++){const x=20+i*46,y=8+Math.sin(i/21*Math.PI)*16;g.fillStyle=['#ff5a7a','#ffd447','#4ab0f0','#6ad08a','#a87ae0'][i%5];g.beginPath();g.moveTo(x-16,y);g.lineTo(x+16,y);g.lineTo(x,y+40);g.fill()}});
    pic(A,15,1.4,bunt,0,5.6,-4.4);
    for(const [x,c,h]of[[-6.4,0xff6a8a,1.1],[-5.4,0x5ab0f0,.75],[4.6,0xffd447,1],[5.7,0x8ad08a,.7],[6.4,0xc88ae8,1.2]]){BX(.9,h,.9,M(c),x,h/2,-3.6,A);BX(.92,h+.02,.14,M(0xffffff),x,h/2,-3.6,A);BX(.14,h+.02,.92,M(0xffffff),x,h/2,-3.6,A);for(const k of[-1,1])BX(.3,.18,.14,M(0xffffff),x+k*.17,h+.09,-3.6,A).rotation.z=k*.5}
    BX(3.4,.9,1,M(0xfff0f4),2.4,.45,-3.9,A);BX(3.5,.1,1.1,M(0xe87a9a),2.4,.95,-3.9,A);for(let i=0;i<6;i++){const x=1.1+i*.52;if(i%2){CY(.14,.1,.34,M([0xff6a6a,0x6ac0ff][i%4>1?1:0]),x,1.17,-3.9,A,10)}else{CY(.2,.2,.18,M(0xfff2d8),x,1.09,-3.9,A,12);SP(.08,M(0xe83a5a),x,1.23,-3.9,A)}}
    const B=SETS[1];flat(B,34,20,floorMap((g,w,h)=>{planks(g,w,h,['#3a3450','#342e48','#403a58'])}),0,.012,4);flat(B,6,3.4,rug('#2a2a6a','#4ae8ff'),.2,.022,.2);
    BX(3.4,.55,1.9,M(0x4a3a6a),5.6,.28,-3.2,B);BX(3.2,.24,1.75,M(0x6a7ae0),5.6,.66,-3.2,B);BX(.8,.22,1.2,M(0xf0f0ff),6.7,.86,-3.2,B);BX(.18,1.3,1.95,M(0x2a2240),7.35,.65,-3.2,B);
    for(const y of[3.1,4.4]){BX(3.6,.1,.5,M(0x6a4a8a),-5.6,y,-4.35,B);for(let i=0;i<6;i++){const x=-7+i*.56,c=[0xff5a7a,0x4ae8ff,0xffd447,0x7aff9a][(i+(y>4?1:0))%4];if(i%3===2){SP(.2,M(c),x,y+.28,-4.3,B)}else{BX(.24,.34+(i%2)*.2,.24,M(c),x,y+.25+(i%2)*.1,-4.3,B);SP(.14,M(0xffdcc0),x,y+.56+(i%2)*.2,-4.3,B)}}}
    pic(B,2.6,2,canvasTex(260,200,(g,w,h)=>{g.fillStyle='#c8d0f0';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0a1440');gr.addColorStop(1,'#3a2a6a');g.fillStyle=gr;g.fillRect(8,8,w-16,h-16);g.fillStyle='#fff2c0';g.beginPath();g.arc(200,48,18,0,7);g.fill();for(let i=0;i<8;i++){const bh=40+i*37%60;g.fillStyle='#141030';g.fillRect(10+i*30,h-8-bh,26,bh);g.fillStyle='#ffd86a';for(let y=h-bh;y<h-18;y+=14)g.fillRect(16+i*30+(y%3)*3,y,5,6)}g.fillStyle='#c8d0f0';g.fillRect(w/2-3,8,6,h-16)}),4.6,4.2,-4.5);
    BX(11,.08,.08,MB(0x4ae8ff),-1,5.6,-4.5,B);BX(11,.08,.08,MB(0xff4ac8),-1,5.45,-4.5,B);
    const C=SETS[2];flat(C,34,20,floorMap((g,w,h)=>{for(let y=0;y*46<h;y++)for(let x=0;x*46<w;x++){g.fillStyle=(x+y)%2?'#7fa4b4':'#a6c2cc';g.fillRect(x*46,y*46,46,46);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x*46+2,y*46+2,42,3)}}),0,.012,4);
    for(const x of[3.6,5.5]){for(const y of[.9,2.8]){BX(1.7,1.8,1.2,M(0xf0f2f6),x,y,-3.8,C);const a=CY(.55,.55,.08,M(0x8aa0b8),x,y-.1,-3.17,C,24);a.rotation.x=Math.PI/2;const b=CY(.42,.42,.09,M(y>2?0xc86a8a:0x4a90c8),x,y-.1,-3.15,C,24);b.rotation.x=Math.PI/2;BX(1.4,.24,.04,M(0x3a4a5a),x,y+.68,-3.18,C)}}
    BX(4.6,.1,.6,M(0x8a9aa8),-4.6,3.9,-4.25,C);for(let i=0;i<8;i++){const x=-6.6+i*.57,c=[0x4aa0e8,0xe86a8a,0x6ac87a,0xf0c040][i%4];BX(.36,.6,.3,M(c),x,4.25,-4.25,C);BX(.14,.14,.14,M(0xffffff),x+.06,4.62,-4.25,C)}
    for(const x of[-6.2,-5]){CY(.55,.42,.8,M(0xc8a070),x,.4,-3.6,C,14);for(let i=0;i<4;i++)SP(.24,M([0xf4f4f8,0x6a8ad8,0xe87a8a,0xf0d870][i]),x-.2+(i%2)*.4,.86+(i>1?.16:0),-3.6+(i%3)*.12,C)}
    BX(5,.03,.03,M(0x8a8a90),1,5.4,-4.4,C);for(const [x,c,w]of[[-1,0xe8e8f0,.7],[0,0x6a8ad8,.6],[1,0xe87a8a,.8],[2.2,0x8ac8a0,.6],[3.1,0xf0d870,.5]])BX(w,.9,.05,M(c),x,4.9,-4.4,C)}
  /* 게이머 방 */
  const screenC=document.createElement('canvas');screenC.width=256;screenC.height=160;const screenT=new THREE.CanvasTexture(screenC);
  function drawScreen(ok){const g=screenC.getContext('2d');g.fillStyle=ok?'#0c3a20':'#3a0c10';g.fillRect(0,0,256,160);g.textAlign='center';g.fillStyle=ok?'#7aff9a':'#ff6a6a';g.font='900 40px sans-serif';g.fillText(ok?'VICTORY!':'연결 끊김',128,84);g.font='bold 20px sans-serif';g.fillText(ok?'ping 3ms':'ping ---',128,122);screenT.needsUpdate=true}
  {const g=SETS[1];BX(2.4,.14,1.1,M(0x3a3a4a),-2.7,1.2,-.8,g);BX(.12,1.2,.9,M(0x22222a),-3.8,.6,-.8,g);BX(.12,1.2,.9,M(0x22222a),-1.6,.6,-.8,g);BX(1.7,1.1,.1,M(0x111118),-2.7,2,-1,g);const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.56,.96),MB(0xffffff,{map:screenT}));sc.position.set(-2.7,2,-.93);g.add(sc);BX(1.2,.08,.4,M(0x15151a),-2.7,1.32,-.45,g);
    for(let i=0;i<6;i++)CY(.14,.14,.42,M([0xff4a4a,0x4ae8ff,0x7aff4a][i%3]),2.6+(i%3)*.36,.22+Math.floor(i/3)*.43,-1,g,10)}
  /* 세탁실 */
  const washer=new THREE.Group();washer.position.set(-2.6,0,-1);SETS[2].add(washer);{BX(1.8,2,1.4,M(0xf4f6fa),0,1,0,washer);const r=CY(.6,.6,.1,M(0x8aa0b8),0,.95,.72,washer,24);r.rotation.x=Math.PI/2;const w=CY(.46,.46,.11,M(0x4a90c8),0,.95,.74,washer,24);w.rotation.x=Math.PI/2;BX(1.5,.3,.05,M(0x3a4a5a),0,1.82,.72,washer)}
  const foam=[...Array(60)].map((_,i)=>{const m=SP(rnd(.14,.4),MB(0xffffff,{transparent:true,opacity:.82}),0,0,0,SETS[2]);return{m,x:rnd(-5,5),z:rnd(-1.5,1.8),ph:rnd(0,9),r:i}});
  /* 김 · 분노 표시 */
  const steam=[...Array(14)].map((_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:0xffffff,transparent:true,depthWrite:false,opacity:0}));scene.add(s);return{s,ph:i/14,sd:i%2?1:-1}});
  const vein=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(128,128,g=>{g.strokeStyle='#ff1a10';g.lineWidth=16;g.lineCap='round';for(const[a,b,c,d,e,f]of[[20,52,52,52,52,20],[76,20,76,52,108,52],[108,76,76,76,76,108],[52,108,52,76,20,76]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,d,e,f);g.stroke()}}),transparent:true,depthTest:false}));scene.add(vein);
  const agent=actor(myOpt,2.5);headset(agent,2.5);scene.add(agent.g);
  const fx=[];const spk=(x,y,z,n,cols,sp)=>{for(let i=0;i<n;i++){const m=BX(.12,.12,.05,MB(cols[i%cols.length],{transparent:true}),x,y,z);fx.push({m,vx:rnd(-1,1)*sp,vy:rnd(1,6),vz:rnd(-1,1)*sp*.5,life:rnd(.6,1.6)})}};

  /* ---- 출동 1: 케이크 배달 ---- */
  const RZ=-70,road=new THREE.Group();road.position.set(0,0,RZ);road.visible=false;scene.add(road);
  floorP(11,100,M(0x4a4e5a),0,-35,road);floorP(60,100,M(0x6aa84a),0,-35,road).position.y=-.03;for(const x of[-5.5,5.5])BX(.3,.3,100,M(0xe8e4d8),x,.15,-35,road);
  const stripes=[...Array(16)].map((_,i)=>{const a=BX(.16,.03,2.6,MB(0xffffff),-1.6,.02,0,road),b=BX(.16,.03,2.6,MB(0xffffff),1.6,.02,0,road);return[a,b,i*6]});
  const houses=[...Array(14)].map((_,i)=>{const g=new THREE.Group(),sd=i%2?1:-1;road.add(g);const h=rnd(2,4.5);BX(3,h,3,M([0xe8a878,0x8ab0d8,0xd88a9a,0xc8c078][i%4]),0,h/2,0,g);BX(3.3,.4,3.3,M(0x7a3a2a),0,h+.2,0,g);for(const x of[-.7,.7])BX(.6,.7,.05,M(0xfff0b0,{emissive:0x806020}),x,h*.55,1.52,g);g.position.x=sd*9;return{g,off:i*5.5}});
  const scoot=new THREE.Group();road.add(scoot);{BX(.5,.4,1.5,M(0xe8302a),0,.55,0,scoot);BX(.6,.7,.3,M(0xe8302a),0,.9,-.75,scoot);for(const z of[-.8,.75]){const w=CY(.34,.34,.2,M(0x151515),0,.34,z,scoot,14);w.rotation.z=Math.PI/2}BX(.9,.08,.08,M(0x333333),0,1.3,-.75,scoot);BX(.9,.1,.7,M(0x8a8a92),0,.9,.8,scoot)}
  const boxG=new THREE.Group();boxG.position.set(0,1.18,.85);scoot.add(boxG);BX(.8,.55,.7,M(0xfff0f4),0,.1,0,boxG);BX(.82,.1,.72,M(0xff6a9a),0,.2,0,boxG);
  const rider=actor(myOpt,2.0);rider.g.position.set(0,.35,.1);rider.g.rotation.y=Math.PI;scoot.add(rider.g);
  const obst=[];
  function spawnObst(){const lane=[-3.2,0,3.2][Math.floor(Math.random()*3)],kind=Math.random()<.65?'car':'cone',g=new THREE.Group();road.add(g);
    if(kind==='car'){const c=[0x3a6ac8,0xd8a020,0x5aa06a,0x9a5ac0][Math.floor(Math.random()*4)];BX(1.7,.65,2.6,M(c),0,.7,0,g);BX(1.5,.6,1.3,M(0xbfe0f0),0,1.3,.1,g);for(const x of[-.85,.85])for(const z of[-.85,.85]){const w=CY(.32,.32,.2,M(0x151515),x,.32,z,g,12);w.rotation.z=Math.PI/2}for(const x of[-.6,.6])BX(.3,.18,.05,MB(0xff3020),x,.75,1.32,g)}
    else for(const x of[-.5,.5]){CY(.05,.34,.9,M(0xff7a1a),x,.45,0,g,10);CY(.19,.23,.16,M(0xffffff),x,.5,0,g,10)}
    g.position.set(lane,0,-48);obst.push({g,x:lane,r:kind==='car'?1.25:1,d:kind==='car'?1.8:.6,hit:false})}
  /* ---- 출동 2: 공유기 복구 ---- */
  const router=new THREE.Group();router.position.set(0,0,-140);router.visible=false;scene.add(router);
  floorP(24,16,M(0x22223a),0,0,router);{const w=new THREE.Mesh(new THREE.PlaneGeometry(30,14),M(0x2a2a52));w.position.set(0,5,-4);router.add(w)}
  BX(5.4,1,2,M(0xe8ecf4),0,.9,0,router);for(const x of[-2,2]){const a=CY(.09,.09,2.4,M(0x22222a),x,2.5,-.7,router,8);a.rotation.z=-x*.09}
  const leds=[-1.65,-.55,.55,1.65].map(x=>SP(.22,MB(0xff3a3a),x,1.1,1.02,router));
  const waves=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.8+i*.6,.07,8,30,Math.PI),MB(0x5aff8a,{transparent:true,opacity:0}));m.position.set(0,2.4,-.5);router.add(m);return m});
  for(let i=0;i<4;i++)BX(.12,.12,3,M([0xffd447,0x4aa0ff,0xff6a4a,0x5aff8a][i]),-1.5+i,.1,2.2,router);
  const tech=actor(myOpt,2.4);headset(tech,2.4);tech.g.position.set(-4,0,1);tech.g.rotation.y=.9;router.add(tech.g);
  /* ---- 출동 3: 비눗물 치우기 ---- */
  const laundry=new THREE.Group();laundry.position.set(0,0,-210);laundry.visible=false;scene.add(laundry);
  floorP(14,10,M(0x9ab4be),0,0,laundry);for(let x=-7;x<=7;x+=1.4)BX(.04,.02,10,M(0x7a949e),x,.01,0,laundry);for(let z=-5;z<=5;z+=1.4)BX(14,.02,.04,M(0x7a949e),0,.01,z,laundry);
  BX(14.4,2.4,.3,M(0xe8f2f6),0,1.2,-5.15,laundry);for(const x of[-7.15,7.15])BX(.3,1.2,10,M(0xe8f2f6),x,.6,0,laundry);
  const wm=new THREE.Group();wm.position.set(0,0,-4.2);laundry.add(wm);{BX(2,2.1,1.5,M(0xf4f6fa),0,1.05,0,wm);const r=CY(.62,.62,.1,M(0x8aa0b8),0,1,.77,wm,24);r.rotation.x=Math.PI/2;const w=CY(.48,.48,.11,M(0x4a90c8),0,1,.79,wm,24);w.rotation.x=Math.PI/2}
  const valve=new THREE.Group();valve.position.set(1.7,1.2,-4.3);laundry.add(valve);{const t=new THREE.Mesh(new THREE.TorusGeometry(.42,.09,8,20),M(0xe8302a));valve.add(t);BX(.8,.1,.1,M(0xe8302a),0,0,0,valve);BX(.1,.8,.1,M(0xe8302a),0,0,0,valve);CY(.1,.1,1.2,M(0x8a8a92),0,-.6,-.1,valve,8)}
  const mop=actor(myOpt,2.3);laundry.add(mop.g);{CY(.05,.05,1.7,M(0x8a6a4a),.55,1,.5,mop.g,6).rotation.x=.75;BX(.9,.14,.35,M(0x4a7ac8),.55,.12,1.1,mop.g)}
  const bubs=[];
  function spawnBub(x,z){const g=new THREE.Group();laundry.add(g);for(let i=0;i<5;i++)SP(rnd(.2,.42),MB(0xffffff,{transparent:true,opacity:.85}),rnd(-.35,.35),rnd(.2,.55),rnd(-.35,.35),g);const sx=x==null?0:x,sz=z==null?-3:z;bubs.push({g,x:sx,z:sz,tx:rnd(-6,6),tz:rnd(-2.6,4.2),t:0})}

  /* ---- 시상식 ---- */
  const hall=new THREE.Group();hall.position.set(0,0,-280);hall.visible=false;scene.add(hall);
  {const w=new THREE.Mesh(new THREE.PlaneGeometry(36,18),MB(0xffffff,{map:wallTex('#3a0a2a','#8a1a3a',(g,w,h)=>{g.fillStyle='#ffd447';g.font='900 34px sans-serif';g.textAlign='center';g.fillText('🏆 이달의 친절 상담원 🏆',w/2,62);for(let i=0;i<120;i++)g.fillRect(Math.random()*w,Math.random()*h,3,3)})}));w.position.set(0,7,-5);hall.add(w);floorP(36,20,M(0x5a1a2a),0,3,hall);CY(1.6,1.8,.7,M(0xffd447),0,.35,0,hall,28)}
  const winner=actor(myOpt,2.7);headset(winner,2.7);winner.g.position.set(0,.7,0);hall.add(winner.g);
  const cup=new THREE.Group();cup.position.set(0,4,.4);hall.add(cup);{const gm=M(0xffc830,{emissive:0x7a5200});CY(.45,.2,.6,gm,0,.3,0,cup);CY(.08,.08,.4,gm,0,-.15,0,cup,8);BX(.6,.14,.6,M(0x22222a),0,-.4,0,cup);for(const x of[-.5,.5]){const t=new THREE.Mesh(new THREE.TorusGeometry(.17,.05,8,14),gm);t.position.set(x,.35,0);cup.add(t)}}
  const guests=[0,1,2].map(i=>{const a=actor([{male:false,age:38,skin:0xf2c9a8,hair:0x3a2014,outfit:outfit(0xe84a7a,0x3a3a5a)},{male:true,age:21,skin:0xffdcc0,hair:0x1a1410,outfit:outfit(0x2aa06a,0x22222a)},{male:false,age:72,skin:0xe6b48c,hair:0xd8d8d8,outfit:outfit(0x8a5ac0,0x5a4a3a)}][i],2.4);a.g.position.set([-3.4,3.4,-5.4][i],0,[.6,.6,-.8][i]);a.g.rotation.y=[.4,-.4,.6][i];hall.add(a.g);return a});

  /* ---- 화면 ---- */
  const el=(c,html)=>{const e=document.createElement('div');e.className=c;if(html)e.innerHTML=html;wrap.appendChild(e);return e};
  const vig=el('vig'),flashE=el('flashw'),dmg=el('dmg');
  const hud=el('hud','<b class="hp"></b><div class="mid"></div><b class="rt"></b>');const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const angerE=el('anger','화난 정도<div><u></u></div>'),angU=angerE.querySelector('u');
  const bub=el('bub'),meB=el('me'),ear=el('ear'),picks=el('picks'),obj=el('obj'),stars=el('stars'),msg=el('msg'),big=el('bigmsg');
  let bigT=0,msgT=0,meT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.6};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.3};
  const reply=(t,s)=>{meB.textContent=t;meB.classList.add('on');meT=s||1.4};
  const html=(e,t)=>{if(e._h!==t){e._h=t;e.innerHTML=t}};
  const show=(e,on)=>e.classList.toggle('on',!!on);
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(h,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=h+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.8?68:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',call=0,ph='',T=0,clock=0,mist=0,callMist=0,anger=80,shake=0,fadeDmg=0,flashA=0,end=null,joyHeld=false;
  let R=null,Q=null,G=null,starLog=[],listens=0,goodPicks=0,hitsN=0,cut=0;
  const C=()=>CALLS[call];
  function err(why){mist++;callMist++;anger=clamp(anger+12,0,100);fadeDmg=.5;shake=.3;sndBad();say(why+' (실수 +1)',1.8)}
  function calm(v){anger=clamp(anger-v,0,100)}
  function hideAll(){[bub,meB,ear,picks,obj,stars,angerE].forEach(e=>show(e,false));ear.classList.remove('go')}
  function setPhase(p){ph=p;T=0;hideAll();SETS.forEach((g,i)=>g.visible=(p==='ring'||p==='listen'||p==='pick'||p==='go'||p==='happy')&&i===call);road.visible=p==='act'&&call===0;router.visible=p==='act'&&call===1;laundry.visible=p==='act'&&call===2;hall.visible=p==='award'}
  function startCall(){callMist=0;anger=80;setPhase('ring');drawScreen(false);cakeSpot.visible=false;kid.g.visible=true;sndRing();shout('📞 '+(call+1)+'번째 전화',1.4)}
  function startListen(){setPhase('listen');R={i:0,n:0,pause:0,used:false,wait:.4}}
  function startPick(n){setPhase('pick');const q=C().picks[n],order=shuffle([0,1,2,3]);Q={n,opts:order.map(k=>({k,t:q.a[k]})),done:0,dead:{}};const keysD=['w','a','d','s'],arrow={w:'↑',a:'←',d:'→',s:'↓'};
    picks.innerHTML='<div class="q">'+q.q+' (W A S D 로 선택)</div>'+keysD.map((d,i)=>`<button class="${d}" data-d="${d}"><i>${arrow[d]}</i><span>${Q.opts[i].t}</span></button>`).join('');
    picks.querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();press(b.dataset.d)}))}
  function choose(d){if(!Q||Q.done||T<.35||Q.dead[d])return;const i=['w','a','d','s'].indexOf(d),o=Q.opts[i],btn=picks.querySelector('button.'+d);
    if(o.k===0){btn.classList.add('good');Q.done=1.3;goodPicks++;calm(22);sndGood();reply(o.t,1.8);shout('👍 좋은 응대!',1)}
    else{btn.classList.add('bad');Q.dead[d]=1;err(['그 말은 더 화나게 해요','손님 표정이 굳었어요','그건 해결이 아니에요'][o.k-1])}}
  function startGo(){setPhase('go');shout(C().go,1.6);sndGood()}
  function startAct(){setPhase('act');
    if(call===0){obst.splice(0).forEach(o=>road.remove(o.g));G={x:0,vx:0,dist:0,sp:0,next:.6,inv:0,done:0}}
    else if(call===1){const len=[3,4,5,6];G={rounds:len.map(n=>[...Array(n)].map(()=>'wasd'[Math.floor(Math.random()*4)])),r:0,i:0,done:0,flash:0};leds.forEach(l=>l.material.color.setHex(0xff3a3a))}
    else{bubs.splice(0).forEach(b=>laundry.remove(b.g));G={x:0,z:2,vx:0,vz:0,hd:Math.PI,got:0,need:16,made:0,next:0,turn:0,done:0};for(let i=0;i<6;i++){spawnBub();G.made++}}}
  function startHappy(){setPhase('happy');const n=clamp(5-callMist,1,5);starLog.push(n);anger=0;sndWin();flashA=.5;if(call===0)cakeSpot.visible=true;if(call===1)drawScreen(true)}
  function nextCall(){if(call<2){call++;startCall()}else finish()}
  function finish(){state='win';setPhase('award');const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,stars:starLog.slice(),listens,goodPicks,hits:hitsN,interrupts:cut,time:Math.round(clock)}};sndWin();flashA=.8;shout('이달의 친절 상담원!',3)}

  /* ---- 입력 ---- */
  function press(d){
    if(state!=='play')return;
    if(ph==='pick')choose(d);
    else if(ph==='act'&&call===1&&G&&!G.done&&T>.6){const seq=G.rounds[G.r];
      if(seq[G.i]===d){G.i++;sndPop();if(G.i>=seq.length){leds[G.r].material.color.setHex(0x5aff8a);G.r++;G.i=0;G.flash=.6;sndGood();if(G.r>=4){G.done=1.6;shout('📶 복구 완료!',1.4)}}}
      else{G.i=0;err('코드를 잘못 눌렀어요 — 이 줄 처음부터')}}}
  function kdown(){
    if(state!=='play')return;
    if(ph==='listen'&&R){if(R.pause>0&&!R.used){R.used=true;listens++;calm(9);sndGood();reply(['아, 그러셨군요…','네, 네. 듣고 있어요.','저런, 정말요?','그럼요, 이해합니다.'][R.i%4],1.1);spk(0,3,.5,8,[0x5aff8a,0xffffff],2)}
      else if(R.pause<=0&&R.wait<=0){cut++;err('“제 말 끊지 마세요!”');R.wait=.7}}
    else if(ph==='act'&&call===2&&G&&!G.done&&G.got>=G.need){if(hyp(G.x-1.2,G.z+3.2)<2){G.turn++;sndPop();shake=.1;if(G.turn>=6){G.done=1.6;shout('🔧 밸브 잠금!',1.4);sndWin()}}else say('빨간 밸브 앞으로 가서 K',1.2)}}
  const kmap={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'};
  const kd=e=>{const c=e.code,d=kmap[c];if(d){keys[d]=1;e.preventDefault();if(!e.repeat)press(d)}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}};
  const ku=e=>{const d=kmap[e.code];if(d)keys[d]=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=el('stick','<i></i>'),kb=el('btn k','K');
  const rs=document.createElement('button');rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:60px;z-index:5;padding:5px 10px;border-radius:14px;border:2px solid #fff8;background:#0a122acc;color:#fff;font:700 12px "Noto Sans KR",sans-serif;cursor:pointer';wrap.appendChild(rs);
  let rsT=0;function restartAsk(){if(state!=='play')return;if(rsT>0){rsT=0;startGame();return}rsT=2.6}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z]};

  function startGame(){mist=0;clock=0;call=0;end=null;starLog=[];listens=goodPicks=hitsN=cut=0;fx.splice(0).forEach(f=>scene.remove(f.m));msg.classList.remove('on');state='play';startCall()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false,resultShown=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}if(meT>0){meT-=dt;if(meT<=0)meB.classList.remove('on')}
    if(rsT>0)rsT-=dt;
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=9*dt;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;f.m.rotation.x+=dt*6;f.m.material.opacity=clamp(f.life*1.6,0,1);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    if(state==='ready')return;
    T+=dt;
    const jm=hyp(joy.x,joy.y);if(jm>.6&&!joyHeld){joyHeld=true;press(Math.abs(joy.x)>Math.abs(joy.y)?(joy.x<0?'a':'d'):(joy.y<0?'w':'s'))}else if(jm<.3)joyHeld=false;
    if(state==='win'){if(Math.random()<.35)spk(rnd(-6,6),7,-280+rnd(-2,2),4,[0xffd447,0xff4a8a,0x5ab0ff,0x5aff8a],2);
      if(T>5.5&&!resultShown){resultShown=true;const f=mist,g=end.grade;overlay(`<h2>🏆 이달의 친절 상담원!</h2><p>화난 손님 세 분이 모두 웃으며 전화를 끊었다. 센터에 감사 편지가 도착했다!</p><div class="rep"><b>손님 만족도</b><br>${CALLS.map((c,i)=>c.who+' '+'★'.repeat(starLog[i]||0)).join('<br>')}<br>맞장구 ${listens}번 · 배달 충돌 ${hitsN}번 · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${end.score}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)}return}
    clock+=dt;
    if(ph==='ring'){if(T>1.6)startListen()}
    else if(ph==='listen'){const line=C().rant[R.i];
      if(R.pause>0){R.pause-=dt;if(R.pause<=0){if(!R.used){anger=clamp(anger+5,0,100);say('맞장구를 놓쳤어요… 초록색일 때 K',1.4)}R.i++;R.n=0;R.used=false;R.wait=.15;if(R.i>=C().rant.length)startPick(0)}}
      else{if(R.wait>0)R.wait-=dt;const before=Math.floor(R.n);R.n=Math.min(line.length,R.n+dt*15);if(Math.floor(R.n)!==before&&Math.floor(R.n)%2===0)sndTick();if(R.n>=line.length){R.pause=1.25;R.used=false}}}
    else if(ph==='pick'){if(Q.done>0){Q.done-=dt;if(Q.done<=0){if(Q.n===0)startPick(1);else startGo()}}}
    else if(ph==='go'){if(T>1.7)startAct()}
    else if(ph==='act')stepAct(dt);
    else if(ph==='happy'){if(Math.floor(T*4)!==Math.floor((T-dt)*4)&&T<3)spk(rnd(-3,3),5,0,6,[0xffd447,0xff4a8a,0xffffff],2);if(T>4.6)nextCall()}}
  function stepAct(dt){
    const[ix,iz]=inDir();
    if(call===0){G.inv=Math.max(0,G.inv-dt);if(G.done){G.done-=dt;if(G.done<=0)startHappy();return}
      G.sp+=((G.inv>.9?5:17)-G.sp)*Math.min(1,dt*2.5);G.dist+=G.sp*dt;G.vx+=(ix*9-G.vx)*Math.min(1,dt*9);G.x=clamp(G.x+G.vx*dt,-4.5,4.5);
      G.next-=dt;if(G.next<=0&&G.dist<225){G.next=rnd(.85,1.15);spawnObst()}
      for(let i=obst.length-1;i>=0;i--){const o=obst[i];o.g.position.z+=G.sp*dt;const z=o.g.position.z;if(!o.hit&&G.inv<=0&&Math.abs(z)<o.d&&Math.abs(G.x-o.x)<o.r){o.hit=true;hitsN++;G.inv=1.6;err('쿵! 케이크가 흔들렸어요')}if(z>8){road.remove(o.g);obst.splice(i,1)}}
      if(G.dist>=260){G.done=1.4;shout('🎂 도착!',1.2);sndWin()}}
    else if(call===1){G.flash=Math.max(0,G.flash-dt);if(G.done){G.done-=dt;if(G.done<=0)startHappy()}}
    else{if(G.done){G.done-=dt;if(G.done<=0)startHappy();return}
      G.vx+=(ix*8-G.vx)*Math.min(1,dt*4.5);G.vz+=(iz*8-G.vz)*Math.min(1,dt*4.5);G.x=clamp(G.x+G.vx*dt,-6.3,6.3);G.z=clamp(G.z+G.vz*dt,-3.2,4.4);if(hyp(G.vx,G.vz)>.8)G.hd=Math.atan2(G.vx,G.vz);
      G.next-=dt;if(G.next<=0&&G.made<G.need&&bubs.length<7){G.next=.9;spawnBub();G.made++}
      for(let i=bubs.length-1;i>=0;i--){const b=bubs[i];b.t+=dt;const k=Math.min(1,dt*2.2);b.x+=(b.tx-b.x)*k;b.z+=(b.tz-b.z)*k;if(b.t>.6&&hyp(b.x-G.x,b.z-G.z)<1.15){G.got++;sndPop();spk(b.x,.8,-210+b.z,10,[0xffffff,0xaee4ff],3);laundry.remove(b.g);bubs.splice(i,1)}}
      if(G.got>=G.need&&!G.told){G.told=true;shout('이제 밸브를 잠가요!',1.4)}}}

  /* ---- 그리기 ---- */
  const camNow={x:0,y:3,z:9,lx:0,ly:1.8,lz:0};
  function setCam(x,y,z,lx,ly,lz){let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.35;sy=rnd(-1,1)*shake*.3}cam.position.set(x+sx,y+sy,z);cam.lookAt(lx+sx,ly+sy,lz);cam.updateMatrixWorld()}
  function draw(){
    const t=performance.now()/1000,port=wrap.clientWidth<wrap.clientHeight,c=CUSTS[call],mad=anger/100;
    const talking=ph==='listen'&&R&&R.pause<=0,inRoom=state==='ready'||ph==='ring'||ph==='listen'||ph==='pick'||ph==='go'||ph==='happy';
    steam.forEach(s=>s.s.visible=false);vein.visible=false;redL.intensity=0;agent.g.visible=inRoom;
    if(state==='ready'){SETS[0].visible=true}
    if(inRoom){
      const happy=ph==='happy';c.g.position.set(.2+(mad>.4&&!happy?Math.sin(t*38)*.04*mad:0),happy?Math.abs(Math.sin(t*6))*.3:0,-.6+(talking?.35:0));c.g.scale.setScalar(1+(talking?mad*.1+Math.abs(Math.sin(t*11))*.035:mad*.05));
      pose(c,happy?'cheers':talking?(R.i%2?'flinch':'wave'):ph==='pick'&&anger>60?'flinch':'idle',t*(happy?7:talking?7:1.4));
      pose(kid,happy?'cheers':'flinch',t*(happy?8:1.2));
      redL.intensity=happy?0:mad*(talking?1.1:.5);hemi.intensity=.95;
      const hy=c.g.position.y+(call===2?2.3:2.5)*c.g.scale.y;
      if(!happy&&anger>35){vein.visible=true;vein.position.set(c.g.position.x+.75,hy+.35,.2);vein.scale.setScalar((.35+mad*.45)*(1+.18*Math.sin(t*10)));
        steam.forEach(s=>{const u=(t*1.1+s.ph)%1;s.s.visible=true;s.s.position.set(c.g.position.x+s.sd*(.55+u*.8),hy-.1+u*1.1,-.2);s.s.scale.setScalar(.25+u*.8);s.s.material.opacity=(1-u)*mad*.85})}
      if(call===2)foam.forEach(f=>{const n=happy?0:Math.round(12+mad*48);f.m.visible=f.r<n;f.m.position.set(f.x,.2+Math.abs(Math.sin(t*1.5+f.ph))*.3+(f.r%5===0?((t*.4+f.ph)%1)*2.4:0),f.z)});
      washer.rotation.z=happy?0:Math.sin(t*30)*.02;
      const d=(port?12.5:9.6)-(talking?.5:0);setCam(0,3.1,d-.6,0,port?2.1:2.4,-.6);
      /* 내 캐릭터는 화면 왼쪽 앞 */
      const dist=5,hw=dist*Math.tan(cam.fov*Math.PI/360)*cam.aspect,k=port?.62:1;agent.g.scale.setScalar(k);agent.g.position.set(-hw*(port?.66:.76),port?.35:-.15,d-.6-dist);agent.g.rotation.y=Math.PI*.8;
      pose(agent,happy?'cheers':meT>0?'wave':'idle',t*(happy?7:meT>0?6:1))}
    else if(ph==='act'&&call===0){
      scoot.position.set(G.x,G.inv>.9?Math.abs(Math.sin(t*30))*.12:0,0);scoot.rotation.z=-G.vx*.035;boxG.rotation.z=Math.sin(t*14)*(.03+(G.inv>0?.25*G.inv:0));pose(rider,'sit',t);
      stripes.forEach(([a,b,o])=>{const z=((o+G.dist)%96)-80;a.position.z=b.position.z=z});houses.forEach(h=>{h.g.position.z=((h.off+G.dist)%77)-64});
      setCam(G.x*.5,port?6.8:5.2,RZ+(port?9:7.4),G.x*.5,.8,RZ-6)}
    else if(ph==='act'&&call===1){pose(tech,G.done?'cheers':'lift',t*5);waves.forEach((w,i)=>{w.material.opacity=G.r>i?(.5+.45*Math.sin(t*5-i)):0});router.rotation.y=G.flash>0?Math.sin(t*40)*.03:0;
      setCam(0,5,-140+(port?14:9.5),0,1.5,-140)}
    else if(ph==='act'){mop.g.position.set(G.x,0,G.z);mop.g.rotation.y=G.hd;pose(mop,hyp(G.vx,G.vz)>1?'run':'idle',t*7);bubs.forEach((b,i)=>{b.g.position.set(b.x,Math.abs(Math.sin(t*3+i))*.12,b.z)});
      valve.rotation.z=G.turn*1.05+(G.got>=G.need?Math.sin(t*9)*.1:0);valve.scale.setScalar(G.got>=G.need&&!G.done?1.2+.15*Math.sin(t*8):1);wm.rotation.z=G.done?0:Math.sin(t*32)*.025;
      setCam(G.x*(port?.7:.3),port?14:11,-210+G.z*(port?.3:0)+(port?10.5:10.5),G.x*(port?.7:.3),0,-210-.4+G.z*(port?.3:0))}
    else{pose(winner,'cheers',t*6);guests.forEach((g,i)=>{pose(g,'clap',t*7+i);g.g.position.y=Math.abs(Math.sin(t*6+i))*.2});cup.position.y=4.1+Math.sin(t*3)*.15;cup.rotation.y=t*1.4;const u=Math.min(1,T/4);setCam(Math.sin(T*.5)*1.5,4.2,-280+(port?17:12)-u*2,0,2.4,-280)}
    renderer.render(scene,cam);
    /* HUD */
    const play=state==='play';hpE.textContent=play?'통화 '+(call+1)+' / 3':'';rtE.textContent=play?'실수 '+mist:'';html(midE,play?C().nm:'');midE.style.display=play&&C()?'':'none';
    rs.style.display=play?'':'none';rs.textContent=rsT>0?'정말? 한 번 더!':'↻ 처음부터 (R)';
    show(angerE,play&&(ph==='ring'||ph==='listen'||ph==='pick'));angU.style.width=anger+'%';
    if(play&&ph==='listen'&&R){show(bub,true);bub.classList.toggle('calm',anger<40);html(bub,'<small>📞 '+C().who+'</small>'+C().rant[R.i].slice(0,Math.floor(R.n))+(R.pause>0?'':'▌'));show(ear,true);const go=R.pause>0&&!R.used;ear.classList.toggle('go',go);html(ear,go?'K ! 맞장구 치기':R.pause>0?'👂 잘 듣고 있어요':'듣는 중… 말 끊지 않기')}
    else if(play&&ph==='pick'){show(bub,true);html(bub,'<small>📞 '+C().who+'</small>'+(Q.n===0?'“…그래서, 어쩔 건데요?!”':'“…그럼 어떻게 해 주실 건데요?”'));show(picks,true)}
    else if(play&&ph==='happy'){show(bub,true);bub.classList.add('calm');html(bub,'<small>📞 '+C().who+'</small>'+C().happy);const n=starLog[starLog.length-1],k=Math.min(n,Math.floor(T*4));show(stars,T>.4);stars.style.top=port?'66%':'70%';html(stars,'★'.repeat(k)+'☆'.repeat(5-k)+'<small>손님 만족도</small>')}
    else{show(bub,false);show(picks,false)}
    if(play&&ph==='act'){show(obj,true);
      if(call===0)html(obj,'🛵 <b>A · D</b> 로 피해서 케이크 배달!<div class="bar2"><u style="width:'+Math.min(100,Math.round(G.dist/2.6))+'%"></u></div>');
      else if(call===1){const seq=G.rounds[Math.min(G.r,3)],ar={w:'↑',a:'←',s:'↓',d:'→'};html(obj,G.done?'📶 연결 성공!':'💻 복구 코드 '+(G.r+1)+' / 4 — 순서대로 W A S D<div class="seq">'+seq.map((d,i)=>'<b class="'+(i<G.i?'ok':i===G.i?'cur':'')+'">'+ar[d]+'</b>').join('')+'</div>')}
      else html(obj,G.got<G.need?'🫧 <b>W A S D</b> 거품 치우기 '+G.got+' / '+G.need+'<div class="bar2"><u style="width:'+Math.round(G.got/G.need*100)+'%"></u></div>':'🔧 빨간 밸브 앞에서 <b>K</b> 연타! '+G.turn+' / 6<div class="bar2"><u style="width:'+Math.round(G.turn/6*100)+'%"></u></div>')}
    else show(obj,false);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 62%,rgba(20,0,30,.35) 100%)'}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[상담원 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__agDbg={keys,joy,press,kdown,step:dt=>step(dt),draw,startGame,cleanup:()=>cleanup(),get state(){return state},get ph(){return ph},get call(){return call},get R(){return R},get Q(){return Q},get G(){return G},obst,bubs,get mist(){return mist},get anger(){return anger},get T(){return T}};
  rdFont();
  drawScreen(false);
  overlay(`<h2 class="howh">📞 오늘의 긴급 통화</h2><p>머리끝까지 화난 손님 셋이 전화를 걸어 왔다.<br>모두 웃게 만들어라!</p><p>K 경청 (숨 고를 때만) · W A S D 좋은 말 고르기<br>말 끊으면 혼난다. 케이크 배달과 공유기 복구는 직접!</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop)
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_agent={title:'상담원 게임',run};
})();
