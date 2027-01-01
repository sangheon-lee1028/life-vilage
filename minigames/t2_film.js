/* ===== 🎬 영화감독 게임 — 현장의 지휘자: 다중 카메라 앵글 전환 & 큐사인 디렉팅 (직업별 미니게임 · 영화감독 3→4단계) =====
 * 블록버스터 야외 세트장. 주인공은 인생 마을 캐릭터(생김새 그대로)가 메가폰을 든 감독이 된다.
 * W A S D : 세트장을 누빈다. 붉은 SFX 링(폭파·낙하 소품)과 레일 위 달리 카메라를 피하고, 레일 앞 파란 가이드 패드를 밟으면 달리 카메라가 그 자리로 정렬된다.
 * K       : ① 황금 큐 마크 위 = 필요한 카메라가 프레임에 들어오고 타이밍 링이 겹칠 때 큐사인("액션!" · "폭파 큐!" · "클로즈업 컷!")
 *           ② 붉은 느낌표(NG 유발 변수) 가까이 = "잠깐! 스톱! 세팅 다시!" 긴급 차단
 * 큐에 성공하면 그 카메라 화면으로 넘어가 배우의 연기를 WASD · K 박자로 지휘한다(3D 배우 장면). 찍힌 장면은 마지막 영화제에서 상영된다.
 * 액션 합(트래킹) → SFX 폭파(와이드) → 감정 클로즈업(클로즈업)을 끊김 없이 이으면 원테이크 콤보! 완성도 100%면 크랭크업.
 * NG 3회면 그 씬을 다시 찍는다. 시간 제한 없음, 점프 키 없음. 실수 = NG(방치 사고 · 애매한 컷 누적) · 폭파/낙하/달리 충돌
 * 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const X0=-13.4,X1=13.4,Z0=-7.2,Z1=8.6,TR=.4,RAILZ=5.4;
const OB=[[-9.6,-6.0,-2.2,-.4],[10.4,12.4,-7.6,-5.4],[-13.6,-11.4,-6.4,-4.2],[-12.4,-8.8,6.0,7.9],[8.2,10.2,-4.5,-2.7]];
const PADS=[-8,0,8],PADZ=7.3;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgFm{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgFm canvas.main{display:block;width:100%;height:100%}
#mgFm .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgFm .hud b{font-size:20px;white-space:nowrap}
#mgFm .hud .mid{text-align:center;font-size:17px}
#mgFm .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgFm .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgFm .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgFm .bar.f i{background:#7ed957}


#mgFm .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgFm .msg.on{opacity:1}
#mgFm .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgFm .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgFm .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgFm .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgFm .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgFm .ov b{font-weight:800;color:#fff3b0}
#mgFm .ov .keys{font-size:15px;color:#ffe9a8}
#mgFm .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgFm .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgFm .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgFm .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgFm .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgFm .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgFm .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgFm .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgFm .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgFm .ic ul.rl li.w{border-left-color:#ff5a48}
#mgFm .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgFm .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgFm .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgFm .ov{padding:20px 16px 44px}#mgFm .ic{gap:10px;padding:26px 22px 22px}#mgFm .ic h2{font-size:34px}#mgFm .ic p.lead{font-size:18px;line-height:1.4}#mgFm .ic ul.rl{gap:6px}#mgFm .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgFm .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgFm .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgFm .ic h2{font-size:36px}#mgFm .ic ul.rl li{font-size:16px}}
#mgFm .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgFm .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgFm .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgFm .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgFm .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgFm .bar{height:5px;margin-top:2px}#mgFm .hud b{font-size:16px}}
@media (pointer:coarse){#mgFm .stick{display:block}#mgFm .btn{display:flex}}







#mgFm canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgFm .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFm .radio.on{opacity:1}
#mgFm .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgFm .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgFm .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgFm .radio{top:36px;font-size:11.5px}#mgFm canvas.map{top:34px;width:90px;height:58px}#mgFm .hud b{font-size:16px}}

#mgFm .ov{background:rgba(6,10,6,.94)}
#mgFm .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgFm .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgFm .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgFm .ic ul.rl li b{color:#ffe27a}
#mgFm .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgFm .ic p.lead{font-size:20px}#mgFm .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgFm .ic ul.rl li{font-size:16px}}
#mgFm canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgFm .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgFm .fade.on{opacity:.85}
#mgFm .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgFm .bigmsg.on{opacity:1;transform:scale(1)}
#mgFm .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgFm .gauge.on{display:block}
#mgFm .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgFm .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgFm .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgFm .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgFm .msg{font-size:28px;color:#fff}
#mgFm .hud b{font-size:22px}
@media (max-width:600px){#mgFm .bigmsg{font-size:44px}}
`;
const CSS2=`#mgFm .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgFm .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #ffd447;overflow:hidden;position:relative}#mgFm .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#e8a020,#fff0a0);text-decoration:none}
#mgFm .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000;color:#fff3d0}
#mgFm .flashw{position:absolute;inset:0;background:#fff6c8;opacity:0;pointer-events:none}
#mgFm .chip{position:absolute;left:50%;top:58px;transform:translateX(-50%);display:flex;gap:8px;pointer-events:none;font:800 15px 'Noto Sans KR',sans-serif;flex-wrap:wrap;justify-content:center;max-width:94vw}
#mgFm .chip span{padding:4px 12px;border-radius:14px;background:#201808dd;color:#fff3d0;border:2px solid #ffd44766}#mgFm .chip span.hot{border-color:#ff5a4a;color:#ffb0a0}#mgFm .chip span.ok{border-color:#6aff9a;color:#9affcc}
#mgFm .film{position:absolute;inset:8px;border:3px solid rgba(255,212,71,.35);border-radius:6px;pointer-events:none;transition:border-color .25s,box-shadow .25s}#mgFm .film.on{border-color:#ffd447;box-shadow:0 0 22px #ffd447 inset,0 0 18px #ffd447}
#mgFm .film i{position:absolute;right:14px;top:10px;font:800 12px 'Noto Sans KR',sans-serif;color:#ff5a4a;letter-spacing:1px;text-shadow:0 1px 3px #000;font-style:normal}
#mgFm .slate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-4deg);width:min(420px,84vw);background:#15110a;border:4px solid #fff;border-radius:8px;color:#fff;font:800 22px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 10px 40px #000;overflow:hidden;z-index:30;pointer-events:none}
#mgFm .slate b{display:block;height:34px;background:repeating-linear-gradient(115deg,#fff 0 22px,#111 22px 44px);transform-origin:left bottom;animation:clap .5s ease-in .35s both}
#mgFm .slate div{padding:16px 10px}#mgFm .slate small{display:block;font-size:14px;color:#ffd447;margin-top:6px}
@keyframes clap{0%{transform:rotate(-26deg)}60%{transform:rotate(0)}100%{transform:rotate(0)}}
#mgFm .chip{top:44px;left:auto;right:10px;transform:none;flex-direction:column;align-items:stretch;gap:3px;width:min(300px,56vw);max-width:none}
#mgFm .chip span{display:block;text-align:left;font-size:14px;padding:4px 10px;border-radius:10px;background:#140e04dd;border:2px solid #ffffff44;color:#ffe9c0}
#mgFm .chip span.ok{border-color:#4aff8a;color:#b8ffd0;background:#0c2a14ee}#mgFm .chip span.hot{border-color:#ff5a4a;color:#ffc0b4;background:#2a0c08ee}
#mgFm .chip span b{margin-right:8px}#mgFm .chip span.ok small{display:none}#mgFm .chip span small{display:block;font-size:12px;opacity:.85;font-weight:600;margin-top:2px}
#mgFm .prompt{bottom:70px!important;font-size:30px!important;padding:12px 30px!important;font-weight:900!important}
#mgFm .rep{margin:8px auto;text-align:left;font:600 13px 'Noto Sans KR',sans-serif;color:#fff3d0;background:#201808;border:2px solid #ffd447;border-radius:10px;padding:8px 12px;max-width:min(330px,78vw)}#mgFm .rep b{color:#ffd447}
#mgFm.take .hud,#mgFm.take .scoop,#mgFm.take .chip,#mgFm.take .prompt,#mgFm.take .rsbtn,#mgFm.take .film i,#mgFm.show .hud,#mgFm.show .scoop,#mgFm.show .chip,#mgFm.show .prompt,#mgFm.show .rsbtn,#mgFm.show .film{display:none!important}
#mgFm .lane{position:absolute;left:50%;transform:translateX(-50%);bottom:max(28px,env(safe-area-inset-bottom));width:min(94vw,640px);height:84px;border-radius:42px;background:#000b;border:2px solid #ffd44788;display:none;overflow:hidden;pointer-events:none}
#mgFm .lane.on{display:block}#mgFm .lane .hit{position:absolute;left:18%;top:50%;width:68px;height:68px;margin:-34px;border-radius:50%;border:5px solid #fff;box-shadow:0 0 16px #fff8}
#mgFm .lane .nt{position:absolute;top:50%;width:58px;height:58px;margin:-29px;border-radius:50%;display:grid;place-items:center;font:900 30px 'Noto Sans KR',sans-serif;color:#1a1004;background:#ffd447;border:3px solid #fff}
#mgFm .lane .nt.k{background:#ff5a48;color:#fff}#mgFm .lane .nt.good{background:#5aff8a;color:#06301a}#mgFm .lane .nt.bad{background:#555;color:#bbb}
#mgFm .cue{position:absolute;left:0;right:0;top:12%;text-align:center;font:900 34px 'Do Hyeon','Noto Sans KR',sans-serif;color:#fff;text-shadow:0 3px 0 #000,0 0 18px #000;display:none;pointer-events:none;padding:0 10px}
#mgFm .cue.on{display:block}#mgFm .cue small{display:block;font-size:15px;color:#ffd447;margin-bottom:4px}
#mgFm.take .msg{top:64%}#mgFm.take .bigmsg{top:30%}
@media (pointer:coarse){#mgFm .lane{bottom:180px;height:72px}}
@media (max-width:600px){#mgFm .cue{font-size:25px}#mgFm .chip{width:48vw}#mgFm .chip span{font-size:11.5px!important;padding:2px 7px!important}#mgFm .chip span small{display:none}}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.userData={c};return t}
const HX=c=>'#'+('000000'+c.toString(16)).slice(-6);const KIND={act:{n:'액션 합',cam:'track',cn:'트래킹',cue:'액션!',col:0x4aa0ff,ic:'액션'},sfx:{n:'SFX 폭파',cam:'wide',cn:'와이드',cue:'폭파 큐!',col:0x4aff8a,ic:'폭파'},emo:{n:'감정 클로즈업',cam:'close',cn:'클로즈업',cue:'클로즈업 컷!',col:0xffd447,ic:'감정'}};
Object.keys(KIND).forEach(k=>KIND[k].hx=HX(KIND[k].col));const CHAIN=['act','sfx','emo'];
const SCENES=['씬 1 · 추격전','씬 2 · 폭파 신','씬 3 · 크레인 롱테이크','씬 4 · 클라이맥스 원테이크'];
const NGN={extra:'길 잃은 엑스트라',boom:'붐대 그림자',spark:'조기 점화 스파크',snag:'소품 걸림'};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgFmCss')){const s=document.createElement('style');s.id='mgFmCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgFm';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1a2236);scene.fog=new THREE.Fog(0x1a2236,34,70);
  const cam=new THREE.PerspectiveCamera(50,1,.1,200);
  const hemi=new THREE.HemisphereLight(0xdfe8ff,0x4a4438,.78);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff0d0,.75);sun.position.set(-10,20,10);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,14,10);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SPH=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(r,r,r);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||14),mt);m.position.set(x,y,z);(par||scene).add(m);return m};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndMega=()=>{noise(.12,1800,3,'bandpass',.12);tone(520,380,.25,'sawtooth',.1);tone(1040,760,.25,'square',.04)};
  const sndPerfect=()=>{[659,880,1175,1568].forEach((f,i)=>tone(f,f,.5,'sine',.12,i*.07));setTimeout(()=>{for(let i=0;i<5;i++)setTimeout(()=>noise(.07,rnd(1500,3200),1,'bandpass',.1),i*70)},300)};
  const sndBoom=()=>{noise(.9,160,.8,'lowpass',.5,50);tone(90,30,.7,'sine',.45);noise(.4,900,1,'bandpass',.2,200)};
  const sndHit=()=>{tone(150,60,.35,'sawtooth',.2);noise(.2,500,1,'lowpass',.3)};
  const sndFight=()=>{noise(.06,1200,2,'bandpass',.12);tone(240,140,.08,'square',.06)};
  const sndNG=()=>{tone(300,300,.2,'square',.1);tone(220,220,.4,'square',.1,.25)};
  const sndWarnS=()=>{tone(880,880,.08,'square',.05);tone(880,880,.08,'square',.05,.12)};
  const sndStop=()=>{noise(.1,2400,3,'highpass',.2);tone(700,500,.2,'triangle',.12)};
  const sndPad=()=>{tone(440,660,.18,'triangle',.1)};
  const sndClap=()=>{noise(.08,3000,2,'highpass',.5);tone(220,110,.1,'square',.2)};
  const sndWin=()=>{[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,f,1,'sine',.15),i*140));for(let i=0;i<24;i++)setTimeout(()=>noise(.06,rnd(1200,3400),1,'bandpass',.1),500+i*90)};
  let humT=0;function amb(dt){if(!AC||state==='ready'||state==='win')return;humT-=dt;if(humT<=0){humT=1.4;noise(1.2,300,.5,'lowpass',.03)}}

  /* ---- 세트장 ---- */
  const floorT=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a8a90';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='rgba('+(100+Math.random()*50|0)+','+(100+Math.random()*50|0)+','+(104+Math.random()*50|0)+',.5)';g.fillRect(Math.random()*w,Math.random()*h,rnd(2,8),rnd(2,8))}g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}});floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(4,3);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(38,26),M(0xffffff,{map:floorT}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,.5);scene.add(floor);
  const roadT=canvasTex(512,128,(g,w,h)=>{g.fillStyle='#3a3d46';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,'+rnd(.02,.06)+')';g.fillRect(Math.random()*w,Math.random()*h,rnd(1,4),rnd(1,3))}g.fillStyle='#e8c84a';for(let x=10;x<w;x+=64)g.fillRect(x,h/2-3,34,6);g.fillStyle='rgba(255,255,255,.6)';g.fillRect(0,6,w,3);g.fillRect(0,h-9,w,3)});
  const road=new THREE.Mesh(new THREE.PlaneGeometry(30,7.6),M(0xffffff,{map:roadT}));road.rotation.x=-Math.PI/2;road.position.set(0,.03,.6);scene.add(road);
  BX(30,.12,2.2,M(0xb8b0a4),0,.06,-4.6);BX(30,.12,2.0,M(0xb8b0a4),0,.06,5.0);
  /* 건물 배경 */
  const winTx=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#2a2a34';g.fillRect(0,0,w,h);for(let y=0;y<6;y++)for(let x=0;x<5;x++){g.fillStyle=Math.random()<.45?'#ffe08a':'#1a2a44';g.fillRect(8+x*24,8+y*20,16,12)}});winTx.wrapS=winTx.wrapT=THREE.RepeatWrapping;
  const BC=[0xc8a07a,0x9a7a8a,0x7a96aa,0xb89a6a,0x8a8a96,0xc08a70];
  for(let i=0;i<7;i++){const w=4+(i%3),h=5+((i*3)%4),x=-13.5+i*4.5;const wt=winTx.clone();wt.needsUpdate=true;wt.repeat.set(w/2.5,h/3);BX(w,h,2.4,M(BC[i%6]),x,h/2,-9.6);const fm=new THREE.Mesh(new THREE.PlaneGeometry(w-.6,h-1),MB(0xffffff,{map:wt}));fm.position.set(x,h/2+.1,-8.38);scene.add(fm);BX(w+.3,.3,2.6,M(0x5a4a3a),x,h+.1,-9.6)}
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4,1.2),MB(0xffffff,{map:canvasTex(256,80,(g,w,h)=>{g.fillStyle='#3a1a1a';g.fillRect(0,0,w,h);g.strokeStyle='#ffd447';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#ffd447';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('GRAND HOTEL',w/2,52)})}));sign.position.set(-4.5,3.6,-8.3);scene.add(sign);
  /* 조명 트러스 */
  const spots=[];[-1,1].forEach(sd=>{CY(.14,.14,8,M(0x55585f),sd*14,4,-6,scene,8);CY(.14,.14,8,M(0x55585f),sd*14,4,6,scene,8)});BX(.25,.25,12.4,M(0x55585f),-14,8,0);BX(.25,.25,12.4,M(0x55585f),14,8,0);BX(28,.25,.25,M(0x55585f),0,8.2,-6.6);
  for(let i=0;i<9;i++){const x=-12+i*3;const l=BX(.8,.6,.9,M(0x2a2a30),x,7.8,-6.4);const g=SPH(.3,MB(0xfff0c0),x,7.55,-6.0);spots.push(g)}
  /* 와이드 카메라 타워 */
  const tw=new THREE.Group();tw.position.set(11.4,0,-6.5);scene.add(tw);[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]].forEach(p=>BX(.14,4.6,.14,M(0x55585f),p[0],2.3,p[1],tw));BX(2.0,.18,2.0,M(0x55585f),0,4.6,0,tw);BX(.9,.6,1.3,M(0x1a1a20),0,5.1,0,tw);const wl=CY(.22,.22,.6,M(0x0a0a10),0,5.1,-.9,tw,10);wl.rotation.x=Math.PI/2;const wLed=SPH(.1,MB(0xff3030),.3,5.45,.3,tw);
  /* 레일 + 달리 */
  [-.6,.6].forEach(o=>BX(27,.1,.12,M(0x777c86),0,.1,RAILZ+o));for(let i=0;i<28;i++)BX(.12,.06,1.5,M(0x4a3a2a),-13.2+i*.97,.05,RAILZ);
  const dolly=new THREE.Group();dolly.position.set(0,0,RAILZ);scene.add(dolly);BX(1.8,.35,1.6,M(0x3a4a6a),0,.45,0,dolly);BX(.9,.8,.6,M(0x15151a),0,1.2,-.1,dolly);const dl=CY(.2,.2,.5,M(0x0a0a10),0,1.2,-.6,dolly,10);dl.rotation.x=Math.PI/2;const dLed=SPH(.07,MB(0x4aa0ff),.3,1.65,-.1,dolly);BX(.4,.7,.3,M(0x2a3a5a),.9,.9,.4,dolly);SPH(.18,M(0xf2c9a8),.9,1.4,.4,dolly);
  PADS.forEach(x=>{});const padM=[];PADS.forEach(x=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),MA(0x4aa0ff,.35));m.rotation.x=-Math.PI/2;m.position.set(x,.07,PADZ);scene.add(m);const r=new THREE.Mesh(new THREE.RingGeometry(1.0,1.15,28),MA(0x9ad0ff,.8));r.rotation.x=-Math.PI/2;r.position.set(x,.08,PADZ);scene.add(r);padM.push({m,r,x})});
  /* 크레인(장식) */
  const crane=new THREE.Group();crane.position.set(-12.4,0,-5.2);scene.add(crane);BX(1.6,.8,1.6,M(0x4a4a52),0,.4,0,crane);CY(.3,.3,2.6,M(0x6a6a74),0,1.8,0,crane,10);const arm=new THREE.Group();arm.position.y=3.1;crane.add(arm);BX(.22,.22,8.5,M(0xd8a020),0,0,-3.2,arm);BX(1.4,1.0,1.0,M(0x3a3a40),0,-.2,2.2,arm);BX(.8,.7,.9,M(0x15151a),0,-.5,-7.1,arm);
  /* 촬영장 바닥: 테이프 표시 · 조명 웅덩이 · 케이블 · 옆벽 포스터와 의자 */
  {const decal=(w,d,map,x,z,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y||.045,z);scene.add(m)};
    const pool=c=>canvasTex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
    decal(8,8,pool('rgba(255,220,130,.4)'),-7.8,-1.3);decal(8,8,pool('rgba(130,190,255,.38)'),5,.6,.046);decal(7,7,pool('rgba(255,120,150,.32)'),11,2,.047);
    const mark=canvasTex(64,64,(g)=>{g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.moveTo(8,8);g.lineTo(56,56);g.moveTo(56,8);g.lineTo(8,56);g.stroke()});
    [[-3,2.4],[3,-1.4],[7,2.6],[-10,2.2]].forEach(([x,z])=>decal(.7,.7,mark,x,z,.05));
    const cable=canvasTex(1024,128,(g,w,h)=>{g.strokeStyle='#14141a';g.lineWidth=9;for(let k=0;k<3;k++){g.beginPath();g.moveTo(0,30+k*34);for(let x=0;x<=w;x+=64)g.quadraticCurveTo(x+32,30+k*34+((x/64+k)%2?-26:26),x+64,30+k*34);g.stroke()}g.fillStyle='#f2c81a';for(let x=120;x<w;x+=260)g.fillRect(x,8,46,112)});
    decal(26,1.4,cable,0,-5.0,.13);decal(26,1.4,cable,0,9.4,.012);
    const slate=canvasTex(256,256,(g)=>{g.fillStyle='rgba(20,20,28,.85)';g.fillRect(20,70,216,160);g.fillRect(20,30,216,34);g.fillStyle='#fff';for(let x=24;x<230;x+=52){g.beginPath();g.moveTo(x,30);g.lineTo(x+26,30);g.lineTo(x+10,64);g.lineTo(x-16,64);g.fill()}g.font='900 34px sans-serif';g.fillText('SCENE 7',58,130);g.fillText('TAKE 1',58,178);g.fillRect(36,196,184,4)});
    decal(2.6,2.6,slate,9.6,7.6,.014);
    const poster=(t,a,b)=>canvasTex(192,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,230,180,.85)';g.beginPath();g.arc(96,90,46,0,7);g.fill();g.fillStyle=b;g.fillRect(70,100,52,70);g.beginPath();g.arc(96,92,18,0,7);g.fill();g.fillStyle='#fff';g.font='900 36px sans-serif';g.textAlign='center';g.fillText(t,96,214);g.font='16px sans-serif';g.fillText('LIFE VILLAGE PICTURES',96,238)});
    [['추격자','#c8403a','#2a0a14'],['첫눈','#6aa8e0','#102248'],['대폭발','#f09a30','#4a1406'],['우주선','#7a5ad0','#0e0a2a']].forEach(([t,a,b],i)=>{const s=i<2?-1:1,z=i%2?3.4:-1.4,x=s*15.6;BX(.16,3.9,2.9,M(0x15151c),x,2.2,z);const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.6),new THREE.MeshBasicMaterial({map:poster(t,a,b)}));m.position.set(x-s*.09,2.2,z);m.rotation.y=-s*Math.PI/2;scene.add(m)});
    for(const [x,c] of[[-6.6,0xc8382a],[-5.2,0x2a6ac8]]){for(const dx of[-.35,.35])for(const dz of[-.3,.3])BX(.08,.8,.08,M(0x8a6a44),x+dx,.4,7.6+dz);BX(.85,.1,.75,M(c),x,.82,7.6);BX(.85,.6,.1,M(c),x,1.3,7.95)}
    for(const s of[-1,1])for(let i=0;i<4;i++){CY(.3,.22,.45,M(0x8a5a3a),s*16.8,.22,-8+i*4.6,scene,10);SPH(.7,M(i%2?0x3a8a4a:0x4a9a52),s*16.8,1.1,-8+i*4.6)}}
  /* 비디오 빌리지 */
  BX(3.4,.9,1.4,M(0x6a4a2a),-10.6,.45,7.0);[0,1,2].forEach(i=>{const m=BX(.95,.6,.08,MB(0x6aa0ff),-11.7+i*1.1,1.5,6.55);BX(1.05,.7,.06,M(0x15151a),-11.7+i*1.1,1.5,6.5)});
  BX(.7,.12,.7,M(0x1a1a22),-8.4,.55,7.2);BX(.7,.8,.12,M(0x1a1a22),-8.4,.95,7.5);
  /* 소품: 차 · 배럴 · 상자 */
  const car=new THREE.Group();car.position.set(-7.8,0,-1.3);car.rotation.y=.1;scene.add(car);BX(3.6,.7,1.7,M(0xc8362a),0,.6,0,car);BX(2.0,.6,1.5,M(0x9aa8c0),-.2,1.2,0,car);[[-1.2,-.8],[1.2,-.8],[-1.2,.8],[1.2,.8]].forEach(p=>{const w=CY(.38,.38,.3,M(0x15151a),p[0],.38,p[1],car,12);w.rotation.x=Math.PI/2});
  BX(1.2,1.2,1.2,M(0x9a7a4a),8.7,.6,-3.9);BX(1.2,1.2,1.2,M(0x8a6a3a),9.7,.6,-3.2);BX(1.0,1.0,1.0,M(0x9a7a4a),9.2,1.7,-3.6);
  [[-4,-5.8,0xc83a2a],[4.4,-5.4,0x2a6ac8],[2,-6.2,0xc83a2a]].forEach(b=>CY(.45,.45,1.0,M(b[2]),b[0],.5,b[1],scene,12));
  /* 그림자 */
  const shTex=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const mkShadow=(r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.05;scene.add(m);return m};
  /* 카메라 프레임(바닥 조명) */
  function mkFrame(w,d,col,label){const g=new THREE.Group();const m=MB(col,{transparent:true,opacity:.8});const t=.16,L=1.4;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>{BX(L,.05,t,m,sx*(w/2-L/2),0,sz*d/2,g);BX(t,.05,L,m,sx*w/2,0,sz*(d/2-L/2),g)});const fill=new THREE.Mesh(new THREE.PlaneGeometry(w-.3,d-.3),MA(col,.08));fill.rotation.x=-Math.PI/2;g.add(fill);
    const hx='#'+('000000'+col.toString(16)).slice(-6);const lb=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.9),new THREE.MeshBasicMaterial({map:canvasTex(256,64,(c,ww,hh)=>{c.fillStyle='rgba(10,8,4,.8)';c.fillRect(0,0,ww,hh);c.strokeStyle=hx;c.lineWidth=5;c.strokeRect(2,2,ww-4,hh-4);c.fillStyle=hx;c.font='bold 34px "Noto Sans KR",sans-serif';c.textAlign='center';c.fillText(label,ww/2,44)}),transparent:true,depthWrite:false}));lb.rotation.x=-Math.PI/2;lb.position.set(0,.02,-d/2+.8);g.add(lb);
    g.position.y=.09;scene.add(g);return {g,m,fill}}
  const FW=mkFrame(12.8,8.6,0x4aff8a,'🎥 와이드 카메라'),FT=mkFrame(6.2,8.6,0x4aa0ff,'🎥 트래킹'),FC=mkFrame(4.2,4.2,0xffd447,'🎥 클로즈업');
  const wideX=t=>6.0*Math.sin(t*.26+.6);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  let meP=person({male,age:Math.max(26,Math.min(50,SS.age||34)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'영화감독',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!meP){const g=new THREE.Group();BX(.5,.9,.34,M(0x2a2a3a),0,.9,0,g);BX(.36,.36,.36,M(0xffdcc0),0,1.55,0,g);meP={g}}else fitPer(meP,2.45);
  const tG=new THREE.Group();scene.add(tG);tG.add(meP.g);const tShadow=mkShadow(.6);
  const mega=new THREE.Group();mega.position.set(.34,1.15,.35);tG.add(mega);const mc=CY(.05,.2,.5,M(0xe8e8ee),0,0,.3,mega,12);mc.rotation.x=Math.PI/2;CY(.06,.06,.2,M(0x222228),0,-.12,-.05,mega,8);
  function mkAct(o){const p=person(o);if(p){fitPer(p,2.35);p.g.visible=false;scene.add(p.g);return p}return null}
  const A1=mkAct({male:true,age:30,skin:0xe6b48c,hair:0x1a1410,outfit:{top:0x15151a,jacket:0x15151a,bottom:0x15151a,shoe:0x222222}}),A2=mkAct({male:true,age:33,skin:0xf2c9a8,hair:0x3a2414,outfit:{top:0xc83a2a,jacket:0x8a2a1a,bottom:0x2a2a3a,shoe:0x222222}}),LEAD=mkAct({male:false,age:28,skin:0xf2c9a8,hair:0x2a1a12,outfit:{top:0x3a5ac8,jacket:null,bottom:0x3a5ac8,shoe:0x333333,skirt:true}}),EXTRA=mkAct({male:true,age:40,skin:0xc99a72,hair:0x1a1410,outfit:{top:0xe0c040,jacket:null,bottom:0x4a6a3a,shoe:0x222222}});
  [A1,A2,LEAD].forEach(p=>{if(p)p.g.visible=true});
  const act1={x:-3,z:0},lead={x:3,z:1.5};
  const spot=new THREE.Mesh(new THREE.CylinderGeometry(.5,1.7,6,16,1,true),MA(0xfff0c0,.18));spot.position.y=3;spot.visible=false;scene.add(spot);

  /* ---- 효과 ---- */
  const fx=[];const spk=(x,y,z,n,col,sp,g)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xffffff,transparent:true}));m.scale.setScalar(rnd(.08,.16));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||3),vy:rnd(1,5),vz:rnd(-1,1)*(sp||3),life:rnd(.5,1.3),g:g==null?9:g})}};
  const puffs=[];function fireball(x,z,big){const m=new THREE.Mesh(US,MA(0xff8a2a,.9));m.scale.setScalar(.3);m.position.set(x,.8,z);scene.add(m);puffs.push({m,t:0,big,x,z,kind:'fire'});for(let i=0;i<7;i++){const s=new THREE.Mesh(US,new THREE.MeshBasicMaterial({color:0x4a4a50,transparent:true,opacity:.7}));s.scale.setScalar(rnd(.4,.8));s.position.set(x+rnd(-.5,.5),.6,z+rnd(-.5,.5));scene.add(s);puffs.push({m:s,t:0,kind:'smoke',vy:rnd(.8,1.8),vx:rnd(-.6,.6),vz:rnd(-.6,.6)})}}
  const waveM=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),MA(0xffd447,.9));waveM.rotation.x=-Math.PI/2;waveM.position.y=.2;waveM.visible=false;scene.add(waveM);let waveT=0,waveCol=0xffd447;
  const exMark=(col)=>{const t=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#e0302a';g.beginPath();g.arc(32,32,28,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.font='bold 42px sans-serif';g.textAlign='center';g.fillText('!',32,46)});const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));sp.scale.set(1.0,1.0,1);sp.renderOrder=9;scene.add(sp);return sp};

  /* ---- HUD ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const film=document.createElement('div');film.className='film';film.innerHTML='<i>● REC 35mm</i>';wrap.appendChild(film);let filmT=0;
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const chip=document.createElement('div');chip.className='chip';wrap.appendChild(chip);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const lane=document.createElement('div');lane.className='lane';wrap.appendChild(lane);const cueE=document.createElement('div');cueE.className='cue';wrap.appendChild(cueE);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?74:50;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:2,z:5.4,vx:0,vz:0,hd:Math.PI,kick:0,stun:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,mist=0,gauge=0,ng=0,warn=0,shake=0,fadeDmg=0,flashA=0,end=null,count=0,gestT=0,stage=0,wt=0,cue=null,cueWait=1.5,chainIdx=0,chainT=99,perfects=0,sloppies=0,combos=0,blocks=0,accidents=0,hits=0,ngvT=8,hazT=7,dolly_x=0,dollyDir=1,padT=0,padX=0,bumpCd=0,retakeBase=0,winT=0,camX=0;
  const NGV=[],HAZ=[];
  const kd=e=>{const c=e.code;if(state==='take'&&!e.repeat){const d={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'}[c];if(d)press(d)}if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick2=document.createElement('div');stick2.className='stick';stick2.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='📣<br>K';
  const rs=document.createElement('button');rs.className='rsbtn';rs.textContent='↻ 처음부터 (R)';rs.style.cssText='position:absolute;left:12px;top:56px;z-index:5;padding:6px 12px;border-radius:14px;border:2px solid #fff8;background:#2a1a08cc;color:#fff;font:700 14px "Noto Sans KR",sans-serif;cursor:pointer;pointer-events:auto';wrap.append(stick2,kb,rs);
  let rsT=0;function restartAsk(){if(state==='ready'||state==='win')return;if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#2a1a08cc';wrap.querySelectorAll('.ov,.slate').forEach(o=>o.remove());startGame();return}rsT=1;rs.textContent='정말 처음부터? 한 번 더!';rs.style.background='#c0392bdd';setTimeout(()=>{if(rsT>0){rsT=0;rs.textContent='↻ 처음부터 (R)';rs.style.background='#2a1a08cc'}},2600)}
  rs.addEventListener('pointerdown',e=>e.stopPropagation());rs.addEventListener('click',e=>{e.preventDefault();restartAsk();rs.blur()});
  let sid=null;const knob=stick2.firstChild;
  const sMove=e=>{const r=stick2.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick2.addEventListener('pointerdown',e=>{sid=e.pointerId;stick2.setPointerCapture(sid);sMove(e)});stick2.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick2.addEventListener('pointerup',sUp);stick2.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};
  function pushOut(o,r){for(const b of OB){const cx=clamp(o.x,b[0],b[1]),cz=clamp(o.z,b[2],b[3]),dx=o.x-cx,dz=o.z-cz,d=hyp(dx,dz);if(d<r){if(d>1e-4){o.x=cx+dx/d*r;o.z=cz+dz/d*r}else o.z=b[3]+r}}o.x=clamp(o.x,X0+r,X1-r);o.z=clamp(o.z,Z0+r,Z1-r)}
  const spd=()=>hyp(P.vx,P.vz);
  const free=(x,z)=>OB.every(b=>x<b[0]-1.4||x>b[1]+1.4||z<b[2]-1.4||z>b[3]+1.4)&&Math.abs(z-RAILZ)>1.8;
  const ringPeriod=()=>[1.7,1.6,1.5,1.4][stage];
  function ringWin(c){const f=(c.t%ringPeriod())/ringPeriod(),sc=2.2-1.65*f;return{sc,ok:Math.abs(sc-1)<.5}}
  function framed(c){if(!c)return false;if(c.kind==='sfx')return Math.abs(c.x-wideX(wt))<6.4;if(c.kind==='act')return Math.abs(c.x-dolly_x)<3.1;return c.t>1.0}

  /* ---- 테이크 장면 5종 (액션·폭파는 두 장면이 번갈아 나온다) ---- */
  function actor(o,h){const g=new THREE.Group(),p=person(o);if(p){fitPer(p,h||2.2);g.add(p.g)}else BX(.5,1.4,.4,M((o.outfit&&o.outfit.top)||0x888888),0,.7,0,g);return{g,p}}
  const outfit=(top,bottom,o)=>Object.assign({top,jacket:null,tie:null,bottom,shoe:0x151515},o||{});
  const SETZ=-90;
  const sky=(a,b,draw)=>canvasTex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h);draw&&draw(g,w,h)});
  const soft=canvasTex(64,64,(g)=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  const sprite=(col,add)=>new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:col,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));
  const city=(c,w,h,dark,lit)=>{c.fillStyle=dark;for(let x=0;x<w;x+=36){const hh=50+Math.random()*120;c.fillRect(x,h-hh,30,hh)}c.fillStyle=lit;for(let i=0;i<150;i++)c.fillRect(Math.random()*w,h-Math.random()*110,3,4)};
  const SETS=[0,1,2,3,4].map(k=>{const g=new THREE.Group();g.position.set(0,0,SETZ);g.visible=false;scene.add(g);
    const bg=new THREE.Mesh(new THREE.PlaneGeometry(46,22),new THREE.MeshBasicMaterial({fog:false,map:k===0?sky('#1a2a5a','#6a88c0',(c,w,h)=>city(c,w,h,'#1a1e30','#ffe08a')):k===1?sky('#2a1040','#ff9a4a',(c,w,h)=>city(c,w,h,'#200c14','#ffd070')):k===3?sky('#02101c','#1a5a7a',(c,w,h)=>city(c,w,h,'#04121e','#7ae8ff')):k===4?sky('#3a0a10','#ff6a3a',(c,w,h)=>city(c,w,h,'#2a0a0a','#ffb050')):sky('#05081c','#3a2a5a',(c,w,h)=>{for(let i=0;i<60;i++){const x=Math.random()*w,y=40+Math.random()*200,r=4+Math.random()*16,gr=c.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,190,130,.7)');gr.addColorStop(1,'rgba(255,190,130,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,r*2,r*2)}})}));bg.position.set(0,6,-7);g.add(bg);
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(46,22),M([0x40444e,0x4a3830,0x241c34,0x24303a,0x3a2a2a][k]));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,3);g.add(fl);return g});
  /* 액션: 주인공과 악당 */
  const hA=actor({male:true,age:30,skin:0xf2c9a8,hair:0x1a1410,outfit:outfit(0x2a5ac8,0x1a1a2a)}),vB=actor({male:true,age:38,skin:0xe6b48c,hair:0x151515,outfit:outfit(0x15151a,0x15151a,{jacket:0x15151a})});SETS[0].add(hA.g,vB.g);
  for(let i=0;i<8;i++)BX(rnd(.9,1.4),rnd(.8,1.8),1,M([0x9a7a4a,0x8a6a3a,0x55606a][i%3]),(i-3.5)*2.2,.5,rnd(-4.5,-3),SETS[0]);
  const impact=sprite(0xfff0a0,true);SETS[0].add(impact);
  /* 폭파: 달리는 스턴트 배우 */
  const st=actor({male:false,age:27,skin:0xf2c9a8,hair:0x2a1a12,outfit:outfit(0xc83a2a,0x2a2a3a)});SETS[1].add(st.g);
  for(let i=0;i<6;i++){const x=(i-2.5)*2.6;CY(.4,.4,.9,M(i%2?0xc83a2a:0x2a6ac8),x,.45,-3.4,SETS[1],12)}
  {const c=new THREE.Group();c.position.set(4.6,0,-2.4);c.rotation.z=-.15;SETS[1].add(c);BX(2.8,.7,1.3,M(0xd8a020),0,.6,0,c);BX(1.4,.6,1.2,M(0x9aa8c0),-.1,1.25,0,c)}
  const boom=[...Array(11)].map((_,i)=>{const m=sprite([0xfff0b0,0xffa020,0xff4a10][i%3],true);SETS[1].add(m);return{m,dx:rnd(-4.5,2.5),dy:rnd(.2,4),sz:rnd(2.2,5),d:rnd(0,.25)}});
  const debris=[...Array(22)].map((_,i)=>{const m=BX(.18,.18,.18,MB(i%2?0x2a1a14:0xffb040),0,-5,0,SETS[1]);return{m,vx:rnd(-6,6),vy:rnd(3,9),vz:rnd(-1,2)}});
  /* 감정: 여주인공 클로즈업 */
  const her=actor({male:false,age:28,skin:0xffdcc0,hair:0x2a1a12,outfit:outfit(0x3a5ac8,0x3a5ac8,{skirt:true})},2.4);SETS[2].add(her.g);
  for(const x of[-3.6,3.6]){CY(.07,.07,4,M(0x222230),x,2,-2.4,SETS[2],8);const h=sprite(0xffc870,true);h.position.set(x,4.1,-2.2);h.scale.setScalar(3.4);SETS[2].add(h)}
  const petals=[...Array(46)].map(()=>{const m=BX(.11,.04,.08,MB(0xff9ac0),rnd(-6,6),rnd(0,6),rnd(-3,2.5),SETS[2]);return m});
  const tears=[0,1].map(i=>{const m=SPH(.04,MB(0xaee4ff),0,0,0,SETS[2]);m.visible=false;return m});
  const glow=sprite(0xffe2b0,true);glow.position.set(0,2,-1.5);SETS[2].add(glow);
  /* 추격: 오토바이가 악당의 차를 쫓는 트래킹 */
  const CH=SETS[3];
  const dashes=[...Array(12)].map((_,i)=>BX(1.3,.03,.18,MB(0xffffff),0,.02,1.6,CH));
  const lamps=[...Array(5)].map(()=>{const g=new THREE.Group();CH.add(g);CY(.08,.1,5,M(0x2a3a4a),0,2.5,0,g,8);const h=sprite(0x9ae8ff,true);h.position.y=5.1;h.scale.setScalar(1.8);g.add(h);return g});
  const bike=new THREE.Group();CH.add(bike);{for(const x of[-.85,.85]){const w=CY(.42,.42,.24,M(0x111116),x,.42,0,bike,16);w.rotation.x=Math.PI/2;const r=CY(.2,.2,.26,M(0xb8c0c8),x,.42,0,bike,10);r.rotation.x=Math.PI/2}BX(1.5,.42,.4,M(0x2a6ae8),0,.72,0,bike);BX(.6,.16,.34,M(0x15151a),-.3,1,0,bike);const fk=BX(.14,.9,.14,M(0x9aa0a8),.72,.95,0,bike);fk.rotation.z=.35;BX(.1,.1,.8,M(0x222228),.58,1.4,0,bike);const hl=sprite(0xfff6c0,true);hl.position.set(1.15,.9,0);hl.scale.setScalar(1.1);bike.add(hl)}
  const rd=actor({male:true,age:30,skin:0xf2c9a8,hair:0x1a1410,outfit:outfit(0x2a5ac8,0x1a1a2a)},2.1);CH.add(rd.g);
  const van=new THREE.Group();CH.add(van);{BX(3.6,.9,1.7,M(0x18181e),0,.95,0,van);BX(2,.75,1.6,M(0x22222a),-.2,1.75,0,van);BX(1.7,.5,1.62,M(0x6ab0d0),-.2,1.78,0,van);for(const x of[-1.2,1.2])for(const z of[-.85,.85]){const w=CY(.45,.45,.24,M(0x0c0c10),x,.45,z,van,16);w.rotation.x=Math.PI/2}for(const z of[-.6,.6]){const t=sprite(0xff3020,true);t.position.set(-1.85,1,z);t.scale.setScalar(.9);van.add(t)}}
  const thief=actor({male:true,age:40,skin:0xe6b48c,hair:0x151515,outfit:outfit(0x15151a,0x15151a)},1.7);van.add(thief.g);thief.g.position.set(.2,1.55,0);thief.g.rotation.y=-Math.PI/2;
  const bar=new THREE.Group();CH.add(bar);BX(.35,.45,3,M(0xffd447),0,2.75,0,bar);for(const z of[-1.6,1.6])BX(.22,3,.22,M(0x3a3a44),0,1.5,z,bar);
  const ramp=BX(1.9,.16,1.1,M(0xe88a20),0,.35,0,CH);ramp.rotation.z=.36;
  const chaseFx=sprite(0xffb040,true);CH.add(chaseFx);
  /* 괴수: 도시를 덮친 거대 괴수 와이드 */
  const KJ=SETS[4];
  const mon=new THREE.Group();KJ.add(mon);const monSkin=M(0x4a3a7a),monBelly=M(0xb89ad0),spine=M(0xffa030,{emissive:0x7a3a00});
  {const body=SPH(1.5,monSkin,0,2.6,0,mon);body.scale.set(1.5,2,1.3);const belly=SPH(1.05,monBelly,-.45,2.3,.85,mon);belly.scale.set(1,1.5,.7);
    for(const z of[-.8,.8]){CY(.5,.65,1.7,monSkin,0,.8,z,mon,10);BX(1.3,.35,.8,monSkin,-.25,.18,z,mon)}
    const tail=CY(.12,.7,3.6,monSkin,2.3,1.1,-.4,mon,10);tail.rotation.z=-1.1;
    for(let i=0;i<5;i++){const c=CY(0,.34-i*.03,.9,spine,.55+i*.34,5.1-i*.72,-.1,mon,4);c.rotation.z=-.6-i*.14}
    for(const z of[-1.35,1.35]){const a=CY(.2,.28,1.5,monSkin,-1.2,3,z,mon,8);a.rotation.z=1.15;SPH(.3,monSkin,-1.9,2.7,z,mon)}}
  const head=new THREE.Group();head.position.set(-.5,5.2,0);mon.add(head);BX(1.9,1,1.3,monSkin,-.35,.2,0,head);const jaw=BX(1.6,.34,1.1,monBelly,-.45,-.45,0,head);
  for(const z of[-.45,.45]){SPH(.17,MB(0xffee40),-.85,.45,z*1.5,head);const h=CY(0,.16,.8,spine,.35,1,z,head,6);h.rotation.z=-.5}
  for(let i=0;i<5;i++)CY(.09,0,.28,MB(0xffffff),-1.2+i*.28,-.42,.55,head,5);
  const towers=[-6.4,-4.9,6.2,7.8,.2].map((x,i)=>{const g=new THREE.Group();g.position.set(x,0,i===4?-5:-2.6-(i%2));KJ.add(g);const h=[3.4,2.3,3.9,2.8,2.6][i];BX(1.2,h,1,M([0x7a8ab0,0xb08a7a,0x8aa08a,0xa88ab0,0x90909c][i]),0,h/2,0,g);for(let y=.4;y<h-.2;y+=.55)for(const dx of[-.3,.3])BX(.24,.28,.02,MB(0xffe08a),dx,y,.51,g);return g});
  const hero=actor({male:false,age:27,skin:0xf2c9a8,hair:0x2a1a12,outfit:outfit(0x2ac8a0,0x22303a)},2.3);KJ.add(hero.g);
  const beam=CY(.22,.22,1,MA(0x7af8ff,.9),0,0,0,KJ,10),beam2=CY(.55,.55,1,MA(0x2ab8ff,.35),0,0,0,KJ,10);
  const breath=[...Array(10)].map(()=>{const m=sprite(0xff7a20,true);KJ.add(m);return m});
  const kboom=[...Array(9)].map((_,i)=>{const m=sprite([0xfff0b0,0xffa020,0x7af8ff][i%3],true);KJ.add(m);return{m,dx:rnd(-2,2),dy:rnd(-2,2),sz:rnd(2,4.5),d:rnd(0,.3)}});
  const shards=[...Array(18)].map((_,i)=>{const m=BX(.3,.3,.3,M(i%2?0x7a8ab0:0x90909c),0,-5,0,KJ);return{m,vx:rnd(-4,4),vy:rnd(1,6),vz:rnd(-1,2)}});
  const boss=actor({male,age:Math.max(26,Math.min(50,SS.age||34)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'영화감독',noProp:true,outfit:Object.assign({},SS.outfit||{})},2.5);boss.g.visible=false;scene.add(boss.g);
  {const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.24,.6,12),M(0xe8e8ee));c.rotation.x=-1.2;c.position.set(.45,1.75,-.45);boss.g.add(c)}

  const BEATS={act:[['a','← 왼쪽 주먹!'],['d','→ 오른쪽 발차기!'],['w','↑ 뛰어올라!'],['k','결정타!!']],sfx:[['d','→ 전력 질주!'],['s','↓ 몸 숙여!'],['w','↑ 점프!'],['k','폭파!!!']],emo:[['s','↓ 고개를 숙이고…'],['a','← 먼 곳을 봐요'],['w','↑ 이제 고개 들어'],['k','눈물 한 방울…']],act2:[['d','→ 속도 올려!'],['s','↓ 몸 낮춰!'],['w','↑ 점프대로 날아!'],['k','차 위로 뛰어!!']],sfx2:[['w','↑ 괴수 등장!'],['a','← 불길을 피해!'],['d','→ 무너진다, 굴러!'],['k','필살 광선!!!']]};
  const VAR={act:{set:0,n:'격투 신',say:'“여기서 끝내자.”'},sfx:{set:1,n:'폭파 탈출 신',say:'“뛰어어어어!!”'},emo:{set:2,n:'눈물 신',say:'“…정말, 보고 싶었어.”'},act2:{set:3,n:'오토바이 추격 신',say:'“거기 서!”'},sfx2:{set:4,n:'거대 괴수 신',say:'“이 도시는 내가 지킨다!”'}};
  let seen={act:0,sfx:0,emo:0};
  const KEYL={w:'↑',a:'←',s:'↓',d:'→',k:'K'};
  let TK=null;const shots=[];let joyHeld=false;
  function startTake(c){const gap=[1.15,1.05,1,.95][stage];const v=c.kind!=='emo'&&seen[c.kind]++%2?c.kind+'2':c.kind,k=VAR[v].set;state='take';
    TK={k,v,kind:c.kind,t:0,hits:0,perfect:0,i:0,last:null,shot:null,done:0,beats:BEATS[v].map((b,i)=>({key:b[0],txt:b[1],t:1.5+i*gap+(i===3?.35:0),res:null}))};TK.end=TK.beats[3].t+1.5;
    lane.innerHTML='<div class="hit"></div>';TK.beats.forEach(b=>{const e=document.createElement('div');e.className='nt'+(b.key==='k'?' k':'');e.textContent=KEYL[b.key];lane.appendChild(e);b.e=e});
    SETS.forEach((g,i)=>g.visible=i===k);boss.g.visible=true;wrap.classList.add('take');lane.classList.add('on');cueE.classList.add('on');msg.classList.remove('on');big.classList.remove('on');endCue();joyHeld=hyp(joy.x,joy.y)>.5;keys.w=keys.a=keys.s=keys.d=0;sndClap();shout(KIND[c.kind].cue+' '+VAR[v].n,1.1)}
  function closeTake(){SETS.forEach(g=>g.visible=false);boss.g.visible=false;wrap.classList.remove('take');lane.classList.remove('on');cueE.classList.remove('on');TK=null}
  function press(key){if(!TK||TK.done)return;const b=TK.beats.find(x=>!x.res);if(!b)return;const d=TK.t-b.t;if(d<-.34)return;
    if(key!==b.key){judge(b,false);return}judge(b,true,Math.abs(d)<=.14)}
  function judge(b,ok,pf){b.res=ok?'good':'bad';b.e.classList.add(b.res);if(ok){TK.hits++;if(pf)TK.perfect++;TK.last={key:b.key,t:TK.t,n:TK.beats.indexOf(b)};tone(600+TK.hits*180,600+TK.hits*180,.18,'triangle',.14);say(pf?'✨ 완벽해!':'좋아!',.6);
      if(b.key==='k'){if(TK.kind==='sfx'){sndBoom();flashA=.7;shake=.5}else if(TK.kind==='act'){sndFight();sndBoom();flashA=.6;shake=.4}else{sndPerfect();flashA=.5}}else if(TK.kind==='act')sndFight()}
    else{sndHit();say('박자를 놓쳤어!',.7);fadeDmg=.25}}
  function stepTake(dt){TK.t+=dt;const b=TK.beats.find(x=>!x.res);if(b&&TK.t>b.t+.34)judge(b,false);
    const jm=hyp(joy.x,joy.y);if(jm>.6&&!joyHeld){joyHeld=true;press(Math.abs(joy.x)>Math.abs(joy.y)?(joy.x<0?'a':'d'):(joy.y<0?'w':'s'))}else if(jm<.3)joyHeld=false;
    const K4=TK.beats[3];if(!TK.shot&&TK.t>K4.t+.42)TK.shot=true;
    if(TK.t>=TK.end){const h=TK.hits,pf=TK.perfect,kind=TK.kind,shot=TK.shot,x=TK;closeTake();state='play';filmT=.9;
      if(h<=1){sloppies++;chainIdx=0;chainT=99;cueWait=1.6;ngPlus('배우와 호흡이 안 맞았어요')}else{if(shot&&shot.c)shots.push(shot);score(kind,h===4?1.3:h===3?1:.65,h===4&&pf>=3)}}}
  function animChase(now,t,L,u,key,pop,end){const good=i=>TK.beats[i].res==='good',boost=good(0)?Math.min(1,(t-TK.beats[0].t)*1.6):0,sp=13+boost*8;
    dashes.forEach((m,i)=>{m.position.x=((i*2.6-t*sp)%31+31)%31-15.5});
    lamps.forEach((g,i)=>g.position.set(((i*7-t*sp*.8)%35+35)%35-17.5,0,-3.4));
    let bx=-2.9+boost*1,by=0,tilt=0,duck=0;const vx=2.8+Math.sin(t*3)*.15;
    bar.position.x=bx+(TK.beats[1].t+.3-t)*9;ramp.position.set(bx+1.1+(TK.beats[2].t+.12-t)*9,.35,0);
    bar.visible=Math.abs(bar.position.x)<12;ramp.visible=Math.abs(ramp.position.x)<12;
    if(key==='s')duck=pop;else if(key==='w'){by=2.3*pop;tilt=.35*pop}
    bike.position.set(bx,by+Math.abs(Math.sin(now*26))*.03,0);bike.rotation.z=tilt;
    if(end){const v=Math.min(1,u/.75);rd.g.position.set(bx+(vx-.3-bx)*v,.55+v*1.6+Math.sin(v*Math.PI)*1.9,0);rd.g.rotation.set(0,Math.PI/2*.85,-Math.sin(v*Math.PI)*.6);if(rd.p)pose(rd.p,v<1?'cheers':'shoot',now*9)}
    else{rd.g.position.set(bx-.15,by+.28-duck*.55,0);rd.g.rotation.set(0,Math.PI/2,-duck*1.05+tilt);if(rd.p)pose(rd.p,'sit',now*3)}
    van.position.set(vx+(end&&u>.75?Math.sin(u*30)*.12:0),0,0);van.rotation.y=end&&u>.75?Math.sin(u*9)*.12:0;if(thief.p)pose(thief.p,end&&u>.6?'flinch':'shoot',now*6);
    chaseFx.visible=end?u>.7&&u<1.3:boost>0;chaseFx.position.set(end?vx:bx-1.4,end?2.4:.6,.5);chaseFx.scale.setScalar(end?4.5:.9+Math.sin(now*30)*.3);
    return{x:0,y:2.1,d:10.2}}
  function animKaiju(now,t,L,u,key,pop,end){const B=TK.beats,rise=clamp((t-B[0].t+.2)/.7,0,1),fall=end?clamp((u-.35)/.8,0,1):0;
    mon.position.set(2.7+fall*1.6,-6.5*(1-rise)-fall*1.2,-2.2);mon.rotation.z=-fall*1.15+(rise<1?0:Math.sin(now*2)*.02);mon.position.x+=rise>0&&rise<1?Math.sin(now*50)*.12:0;
    head.rotation.z=Math.sin(now*2.4)*.08+(key==='a'?.25*pop:0);jaw.position.y=-.45-(key==='w'||key==='a'?.45*pop:.08);
    let hx=-2.9,hy=0,rz=0;
    if(key==='a')hx-=1.5*pop;else if(key==='d'){hx+=1.3*pop;rz=-Math.min(1,u/.6)*6.283}
    hero.g.position.set(hx,hy+(key==='d'?pop*.9:0),.6);hero.g.rotation.set(0,Math.PI/2*.7,rz);if(hero.p)pose(hero.p,end?'shoot':pop>.1?'run':rise>.5?'flinch':'idle',now*8);
    breath.forEach((m,i)=>{const v=key==='a'&&u<.9?u*2.2-i*.11:-1;m.visible=v>0&&v<1;if(m.visible){m.position.set(1+(-3.9)*v,5.4-4.6*v,-1.6+2.2*v);m.scale.setScalar(.6+v*2.4)}});
    const col=B[2].res!==null&&t>B[2].t-.1?clamp((t-B[2].t+.1)/.9,0,1):0;towers[1].rotation.z=-col*1.35;towers[1].position.y=-col*.5;towers[0].rotation.z=fall*.3;
    shards.forEach((d,i)=>{const a=t-B[2].t;d.m.visible=a>0&&a<1.4;if(d.m.visible){d.m.position.set(-4.6+d.vx*a*.6,1.6+d.vy*a-5*a*a,-2+d.vz*a);d.m.rotation.set(a*7,a*5,0)}});
    const on=end&&u<1.1;beam.visible=beam2.visible=on;
    if(on){const a=new THREE.Vector3(hx+.6,1.6,.6),b=new THREE.Vector3(2.1,3.6,-1.9),dir=b.clone().sub(a),len=dir.length()*Math.min(1,u*6);dir.normalize();
      [beam,beam2].forEach((m,i)=>{m.scale.set(1+(i?Math.sin(now*40)*.2:0),len,1);m.position.copy(a).addScaledVector(dir,len/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir)})}
    kboom.forEach(k=>{const v=(end?u-.2:-1)-k.d;k.m.visible=v>0&&v<1.1;if(k.m.visible){k.m.position.set(2.3+k.dx*(.4+v),3.6+k.dy*(.4+v),-1);k.m.scale.setScalar(k.sz*(.3+Math.min(1,v*3)));k.m.material.opacity=Math.max(0,1-v/1.1)}});
    return{x:0,y:2.9,d:13}}
  /* 세트의 배우 움직임. t = 테이크 시간, L = 마지막으로 성공한 큐 */
  function animTake(now){const k=TK.k,t=TK.t,L=TK.last,u=L?t-L.t:9,key=L?L.key:'',pop=Math.max(0,Math.sin(Math.min(1,u/.55)*Math.PI)),end=key==='k';
    if(k===3)return animChase(now,t,L,u,key,pop,end);
    if(k===4)return animKaiju(now,t,L,u,key,pop,end);
    if(k===0){let ax=-1.4,ay=0,bx=1.4,by=0,br=0,az=0;
      if(key==='a'){ax+=1.5*pop;bx+=.5*pop;br=-.3*pop}else if(key==='d'){ax+=1.3*pop;az=-.55*pop;bx+=.9*pop;br=-.45*pop}else if(key==='w'){ay=1.9*pop;ax+=1.2*pop}else if(end){const v=Math.min(1,u/.8);ax+=1.5*Math.min(1,u*5);bx+=4.2*v;by=Math.sin(v*Math.PI)*2.2;br=-v*1.5}
      hA.g.position.set(ax,ay,0);vB.g.position.set(bx,by,0);hA.g.rotation.set(0,Math.PI/2*.85,az);vB.g.rotation.set(0,-Math.PI/2*.85,br);
      if(hA.p)pose(hA.p,pop>.1||end?(key==='d'?'run':'shoot'):'idle',now*7);if(vB.p)pose(vB.p,pop>.1?'flinch':end?'flinch':'shoot',now*5);
      impact.visible=(pop>.6&&key!=='w')||(end&&u<.35);impact.position.set(bx-.6,1.5,.6);impact.scale.setScalar(end?3.4:1.6);return{x:(ax+bx)/2,y:1.5,d:8.6}}
    if(k===1){let x=-5+Math.min(t,2)*.4,y=0,sy=1,rz=0;
      TK.beats.slice(0,3).forEach(b=>{if(b.res==='good'&&b.key==='d')x+=Math.min(1,(t-b.t)*2)*1.8});
      if(key==='s'){sy=1-.45*pop}else if(key==='w'){y=2*pop;x+=u*.8}else if(end){const v=Math.min(1,u/.9);x+=1+v*2.2;y=Math.sin(v*Math.PI)*2.1;rz=-v*.9}
      st.g.position.set(x,y,0);st.g.scale.set(1,sy,1);st.g.rotation.set(0,Math.PI/2*.8,rz);if(st.p)pose(st.p,end?'cheers':key==='w'&&pop>.1?'cheers':'run',now*10);
      boom.forEach(b=>{const v=(end?u:-1)-b.d;b.m.visible=v>0&&v<1.3;if(b.m.visible){b.m.position.set(-1.8+b.dx*(.4+v),b.dy+v,-2.4);b.m.scale.setScalar(b.sz*(.3+Math.min(1,v*3)));b.m.material.opacity=Math.max(0,1-v/1.3)}});
      debris.forEach(d=>{d.m.visible=end&&u<1.2;if(d.m.visible){d.m.position.set(-1.8+d.vx*u,1+d.vy*u-6*u*u,-2+d.vz*u);d.m.rotation.set(u*9,u*7,0)}});
      return{x:0,y:1.8,d:12.5}}
    const res=TK.beats.map(b=>b.res==='good');let rx=0,ry=0;
    if(key==='s')rx=.3*Math.min(1,u*3);else if(key==='a'){ry=-.75*Math.min(1,u*3)}else if(key==='w'){ry=0;rx=-.08}
    her.g.position.set(0,0,0);her.g.rotation.set(rx,ry,0);if(her.p)pose(her.p,'idle',now*.8);
    petals.forEach((m,i)=>{m.position.y-=.012+(i%4)*.003;m.position.x+=.008;m.rotation.z+=.04;if(m.position.y<0){m.position.y=6;m.position.x=rnd(-6,6)}});
    tears.forEach((m,i)=>{m.visible=end;if(end)m.position.set((i?1:-1)*.11,2.19-Math.min(.3,Math.max(0,u-i*.25)*.3),.4)});
    glow.scale.setScalar(end?6+Math.sin(now*4):res.filter(Boolean).length*1.2+.1);glow.material.opacity=end?.55:.3;
    const z=Math.min(1,t/TK.end);return{x:0,y:2,d:3.9-z*1.3}}
  function drawTake(now){const f=animTake(now);const port=wrap.clientWidth<wrap.clientHeight,d=f.d*(port?(TK.k>=3?1.22:1.05):1);
    let jx=0,jy=0;if(shake>0){jx=rnd(-1,1)*shake*.3;jy=rnd(-1,1)*shake*.3}
    cam.position.set(f.x*.6+jx,f.y+.5+jy,SETZ+d);cam.lookAt(f.x*.6+jx,f.y-.1+jy,SETZ);
    if(TK.shot===true){boss.g.visible=false;renderer.render(scene,cam);TK.shot=capture(TK.v,TK.hits===4);boss.g.visible=true}
    const hw=4.6*Math.tan(cam.fov*Math.PI/360)*cam.aspect;boss.g.position.set(cam.position.x-hw*.74,f.y-2.75-(port?.9:0),cam.position.z-4.6);boss.g.rotation.y=Math.PI*.82;
    const nb=TK.beats.find(b=>!b.res);if(boss.p)pose(boss.p,nb&&nb.t-TK.t<.5?'cheers':'wave',now*6);
    TK.beats.forEach(b=>{b.e.style.left=(18+(b.t-TK.t)*30)+'%'});
    const txt=nb?'<small>'+VAR[TK.v].n+' — 노트가 흰 원에 겹칠 때 '+(nb.key==='k'?'K':nb.key.toUpperCase()+' / 방향')+'</small>'+nb.txt:'<small>'+SCENES[stage]+'</small>컷!';if(cueE.innerHTML!==txt)cueE.innerHTML=txt}
  function capture(kind,best){const dom=renderer.domElement,W=dom.width,H=dom.height;const w=Math.min(W,H*16/9),h=w*9/16;const c=document.createElement('canvas');c.width=384;c.height=216;const g=c.getContext('2d');g.drawImage(dom,(W-w)/2,(H-h)/2,w,h,0,0,384,216);
    g.fillStyle='#000';g.fillRect(0,0,384,22);g.fillRect(0,194,384,22);g.textAlign='center';g.font='bold 16px sans-serif';g.fillStyle='#fff';g.fillText(VAR[kind].say,192,210);
    if(best){g.textAlign='left';g.fillStyle='#ffd447';g.font='900 15px sans-serif';g.fillText('★ 명장면',10,16)}return{c,best}}

  /* ---- 영화제 상영회 ---- */
  const HZ=90,hall=new THREE.Group();hall.position.set(0,0,HZ);hall.visible=false;scene.add(hall);
  const scrC=document.createElement('canvas');scrC.width=768;scrC.height=432;const scrG=scrC.getContext('2d'),scrT=new THREE.CanvasTexture(scrC);
  {const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,30),M(0x2a0e18));fl.rotation.x=-Math.PI/2;fl.position.z=6;hall.add(fl);BX(34,15,.4,M(0x0c0810),0,7,-6.8,hall);
    const sc=new THREE.Mesh(new THREE.PlaneGeometry(12,6.75),new THREE.MeshBasicMaterial({map:scrT,fog:false}));sc.position.set(0,5.3,-6.4);hall.add(sc);for(const y of[1.75,8.85])BX(12.6,.22,.2,MB(0xffd447),0,y,-6.4,hall);
    for(const sd of[-1,1])for(let i=0;i<6;i++)CY(.45,.55,12,M(i%2?0x8a1020:0xa81828),sd*(6.9+i*.75),6,-6.1+(i%2)*.3,hall,10);
    BX(20,.7,3,M(0x5a2a18),0,.35,-4.4,hall);BX(2.4,.04,12,M(0xc01828),0,.03,3,hall);for(let i=0;i<13;i++)SPH(.13,MB(0xfff2c0),-9+i*1.5,.75,-2.85,hall)}
  const winner=actor({male,age:Math.max(26,Math.min(50,SS.age||34)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'영화감독',noProp:true,outfit:Object.assign({},SS.outfit||{})},2.5);winner.g.position.set(-4.4,.7,-3.8);winner.g.rotation.y=.3;hall.add(winner.g);
  const cup=new THREE.Group();cup.position.set(-3,.7,-3.4);hall.add(cup);{const gm=M(0xffc830,{emissive:0x6a4a00});BX(.7,.4,.7,M(0x1a1a20),0,.2,0,cup);CY(.09,.09,.7,gm,0,.75,0,cup,10);CY(.45,.18,.65,gm,0,1.4,0,cup,16);SPH(.16,gm,0,1.9,0,cup)}
  const fans=[...Array(14)].map((_,i)=>{const r=i<7?0:1,x=(i%7-3)*2.3+(r?1.1:0),z=1.6+r*2.6;const a=actor({male:i%2===0,age:20+(i*7)%40,skin:[0xffdcc0,0xf2c9a8,0xe6b48c][i%3],hair:[0x2a1a10,0x4a3220,0x1a1410,0x6a4a30][i%4],outfit:outfit([0x15151a,0x7a1a2a,0x1a2a4a,0xe8e8ee,0x3a2a4a][i%5],0x1a1a22)},1.8);a.g.position.set(x,0,z);a.g.rotation.y=Math.PI;hall.add(a.g);BX(1.3,.9,.2,M(0x7a1424),x,.45,z+.45,hall);return a});
  let scrI=-2;
  function drawHall(now){const list=shots.slice(-7),n=list.length,i=winT<2.4?-1:Math.floor((winT-2.4)/1.15);
    if(i!==scrI){scrI=i;scrG.fillStyle='#0a0810';scrG.fillRect(0,0,768,432);scrG.textAlign='center';if(i>=0&&i<n){scrG.drawImage(list[i].c,0,0,768,432);flashA=Math.max(flashA,.25);sndClap()}
      else if(i<0){scrG.fillStyle='#ffd447';scrG.font='900 66px sans-serif';scrG.fillText('국 제 영 화 제',384,200);scrG.fillStyle='#fff';scrG.font='bold 36px sans-serif';scrG.fillText('출품작 상영',384,275)}
      else{scrG.fillStyle='#ffd447';scrG.font='900 80px sans-serif';scrG.fillText('🏆 대 상',384,140);scrG.fillStyle='#fff';scrG.font='bold 42px sans-serif';scrG.fillText('감독 : 나',384,230);const m=Math.min(4,n);for(let k=0;k<m;k++)scrG.drawImage(list[n-1-k].c,384-m*92+k*184+4,290,176,99);if(i===n){sndWin();shout('기립 박수!',2.5)}}
      scrT.needsUpdate=true}
    const won=i>=n;if(winner.p)pose(winner.p,won?'cheers':'wave',now*5);cup.position.y=won?1.6+Math.sin(now*3)*.1:.7;cup.rotation.y=now*.8;
    fans.forEach((f,k)=>{if(f.p)pose(f.p,won?'cheers':'clap',now*6+k);f.g.position.y=won?.35+Math.abs(Math.sin(now*7+k))*.15:0});
    if(won&&Math.random()<.2)spk(rnd(-7,7),8,HZ+rnd(-5,0),6,[0xffd447,0xff4a8a,0xffffff,0x4aff8a],3,3);
    const port=wrap.clientWidth<wrap.clientHeight,u=Math.min(1,winT/7),e=u*u*(3-2*u);cam.position.set(Math.sin(winT*.35)*1.2,6.4-e*.9,HZ+(port?19:15.5)-e*3);cam.lookAt(0,3.9,HZ-5)}

  /* ---- 큐 ---- */
  const cueG=new THREE.Group();scene.add(cueG);cueG.visible=false;
  const cRing=new THREE.Mesh(new THREE.RingGeometry(1.1,1.34,40),MA(0xffd447,.95));cRing.rotation.x=-Math.PI/2;cRing.position.y=.12;cueG.add(cRing);
  const cFill=new THREE.Mesh(new THREE.CircleGeometry(1.15,36),MA(0xffd447,.2));cFill.rotation.x=-Math.PI/2;cFill.position.y=.1;cueG.add(cFill);
  const icTex={};Object.keys(KIND).forEach(k=>{icTex[k]=canvasTex(128,128,(g,w,h)=>{g.fillStyle='rgba(20,14,4,.75)';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle=KIND[k].hx;g.lineWidth=8;g.stroke();g.fillStyle='#fff';g.font='bold 40px "Noto Sans KR",sans-serif';g.textAlign='center';g.fillText(KIND[k].ic,64,78)})});
  const cIcon=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),MB(0xffffff,{map:icTex.act,transparent:true}));cIcon.rotation.x=-Math.PI/2;cIcon.position.y=.14;cueG.add(cIcon);
  const cBeam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.7,4,14,1,true),MA(0xffd447,.18));cBeam.position.y=2;cueG.add(cBeam);
  const TR1=new THREE.Mesh(new THREE.RingGeometry(.9,1.02,44),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false,side:THREE.DoubleSide}));TR1.rotation.x=-Math.PI/2;TR1.position.y=.16;cueG.add(TR1);
  const barrels=new THREE.Group();scene.add(barrels);barrels.visible=false;[[-.5,.2],[.5,.2],[0,-.5]].forEach(p=>{CY(.32,.32,.8,M(0xc83a2a),p[0],.4,p[1],barrels,12);CY(.04,.04,.4,MB(0xffd447),p[0],.95,p[1],barrels,6)});const fuseL=SPH(.14,MB(0xffee88),0,1.2,0,barrels);
  function pickCuePos(kind){for(let k=0;k<60;k++){const x=rnd(-10,10),z=kind==='sfx'?rnd(-5.4,-2.4):kind==='act'?rnd(-2.6,2.8):rnd(-1.2,3.4);if(!free(x,z))continue;if(cue&&hyp(x-cue.x,z-cue.z)<5)continue;if(hyp(x-P.x,z-P.z)<4.5)continue;return[x,z]}return[rnd(-4,4),0]}
  function spawnCue(){const kind=CHAIN[chainIdx];const [x,z]=pickCuePos(kind);cue={kind,x,z,t:0,done:false};cueG.visible=true;cueG.position.set(x,0,z);cIcon.material.map=icTex[kind];cIcon.material.needsUpdate=true;[cRing,cFill,cBeam].forEach(m=>m.material.color.setHex(KIND[kind].col));
    if(kind==='act'){act1.x=x;act1.z=z}else if(kind==='emo'){lead.x=x;lead.z=z}else{barrels.position.set(x,0,z);barrels.visible=true}
    sndWarnS();say('다음 큐 · '+KIND[kind].n+' → '+KIND[kind].cn+' 카메라가 프레임에 들어올 때!',2.6)}
  function endCue(){cue=null;cueG.visible=false;barrels.visible=false;spot.visible=false}
  function megaWave(col){waveT=.7;waveCol=col;waveM.material.color.setHex(col);waveM.visible=true;waveM.position.set(P.x,.2,P.z);filmT=.9;sndMega()}
  function addGauge(v){gauge=clamp(gauge+v,0,100)}
  function ngPlus(why){ng++;mist++;fadeDmg=.5;shake=.3;sndNG();say('NG! '+why+' ('+ng+' / 3)',2.2);if(ng>=3)retake()}
  function retake(){if(state!=='play')return;state='retake';sndNG();setTimeout(()=>{overlay(`<h2>🎬 NG 3회 — 테이크 실패!</h2><p>현장이 엉망이 됐다… 이 씬을 처음부터 다시 찍는다.</p><p class="keys">${SCENES[stage]}<br>실수 ${mist}번 · 침착하게 앵글과 타이밍 링을 읽으세요!</p>`,'🎬 리테이크',()=>resetScene())},900)}
  function resetScene(){gauge=stage*25;ng=0;warn=0;chainIdx=0;chainT=99;endCue();clearTemp();state='play';cueWait=1.8;ngvT=8;hazT=7;P.stun=0;say('리테이크! '+SCENES[stage],2)}
  function clearTemp(){NGV.splice(0).forEach(n=>{if(n.mark)scene.remove(n.mark);if(n.ring)scene.remove(n.ring);if(n.extra)n.extra.g.visible=false;if(n.obj)scene.remove(n.obj);if(n.sh)scene.remove(n.sh)});HAZ.splice(0).forEach(h=>{scene.remove(h.ring);if(h.m)scene.remove(h.m);if(h.sh)scene.remove(h.sh)})}
  function perfect(){if(chainIdx>0&&chainT>22)chainIdx=0;perfects++;megaWave(KIND[cue.kind].col);startTake(cue)}
  function score(kind,q,great){const v=[7,9,12][chainIdx]*q;addGauge(v);sndPerfect();
    shout(great?'🎬 오케이! 명장면!':q>=1?KIND[kind].cn+' 컷 오케이!':'컷… 살짝 아쉬워',1.4);
    chainIdx++;chainT=0;
    if(chainIdx>=3){chainIdx=0;combos++;addGauge(10);shout('🎬 원테이크 명장면 콤보!',2.2);flashA=.9;sndWin();spk(P.x,2,P.z,30,[0xffd447,0xffffff,0xff9ac6],5)}
    cueWait=1.6;if(gauge>=100)finish();else{const s=Math.min(3,Math.floor(gauge/25));if(s>stage){stage=s;say('씬 전환 — '+SCENES[stage],3);ng=0;warn=0}}}
  function sloppy(why){addGauge(1.5);sloppies++;warn++;chainIdx=0;chainT=99;sndHit();megaWave(0xaaaaaa);say('애매한 컷… '+why+' (NG 주의 '+warn+' / 4)',2.4);if(cue&&cue.kind==='sfx')fireball(cue.x,cue.z,false);endCue();cueWait=1.5;if(warn>=4){warn=0;ngPlus('애매한 컷이 누적됐어요')}}
  function kdown(){if(state==='take'){press('k');return}if(state!=='play')return;let tgt=null,td=1e9,tt='';
    if(cue&&!cue.done){const d=hyp(P.x-cue.x,P.z-cue.z);if(d<1.9){tgt=cue;td=d*1.15;tt='cue'}}
    NGV.forEach(n=>{if(n.res)return;const d=hyp(P.x-n.x,P.z-n.z);if(d<n.reach&&d<td){tgt=n;td=d;tt='ng'}});
    gestT=.5;P.kick=.3;
    if(tt==='cue'){const w=ringWin(cue),fr=framed(cue);P.hd=Math.atan2(cue.x-P.x,cue.z-P.z);if(w.ok&&fr)perfect();else if(!fr)sloppy(KIND[cue.kind].cn+' 카메라가 아직 프레임에 없어요');else sloppy('타이밍 링이 어긋났어요')}
    else if(tt==='ng'){blockNG(tgt)}
    else{megaWave(0x9a9a9a);say('황금 큐 마크 위나 붉은 느낌표 가까이에서 K!',1.5)}}
  function blockNG(n){n.res=true;blocks++;addGauge(.8);megaWave(0xff6a4a);sndStop();shout('잠깐! 스톱! 세팅 다시!',1.2);spk(n.x,1.2,n.z,10,[0xff6a4a,0xffffff],3);if(n.mark)n.mark.visible=false;if(n.ring)n.ring.visible=false;n.back=true}
  /* NG 변수 */
  function spawnNG(){const act=NGV.filter(n=>!n.res).length;if(act>=(stage>=2?2:1))return;const types=['extra','boom','spark','snag'];const type=types[Math.floor(Math.random()*4)];const n={type,res:false,t:0,x:0,z:0,reach:2.7,life:99,back:false};
    if(type==='extra'){if(!EXTRA)return spawnNG2('snag');const ed=EXTRA;const side=Math.random()<.5?-1:1;n.x=side*13;n.z=rnd(-1,5);n.extra=ed;ed.g.visible=true;ed.g.position.set(n.x,0,n.z);n.sp=1.0;n.sh=mkShadow(.5)}
    else if(type==='boom'){n.x=rnd(-12,12);n.z=6.8;n.sp=.8;n.reach=3.1;const m=new THREE.Mesh(new THREE.CircleGeometry(1.9,28),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.5,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(n.x,.06,n.z);scene.add(m);n.obj=m;const pole=BX(.1,.1,7,M(0x222228),0,4,0);pole.visible=true;n.pole=pole}
    else if(type==='spark'){let x,z,k=0;do{x=rnd(-10,10);z=rnd(-5,3);k++}while(!free(x,z)&&k<30);n.x=x;n.z=z;n.life=11;const m=SPH(.35,MA(0xffa030,.8),x,.7,z);n.obj=m}
    else{let x,z,k=0;do{x=rnd(-10,10);z=rnd(-4.5,3.5);k++}while(!free(x,z)&&k<30);n.x=x;n.z=z;n.life=15;const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.05,.05,2.2,M(0x222228),0,1.1,0,g,6).rotation.z=.5;BX(.7,.5,.5,M(0x3a3a40),-.5,2.1,0,g).rotation.z=.5;n.obj=g}
    n.mark=exMark();n.ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.34,32),MA(0xff3a2a,.8));n.ring.rotation.x=-Math.PI/2;n.ring.position.set(n.x,.1,n.z);scene.add(n.ring);NGV.push(n);sndWarnS();say('⚠ '+NGN[type]+' 발생! 가까이 가서 K로 차단!',2.4)}
  function spawnNG2(t){}
  function ngAccident(n){n.res=true;accidents++;n.back=false;if(n.mark)n.mark.visible=false;if(n.ring)n.ring.visible=false;
    if(n.type==='spark'){fireball(n.x,n.z,true);sndBoom();shake=.5;flashA=.6;if(hyp(P.x-n.x,P.z-n.z)<2.8)hurt('조기 점화 폭발에 휘말렸어요')}
    else if(n.type==='extra'){say('엑스트라가 화면에 난입!',1.8);flashA=.3}
    else if(n.type==='boom'){say('붐대 그림자가 화면에 찍혔어요!',1.8)}else{say('소품이 쓰러져 촬영이 끊겼어요!',1.8);sndHit()}
    ngPlus(NGN[n.type]+' 사고')}
  function hurt(why){if(P.stun>0)return;P.stun=.7;P.vx*=.2;P.vz*=.2;mist++;hits++;fadeDmg=.6;shake=.35;sndHit();say(why+' (실수 +1)',1.8)}
  /* 위험 구역 */
  function spawnHaz(){const kind=stage>=2&&Math.random()<.4?'drop':'blast';const px=P.x+P.vx*.6+rnd(-2,2),pz=P.z+P.vz*.6+rnd(-2,2);const q={x:clamp(px,X0+1,X1-1),z:clamp(pz,Z0+1,Z1-1)};const r=kind==='blast'?1.7:.85,T=kind==='blast'?2.4:1.7;
    const ring=new THREE.Mesh(new THREE.RingGeometry(r-.14,r,36),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(q.x,.11,q.z);scene.add(ring);const fill=new THREE.Mesh(new THREE.CircleGeometry(r,30),MA(0xff3a2a,.14));fill.rotation.x=-Math.PI/2;fill.position.y=.02;ring.add(fill);fill.rotation.x=0;
    const h={kind,x:q.x,z:q.z,r,T,t:0,ring};if(kind==='drop'){h.m=BX(.7,.5,.5,M(0x6a5a3a),q.x,7,q.z);h.sh=mkShadow(.5)}HAZ.push(h);sndWarnS()}
  function startGame(){seen={act:0,sfx:0,emo:0};closeTake();hall.visible=false;wrap.classList.remove('show');shots.length=0;scrI=-2;mist=0;gauge=0;ng=0;warn=0;stage=0;clock=0;end=null;perfects=0;sloppies=0;combos=0;blocks=0;accidents=0;hits=0;chainIdx=0;chainT=99;cueWait=2;ngvT=9;hazT=8;dolly_x=0;dollyDir=1;padT=0;winT=0;P.x=2;P.z=3.4;P.vx=P.vz=0;P.hd=Math.PI;P.stun=0;endCue();clearTemp();fx.splice(0).forEach(f=>scene.remove(f.m));puffs.splice(0).forEach(p=>scene.remove(p.m));wrap.querySelectorAll('.slate').forEach(o=>o.remove());state='count';count=3;say('🎬 큐 마크에서, 같은 색 카메라 프레임이 마크를 덮으면 K!',3.4)}
  function finish(){if(state==='win')return;state='win';winT=0;scrI=-2;hall.visible=true;wrap.classList.add('show');const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,perfects,combos,blocks,ng:accidents,takes:shots.length,best:shots.filter(q=>q.best).length,time:Math.round(clock)}};sndClap();flashA=.9;shout('컷! 오케이! 크랭크업!',3.6);
    const sl=document.createElement('div');sl.className='slate';sl.innerHTML='<b></b><div>SCENE 4 · TAKE 1<small>컷! 오케이! 크랭크업!</small></div>';wrap.appendChild(sl);setTimeout(sndWin,600);
    setTimeout(()=>sl.remove(),2200);setTimeout(()=>{overlay(`<h2>🎬 크랭크업!</h2><p>한 번의 테이크로 전설의 명장면이 완성됐다. 영화제 하이라이트 릴이 상영된다!</p><div class="rep"><b>제작 보고서</b><br>완벽한 큐 ${perfects} · 원테이크 콤보 ${combos} · NG 차단 ${blocks}<br>명장면 ${shots.filter(q=>q.best).length}컷 · 사고 NG ${accidents} · 소요 ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</div><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번</p>`,'▶ 결과 받기',done)},2400+Math.min(7,shots.length)*1150+3400)}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt){
    shake=Math.max(0,shake-dt);fadeDmg=Math.max(0,fadeDmg-dt);flashA=Math.max(0,flashA-dt*2.2);gestT=Math.max(0,gestT-dt);P.kick=Math.max(0,P.kick-dt);filmT=Math.max(0,filmT-dt);waveT=Math.max(0,waveT-dt);bumpCd=Math.max(0,bumpCd-dt);
    if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}
    amb(dt);wt+=dt;
    if(state==='count'){count-=dt;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(500,500,.1,'sine',.1);sndClap()}if(count<=0){state='play';P.cn=0;shout('🎬 레디… 액션!',1.2)}}
    if(state==='win')winT+=dt;
    if(state==='take'){clock+=dt;stepTake(dt)}
    stepDolly(dt);
    if(state==='play'||state==='win'){if(state==='play')clock+=dt;stepDir(dt);if(state==='play'){stepCue(dt);stepNG(dt);stepHaz(dt)}}
    for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.t+=dt;if(p.kind==='fire'){const f=p.t/1.0;p.m.scale.setScalar((p.big?3.2:1.6)*Math.min(1,f*2.2)+.3);p.m.material.opacity=Math.max(0,.9-f*.9);if(f>=1){scene.remove(p.m);puffs.splice(i,1)}}else{p.m.position.y+=p.vy*dt;p.m.position.x+=p.vx*dt;p.m.position.z+=p.vz*dt;p.m.scale.multiplyScalar(1+dt*.7);p.m.material.opacity=Math.max(0,.7-p.t*.35);if(p.t>2){scene.remove(p.m);puffs.splice(i,1)}}}
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}}
  function stepDolly(dt){if(padT>0){padT-=dt;const dx=padX-dolly_x;dolly_x+=Math.sign(dx)*Math.min(Math.abs(dx),6.5*dt)}else{dolly_x+=dollyDir*2.0*dt;if(dolly_x>11){dolly_x=11;dollyDir=-1}if(dolly_x<-11){dolly_x=-11;dollyDir=1}}}
  function stepDir(dt){const [ix,iz,L]=state==='play'?inDir():[0,0,0];const mx=P.stun>0?0:5.4;P.vx+=(ix*mx-P.vx)*Math.min(1,dt*9);P.vz+=(iz*mx-P.vz)*Math.min(1,dt*9);
    if(L>.15&&mx>0&&P.kick<=0&&spd()>.4){const tg=Math.atan2(P.vx,P.vz);let d=tg-P.hd;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.hd+=clamp(d,-12*dt,12*dt)}
    P.x+=P.vx*dt;P.z+=P.vz*dt;pushOut(P,TR);P.stun=Math.max(0,P.stun-dt);
    if(state==='play'){PADS.forEach((x,i)=>{if(hyp(P.x-x,P.z-PADZ)<1.3&&!(padT>6&&padX===x)){padX=x;padT=9;sndPad();say('달리 카메라가 이 자리로 정렬됩니다!',1.4)}});
      if(bumpCd<=0&&Math.abs(P.z-RAILZ)<.8&&Math.abs(P.x-dolly_x)<1.0){bumpCd=1.4;hurt('달리 카메라에 부딪혔어요')}}}
  function stepCue(dt){chainT+=dt;if(chainIdx>0&&chainT>22&&!cue){chainIdx=0}
    if(!cue){cueWait-=dt;if(cueWait<=0)spawnCue()}else{cue.t+=dt}}
  function stepNG(dt){NGV.forEach(n=>{if(n.res){if(n.back&&n.type==='extra'&&n.extra){const dx=(n.x>0?14:-14)-n.x;n.x+=Math.sign(dx)*2.4*dt;n.extra.g.position.x=n.x;if(Math.abs(dx)<.5){n.extra.g.visible=false;n.back=false}}return}n.t+=dt;
      if(n.type==='extra'){const tx=cue?cue.x:0,tz=cue?cue.z:.5,dx=tx-n.x,dz=tz-n.z,d=hyp(dx,dz);if(d<1.7){ngAccident(n)}else{n.x+=dx/d*n.sp*dt;n.z+=dz/d*n.sp*dt}}
      else if(n.type==='boom'){const tx=cue?cue.x:0,tz=cue?cue.z:.5,dx=tx-n.x,dz=tz-n.z,d=hyp(dx,dz);if(d<1.3)ngAccident(n);else{n.x+=dx/d*n.sp*dt;n.z+=dz/d*n.sp*dt}}
      else if(n.t>n.life)ngAccident(n);
      if(n.type==='spark'&&Math.random()<.5)spk(n.x,.9,n.z,1,[0xffd447,0xff7a3a],2)});
    for(let i=NGV.length-1;i>=0;i--){const n=NGV[i];if(n.res&&!n.back){if(n.mark)scene.remove(n.mark);if(n.ring)scene.remove(n.ring);if(n.obj)scene.remove(n.obj);if(n.pole)scene.remove(n.pole);if(n.sh)scene.remove(n.sh);if(n.extra&&!n.extra.g.visible){}NGV.splice(i,1)}}
    ngvT-=dt;if(ngvT<=0){ngvT=rnd(.85,1.2)*[18,15,13,11][stage];spawnNG()}}
  function stepHaz(dt){if(stage>=1||gauge>10){hazT-=dt;if(hazT<=0){hazT=rnd(.85,1.2)*[99,14,11,9][stage];if(stage>=1)spawnHaz()}}
    for(let i=HAZ.length-1;i>=0;i--){const h=HAZ[i];h.t+=dt;const f=Math.min(1,h.t/h.T);h.ring.material.opacity=.4+.5*Math.abs(Math.sin(h.t*12));if(h.m){h.m.position.y=7-6.7*f*f;h.sh.position.set(h.x,.05,h.z);h.sh.scale.setScalar(.5+f)}
      if(h.t>=h.T){if(state==='play'&&hyp(P.x-h.x,P.z-h.z)<h.r)hurt(h.kind==='blast'?'폭파 반경에 들어갔어요':'낙하 소품에 맞았어요');if(h.kind==='blast'){fireball(h.x,h.z,false);sndBoom();shake=Math.max(shake,.35)}else{spk(h.x,.3,h.z,8,[0x9a8a6a,0xffffff],2);sndHit()}scene.remove(h.ring);if(h.m)scene.remove(h.m);if(h.sh)scene.remove(h.sh);HAZ.splice(i,1)}}}

  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    if(state==='take'||state==='win'){if(state==='take')drawTake(t);else drawHall(t);
      film.classList.toggle('on',state==='take');dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.35) 100%)';renderer.render(scene,cam);return}
    tG.position.set(P.x,0,P.z);tG.rotation.y=P.hd;tShadow.position.set(P.x,.04,P.z);
    const mv=spd()>.5;if(P.stun>0)pose(meP,'flinch',t*3);else if(gestT>0)pose(meP,P.kick>0?'shoot':'cheers',t*6);else pose(meP,mv?'run':'idle',t*(mv?spd()*.9:1));
    arm.rotation.y=Math.sin(t*.3)*.7;dolly.position.x=dolly_x;dLed.material.color.setHex(Math.sin(t*6)>0?0xff3a3a:0x4aa0ff);wLed.material.color.setHex(Math.sin(t*5)>0?0xff3030:0x501010);
    spots.forEach((g,i)=>g.material.color.setHex(.8+.2*Math.sin(t*2+i)>.92?0xffffff:0xfff0c0));
    padM.forEach(p=>{const on=padT>0&&padX===p.x;p.m.material.opacity=on?.7:.3+.1*Math.sin(t*3);p.r.material.opacity=on?1:.6});
    /* 카메라 프레임 */
    const needK=cue?KIND[cue.kind].cam:null,fr=framed(cue);
    FW.g.position.x=wideX(wt);FW.g.position.z=-1.0;FT.g.position.x=dolly_x;FT.g.position.z=-.4;
    if(cue&&cue.kind==='emo'){FC.g.visible=cue.t>.8;FC.g.position.x+=(cue.x-FC.g.position.x)*.12;FC.g.position.z+=(cue.z-FC.g.position.z)*.12}else{FC.g.visible=false}
    const pulse=.65+.35*Math.sin(t*8);[[FW,'wide'],[FT,'track'],[FC,'close']].forEach(([f,k])=>{const need=needK===k;f.m.opacity=need?(fr?1:.7):.25;f.fill.material.opacity=need?(fr?.22*pulse+.1:.1):.03;f.g.scale.setScalar(need&&fr?1+.02*Math.sin(t*10):1)});
    /* 큐 마크 */
    if(cue){const w=ringWin(cue);TR1.scale.setScalar(w.sc);TR1.material.color.setHex(w.ok&&fr?0x6aff9a:(w.ok?0xffb04a:0xffffff));cFill.material.opacity=fr?.35:.14;cRing.scale.setScalar(1+.04*Math.sin(t*6));cBeam.material.opacity=.14+.08*Math.sin(t*5);
      if(cue.kind==='sfx'){fuseL.material.color.setHex(Math.sin(t*14)>0?0xffee88:0xff5a2a)}
      if(cue.kind==='emo'){spot.visible=true;spot.position.set(cue.x,3,cue.z)}}
    /* 배우 */
    if(A1&&A2){const fight=cue&&cue.kind==='act';const sw=Math.floor(t*1.6)%2;A1.g.position.set(act1.x-.7+(fight?Math.sin(t*5)*.25:0),0,act1.z);A2.g.position.set(act1.x+.7-(fight?Math.sin(t*5)*.25:0),0,act1.z+.05);A1.g.rotation.y=Math.PI/2;A2.g.rotation.y=-Math.PI/2;pose(A1,fight?(sw?'shoot':'lift'):'idle',t*(fight?7:1));pose(A2,fight?(sw?'flinch':'shoot'):'idle',t*(fight?7:1))}
    if(LEAD){LEAD.g.position.set(lead.x,0,lead.z);LEAD.g.rotation.y=Math.atan2(P.x-lead.x,P.z-lead.z)*.3+Math.PI*.1;pose(LEAD,cue&&cue.kind==='emo'?'cheers':'idle',t*(cue&&cue.kind==='emo'?1.4:1))}
    NGV.forEach(n=>{if(n.mark){n.mark.position.set(n.x,2.8+Math.sin(t*8)*.12,n.z);n.mark.scale.setScalar(1+.15*Math.abs(Math.sin(t*9)))}if(n.ring){n.ring.position.set(n.x,.1,n.z);n.ring.material.opacity=.4+.4*Math.abs(Math.sin(t*7))}
      if(n.type==='extra'&&n.extra){n.extra.g.position.set(n.x,0,n.z);n.extra.g.rotation.y=n.res?(n.x>0?Math.PI/2:-Math.PI/2):Math.atan2((cue?cue.x:0)-n.x,(cue?cue.z:.5)-n.z);pose(n.extra,'run',t*4);if(n.sh)n.sh.position.set(n.x,.05,n.z)}
      if(n.type==='boom'&&n.obj){n.obj.position.set(n.x,.06,n.z);if(n.pole){n.pole.position.set(n.x,4.2,n.z+3.4);n.pole.rotation.x=.55}}
      if(n.type==='spark'&&n.obj){n.obj.scale.setScalar(.3+.15*Math.abs(Math.sin(t*16)))}});
    /* 파동 */
    waveM.visible=waveT>0;if(waveT>0){const f=1-waveT/.7;waveM.position.set(P.x,.2,P.z);waveM.scale.setScalar(.5+f*7);waveM.material.opacity=(1-f)*.9}
    film.classList.toggle('on',filmT>0);
    hemi.intensity=.78+.12*(gauge/100);
    /* HUD */
    const ngc=ng;hpE.textContent='🎬 씬 '+(stage+1)+' / 4';rtE.textContent='NG '+ngc+' / 3';midE.innerHTML=`<span>${SCENES[stage]}</span><small>실수 ${mist}</small>`;
    scU.style.width=gauge+'%';scS.textContent='영화 완성도 '+Math.floor(gauge)+'%'+(chainIdx>0?' · 콤보 '+chainIdx+' / 3 (22초 안에 이어 붙이기)':'')+(warn?' · NG 주의 '+warn+' / 4':'');
    let ch='';let pr='',hot=false;
    if(state==='play'){
      if(cue){const k=KIND[cue.kind],near=hyp(P.x-cue.x,P.z-cue.z)<1.9,w=ringWin(cue),rk=near&&fr&&w.ok;
        const cc={wide:'초록',track:'파란',close:'노란'}[k.cam];
        const hint2={track:'파란 트래킹 프레임이 마크를 덮을 때까지 기다려요 (레일 위 달리가 지나가요)',wide:'초록 와이드 프레임이 마크를 덮을 때까지 기다려요 (천천히 좌우로 움직여요)',close:'노란 클로즈업 프레임이 켜질 때까지 기다려요'}[k.cam];
        ch+=`<span style="border-color:${k.hx};color:#fff;background:#140e04ee"><b>🎬 ${k.cue}</b> ${k.n} 큐 — ${k.cn} 카메라로 찍어요</span>`;
        ch+=`<span class="${near?'ok':''}"><b>${near?'✅':'①'}</b>큐 마크 위로 이동</span>`;
        ch+=`<span class="${fr?'ok':''}"><b>${fr?'✅':'②'}</b>${k.cn} 카메라(${cc} 프레임) 안에 마크가 들어오게<small>${fr?'프레임 안에 들어왔어요!':hint2}</small></span>`;
        ch+=`<span class="${rk?'ok':''}"><b>${rk?'✅':'③'}</b>흰 링이 마크의 색 링에 겹치는 순간 K<small>흰 링이 줄어들며 반복돼요 (흰 링이 초록색으로 바뀌면 지금!)</small></span>`;
        pr=rk?'🎬 지금! K!':(near?(fr?'흰 링이 겹칠 때 K…':'카메라를 기다려요…'):'큐 마크로 가세요');hot=rk}
      else ch+='<span>다음 큐 준비 중… 잠깐 쉬어요</span>';
      NGV.forEach(n=>{if(!n.res){ch+=`<span class="hot"><b>⚠</b>${NGN[n.type]}! 붉은 느낌표로 가서 K <small>방치하면 NG</small></span>`;if(!hot&&hyp(P.x-n.x,P.z-n.z)<n.reach){pr='📣 K! 잠깐 스톱!';hot=true}}});
      if(padT>0)ch+='<span class="ok">달리 카메라 정렬 중…</span>'}
    if(perfects>0)ch=ch.replace(/<small>(?!방치)[^<]*<\/small>/g,'');
    if(chip.innerHTML!==ch)chip.innerHTML=ch;
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',hot);
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.8,flashA):0;
    vig.style.background='radial-gradient(circle,rgba(0,0,0,0) 55%,rgba(0,0,0,.35) 100%)';
    let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.5;sy=rnd(-1,1)*shake*.4}camX+=(P.x*.34-camX)*.07;cam.position.set(camX+sx,17.8+sy,13.6+P.z*.12);cam.lookAt(camX,0,.5+P.z*.12);
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[영화감독 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__fmDbg={get TK(){return TK},shots,press,P,NGV,HAZ,keys,joy,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),ringWin,framed,spawnNG,spawnHaz,get cue(){return cue},get state(){return state},get stage(){return stage},get mist(){return mist},get gauge(){return gauge},set gauge(v){gauge=v},get ng(){return ng},get warn(){return warn},get dolly(){return dolly_x},get wt(){return wt},get stats(){return{perfects,sloppies,combos,blocks,accidents,hits}},wideX,PADS,PADZ,RAILZ};
  rdFont();
  overlay(`<h2 class="howh">🎥 레디, 큐!</h2><p>카메라 석 대가 동시에 돌아간다.<br>딱 맞는 순간에 큐를 외쳐 영화를 완성하라!</p><p>W A S D 큐 자리로 · K 큐 (같은 색 틀이 덮일 때)<br>붉은 고리는 피하고, ! 표시는 막아라.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  startGame();state='ready';count=0;
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_film={title:'영화감독 게임',run};
})();
