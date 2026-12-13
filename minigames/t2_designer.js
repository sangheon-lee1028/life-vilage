/* ===== 📐 디자이너 게임 — 그리드 & 픽셀 정렬: 1px 오차 사냥 & 황금 레이아웃 조립 (직업별 미니게임 · 디자이너 3→4단계) =====
 * 3D 아트보드. 주인공은 인생 마을 캐릭터(생김새 그대로). 시간 제한 없음.
 * W A S D 로 뛰어다니며 비뚤어진 UI 레이어(헤더·로고·제목·본문·버튼·이미지 카드·캡션·푸터)를 밀어서 마젠타 가이드(점선 자리)에 가져간다.
 * K = 스마트 스냅: 블록이 가이드와 겹친 순간 누르면 '착!' 칼각 고정 + 주변 삐딱한 블록을 줄 세우는 정렬 파동(+연쇄 스냅). 파동은 오류 버그도 날려 버린다.
 * 가이드와 안 겹친 채 K를 누르면 실수. 8개 레이어를 모두 정렬하면 프로토타입 완성!
 * 점수/등급: 완성 시 1000 + 실수가 적을수록 최대 +400. 등급은 실수 횟수 기준 — 0~1 = S · 2~4 = A · 5~7 = B · 8+ = C */
(function(){
const BX0=-15,BX1=15,BZ0=-9,BZ1=11;
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const CSS=`#mgDs{position:absolute;inset:0;background:#0a1226;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgDs canvas.main{display:block;width:100%;height:100%}
#mgDs .hud{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:max(8px,env(safe-area-inset-top)) 12px 0;pointer-events:none;text-shadow:0 2px 6px #000}
#mgDs .hud b{font-size:20px;white-space:nowrap}
#mgDs .hud .mid{text-align:center;font-size:17px}
#mgDs .hud .mid small{display:block;font-size:13px;opacity:.85;margin-top:1px}






#mgDs .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.16);margin-top:3px;overflow:hidden}
#mgDs .bar i{display:block;height:100%;width:50%;background:var(--c)}
#mgDs .bar.f i{background:#7ed957}


#mgDs .msg{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:26px;text-shadow:0 3px 10px #000;pointer-events:none;opacity:0;transition:opacity .3s;padding:0 16px}
#mgDs .msg.on{opacity:1}
#mgDs .dmg{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 120px 40px rgba(220,20,20,.85);opacity:0}
#mgDs .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,0) 45%,rgba(20,10,4,.6) 100%)}
#mgDs .ov{--a:#3ddc6a;--b:#ffe27a;position:absolute;inset:0;background:rgba(10,7,4,.84);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:28px 20px 48px;box-sizing:border-box;overflow-x:hidden;overflow-y:auto;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}
#mgDs .ov h2{margin:0;font-size:32px;color:#ffd447;font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}
#mgDs .ov p{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;letter-spacing:-.2px}
#mgDs .ov b{font-weight:800;color:#fff3b0}
#mgDs .ov .keys{font-size:15px;color:#ffe9a8}
#mgDs .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#0c0806}
#mgDs .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgDs .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:20px;width:100%;max-width:620px;margin:auto;padding:46px 38px 40px;border-radius:26px;background:linear-gradient(180deg,rgba(10,8,6,.34),rgba(10,8,6,.62));border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 45%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--a) 28%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
#mgDs .ihd{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:4px}
#mgDs .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--a);text-shadow:0 0 10px var(--a)}
#mgDs .ic h2{font-size:52px;line-height:1.1;color:var(--b);text-shadow:0 0 14px color-mix(in srgb,var(--b) 60%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
#mgDs .ic p.lead{font-size:23px;font-weight:700;line-height:1.55;margin:4px 0 8px;text-shadow:0 2px 6px #000;max-width:none}
#mgDs .ic ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;width:100%;display:flex;flex-direction:column;gap:14px}
#mgDs .ic ul.rl li{display:flex;gap:16px;align-items:center;background:rgba(14,10,6,.66);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--b);border-radius:12px;padding:17px 20px;font-size:19px;font-weight:500;line-height:1.55;text-shadow:0 1px 3px #000}
#mgDs .ic ul.rl li.w{border-left-color:#ff5a48}
#mgDs .ic ul.rl li i{flex:0 0 auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:19px;color:#14080a;background:var(--b);box-shadow:0 0 12px var(--b)}
#mgDs .ic ul.rl li.w i{background:#ff5a48;box-shadow:0 0 12px #ff5a48}
#mgDs .ov button{position:relative;z-index:2;margin:16px 0 12px;font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800;font-size:24px;padding:17px 50px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--a),var(--b));color:#14080a;box-shadow:0 0 22px color-mix(in srgb,var(--a) 55%,transparent),0 4px 0 rgba(0,0,0,.45);animation:socbt 1.6s ease-in-out infinite;cursor:pointer}
@keyframes socbt{50%{transform:scale(1.045)}}
@media (max-height:760px){#mgDs .ov{padding:20px 16px 44px}#mgDs .ic{gap:10px;padding:26px 22px 22px}#mgDs .ic h2{font-size:34px}#mgDs .ic p.lead{font-size:18px;line-height:1.4}#mgDs .ic ul.rl{gap:6px}#mgDs .ic ul.rl li{padding:7px 11px;font-size:15.5px;line-height:1.4}#mgDs .ic ul.rl li i{width:26px;height:26px;font-size:14px}#mgDs .ov button{font-size:19px;padding:11px 32px;margin:6px 0 0}}
@media (max-width:480px){#mgDs .ic h2{font-size:36px}#mgDs .ic ul.rl li{font-size:16px}}
#mgDs .stick{position:absolute;left:max(18px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);display:none}
#mgDs .stick i{position:absolute;left:41px;top:41px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.45)}
#mgDs .btn{position:absolute;width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:19px;text-align:center;line-height:1.2}
#mgDs .btn.k{right:max(20px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));background:rgba(255,190,50,.35);border:2px solid rgba(255,200,70,.9)}
#mgDs .btn.j{right:max(122px,calc(env(safe-area-inset-right) + 102px));bottom:max(18px,env(safe-area-inset-bottom));width:76px;height:76px;background:rgba(120,200,255,.3);border:2px solid rgba(140,210,255,.9)}
@media (max-height:620px){#mgDs .bar{height:5px;margin-top:2px}#mgDs .hud b{font-size:16px}}
@media (pointer:coarse){#mgDs .stick{display:block}#mgDs .btn{display:flex}}







#mgDs canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:48px;width:120px;height:78px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(10,8,14,.6);pointer-events:none}
#mgDs .radio{position:absolute;left:max(10px,env(safe-area-inset-left));top:46px;max-width:min(52vw,320px);padding:6px 10px;border-radius:10px;background:rgba(10,12,22,.72);border:1px solid rgba(120,170,255,.4);font-size:13px;line-height:1.35;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDs .radio.on{opacity:1}
#mgDs .prompt{position:absolute;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);padding:8px 18px;border-radius:22px;background:rgba(10,10,20,.74);border:1px solid rgba(255,255,255,.3);font-size:17px;pointer-events:none;white-space:nowrap}
#mgDs .prompt.hot{background:rgba(180,30,50,.8);border-color:#ff8a9a;animation:sochot .5s infinite alternate}
@keyframes sochot{to{transform:translateX(-50%) scale(1.06)}}
#mgDs .lights{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
@media (max-height:620px){#mgDs .radio{top:36px;font-size:11.5px}#mgDs canvas.map{top:34px;width:90px;height:58px}#mgDs .hud b{font-size:16px}}

#mgDs .ov{background:rgba(6,10,6,.94)}
#mgDs .ic{background:rgba(8,14,10,.96);border-color:var(--a)}
#mgDs .ic p.lead{color:#fff;font-size:24px;font-weight:800;text-shadow:none}
#mgDs .ic ul.rl li{background:#13261a;border-color:rgba(160,255,190,.4);color:#fff;font-size:20px;font-weight:700;line-height:1.5;text-shadow:none}
#mgDs .ic ul.rl li b{color:#ffe27a}
#mgDs .ov .keys{color:#fff;font-size:17px;font-weight:700}
@media (max-height:760px){#mgDs .ic p.lead{font-size:20px}#mgDs .ic ul.rl li{font-size:16.5px;padding:7px 12px}}
@media (max-width:480px){#mgDs .ic ul.rl li{font-size:16px}}
#mgDs canvas.map{position:absolute;right:max(8px,env(safe-area-inset-right));top:46px;width:64px;height:124px;border:1px solid rgba(255,255,255,.4);border-radius:6px;pointer-events:none}
#mgDs .fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .3s;pointer-events:none}
#mgDs .fade.on{opacity:.85}
#mgDs .bigmsg{position:absolute;left:0;right:0;top:24%;text-align:center;font-size:64px;color:#ffe27a;text-shadow:0 0 24px #ff9a2a,0 5px 0 #7a3a00;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s}
#mgDs .bigmsg.on{opacity:1;transform:scale(1)}
#mgDs .gauge{position:absolute;left:50%;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 46px);transform:translateX(-50%);width:min(78vw,340px);text-align:center;display:none;pointer-events:none}
#mgDs .gauge.on{display:block}
#mgDs .gb{position:relative;height:20px;border-radius:10px;background:rgba(0,0,0,.65);border:2px solid #fff;overflow:hidden}
#mgDs .gb .sw{position:absolute;left:62%;width:31%;top:0;bottom:0;background:rgba(80,255,120,.55);z-index:2;border-left:2px solid #7dff9a;border-right:2px solid #7dff9a}
#mgDs .gb .fl{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffd23f,#ff7a2a);z-index:1}
#mgDs .gauge small{display:block;margin-top:5px;font-size:14px;color:#fff;text-shadow:0 2px 4px #000}
#mgDs .msg{font-size:28px;color:#fff}
#mgDs .hud b{font-size:22px}
@media (max-width:600px){#mgDs .bigmsg{font-size:44px}}
`;
const CSS2=`#mgDs .scoop{position:absolute;left:12px;right:12px;bottom:max(14px,env(safe-area-inset-bottom));pointer-events:none}
#mgDs .scoop .gb2{height:18px;border-radius:9px;background:rgba(0,0,0,.6);border:2px solid #fff;overflow:hidden;position:relative}#mgDs .scoop .gb2 u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff2bd6,#8a5aff);text-decoration:none;transition:width .25s}
#mgDs .scoop small{display:block;margin-top:3px;font-size:14px;text-shadow:0 1px 4px #000}
#mgDs .tip{position:absolute;transform:translate(-50%,-130%);padding:2px 8px;border-radius:6px;background:#ff2bd6;color:#fff;font:800 12px monospace;white-space:nowrap;pointer-events:none;box-shadow:0 2px 8px #0008}
#mgDs .tip.ok{background:#16c060}
#mgDs .flashw{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgDs .layers{position:absolute;right:10px;top:60px;display:flex;flex-direction:column;gap:3px;pointer-events:none;font:700 12px 'Noto Sans KR',sans-serif}
#mgDs .layers span{padding:2px 8px;border-radius:6px;background:#0a0e1acc;color:#9aa;border-left:4px solid #555}#mgDs .layers span.on{color:#fff;border-left-color:#ff2bd6}`;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)}
/* 레이어 정의: 이름, 폭, 깊이, 목표 위치, 층 높이 */
const LAYERS=[
 {k:'header',n:'헤더',w:24,d:2.4,tx:0,tz:-7.4,y:.18},
 {k:'logo',n:'로고',w:2.2,d:2.2,tx:-10.8,tz:-7.4,y:.52},
 {k:'title',n:'제목',w:9,d:3,tx:-7,tz:-3,y:.18},
 {k:'body',n:'본문',w:9,d:4.4,tx:-7,tz:1.9,y:.18},
 {k:'cta',n:'CTA 버튼',w:5,d:1.8,tx:-9,tz:6.2,y:.18},
 {k:'card',n:'이미지 카드',w:10,d:8,tx:7,tz:.4,y:.18},
 {k:'cap',n:'캡션',w:10,d:2,tx:7,tz:6.2,y:.18},
 {k:'footer',n:'푸터',w:24,d:1.6,tx:0,tz:9.4,y:.18}];
function uiTex(k,w,d){const PW=Math.round(w*32),PD=Math.round(d*32);return canvasTex(PW,PD,(g,W,Hh)=>{
  const rr=(x,y,w2,h2,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w2,y,x+w2,y+h2,r);g.arcTo(x+w2,y+h2,x,y+h2,r);g.arcTo(x,y+h2,x,y,r);g.arcTo(x,y,x+w2,y,r);g.closePath()};
  g.textBaseline='middle';
  if(k==='header'){g.fillStyle='#161b2e';g.fillRect(0,0,W,Hh);g.fillStyle='#8a93b8';g.font='bold 22px sans-serif';g.textAlign='left';['제품','가격','문서','블로그'].forEach((t,i)=>g.fillText(t,W*.38+i*110,Hh/2));g.fillStyle='#ff2bd6';rr(W-170,Hh/2-18,140,36,18);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText('로그인',W-100,Hh/2)}
  else if(k==='logo'){const gr=g.createLinearGradient(0,0,W,Hh);gr.addColorStop(0,'#ff2bd6');gr.addColorStop(1,'#6a4aff');g.fillStyle=gr;rr(0,0,W,Hh,16);g.fill();g.fillStyle='#fff';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('◆',W/2,Hh/2+2)}
  else if(k==='title'){g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle='#161b2e';g.font='900 46px sans-serif';g.textAlign='left';g.fillText('칼각이 만드는',18,Hh*.32);g.fillText('완벽한 화면',18,Hh*.7)}
  else if(k==='body'){g.fillStyle='#f4f5fa';g.fillRect(0,0,W,Hh);g.fillStyle='#b8bdd0';for(let i=0;i<7;i++){rr(18,22+i*(Hh-40)/7,W-36-(i%3)*60,14,7);g.fill()}}
  else if(k==='cta'){const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#ff2bd6');gr.addColorStop(1,'#8a5aff');g.fillStyle=gr;rr(0,0,W,Hh,Hh/2);g.fill();g.fillStyle='#fff';g.font='900 34px sans-serif';g.textAlign='center';g.fillText('시작하기 →',W/2,Hh/2+2)}
  else if(k==='card'){const gr=g.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#7ad8ff');gr.addColorStop(.6,'#ffb0e8');gr.addColorStop(1,'#8a5aff');g.fillStyle=gr;g.fillRect(0,0,W,Hh);g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(W*.7,Hh*.3,50,0,7);g.fill();g.fillStyle='#4a3a9a';g.beginPath();g.moveTo(0,Hh);g.lineTo(W*.35,Hh*.45);g.lineTo(W*.6,Hh);g.fill();g.fillStyle='#2a2070';g.beginPath();g.moveTo(W*.4,Hh);g.lineTo(W*.72,Hh*.55);g.lineTo(W,Hh);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(3,3,W-6,Hh-6)}
  else if(k==='cap'){g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle='#161b2e';g.font='bold 30px sans-serif';g.textAlign='left';g.fillText('Frame 12 · 모바일 온보딩',20,Hh*.35);g.fillStyle='#9aa0b8';g.font='24px sans-serif';g.fillText('8px 그리드 · 16px 마진',20,Hh*.72)}
  else {g.fillStyle='#161b2e';g.fillRect(0,0,W,Hh);g.fillStyle='#6a7090';g.font='22px sans-serif';g.textAlign='left';g.fillText('© 2026 PIXEL STUDIO · 이용약관 · 개인정보처리방침',24,Hh/2)}
})}
function ghostTex(w,d,name){return canvasTex(Math.round(w*24),Math.round(d*24),(g,W,Hh)=>{g.clearRect(0,0,W,Hh);g.setLineDash([14,8]);g.strokeStyle='#ff2bd6';g.lineWidth=4;g.strokeRect(3,3,W-6,Hh-6);g.fillStyle='rgba(255,43,214,.08)';g.fillRect(0,0,W,Hh);g.setLineDash([]);g.fillStyle='#ff2bd6';g.font='bold 20px sans-serif';g.textAlign='left';g.fillText(name+'  '+Math.round(w*8)+' × '+Math.round(d*8),10,22)})}

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgDsCss')){const s=document.createElement('style');s.id='mgDsCss';s.textContent=CSS+CSS2;document.head.appendChild(s)}
  const W3=window.W3D||{};
  const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgDs';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1c1e2c);scene.fog=new THREE.Fog(0x1c1e2c,50,120);
  const cam=new THREE.PerspectiveCamera(48,1,.1,200);
  scene.add(new THREE.HemisphereLight(0xffffff,0x6a6a88,1.0));
  const sun=new THREE.DirectionalLight(0xffffff,.5);sun.position.set(6,26,12);scene.add(sun);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op==null?.5:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,hh,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,hh,seg||12),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,f1){const a=ac();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;const g=a.createGain();g.gain.setValueAtTime(vol||.3,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol){const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const sndSnap=(n)=>{noise(.04,3000,3,'highpass',.5);tone(1200+n*140,500+n*60,.1,'square',.2);setTimeout(()=>tone(1800+n*160,1800+n*160,.08,'triangle',.18),60)};
  const sndShock=()=>{tone(300,900,.35,'triangle',.18);noise(.3,800,.8,'bandpass',.25,2800)};
  const sndFail=()=>{tone(180,90,.25,'sawtooth',.22)};
  const sndGlitch=()=>{noise(.3,1500,3,'bandpass',.3,300);tone(120,500,.2,'square',.18)};
  const sndNear=()=>tone(1500,1500,.04,'sine',.08);
  const sndWin=()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>tone(f,f,.3,'triangle',.22),i*90))};
  const sndPush=()=>noise(.06,300,1,'lowpass',.12);

  /* ---- 아트보드 ---- */
  const bgTex=canvasTex(1024,640,(g,w,h)=>{g.fillStyle='#f6f7fb';g.fillRect(0,0,w,h);g.strokeStyle='#e2e5ef';g.lineWidth=1;for(let x=0;x<=w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.strokeStyle='#cfd4e6';g.lineWidth=2;for(let x=0;x<=w;x+=128){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}for(let y=0;y<=h;y+=128){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}});
  const AW=BX1-BX0,AH=BZ1-BZ0;
  const board=new THREE.Mesh(new THREE.PlaneGeometry(AW,AH),new THREE.MeshBasicMaterial({map:bgTex}));board.rotation.x=-Math.PI/2;board.position.set(0,0,(BZ0+BZ1)/2);scene.add(board);
  BX(AW+.8,.6,.4,M(0x2a2d44),0,-.1,BZ0-.2);BX(AW+.8,.6,.4,M(0x2a2d44),0,-.1,BZ1+.2);BX(.4,.6,AH+.8,M(0x2a2d44),BX0-.2,-.1,(BZ0+BZ1)/2);BX(.4,.6,AH+.8,M(0x2a2d44),BX1+.2,-.1,(BZ0+BZ1)/2);
  BX(AW+10,.8,AH+10,M(0x14151f),0,-.5,(BZ0+BZ1)/2);
  /* 눈금자 */
  const ruler=canvasTex(1024,48,(g,w,h)=>{g.fillStyle='#2a2d44';g.fillRect(0,0,w,h);g.fillStyle='#aab';g.font='14px monospace';for(let x=0;x<w;x+=32){g.fillRect(x,h-(x%128?10:20),2,x%128?10:20);if(!(x%128))g.fillText(String(x/128*32*8/8*8),x+4,16)}});
  const rl=new THREE.Mesh(new THREE.PlaneGeometry(AW,1.3),new THREE.MeshBasicMaterial({map:ruler}));rl.rotation.x=-Math.PI/2;rl.position.set(0,.02,BZ0-1.2);scene.add(rl);
  const bannerTex=canvasTex(1024,256,(g,w,h)=>{g.fillStyle='#1c1e2c';g.fillRect(0,0,w,h);g.fillStyle='#ff2bd6';g.font='bold 64px sans-serif';g.textAlign='center';g.fillText('PIXEL ALIGN',w/2,110);g.fillStyle='#e8eaff';g.font='bold 34px sans-serif';g.fillText('1px 오차 사냥 · 칼각 정렬 스튜디오',w/2,175);g.fillStyle='#8a93b8';g.font='24px monospace';g.fillText('Frame 1 · 1440 × 900 · 8px grid',w/2,222)});
  const back=new THREE.Mesh(new THREE.PlaneGeometry(26,6.5),new THREE.MeshBasicMaterial({map:bannerTex}));back.position.set(0,6.5,BZ0-4);scene.add(back);
  /* 마젠타 가이드선 + 간격 측정 */
  const guideMat=MA(0xff2bd6,.2);
  const gx=new Set(),gz=new Set();LAYERS.forEach(L=>{gx.add(+(L.tx-L.w/2).toFixed(2));gz.add(+(L.tz-L.d/2).toFixed(2))});
  [...gx].forEach(x=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(.06,AH),guideMat);m.rotation.x=-Math.PI/2;m.position.set(x,.03,(BZ0+BZ1)/2);scene.add(m)});
  [...gz].forEach(z=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(AW,.06),guideMat);m.rotation.x=-Math.PI/2;m.position.set(0,.03,z);scene.add(m)});
  function measure(x,z0,z1,label){const g=new THREE.Group();scene.add(g);const L=Math.abs(z1-z0);const l=new THREE.Mesh(new THREE.PlaneGeometry(.08,L),MB(0xff2bd6));l.rotation.x=-Math.PI/2;l.position.set(x,.06,(z0+z1)/2);g.add(l);const t=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.6),new THREE.MeshBasicMaterial({map:canvasTex(128,56,(c,w,h)=>{c.fillStyle='#ff2bd6';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 34px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(label,w/2,h/2)}),transparent:true}));t.rotation.x=-Math.PI/2;t.position.set(x+.9,.07,(z0+z1)/2);g.add(t)}
  measure(-12.6,-6.2,-4.5,'24');measure(-12.6,-1.5,-.3,'16');measure(-12.6,4.1,5.3,'16');measure(-12.6,7.1,8.6,'24');measure(12.8,-6.2,-3.6,'24');measure(12.8,4.4,5.2,'16');
  /* 목표 자리(고스트) */
  const blocks=[];
  function addBlock(L){
    const ghost=new THREE.Mesh(new THREE.PlaneGeometry(L.w,L.d),new THREE.MeshBasicMaterial({map:ghostTex(L.w,L.d,L.n),transparent:true,depthWrite:false}));ghost.rotation.x=-Math.PI/2;ghost.position.set(L.tx,.045+L.y*.02,L.tz);scene.add(ghost);
    const top=new THREE.MeshBasicMaterial({map:uiTex(L.k,L.w,L.d)}),side=M(0x8a90a8);
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(L.w,.3,L.d),[side,side,top,side,side,side]);scene.add(mesh);
    const edge=new THREE.Mesh(new THREE.PlaneGeometry(L.w+.2,L.d+.2),MA(0xff2bd6,.0));edge.rotation.x=-Math.PI/2;scene.add(edge);
    const b=Object.assign({},L,{x:0,z:0,rot:0,mesh,ghost,edge,snapped:false,snapT:0});blocks.push(b);return b}
  LAYERS.forEach(addBlock);

  /* ---- 사람 ---- */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  let me=person({male,age:Math.max(20,Math.min(40,SS.age||26)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,costume:'디자이너',noProp:true,outfit:Object.assign({},SS.outfit||{})});
  if(!me){const g=new THREE.Group();BX(.7,1.1,.4,M(0x3a5a8a),0,1.3,0,g);BX(.55,.55,.55,M(0xffdcc0),0,2.1,0,g);me={g}}
  const meRoot=new THREE.Group();scene.add(meRoot);meRoot.add(me.g);
  const hb=new THREE.Box3().setFromObject(me.g),PHt=Math.max(1.6,hb.max.y-hb.min.y),SC=2.0/PHt;me.g.scale.multiplyScalar(SC);const H=PHt*SC;
  {BX(.9,.5,.08,MB(0x16c060),0,H*.55/SC,-.28,me.g)}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const shadowM=new THREE.Mesh(new THREE.CircleGeometry(.8,16),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));shadowM.rotation.x=-Math.PI/2;shadowM.position.y=.05;scene.add(shadowM);

  /* ---- 오류 버그 ---- */
  const BUGS=[],fx=[],rings=[];
  function mkBug(){const side=Math.random()<.5?-1:1;const x=side*(AW/2-1),z=rnd(BZ0+1,BZ1-1);const g=new THREE.Group();g.position.set(x,1.6,z);scene.add(g);
    const parts=[];for(const[c,ox]of[[0xff2a4a,-.12],[0x2aff6a,0],[0x2a8aff,.12]]){const m=BX(.9,.9,.9,MB(c,{transparent:true,opacity:.65,blending:THREE.AdditiveBlending,depthWrite:false}),ox,0,0,g);parts.push(m)}
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.6),new THREE.MeshBasicMaterial({map:canvasTex(128,48,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.fillStyle='#ff2a4a';c.font='bold 30px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('Ã§?¤',w/2,h/2)}),transparent:true}));lab.position.y=1;g.add(lab);
    const o={x,z,g,parts,lab,ph:rnd(0,6),sp:2.6,corrupt:0};BUGS.push(o);return o}
  const spk=(x,y,z,n,col,sp)=>{for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.14,.14,.14),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col||0xff2bd6,transparent:true}));m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||4),vy:rnd(1,5),vz:rnd(-1,1)*(sp||4),life:rnd(.5,1)})}}
  function ring(x,z,R,col){const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),MA(col||0xff2bd6,.9));m.rotation.x=-Math.PI/2;m.position.set(x,.2,z);scene.add(m);rings.push({m,t:0,R})}

  /* ---- 화면 ---- */
  const vig=document.createElement('div');vig.className='vig';wrap.appendChild(vig);
  const flashE=document.createElement('div');flashE.className='flashw';wrap.appendChild(flashE);
  const dmg=document.createElement('div');dmg.className='dmg';wrap.appendChild(dmg);
  const hud=document.createElement('div');hud.className='hud';hud.innerHTML='<b class="hp"></b><div class="mid"></div><b class="rt"></b>';wrap.appendChild(hud);
  const hpE=hud.querySelector('.hp'),midE=hud.querySelector('.mid'),rtE=hud.querySelector('.rt');
  const scoop=document.createElement('div');scoop.className='scoop';scoop.innerHTML='<div class="gb2"><u></u></div><small></small>';wrap.appendChild(scoop);const scU=scoop.querySelector('u'),scS=scoop.querySelector('small');
  const layersE=document.createElement('div');layersE.className='layers';layersE.innerHTML=LAYERS.map(L=>'<span>'+L.n+'</span>').join('');wrap.appendChild(layersE);
  const tip=document.createElement('div');tip.className='tip';tip.style.display='none';wrap.appendChild(tip);
  const prompt=document.createElement('div');prompt.className='prompt';wrap.appendChild(prompt);
  const msg=document.createElement('div');msg.className='msg';wrap.appendChild(msg);
  const big=document.createElement('div');big.className='bigmsg';wrap.appendChild(big);let bigT=0,msgT=0;
  const say=(t,s)=>{msg.textContent=t;msg.classList.add('on');msgT=s||1.8};
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.4};
  function rdFit(){const fit=()=>{document.querySelectorAll('.ov .ic').forEach(ic=>{const ovl=ic.parentElement,b=ovl.querySelector('button');ic.style.zoom=1;if(b)b.style.zoom=1;const cs=getComputedStyle(ovl),avail=ovl.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-24,need=ic.offsetHeight+(b?b.offsetHeight+20:0);if(need>avail){const z=Math.max(.45,avail/need);ic.style.zoom=z;if(b)b.style.zoom=z}})};[0,150,500,1200,2500].forEach(t=>setTimeout(fit,t));if(!window.__rdFitOn){window.__rdFitOn=1;addEventListener('resize',fit)}}
  function rdFont(){rdFit();if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}
  function overlay(html,btn,cb){const o=document.createElement('div');o.className='ov';o.innerHTML=html+`<button>${btn}</button>`;wrap.appendChild(o);const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,hh=wrap.clientHeight||innerHeight;renderer.setSize(w,hh,false);cam.aspect=w/hh;cam.fov=w/hh<.8?70:48;cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();

  /* ---- 상태 ---- */
  const P={x:0,z:4.5,vx:0,vz:0,fx:0,fz:-1,ft:0,stun:0,act:0,actT:0,cd:0,push:0,inv:0};
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  let state='ready',clock=0,hitsN=0,whiffs=0,snaps=0,perfects=0,maxChain=0,shake=0,fadeDmg=0,flashA=0,end=null,camX=0,count=0,bugT=0,winT=0,cheer=0,pending=[];
  const fails=()=>hitsN+whiffs;
  const snappedN=()=>blocks.filter(b=>b.snapped).length;
  const kd=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp'){keys.w=1;e.preventDefault()}else if(c==='KeyA'||c==='ArrowLeft'){keys.a=1;e.preventDefault()}else if(c==='KeyS'||c==='ArrowDown'){keys.s=1;e.preventDefault()}else if(c==='KeyD'||c==='ArrowRight'){keys.d=1;e.preventDefault()}else if(c==='KeyK'){e.preventDefault();if(!e.repeat)kdown()}};
  const ku=e=>{const c=e.code;if(c==='KeyW'||c==='ArrowUp')keys.w=0;else if(c==='KeyA'||c==='ArrowLeft')keys.a=0;else if(c==='KeyS'||c==='ArrowDown')keys.s=0;else if(c==='KeyD'||c==='ArrowRight')keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  const stick=document.createElement('div');stick.className='stick';stick.innerHTML='<i></i>';const kb=document.createElement('div');kb.className='btn k';kb.innerHTML='🧲<br>K';wrap.append(stick,kb);
  let sid=null;const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/48);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});
  const inDir=()=>{let x=(keys.d-keys.a)+joy.x,z=(keys.s-keys.w)+joy.y;const L=hyp(x,z);if(L>1){x/=L;z/=L}return[x,z,L]};

  const dist=b=>hyp(b.x-b.tx,b.z-b.tz);
  const angOf=b=>{let a=b.rot%Math.PI;if(a>Math.PI/2)a-=Math.PI;if(a<-Math.PI/2)a+=Math.PI;return a};
  const snapReady=b=>!b.snapped&&dist(b)<1.7&&Math.abs(angOf(b))<.5;
  /* ---- K : 스마트 스냅 ---- */
  function kdown(){
    if(state!=='play'||P.stun>0||P.cd>0)return;
    const cand=blocks.filter(b=>!b.snapped&&dist(b)<1.7).sort((a,b)=>dist(a)-dist(b))[0];
    P.cd=.35;P.act=.35;P.actT=0;
    if(!cand){whiffs++;P.stun=.55;P.vx=P.vz=0;shake=.12;fadeDmg=.3;sndFail();shout('가이드와 안 겹쳤다!',.9);say('블록이 마젠타 점선 자리에 겹칠 때 K',1.6);return}
    if(Math.abs(angOf(cand))>=.5){P.stun=.35;sndFail();shout('∠ 기울기가 너무 크다',.9);say('밀어서 각도를 맞추거나, 다른 블록을 먼저 스냅해 정렬 파동으로 펴라',2);return}
    snapBlock(cand,0)}
  function snapBlock(b,chain){
    const perfect=dist(b)<.6&&Math.abs(angOf(b))<.15;
    b.snapped=true;b.snapT=0;b.x=b.tx;b.z=b.tz;b.rot=0;snaps++;if(perfect)perfects++;maxChain=Math.max(maxChain,chain);
    sndSnap(chain);flashA=Math.max(flashA,perfect?.55:.3);shake=Math.max(shake,.12+chain*.03);
    spk(b.tx,.6,b.tz,18+chain*4,[0xff2bd6,0xffffff,0x8a5aff],5);
    shout(chain>0?'⚡ 연쇄 정렬 ×'+(chain+1):(perfect?'🧲 PIXEL PERFECT!':'🧲 착! 칼각 고정'),chain>0?1.1:.9);
    shock(b.tx,b.tz,perfect?9:6.5,perfect,chain);
    if(snappedN()>=blocks.length)win()}
  function shock(x,z,R,strong,chain){
    sndShock();ring(x,z,R,0xff2bd6);ring(x,z,R*.7,0xffffff);
    for(const o of blocks){if(o.snapped)continue;const d=hyp(o.x-x,o.z-z);if(d>R)continue;
      const k=(strong?.5:.3)*(1-d/(R*1.3));o.rot*=strong?.25:.5;o.x+=(o.tx-o.x)*k;o.z+=(o.tz-o.z)*k;
      spk(o.x,.6,o.z,5,0xff2bd6,2);
      if(dist(o)<.6&&Math.abs(angOf(o))<.15)pending.push({b:o,t:.18,chain:chain+1})}
    for(let i=BUGS.length-1;i>=0;i--){const g=BUGS[i];if(hyp(g.x-x,g.z-z)<R){spk(g.x,1.6,g.z,14,[0xff2a4a,0x2aff6a,0x2a8aff],5);scene.remove(g.g);BUGS.splice(i,1);bugT=Math.max(bugT,3.5)}}}
  function win(){
    if(state==='win'||state==='over')return;state='win';const f=fails(),sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);
    end={score:sc,grade:g,stats:{escaped:true,hits:hitsN,whiffs,snaps,perfects,chain:maxChain,fails:f,time:Math.round(clock)}};sndWin();cheer=1;flashA=1;shout('📐 프로토타입 완성! 100% 칼각',4);
    BUGS.splice(0).forEach(g=>scene.remove(g.g));
    setTimeout(()=>{overlay(`<h2>📐 프로토타입 완성!</h2><p>모든 레이어가 8px 그리드에 정확히 맞아떨어졌다. 1px 오차 없음.</p><p class="keys">등급 <b style="font-size:34px;color:#ffd447">${g}</b> · ${sc}점<br>실수 ${f}번 (헛스냅) · 퍼펙트 스냅 ${perfects}/${snaps} · 최대 연쇄 ×${maxChain+1} · ${Math.floor(clock/60)}분 ${Math.round(clock%60)}초</p>`,'▶ 결과 받기',done)},3300)}
  function scatter(){
    const slots=[[-11,-3],[-4,-4.5],[4,-4],[11,-3],[-11,4],[-4,4.5],[4,5],[11,4],[0,0],[-8,9],[8,9]];
    for(let i=slots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}
    const order=blocks.map((b,i)=>i).sort((i,j)=>blocks[j].w*blocks[j].d-blocks[i].w*blocks[i].d);
    order.forEach(i=>{const b=blocks[i];b.snapped=false;let k=slots.findIndex(s=>hyp(s[0]-b.tx,s[1]-b.tz)>6);if(k<0)k=0;const s=slots.splice(k,1)[0];
      b.x=clamp(s[0]+rnd(-1.2,1.2),BX0+b.w/2+.3,BX1-b.w/2-.3);b.z=clamp(s[1]+rnd(-1,1),BZ0+b.d/2+.3,BZ1-b.d/2-.3);b.rot=(Math.random()<.5?-1:1)*rnd(.2,.7);
      b.mesh.position.set(b.x,b.y,b.z);b.mesh.rotation.y=b.rot});
    /* 거의 맞는 블록 2개 : 미세 오차 */
    [blocks[4],blocks[6]].forEach(b=>{b.x=b.tx+rnd(-.9,.9);b.z=b.tz+rnd(-.7,.7);b.rot=rnd(-.25,.25)})}
  function reset(){BUGS.splice(0).forEach(g=>scene.remove(g.g));pending=[];P.x=0;P.z=4.5;P.vx=P.vz=0;P.stun=0;P.act=0;P.cd=0;P.inv=0;scatter();bugT=99;state='count';count=3;say('📐 아트보드 열림! 블록을 밀어 마젠타 점선에 맞춰라',1.8)}
  function startGame(){hitsN=whiffs=snaps=perfects=maxChain=0;clock=0;reset()}
  function done(){cleanup();resolve(end)}
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);ro.disconnect();try{renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}

  /* ---- 갱신 ---- */
  function step(dt0){
    const dt=dt0;
    shake=Math.max(0,shake-dt0);fadeDmg=Math.max(0,fadeDmg-dt0);flashA=Math.max(0,flashA-dt0*2.4);cheer=Math.max(0,cheer-dt0*.4);
    if(msgT>0){msgT-=dt0;if(msgT<=0)msg.classList.remove('on')}if(bigT>0){bigT-=dt0;if(bigT<=0)big.classList.remove('on')}
    if(state==='count'){count-=dt0;const n=Math.ceil(count);if(n!==P.cn&&n>=1&&n<=3){P.cn=n;shout(String(n),.7);tone(660,660,.12,'square',.15)}if(count<=0){state='play';P.cn=0;shout('📐 정렬 시작!',1);say('블록을 밀어 점선 자리로 → 겹치는 순간 K',3)}}
    if(state==='play'||state==='win')if(state==='play')clock+=dt0;
    if(state==='play'){
      stepPlayer(dt);
      /* 연쇄 스냅 */
      for(let i=pending.length-1;i>=0;i--){const p=pending[i];p.t-=dt;if(p.t<=0){pending.splice(i,1);if(!p.b.snapped)snapBlock(p.b,p.chain)}}
      /* 버그 */
      const want=0;bugT-=dt;if(bugT<=0&&BUGS.length<want){mkBug();bugT=rnd(2.5,4)}
      for(let i=BUGS.length-1;i>=0;i--){const g=BUGS[i];g.ph+=dt*8;const dx=P.x-g.x,dz=P.z-g.z,L=hyp(dx,dz)||1;const wob=Math.sin(g.ph*.3)*2.2;g.x+=(dx/L*g.sp-dz/L*wob*.6)*dt;g.z+=(dz/L*g.sp+dx/L*wob*.6)*dt;g.x=clamp(g.x,BX0,BX1);g.z=clamp(g.z,BZ0,BZ1);
        g.g.position.set(g.x,1.6+Math.sin(g.ph*.5)*.3,g.z);g.parts.forEach((p,k)=>{p.position.set((k-1)*.18+rnd(-.08,.08),rnd(-.1,.1),rnd(-.1,.1));p.rotation.set(rnd(0,.3),rnd(0,.3),0)});g.lab.quaternion.copy(cam.quaternion);
        /* 블록 오염 */
        g.corrupt-=dt;if(g.corrupt<=0){const bb=blocks.find(b=>!b.snapped&&hyp(b.x-g.x,b.z-g.z)<Math.max(b.w,b.d)/2+.6);if(bb){bb.rot+=rnd(-.1,.1);bb.x+=rnd(-.12,.12);bb.z+=rnd(-.12,.12);g.corrupt=.6;sndGlitch()}}
        if(P.inv<=0&&hyp(P.x-g.x,P.z-g.z)<1.1){hitsN++;P.stun=.9;P.inv=1.2;P.act=0;shake=.3;fadeDmg=.6;sndGlitch();shout('🐞 오류 버그! 폰트가 깨졌다',1.1);spk(g.x,1.6,g.z,14,[0xff2a4a,0x2aff6a,0x2a8aff],5);scene.remove(g.g);BUGS.splice(i,1);bugT=Math.max(bugT,3)}}
    }
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt0;f.vy-=10*dt0;f.m.position.x+=f.vx*dt0;f.m.position.y+=f.vy*dt0;f.m.position.z+=f.vz*dt0;f.m.material.opacity=Math.max(0,f.life*1.6);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    for(let i=rings.length-1;i>=0;i--){const r=rings[i];r.t+=dt0;const u=r.t/.5;r.m.scale.setScalar(.5+r.R*u);r.m.material.opacity=Math.max(0,.9*(1-u));if(u>=1){scene.remove(r.m);rings.splice(i,1)}}
    blocks.forEach(b=>{if(b.snapped)b.snapT+=dt0});
  }
  function stepPlayer(dt){
    const [ix,iz]=inDir();P.stun=Math.max(0,P.stun-dt);P.cd=Math.max(0,P.cd-dt);P.act=Math.max(0,P.act-dt);P.actT+=dt;P.inv=Math.max(0,P.inv-dt);
    let sp=P.push>0?4.3:6.2;if(P.stun>0)sp=0;
    P.vx+=clamp(ix*sp-P.vx,-36*dt,36*dt);P.vz+=clamp(iz*sp-P.vz,-36*dt,36*dt);
    P.x=clamp(P.x+P.vx*dt,BX0+.5,BX1-.5);P.z=clamp(P.z+P.vz*dt,BZ0+.5,BZ1-.5);P.push=Math.max(0,P.push-dt*3);
    if(hyp(P.vx,P.vz)>.6){P.fx=P.vx;P.fz=P.vz;P.ft+=dt*hyp(P.vx,P.vz)}
    /* 블록 밀기 */
    const R=.65;
    for(const b of blocks){if(b.snapped)continue;const c=Math.cos(b.rot),s=Math.sin(b.rot);const dx=P.x-b.x,dz=P.z-b.z;
      const lx=dx*c-dz*s,lz=dx*s+dz*c;const hx=b.w/2,hz=b.d/2;const nx=clamp(lx,-hx,hx),nz=clamp(lz,-hz,hz);let ex=lx-nx,ez=lz-nz;let d=hyp(ex,ez);
      if(d<R){let pen;if(d<1e-4){ /* 중심이 블록 안 */ const ox=hx-Math.abs(lx),oz=hz-Math.abs(lz);if(ox<oz){ex=Math.sign(lx||1);ez=0;pen=ox+R}else{ex=0;ez=Math.sign(lz||1);pen=oz+R}d=1}else{ex/=d;ez/=d;pen=R-d}
        /* 월드 방향 (플레이어 쪽 → 블록 반대) */
        const wx=ex*c+ez*s,wz=-ex*s+ez*c;b.x-=wx*pen;b.z-=wz*pen;
        /* 토크 */ const fx2=-ex,fz2=-ez;b.rot+=-((nx*fz2-nz*fx2))*pen*.035;P.push=.4;
        b.x=clamp(b.x,BX0+b.w/2,BX1-b.w/2);b.z=clamp(b.z,BZ0+b.d/2,BZ1-b.d/2);
        /* 블록에 막혀 플레이어도 약간 되밀림 */ P.x+=wx*pen*.15;P.z+=wz*pen*.15;
        if(Math.random()<.05)sndPush()}}
  }
  /* ---- 그리기 ---- */
  function draw(){
    const t=performance.now()/1000;
    const mv=hyp(P.vx,P.vz)>.6;meRoot.position.set(P.x,0,P.z);me.g.rotation.y=Math.atan2(P.fx,P.fz);me.g.rotation.z=P.stun>0?Math.sin(t*40)*.08:0;
    if(P.stun>0)pose(me,'flinch',t*3);else if(P.act>0)pose(me,'lift',P.actT*6);else if(mv)pose(me,'run',P.ft*.9);else pose(me,state==='win'?'cheers':'idle',t);
    shadowM.position.set(P.x,.05,P.z);
    let nearest=null,nd=1e9;
    blocks.forEach(b=>{const rdy=snapReady(b);
      b.mesh.position.set(b.x,b.y+(b.snapped?Math.max(0,.25-b.snapT*1.2)*Math.exp(-b.snapT*6)*2:0)+(state==='win'?Math.min(.5,winT*.3):0),b.z);b.mesh.rotation.y=b.rot;
      b.edge.position.set(b.x,b.y+.17,b.z);b.edge.rotation.z=b.rot;b.edge.material.opacity=b.snapped?Math.max(0,.6-b.snapT*1.4):(rdy?.45+Math.sin(t*14)*.25:.0);b.edge.material.color.setHex(rdy?0x16c060:0xff2bd6);
      b.ghost.material.opacity=b.snapped?.25:(rdy?.7+Math.sin(t*12)*.3:1);
      if(!b.snapped){const d=hyp(P.x-b.x,P.z-b.z);if(d<nd){nd=d;nearest=b}}});
    if(state==='win')winT+=1/60;
    /* 오차 표시 */
    if(state==='play'&&nearest&&nd<Math.max(nearest.w,nearest.d)/2+4){const b=nearest,d=dist(b),px=Math.round(d*8),deg=Math.round(angOf(b)*57.3);const rdy=snapReady(b);
      const v=new THREE.Vector3(b.x,b.y+.5,b.z).project(cam);tip.style.display='';tip.style.left=((v.x+1)/2*wrap.clientWidth)+'px';tip.style.top=((1-v.y)/2*wrap.clientHeight)+'px';tip.className='tip'+(rdy?' ok':'');tip.textContent=b.n+' · Δ '+px+'px'+(deg?' ∠'+deg+'°':'')+(rdy?'  ✓ K!':'')}
    else tip.style.display='none';
    /* HUD */
    const n=snappedN();hpE.textContent='📐 정렬 '+n+' / '+blocks.length;
    rtE.textContent=n>=6?'③ 마무리':n>=3?'② 조립':'① 정렬';
    midE.innerHTML=`<span>퍼펙트 ${perfects} · 연쇄 최대 ×${maxChain+1}</span><small>실수 ${fails()}</small>`;
    scU.style.width=(n/blocks.length*100)+'%';scS.textContent=`레이어 정렬 ${Math.round(n/blocks.length*100)}% · 8개 모두 칼각 정렬하면 프로토타입 완성`;
    [...layersE.children].forEach((e,i)=>e.classList.toggle('on',blocks[i].snapped));
    let pr='';if(state==='play'){if(P.stun>0)pr='렌더 오류… 잠깐 멈춤';else if(blocks.some(snapReady))pr='✓ 지금 K = 스냅!';else if(blocks.some(b=>!b.snapped&&dist(b)<1.7))pr='∠ 각도를 더 맞춰라 (밀어서 회전 / 다른 블록 스냅으로 정렬 파동)';else pr='블록을 밀어 마젠타 점선 자리로 가져가라'}
    if(prompt.textContent!==pr)prompt.textContent=pr;prompt.style.display=pr?'':'none';prompt.classList.toggle('hot',pr[0]==='✓');
    dmg.style.opacity=fadeDmg>0?Math.min(1,fadeDmg*1.4):0;flashE.style.opacity=flashA>0?Math.min(.85,flashA):0;
    {camX+=(P.x*.2-camX)*.06;let sx=0,sy=0;if(shake>0){sx=rnd(-1,1)*shake*.6;sy=rnd(-1,1)*shake*.4}cam.position.set(camX+sx,25+sy,(BZ0+BZ1)/2+17.5);cam.lookAt(camX*.7,0,(BZ0+BZ1)/2-.5)}
    renderer.render(scene,cam)}
  function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{step(dt);draw()}catch(e){console.warn('[디자이너 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__dsDbg={P,blocks,BUGS,keys,step:dt=>step(dt),draw,kdown,startGame,cleanup:()=>cleanup(),finish:()=>win(),get state(){return state},get snapped(){return snappedN()},get hits(){return hitsN},get whiffs(){return whiffs},get fails(){return fails()},get perfects(){return perfects},get maxChain(){return maxChain},dist,snapReady,mkBug,shock};
  rdFont();
  overlay(`<div class="ibgw"><svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1e2c"/><stop offset="1" stop-color="#2c2f48"/></linearGradient><radialGradient id="dgv" cx="50%" cy="60%" r="75%"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#dg1)"/><rect x="120" y="150" width="560" height="380" fill="#f6f7fb"/><g stroke="#e2e5ef"><path d="M120 190H680M120 230H680M120 270H680M120 310H680M120 350H680M120 390H680M120 430H680M120 470H680M160 150V530M200 150V530M240 150V530M280 150V530M320 150V530M360 150V530M400 150V530M440 150V530M480 150V530M520 150V530M560 150V530M600 150V530M640 150V530"/></g>
<rect x="120" y="150" width="560" height="44" fill="#161b2e"/><rect x="140" y="220" width="200" height="50" fill="none" stroke="#ff2bd6" stroke-width="3" stroke-dasharray="10 6"/><rect x="150" y="238" width="190" height="40" fill="#fff" stroke="#999" transform="rotate(-9 245 258)"/><rect x="420" y="230" width="220" height="170" fill="none" stroke="#ff2bd6" stroke-width="3" stroke-dasharray="10 6"/><rect x="440" y="300" width="200" height="140" fill="#7ad8ff" transform="rotate(7 540 370)"/>
<g stroke="#ff2bd6" stroke-width="2"><path d="M140 150V530M420 150V530M120 220H680M120 400H680"/></g><rect x="260" y="440" width="120" height="44" rx="22" fill="#ff2bd6" transform="rotate(5 320 462)"/>
<g fill="#3a5a8a"><rect x="378" y="370" width="44" height="76" rx="10"/></g><circle cx="400" cy="352" r="17" fill="#f2c9a8"/><rect x="370" y="380" width="60" height="30" fill="#16c060" opacity=".8"/>
<g fill="none" stroke-width="5"><rect x="560" y="470" width="40" height="40" stroke="#ff2a4a"/><rect x="566" y="476" width="40" height="40" stroke="#2aff6a" opacity=".7"/><rect x="572" y="482" width="40" height="40" stroke="#2a8aff" opacity=".7"/></g><rect width="800" height="600" fill="url(#dgv)"/></svg></div><div class="ic" style="--a:#ff2bd6;--b:#8a5aff"><div class="ihd"><span class="tag">ARTBOARD · 칼각 정렬</span><h2>📐 디자이너 게임</h2></div><p class="lead">비뚤어진 UI 블록 8개를 <b>마젠타 점선 자리</b>에 딱 맞추면 프로토타입 완성!</p><ul class="rl"><li><i>1</i><span><b>W A S D</b>로 블록에 부딪혀 <b>밀어서</b> 점선 자리로 옮겨요</span></li><li><i>2</i><span>블록이 점선과 겹치면 초록으로 깜빡여요 → <b>K = 스냅!</b> 칼각으로 착 고정돼요</span></li><li><i>3</i><span>스냅하면 <b>정렬 파동</b>이 퍼져 주변 블록이 반듯하게 펴지고 가까워져요 (연쇄 스냅 가능). 너무 기울면 파동으로 먼저 펴야 해요</span></li><li><i>4</i><span>점선과 <b>겹치지 않은 채 K</b>를 누르면 실수예요 (잠깐 멈추고 감점)</span></li><li class="w"><i>★</i><span>8개를 전부 정렬하면 클리어! 시간 제한 없음</span></li></ul></div>`,'▶ 정렬 시작',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_designer={title:'디자이너 게임',run};
})();
