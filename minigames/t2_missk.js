/* ===== 👑 미스코리아 게임 — 모두의 시선이 나에게: 생중계 파이널 (직업별 미니게임 · 미스코리아 3→4단계) =====
 * 주인공은 인생 마을에서 고른 캐릭터 그대로. 큰 화면에 크게 서고, 뒤의 전광판은 내 얼굴을 생중계한다.
 *  1부 드레스 런웨이  — A D 로 하이힐 균형 · 별 자리에서 링이 겹칠 때 K 포즈
 *  2부 생방송 인터뷰  — A D 로 대답 고르고 K · 말하는 동안 K 를 톡톡 눌러 미소 유지
 *  3부 플래시 세례    — 불이 켜지는 방향(W A S D) 포즈 · 앞을 가리면 비켜서기 · 마지막 K 꾹 눌러 왕관 포즈
 *  시상식           — 미 · 선 · 진 발표, 왕관과 잡지 표지
 * 시간 제한 없음. 실수 0~1 S · 2~4 A (진) · 5~7 B (선) · 8+ C (미) */
(function(){
const gradeOf=f=>f<=1?'S':f<=4?'A':f<=7?'B':'C';
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CSS=`#mgMk{position:absolute;inset:0;background:#0a0614;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:'Do Hyeon','Noto Sans KR',system-ui,sans-serif;color:#fff}
#mgMk canvas.main{display:block;width:100%;height:100%}
#mgMk .hud{position:absolute;left:0;right:0;top:0;padding:max(8px,env(safe-area-inset-top)) 10px 0;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:6px}
@media (max-width:600px){#mgMk .hud{padding-top:44px}}
#mgMk .row{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
#mgMk .row span{padding:4px 11px;border-radius:14px;background:#1a0a24dd;border:2px solid #ff7ab855;font:800 13.5px 'Noto Sans KR',sans-serif}
#mgMk .row span.on{border-color:#ffd447;color:#ffe27a}#mgMk .row span.ok{opacity:.55}
#mgMk .att{width:min(360px,76vw);text-align:center;font:800 12px 'Noto Sans KR',sans-serif;color:#ffd9ee;text-shadow:0 1px 4px #000}
#mgMk .att div{height:13px;border-radius:8px;background:#000a;border:2px solid #ffe27a;overflow:hidden;margin-top:2px}#mgMk .att u{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff4a9a,#ffd447,#fff6c0);text-decoration:none;transition:width .35s}
#mgMk .hint{font:800 15px 'Noto Sans KR',sans-serif;background:#140820d8;border-radius:14px;padding:5px 14px;text-align:center;max-width:92vw;border:2px solid transparent;word-break:keep-all}
#mgMk .hint.g{background:#145a34dd;border-color:#6aff9a}#mgMk .hint.r{background:#8a102add;border-color:#ff7a9a}
#mgMk .bal{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);width:min(340px,72vw);height:20px;border-radius:12px;background:#000a;border:2px solid #fff;pointer-events:none;display:none}
#mgMk .bal b{position:absolute;left:32%;width:36%;top:0;bottom:0;background:#3adc7a66}#mgMk .bal i{position:absolute;top:-6px;width:12px;height:28px;margin-left:-6px;border-radius:6px;background:#ffd447;box-shadow:0 0 12px #ffd447}
#mgMk .bal small{position:absolute;left:0;right:0;top:22px;text-align:center;font:800 13px 'Noto Sans KR',sans-serif;text-shadow:0 1px 4px #000}
#mgMk .ring{position:absolute;border-radius:50%;pointer-events:none;display:none;box-sizing:border-box;transform:translate(-50%,-50%)}
#mgMk .ring.t{border:9px solid #3adc7acc;box-shadow:0 0 18px #3adc7a}#mgMk .ring.m{border:5px solid #fff;box-shadow:0 0 16px #ffd447}
#mgMk .cards{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(760px,94vw);display:none;gap:10px;justify-content:center}
#mgMk .cards div{flex:1;min-width:0;background:#fffdf8;color:#3a1030;border-radius:16px;padding:12px 10px;font:800 15px 'Noto Sans KR',sans-serif;text-align:center;word-break:keep-all;border:4px solid transparent;display:flex;align-items:center;justify-content:center;line-height:1.45;cursor:pointer;opacity:.72}
#mgMk .cards div.on{opacity:1;border-color:#ff4a9a;box-shadow:0 0 24px #ff7ab8;transform:translateY(-8px)}
@media (max-width:600px){#mgMk .cards{flex-direction:column;bottom:150px;gap:8px}#mgMk .cards div{padding:8px 10px;font-size:14px}#mgMk .cards div.on{transform:none}}
#mgMk .smile{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);width:min(340px,74vw);display:none;pointer-events:none;text-align:center;font:800 13px 'Noto Sans KR',sans-serif;text-shadow:0 1px 4px #000}
#mgMk .smile div{position:relative;height:20px;border-radius:12px;background:#000a;border:2px solid #fff;overflow:hidden;margin-bottom:4px}#mgMk .smile b{position:absolute;left:40%;width:42%;top:0;bottom:0;background:#3adc7a77}#mgMk .smile i{position:absolute;top:0;bottom:0;width:10px;margin-left:-5px;background:#ffd447;box-shadow:0 0 12px #ffd447}
#mgMk .dirs{position:absolute;pointer-events:none;display:none;width:0;height:0}
#mgMk .dirs span{position:absolute;width:64px;height:64px;margin:-32px;border-radius:18px;display:flex;align-items:center;justify-content:center;font:800 28px 'Noto Sans KR',sans-serif;background:#1a0a24b0;border:3px solid #ffffff55;color:#fff8}
#mgMk .dirs span.on{background:#ffd447;border-color:#fff;color:#3a1030;box-shadow:0 0 30px #ffd447;animation:mkp .45s ease-in-out infinite alternate}
@keyframes mkp{to{transform:scale(1.18)}}
#mgMk .chg{position:absolute;left:50%;bottom:11%;transform:translateX(-50%);width:min(340px,72vw);height:22px;border-radius:12px;background:#000a;border:2px solid #fff;overflow:hidden;display:none;pointer-events:none}
#mgMk .chg b{position:absolute;left:68%;width:24%;top:0;bottom:0;background:#3adc7a88;z-index:2}#mgMk .chg u{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#ff4a9a,#ffd447);text-decoration:none}
#mgMk .shots{position:absolute;right:8px;top:96px;display:flex;flex-direction:column;gap:8px;pointer-events:none}
#mgMk .shots img{width:74px;border:4px solid #fff;border-bottom-width:12px;box-shadow:0 4px 14px #0008;animation:mkin .5s ease-out}
@keyframes mkin{from{transform:translateX(-30vw) scale(2.4) rotate(-12deg);opacity:0}}
@media (max-width:600px){#mgMk .shots{top:150px}#mgMk .shots img{width:50px}}
#mgMk .bubble{position:absolute;left:50%;bottom:19%;transform:translateX(-50%);width:max-content;max-width:min(520px,90vw);background:#fff;color:#2a1030;border-radius:18px;padding:11px 18px;font:800 16px 'Noto Sans KR',sans-serif;text-align:center;box-shadow:0 8px 26px #0008;pointer-events:none;word-break:keep-all;opacity:0;transition:opacity .25s}
#mgMk .bubble.on{opacity:1}#mgMk .bubble b{display:block;font-size:12px;color:#d8307a;margin-bottom:2px}
#mgMk .bubble.top{bottom:auto;top:128px}
@media (max-width:600px){#mgMk .bubble.top{top:170px}}
#mgMk .big{position:absolute;left:0;right:0;top:25%;text-align:center;font-size:clamp(34px,9vw,70px);color:#ffe27a;text-shadow:0 0 26px #ff4a9a,0 4px 0 #6a1040;pointer-events:none;opacity:0;transform:scale(.7);transition:all .25s;padding:0 10px}
#mgMk .big.on{opacity:1;transform:scale(1)}
#mgMk .fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
#mgMk .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 52%,#0000 46%,#06020cb8 100%)}
#mgMk .stick{position:absolute;left:max(16px,env(safe-area-inset-left));bottom:max(20px,env(safe-area-inset-bottom));width:122px;height:122px;border-radius:50%;background:#ffffff1f;border:2px solid #fff6;display:none;z-index:3}
#mgMk .stick i{position:absolute;left:36px;top:36px;width:50px;height:50px;border-radius:50%;background:#fff8}
#mgMk .kbtn{position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(24px,env(safe-area-inset-bottom));width:92px;height:92px;border-radius:50%;display:none;align-items:center;justify-content:center;font-size:22px;background:#d8307acc;border:3px solid #fff;z-index:3}
@media (pointer:coarse){#mgMk .stick{display:block}#mgMk .kbtn{display:flex}#mgMk .bal,#mgMk .chg,#mgMk .smile{bottom:170px}#mgMk .bubble{bottom:210px}}
#mgMk .rs{position:absolute;left:10px;top:max(8px,env(safe-area-inset-top));z-index:5;padding:5px 10px;border-radius:12px;border:2px solid #fff8;background:#2a0a34cc;color:#fff;font:700 12px 'Noto Sans KR',sans-serif;cursor:pointer}
#mgMk .ov{position:absolute;inset:0;z-index:8;background:#10061ceb;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:22px 18px;box-sizing:border-box;overflow-y:auto;text-align:center;font-family:'Noto Sans KR',sans-serif;word-break:keep-all}
#mgMk .ov h2{margin:0;font:400 clamp(30px,8vw,46px) 'Do Hyeon','Noto Sans KR',sans-serif;color:#ffe27a;text-shadow:0 0 18px #ff4a9a}
#mgMk .ov p{margin:0;font-size:17px;font-weight:700;max-width:480px;line-height:1.6}
#mgMk .ov ul{list-style:none;margin:4px 0;padding:0;display:flex;flex-direction:column;gap:8px;max-width:480px;width:100%;text-align:left}
#mgMk .ov li{background:#3a1248;border-left:4px solid #ff7ab8;border-radius:10px;padding:9px 13px;font-size:15.5px;font-weight:700;line-height:1.5}#mgMk .ov li b{color:#ffe27a}
#mgMk .ov .mag{width:min(230px,60vw);border:6px solid #fff;box-shadow:0 10px 30px #000a;transform:rotate(-2deg)}
#mgMk .ov button{font:800 20px 'Noto Sans KR',sans-serif;padding:13px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,#ff4a9a,#ffd447);color:#2a0a20;cursor:pointer;flex:0 0 auto}`;
/* 인터뷰 질문: [질문, [좋은 답, 무난한 답, 엉뚱한 답]] */
const QA=[
 ['왕관을 쓰면 가장 먼저 하고 싶은 일은요?',['우리 마을 어린이 도서관에 책을 채울게요','가족과 맛있는 저녁을 먹을래요','일단 일주일 내내 잠만 잘 거예요']],
 ['본인의 가장 큰 매력은 무엇인가요?',['넘어져도 웃으며 다시 일어나는 힘이요','웃는 얼굴이라고들 해요','음… 그건 심사위원님이 찾아 주세요']],
 ['무대 위에서 갑자기 구두 굽이 부러진다면?',['구두를 벗고 가장 당당하게 걸어 나갈게요','조용히 무대 뒤에서 갈아 신을게요','라이벌 구두를 빌려 달라고 할래요']],
 ['당신에게 아름다움이란 무엇인가요?',['옆 사람을 빛나게 해 주는 마음이에요','자신감이라고 생각해요','조명이 좋으면 다 아름다워요']],
 ['지금 이 순간, 가장 생각나는 사람은?',['새벽마다 도시락을 싸 주신 가족이요','함께 고생한 참가자들이요','아까 시킨 떡볶이 배달 기사님이요']],
 ['10년 뒤의 나에게 한마디 한다면?',['오늘의 떨림을 잊지 말고 계속 도전해!','건강하게 잘 지내고 있니?','복권 번호 좀 알려 줘!']]
];
const DIR={w:{a:'▲',n:'손 인사'},a:{a:'◀',n:'왼쪽 포즈'},s:{a:'▼',n:'우아한 인사'},d:{a:'▶',n:'오른쪽 포즈'}};
const ROUND=['런웨이','인터뷰','플래시','시상식'];

function run(root,ctx){return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgMkCss')){const s=document.createElement('style');s.id='mgMkCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male===true,look=ctx.look||SS.look;
  const TITLE=male?'미스터 코리아':'미스코리아';
  const wrap=document.createElement('div');wrap.id='mgMk';root.appendChild(wrap);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className='main';wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0614);scene.fog=new THREE.Fog(0x0a0614,24,52);
  const cam=new THREE.PerspectiveCamera(42,1,.1,120),jcam=new THREE.PerspectiveCamera(26,16/9,.1,60);
  const hemi=new THREE.HemisphereLight(0xffeaf4,0x3a2048,.62);scene.add(hemi);
  const key=new THREE.DirectionalLight(0xfff0e0,.5);key.position.set(2,7,8);scene.add(key);
  const back=new THREE.DirectionalLight(0xff8ac8,.32);back.position.set(-5,5,-6);scene.add(back);
  const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
  const MB=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}));
  const MA=(c,op)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const UB=new THREE.BoxGeometry(1,1,1),US=new THREE.SphereGeometry(1,14,10);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(rx,ry,rz,mt,x,y,z,par)=>{const m=new THREE.Mesh(US,mt);m.scale.set(rx,ry,rz);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg,open)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20,1,!!open),mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new THREE.CanvasTexture(c)};
  const softT=tex(64,64,g=>{const r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'#fff');r.addColorStop(.35,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  const sprite=(c,sz,x,y,z,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:op==null?1:op}));s.scale.setScalar(sz);s.position.set(x,y,z);scene.add(s);return s};

  /* ---- 소리 ---- */
  let AC=null;const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
  function noise(dur,f0,q,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=f0;f.Q.value=q||1;const g=a.createGain();g.gain.value=vol||.2;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
  function tone(f0,f1,dur,type,vol,delay){const a=ac();if(!a)return;const t=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.2,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur)}
  const shutter=n=>{for(let i=0;i<(n||1);i++){noise(.05,5200,2,'highpass',.22,i*.09);noise(.04,3200,2,'highpass',.16,i*.09+.05)}};
  const cheerSnd=b=>{noise(b?2.4:1,900,.4,'bandpass',b?.3:.16);noise(b?2:.8,1700,.6,'bandpass',b?.16:.08,.1)};
  const sndGood=()=>{tone(1047,1047,.16,'triangle',.16);tone(1568,1568,.3,'triangle',.13,.08)};
  const sndOops=()=>{tone(300,110,.4,'sawtooth',.13);noise(.2,500,1,'lowpass',.2)};
  const sndFan=()=>[392,523,659,784,659,784,1047].forEach((f,i)=>tone(f,f,.42,'sawtooth',.1,i*.16));
  let bgT=0,bgB=0;const MEL=[523,659,784,988,880,784,659,698,587,698,880,1047,988,784,880,784],BAS=[130.8,110,87.3,98];
  function bgm(dt){if(!AC||state==='ready'||state==='result')return;bgT-=dt;if(bgT>0)return;bgT=.3;const i=bgB++;if(i%4===0){tone(BAS[(i>>3)%4],BAS[(i>>3)%4],.5,'triangle',.09);noise(.06,160,1,'lowpass',.3)}if(i%4===2)noise(.05,6000,1,'highpass',.04);if(state!=='r2'&&i%2===0)tone(MEL[(i/2)%16],MEL[(i/2)%16],.34,'sine',.045)}

  /* ================= 무대 ================= */
  const runT=tex(256,1024,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#3a1450');gr.addColorStop(.5,'#8a2a7a');gr.addColorStop(1,'#3a1450');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(255,${200+Math.random()*55|0},${220+Math.random()*35|0},${Math.random()*.35})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle='#ffd447';g.lineWidth=7;g.strokeRect(8,-10,w-16,h+20);g.lineWidth=2;g.strokeRect(22,-10,w-44,h+20)});
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(4.6,22),new THREE.MeshLambertMaterial({map:runT}));m.rotation.x=-Math.PI/2;m.position.set(0,0,-5);scene.add(m)}
  BX(4.8,.6,22,M(0x1a0a26),0,-.32,-5);const tip=CY(2.3,2.3,.04,M(0x6a2068),0,-.005,6,null,48);tip.scale.z=.6;
  BX(40,.1,40,M(0x0c0616),0,-.7,-4);
  const lamps=[];for(let i=0;i<20;i++)for(const s of[-1,1]){const l=SP(.08,.08,.08,MB(0xfff0c0),s*2.42,.03,-15+i*1.1);l.userData.i=i;lamps.push(l);sprite(0xffd890,.55,s*2.42,.05,-15+i*1.1,.6)}
  /* 뒤 벽 · 금빛 기둥 · 별빛 */
  BX(40,18,.4,M(0x1c0c30),0,8,-18);for(const x of[-13,-10.5,-8,8,10.5,13]){BX(.45,14,.45,M(0xd8a828,{emissive:0x3a2800}),x,7,-16.6);sprite(0xffc850,1.6,x,14,-16.2,.8)}
  for(let i=0;i<150;i++)sprite(i%3?0xffffff:0xffd447,rnd(.08,.24),rnd(-18,18),rnd(.5,14),-17.6,rnd(.3,.9));
  /* 전광판: 내 얼굴을 생중계 */
  const rt=new THREE.WebGLRenderTarget(384,216);
  const jumbo=new THREE.Group();scene.add(jumbo);jumbo.position.set(0,4.7,-16.4);
  BX(10.4,6.1,.2,M(0xd8a828,{emissive:0x4a3400}),0,0,-.15,jumbo);const scr=new THREE.Mesh(new THREE.PlaneGeometry(10,5.62),new THREE.MeshBasicMaterial({map:rt.texture,fog:false}));jumbo.add(scr);
  const capT=tex(512,64,g=>{g.fillStyle='#d8185a';g.fillRect(0,0,512,64);g.fillStyle='#fff';g.font='bold 36px sans-serif';g.textAlign='center';g.fillText('● LIVE  '+TITLE+' 파이널',256,45)});
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(10,1.15),new THREE.MeshBasicMaterial({map:capT,fog:false}));m.position.set(0,-3.55,0);jumbo.add(m)}
  /* 객석 */
  const seats=[];for(const s of[-1,1])for(let r=0;r<6;r++){BX(1.2,.3+r*.5,24,M(0x150a22),s*(5+r*1.2),(.3+r*.5)/2-.65,-4);for(let i=0;i<26;i++)seats.push({x:s*(5+r*1.2)+rnd(-.2,.2),y:r*.5-.05,z:-15+i*.9+rnd(-.2,.2),ph:rnd(0,6)})}
  const cB=new THREE.InstancedMesh(new THREE.BoxGeometry(.48,.55,.36),M(0xffffff),seats.length),cH=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,8,6),M(0xffffff),seats.length);cB.frustumCulled=cH.frustumCulled=false;scene.add(cB,cH);
  {const c=new THREE.Color();seats.forEach((p,i)=>{c.setHSL(Math.random(),.45,.34);cB.setColorAt(i,c);c.setHSL(.07,.45,rnd(.45,.68));cH.setColorAt(i,c)})}
  const phones=shuffle(seats.filter((p,i)=>i%2===0)).map(p=>({p,s:sprite(Math.random()<.6?0xcfe8ff:0xff8ac8,.34,p.x,p.y+.75,p.z,0)}));
  const dummy=new THREE.Object3D();
  /* 사진기자 */
  const press=[];for(const s of[-1,1])for(let i=0;i<5;i++){const g=new THREE.Group();g.position.set(s*(3.2+rnd(0,.3)),-.65,-3+i*1.9);g.rotation.y=-s*1.2;scene.add(g);BX(.6,1.0,.4,M(0x1a1a24),0,.5,0,g);SP(.23,.23,.23,M(0xd8a882),0,1.22,0,g);BX(.42,.3,.34,M(0x0c0c10),0,1.15,.34,g);const f=sprite(0xffffff,1.6,0,0,0,0);f.position.set(g.position.x-s*.45,.75,g.position.z);press.push({f,t:0,s})}
  const popFlash=(n,side)=>{const pool=press.filter(p=>!side||p.s===side);for(let i=0;i<n;i++)pool[Math.floor(Math.random()*pool.length)].t=rnd(.08,.2)};
  /* 런웨이 꽃길 · 금빛 선 · 꽃 기둥 · 드레이프 커튼 · 샹들리에 */
  {const flatG=(geo,mt,x,y,z)=>{const m=new THREE.Mesh(geo,mt);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m);return m};
    const gold=M(0xd8a828,{emissive:0x4a3400});
    for(const s of[-1,1])flatG(new THREE.PlaneGeometry(.1,22),MB(0xffd447),s*2.05,.012,-5);
    for(let i=0;i<120;i++){const s=i%2?1:-1,x=s*(1.5+((i*.37)%.75)),z=-15+(i*2.71)%21;flatG(new THREE.CircleGeometry(.07+(i%3)*.03,6),MB([0xff8ac8,0xffd0e4,0xffd447,0xffffff][i%4]),x,.016+(i%5)*.001,z).rotation.z=i}
    for(const s of[-1,1]){for(const z of[-12.5,-7,-1.5]){const x=s*3.25;CY(.22,.3,1.5,gold,x,.1,z,null,12);CY(.46,.3,.28,gold,x,.98,z,null,14);for(let k=0;k<16;k++)SP(.16,.16,.16,M([0xff6aa8,0xffffff,0xff9ac8,0xffd447][k%4]),x+Math.cos(k*2.4)*.34*(k%3?1:.5),1.2+(k%4)*.1,z+Math.sin(k*2.4)*.34*(k%3?1:.5));SP(.22,.16,.22,M(0x3a7a4a),x,1.12,z)}
        for(let i=0;i<6;i++)CY(.62,.75,13,M(i%2?0x7a1e5a:0x5a1448),s*(14.6+i*1.1),6,-16.9+(i%2)*.4,null,10)}
    for(const x of[-9.4,9.4]){CY(.03,.03,3,gold,x,12,-14,null,6);for(let r=0;r<3;r++){const rr=1.5-r*.45,y=10.5-r*.55;const t=new THREE.Mesh(new THREE.TorusGeometry(rr,.06,8,28),gold);t.rotation.x=Math.PI/2;t.position.set(x,y,-14);scene.add(t);for(let k=0;k<10;k++){const a=k*.628;SP(.1,.18,.1,MB(0xfff4d0),x+Math.cos(a)*rr,y-.3,-14+Math.sin(a)*rr)}}}}
  /* 스포트라이트 */
  const spot=new THREE.Group();scene.add(spot);const cone=CY(.35,1.35,12,MA(0xffe8b0,.085),0,6,0,spot,32,true);
  const disc=new THREE.Mesh(new THREE.CircleGeometry(1.35,48),MA(0xffe0a0,.36));disc.rotation.x=-Math.PI/2;disc.position.y=.03;spot.add(disc);
  const beams=[];for(let i=0;i<6;i++){const g=new THREE.Group();g.position.set(-10+i*4,13,-12);scene.add(g);const c=CY(.1,1.1,15,MA([0xff5aa8,0x8a7aff,0xffd447][i%3],.06),0,-7.5,0,g,16,true);beams.push(g)}

  /* ================= 사람 ================= */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{p&&W3.pose&&W3.pose(p,n,t)}catch(e){}};
  const skinC=(look&&look.skin)||0xffdcc0;
  const gownT=c=>tex(128,128,g=>{g.fillStyle='#'+c.toString(16).padStart(6,'0');g.fillRect(0,0,128,128);for(let i=0;i<260;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.55})`;const s=Math.random()<.08?3:1.4;g.fillRect(Math.random()*128,Math.random()*128,s,s)}});
  function contestant(o,dress,no){
    const outfit=male?{top:0xf4f4f8,jacket:dress,bottom:dress,tie:0xc8102e,shoe:0x14141a,skirt:false}:{top:dress,bottom:dress,shoe:0xe8c060,jacket:null,tie:null,ribbon:null,skirt:false};
    const root_=new THREE.Group();scene.add(root_);
    let p=person(Object.assign({costume:'미스코리아',noProp:true,noHead:true,skip:['sash','sashtext'],swap:male?{[0x17171d]:dress}:{[0xd8b878]:dress},male,age:Math.max(20,Math.min(30,o.age||24)),skin:o.skin,hair:o.hair,look:o.look,costume:'미스코리아',noProp:true,outfit}));
    if(!p){const g=new THREE.Group();BX(.6,.8,.35,M(dress),0,1.0,0,g);SP(.3,.34,.3,M(o.skin),0,1.72,0,g);p={g,body:g,legs:[],arms:[],head:null}}
    root_.add(p.g);
    if(!male&&!p.costume){const gw=new THREE.Mesh(new THREE.CylinderGeometry(.19,.56,.92,36,4,true),M(0xffffff,{map:gownT(dress),side:THREE.DoubleSide,emissive:0x140008}));gw.position.set(0,.47,0);gw.scale.z=.82;p.body.add(gw);
      const hem=new THREE.Mesh(new THREE.TorusGeometry(.56,.02,6,40),M(0xffd447,{emissive:0x4a3800}));hem.rotation.x=Math.PI/2;hem.position.y=.012;hem.scale.y=.82;gw.add(hem);hem.position.y=-.45}
    const sh=new THREE.Mesh(new THREE.CircleGeometry(.62,24),MB(0x000000,{transparent:true,opacity:.34,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.02;root_.add(sh);
    if(no){const t=tex(64,64,g=>{g.fillStyle='#fff';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.fillStyle='#3a1030';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText(no,32,46)});const b=new THREE.Mesh(new THREE.CircleGeometry(.085,20),MB(0xffffff,{map:t}));b.position.set(.11,.92,.25);p.body.add(b)}
    return{p,root:root_,x:0,z:0,yaw:0}}
  const me=contestant({age:SS.age||24,skin:skinC,hair:look&&look.hair?look.hair:undefined,look},male?0x1a2448:0xd8143c,'1');
  const rv=[[male?0x3a1a2a:0x2a5ac8,0x1a1010,'2',{grade:'A',style:male?'short':'long'}],[male?0x14362c:0x12946a,0x6a3a1a,'3',{grade:'A',style:male?'short':'bob'}],[male?0x2a2a2e:0x7a3ac8,0xa8783a,'4',{grade:'B',style:male?'short':'long'}]].map(([d,h,n,lk],i)=>contestant({age:22+i,skin:[0xffe0c8,0xf0c8a8,0xffd8bc][i],hair:h,look:lk},d,n));
  /* 어깨띠 · 왕관 · 꽃다발 */
  const sashT=tex(256,48,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,48);g.fillStyle='#d8a828';g.fillRect(0,0,256,6);g.fillRect(0,42,256,6);g.fillStyle='#7a1040';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText(TITLE,128,33)});
  const sash=new THREE.Mesh(new THREE.PlaneGeometry(.74,.13),MB(0xffffff,{map:sashT,side:THREE.DoubleSide}));sash.position.set(0,1.03,.27);sash.rotation.z=.72;sash.visible=false;me.p.body.add(sash);
  const crown=new THREE.Group();{const gm=M(0xffd447,{emissive:0x6a5000});CY(.25,.27,.1,gm,0,0,0,crown,24,true).material.side=THREE.DoubleSide;for(let i=0;i<9;i++){const a=i/9*Math.PI*2,h=i===0?.26:i%2?.12:.18;CY(0,.055,h,gm,Math.sin(a)*.25,.05+h/2,Math.cos(a)*.25,crown,8);SP(.04,.04,.04,MB(i%2?0x8ae8ff:0xff5a9a),Math.sin(a)*.26,.06+h,Math.cos(a)*.26,crown)}}scene.add(crown);crown.visible=false;
  const bouquet=new THREE.Group();{CY(.1,.02,.34,M(0x2a7a3a),0,0,0,bouquet);for(let i=0;i<9;i++)SP(.07,.07,.07,M([0xff3a6a,0xffffff,0xff9ac0][i%3]),rnd(-.11,.11),.18+rnd(0,.09),rnd(-.08,.08),bouquet)}bouquet.visible=false;me.root.add(bouquet);bouquet.position.set(-.3,.9,.34);bouquet.rotation.z=.3;

  /* ---- 입자 ---- */
  const fx=[];
  function burst(x,y,z,n,cols,sp,heart){for(let i=0;i<n;i++){if(fx.length>420)return;const m=heart?new THREE.Sprite(new THREE.SpriteMaterial({map:softT,color:0xff5a9a,transparent:true,depthWrite:false})):new THREE.Mesh(UB,MB(cols[i%cols.length],{transparent:true}));
    if(heart)m.scale.setScalar(rnd(.1,.24));else m.scale.set(.07,.012,.045);m.position.set(x,y,z);scene.add(m);fx.push({m,vx:rnd(-1,1)*(sp||1.5),vy:heart?rnd(.2,.8):rnd(.5,2.6),vz:rnd(-1,1)*(sp||1.5),g:heart?-.1:3,spin:rnd(-7,7),life:rnd(1,2)})}}
  const GOLD=[0xffd447,0xfff6c0,0xff7ab8,0xffffff,0x8ae8ff];
  let rainT=0;

  /* ================= HUD ================= */
  const el=(cls,html)=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html||'';wrap.appendChild(e);return e};
  el('vig');const flashE=el('fl');
  const hud=el('hud','<div class="row"></div><div class="att"><span></span><div><u></u></div></div><div class="hint"></div>'),rowE=hud.querySelector('.row'),attT=hud.querySelector('.att span'),attU=hud.querySelector('.att u'),hintE=hud.querySelector('.hint');
  const balE=el('bal','<b></b><i></i><small>A ◀ 균형 ▶ D</small>'),balI=balE.querySelector('i');
  const ringT=el('ring t'),ringM=el('ring m'),cards=el('cards'),smileE=el('smile','<div><b></b><i></i></div>K 를 톡톡 눌러 미소 유지'),smileI=smileE.querySelector('i');
  const dirs=el('dirs',Object.keys(DIR).map(k=>`<span data-k="${k}">${DIR[k].a}</span>`).join(''));
  const chg=el('chg','<b></b><u></u>'),chgU=chg.querySelector('u'),shotsE=el('shots'),bubble=el('bubble'),big=el('big'),stick=el('stick','<i></i>'),kb=el('kbtn','K');
  let bigT=0,bubT=0,hint='',hcls='',sayT=0;
  const shout=(t,s)=>{big.textContent=t;big.classList.add('on');bigT=s||1.2};
  const talk=(who,t,s,top)=>{bubble.innerHTML='<b></b>';bubble.firstChild.textContent=who;bubble.appendChild(document.createTextNode(t));bubble.classList.add('on');bubble.classList.toggle('top',!!top);bubT=s||3};
  const say=(t,c,s)=>{hint=t;hcls=c||'';sayT=s||1.4};
  const guide=(t,c)=>{if(sayT<=0){hint=t;hcls=c||''}};

  /* ================= 상태 ================= */
  let state='ready',st=0,mist=0,att=10,clock=0,flashA=0,shake=0,end=null,kHeld=false,cheer=0,crownRank='진',cover='';
  const keys={w:0,a:0,s:0,d:0},joy={x:0,y:0};
  const axisX=()=>clamp(keys.d-keys.a+joy.x,-1,1);
  const hype=v=>{att=clamp(att+(v>0?v*.55:v*1.5),0,100)};
  function oops(t){mist++;hype(-6);shake=.28;sndOops();say('⚠ '+t+' (실수 +1)','r',1.6)}
  function wow(t,v){hype(v||6);cheer=1;sndGood();say(t,'g',1.1)}
  function showOnly(){balE.style.display=state==='r1'?'block':'none';ringT.style.display=ringM.style.display='none';cards.style.display='none';smileE.style.display='none';dirs.style.display='none';chg.style.display='none'}
  /* 화면 위 좌표 */
  const _v=new THREE.Vector3();
  const toScreen=(x,y,z)=>{_v.set(x,y,z).project(cam);return[(_v.x+1)/2*wrap.clientWidth,(1-_v.y)/2*wrap.clientHeight]};
  let capture=null;
  function snap(){capture=url=>{const im=new Image();im.src=url;shotsE.appendChild(im);while(shotsE.children.length>4)shotsE.firstChild.remove()}}

  /* ---------- 1부 런웨이 ---------- */
  const R1={marks:[-8.6,-5.2,-1.8,1.6],mi:0,bal:0,vel:0,stun:0,ph:0,posing:0,held:0,walkT:0,stars:[]};
  R1.marks.forEach(z=>{const s=new THREE.Mesh(new THREE.RingGeometry(.42,.58,5,1),MA(0xffd447,.9));s.rotation.x=-Math.PI/2;s.position.set(0,.05,z);scene.add(s);R1.stars.push(s)});
  function startR1(){state='r1';st=0;Object.assign(R1,{mi:0,bal:0,vel:0,stun:0,ph:0,posing:0,held:0,walkT:0});me.x=0;me.z=-12;me.yaw=0;showOnly();rv.forEach((r,i)=>{r.x=(i-1)*1.3;r.z=-14.6;r.yaw=0});R1.stars.forEach(s=>s.visible=true);
    shout('1부 · 드레스 런웨이',1.8);talk('사회자','참가번호 1번! 런웨이로 나와 주세요!',2.8,true)}
  function stepR1(dt){const M_=R1.marks[R1.mi];R1.stun=Math.max(0,R1.stun-dt);
    if(R1.posing>0){R1.posing-=dt;if(R1.posing<=0){R1.stars[R1.mi].visible=false;R1.mi++;if(R1.mi>=R1.marks.length){startR2();return}}return}
    if(st<1.2)return;
    if(M_!=null&&me.z>=M_-.02){R1.held+=dt;R1.bal*=Math.max(0,1-dt*6);R1.vel=0;guide('초록 링에 흰 링이 겹칠 때 K!','g');return}
    if(R1.stun<=0){me.z=Math.min(M_,me.z+1.55*dt);R1.walkT+=dt;R1.ph+=dt}
    R1.vel+=(R1.bal*1.1+Math.sin(R1.ph*1.9)*.75+Math.sin(R1.ph*.83+2)*.55)*dt-axisX()*2.6*dt;R1.vel*=Math.max(0,1-1.5*dt);R1.bal+=R1.vel*dt;
    if(Math.abs(R1.bal)>1){oops('휘청! 하이힐이 꺾였어요');R1.bal=0;R1.vel=0;R1.stun=1;R1.ph+=1.7}
    else if(R1.walkT>2.2){R1.walkT=0;if(Math.abs(R1.bal)<.36){hype(3);popFlash(3);shutter(1)}}
    guide(Math.abs(R1.bal)>.55?(R1.bal>0?'◀ A 를 눌러 중심!':'D 를 눌러 중심! ▶'):'A D 로 균형을 잡으며 별 자리까지',Math.abs(R1.bal)>.55?'r':'')}
  const ringS=()=>2.3-((R1.held%1.6)/1.6)*1.7;
  function kR1(){if(R1.posing>0||me.z<R1.marks[R1.mi]-.02||st<1.2)return;const s=ringS(),e=Math.abs(s-1);
    if(e>.34){oops('박자가 어긋났어요');R1.held=0;return}
    const perfect=e<=.16;R1.posing=1.5;R1.held=0;flashA=.9;shake=.1;popFlash(9);shutter(5);snap();wow(perfect?'✨ 시선 집중! 완벽한 포즈':'좋아요!',perfect?11:7);cheerSnd(false);burst(0,1.6,me.z+.2,perfect?30:14,GOLD,1.6);burst(0,1.2,me.z+.3,perfect?10:4,GOLD,1,true);if(perfect)shout('✨ PERFECT',.9)}

  /* ---------- 2부 인터뷰 ---------- */
  const R2={qs:[],qi:0,sel:1,phase:'ask',opts:[],m:.6,prog:0,out:0,ans:null,t:0};
  function startR2(){state='r2';st=0;R2.qs=shuffle(QA.slice()).slice(0,3);R2.qi=0;me.x=0;me.z=2.2;me.yaw=0;showOnly();shout('2부 · 생방송 인터뷰',1.8);R2.phase='wait';R2.t=1.7;talk('사회자','온 국민이 지켜보고 있습니다.',1.7,true)}
  function ask(){const[q,a]=R2.qs[R2.qi];R2.phase='ask';R2.opts=shuffle(a.map((t,i)=>({t,q:i})));R2.sel=1;talk('사회자 · 질문 '+(R2.qi+1)+'/3',q,999,true);cards.innerHTML='';R2.opts.forEach((o,i)=>{const d=document.createElement('div');d.textContent=o.t;d.onclick=()=>{if(R2.phase==='ask'){if(R2.sel===i)choose();else{R2.sel=i;tone(500,620,.07,'sine',.08)}}};cards.appendChild(d)});cards.style.display='flex'}
  function moveSel(d){if(state!=='r2'||R2.phase!=='ask')return;R2.sel=(R2.sel+d+3)%3;tone(500,620,.07,'sine',.08)}
  function choose(){R2.ans=R2.opts[R2.sel];R2.phase='speak';R2.m=.6;R2.prog=0;R2.out=0;cards.style.display='none';smileE.style.display='block';sndGood()}
  function stepR2(dt){
    if(R2.phase==='wait'){R2.t-=dt;if(R2.t<=0)ask();guide('곧 질문이 시작됩니다');return}
    if(R2.phase==='ask'){guide('A D 로 대답을 고르고 K');[...cards.children].forEach((c,i)=>c.classList.toggle('on',i===R2.sel));return}
    if(R2.phase==='speak'){R2.m=Math.max(0,R2.m-dt*.24);const ok=R2.m>=.4&&R2.m<=.82;
      if(ok){R2.prog+=dt/3.4;R2.out=0}else{R2.prog+=dt/9;R2.out+=dt;if(R2.out>1.5){R2.out=0;R2.m=.6;oops(R2.m>.82?'웃음이 과했어요':'표정이 굳었어요')}}
      const full=R2.ans.t,n=Math.min(full.length,Math.ceil(full.length*R2.prog));talk('나',full.slice(0,n)+(n<full.length?'▌':''),999,true);
      guide(ok?'좋아요, 그 미소 그대로':R2.m<.4?'K 를 톡! 미소가 사라져요':'잠깐 손을 떼요',ok?'g':'r');
      if(Math.random()<dt*(ok?5:1))burst(rnd(-.5,.5),rnd(1.2,1.9),me.z+rnd(0,.4),1,GOLD,.3,true);
      if(R2.prog>=1){R2.phase='react';R2.t=2.6;smileE.style.display='none';const q=R2.ans.q;talk('나',full,2.6,true);
        if(q===0){hype(13);cheer=1;cheerSnd(true);popFlash(10);shutter(6);flashA=.7;snap();shout('👏 객석 기립 박수!',1.6);burst(0,2.4,me.z,40,GOLD,2);say('심장을 울린 대답!','g',2.2)}
        else if(q===1){hype(6);cheer=.5;cheerSnd(false);popFlash(4);shout('따뜻한 박수',1.2);say('무난하고 좋은 대답','',2.2)}
        else{oops('객석이 조용해졌어요');shout('…?!',1.4)}}
      return}
    if(R2.phase==='react'){R2.t-=dt;if(R2.t<=0){if(++R2.qi<3)ask();else{bubble.classList.remove('on');startR3()}}}}

  /* ---------- 3부 플래시 세례 ---------- */
  const R3={seq:[],i:0,phase:'wait',t:0,pose:null,poseT:0,age:0,block:0,side:'a',ch:0,fin:false};
  function startR3(){state='r3';st=0;const s=[];while(s.length<8){const k='wasd'[Math.floor(Math.random()*4)];if(k!==s[s.length-1])s.push(k)}Object.assign(R3,{seq:s,i:0,phase:'wait',t:1.8,pose:null,poseT:0,age:0,block:0,fin:false,ch:0});me.x=0;me.z=2.2;me.yaw=0;shotsE.innerHTML='';showOnly();
    rv[0].x=-2.1;rv[0].z=-.3;rv[1].x=2.1;rv[1].z=-.3;rv[2].x=0;rv[2].z=-2.4;shout('3부 · 플래시 세례',1.8);talk('사회자','기자단 앞으로! 모든 카메라를 사로잡으세요.',2.6,true)}
  function dirTap(k){if(state!=='r3'||R3.phase!=='shot')return;
    if(k!==R3.seq[R3.i]){oops('그쪽 카메라가 아니에요');R3.pose=null;return}
    const fast=R3.age<1.1;R3.pose=k;R3.poseT=0;R3.i++;R3.phase='posed';R3.t=.75;flashA=.85;popFlash(8,k==='a'?-1:k==='d'?1:0);shutter(fast?6:3);snap();wow(fast?'📸 찰칵! '+DIR[k].n+' 최고':'📸 '+DIR[k].n,fast?7:4);if(fast)cheerSnd(false);burst(0,1.5,me.z+.3,fast?22:10,GOLD,1.5);dirs.style.display='none'}
  function stepR3(dt){R3.poseT+=dt;
    if(R3.phase==='wait'){R3.t-=dt;if(R3.t<=0){R3.phase='shot';R3.age=0}guide('불이 켜지는 쪽으로 W A S D');return}
    if(R3.phase==='shot'){R3.age+=dt;dirs.style.display='block';guide('지금! '+DIR[R3.seq[R3.i]].a+' '+'WASD'['wasd'.indexOf(R3.seq[R3.i])],'g');return}
    if(R3.phase==='posed'){R3.t-=dt;if(R3.t<=0){if(R3.i===4&&!R3.block){R3.phase='block';R3.block=1;R3.t=0;R3.side=Math.random()<.5?'a':'d';R3.pose=null;talk(rv[0].x<0?'2번 참가자':'3번 참가자','잠깐, 카메라는 제 거예요!',2.4,true);sndOops();say('⚠ 라이벌이 앞을 가렸어요!','r',1.2)}else if(R3.i>=8){R3.phase='final';R3.pose=null;shout('마지막 · 왕관 포즈!',1.3)}else{R3.phase='shot';R3.age=0}}return}
    if(R3.phase==='block'){const r=rv[0],dirX=R3.side==='a'?-1:1,holding=(dirX<0?keys.a||joy.x<-.5:keys.d||joy.x>.5);
      if(holding)R3.t+=dt;else R3.t=Math.max(0,R3.t-dt*.5);const k=clamp(R3.t/1.1,0,1);
      me.x+=(dirX*1.5*k-me.x)*Math.min(1,dt*10);r.x+=(-dirX*.15-r.x)*Math.min(1,dt*5);r.z+=(me.z+.85-r.z)*Math.min(1,dt*5);
      guide((dirX<0?'◀ A':'D ▶')+' 를 꾹 눌러 옆으로 빠져나와요','r');
      if(k>=1){R3.phase='return';R3.t=1;wow('✨ 시선을 되찾았어요!',9);popFlash(9,dirX);shutter(5);flashA=.8;cheerSnd(true);burst(me.x,1.6,me.z,26,GOLD,1.6)}return}
    if(R3.phase==='return'){R3.t-=dt;const r=rv[0];r.x+=(-2.1-r.x)*Math.min(1,dt*4);r.z+=(-.3-r.z)*Math.min(1,dt*4);if(R3.t<.6)me.x*=Math.max(0,1-dt*6);if(R3.t<=0){me.x=0;R3.phase='shot';R3.age=0}guide('좋아요! 다시 중앙으로','g');return}
    if(R3.phase==='final'){chg.style.display='block';if(R3.fin){R3.t-=dt;if(R3.t<=0)startCrown();return}
      if(kHeld){R3.ch+=dt*.55;if(Math.floor(R3.ch*14)!==Math.floor((R3.ch-dt*.55)*14))tone(300+R3.ch*700,300+R3.ch*700,.06,'triangle',.08);if(R3.ch>=1){R3.ch=0;kHeld=false;oops('힘이 너무 들어갔어요')}}
      chgU.style.width=(R3.ch*100)+'%';guide(R3.ch>=.68&&R3.ch<=.92?'지금 손을 떼요!':'K 를 꾹 눌렀다가 초록에서 떼기',R3.ch>=.68&&R3.ch<=.92?'g':'')}}
  function release(){if(state!=='r3'||R3.phase!=='final'||R3.fin||R3.ch<=0)return;
    if(R3.ch>=.68&&R3.ch<=.92){R3.fin=true;R3.t=2.6;R3.pose='fin';R3.poseT=0;flashA=1;popFlash(10);shutter(12);snap();cheer=1;cheerSnd(true);sndFan();hype(14);shout('👑 전설의 포즈!',2);burst(0,2,me.z,90,GOLD,3);burst(0,1.4,me.z,20,GOLD,1.5,true);say('모든 시선이 나에게!','g',2.6)}
    else if(R3.ch>=.2){oops(R3.ch<.68?'조금 일렀어요':'조금 늦었어요');R3.ch=0}else R3.ch=0}

  /* ---------- 시상식 ---------- */
  const R4={step:0,winner:null};
  function startCrown(){state='crown';st=0;R4.step=0;const g=gradeOf(mist);crownRank=g==='S'||g==='A'?'진':g==='B'?'선':'미';showOnly();shotsE.innerHTML='';
    me.x=0;me.z=1.6;me.yaw=0;rv[0].x=-1.7;rv[0].z=1.2;rv[1].x=1.7;rv[1].z=1.2;rv[2].x=-3;rv[2].z=.4;R4.winner=crownRank==='진'?me:rv[0];shout('시상식',1.4);talk('사회자','드디어 결과를 발표합니다…',2.4,true)}
  function stepCrown(dt){const at=(t,i,f)=>{if(st>=t&&R4.step<i){R4.step=i;f()}};
    const who=r=>r===me?'나':'참가번호 '+(rv.indexOf(r)+2)+'번';
    const mi=crownRank==='미'?me:rv[1],seon=crownRank==='선'?me:crownRank==='진'?rv[0]:rv[1];
    at(2.2,1,()=>{talk('사회자','미(美)! '+who(mi)+'!',2,true);shout('美  '+who(mi),1.6);cheerSnd(false);R4.hi=mi;popFlash(5)});
    at(4.4,2,()=>{talk('사회자','선(善)! '+who(seon===mi?rv[0]:seon)+'!',2,true);shout('善  '+who(seon===mi?rv[0]:seon),1.6);cheerSnd(false);R4.hi=seon===mi?rv[0]:seon;popFlash(5)});
    at(6.6,3,()=>{talk('사회자','대망의 '+TITLE+' 진(眞)은…',2.6,true);R4.hi=null;for(let i=0;i<26;i++)noise(.07,180,1,'lowpass',.1+i*.008,i*.1)});
    at(9.4,4,()=>{const w=R4.winner;talk('사회자',w===me?'참가번호 1번! 축하합니다!!':'참가번호 2번! 축하합니다!',3.4,true);shout(w===me?'👑 '+TITLE+' 진!':'眞  참가번호 2번',2.8);sndFan();cheerSnd(true);cheer=1;flashA=1;popFlash(10);shutter(10);burst(w.x,2.4,w.z,120,GOLD,3.4);if(w===me){hype(100);sash.visible=true;bouquet.visible=true}});
    if(R4.step===4){rainT-=dt;if(rainT<=0){rainT=.05;burst(rnd(-4,4),rnd(3.6,4.6),rnd(-1,3),2,GOLD,.5)}if(Math.random()<dt*9){popFlash(1);shutter(1)}}
    if(st>=12.6&&!cover&&R4.step===4){R4.step=5;capture=url=>makeCover(url)}
    if(R4.step===5&&st>=14.2)result();
    guide(st<9.4?'두근두근…':R4.winner===me?'축하해요!':'수고했어요. 당당하게 웃어요',st>=9.4?'g':'')}
  function makeCover(url){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=480;c.height=640;const g=c.getContext('2d');const s=Math.max(480/im.width,640/im.height);g.drawImage(im,(480-im.width*s)/2,(640-im.height*s)/2,im.width*s,im.height*s);
      const gr=g.createLinearGradient(0,0,0,640);gr.addColorStop(0,'rgba(30,0,30,.75)');gr.addColorStop(.24,'rgba(0,0,0,0)');gr.addColorStop(.68,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(30,0,30,.88)');g.fillStyle=gr;g.fillRect(0,0,480,640);
      g.textAlign='center';g.fillStyle='#ffe27a';g.font="64px 'Do Hyeon',sans-serif";g.fillText('월간 마을빛',240,76);g.fillStyle='#fff';g.font="bold 20px 'Noto Sans KR',sans-serif";g.fillText('파이널 생중계 특별호',240,108);
      g.font="58px 'Do Hyeon',sans-serif";g.fillStyle='#fff';g.fillText(TITLE+' '+crownRank,240,560);g.font="bold 22px 'Noto Sans KR',sans-serif";g.fillStyle='#ffd447';g.fillText(crownRank==='진'?'"모두의 시선이 멈춘 밤"':'"내일이 더 빛날 사람"',240,604);
      cover=c.toDataURL('image/jpeg',.85);const t=wrap.querySelector('.ov .mag');if(t)t.src=cover};im.src=url}
  function result(){if(state==='result')return;state='result';const f=mist,sc=Math.round(1000+clamp(400-f*50,0,400)),g=gradeOf(f);end={score:sc,grade:g,stats:{escaped:true,mistakes:f,rank:crownRank,attention:Math.round(att),time:Math.round(clock)}};bubble.classList.remove('on');big.classList.remove('on');
    overlay(`<h2>👑 ${TITLE} ${crownRank}!</h2><img class="mag" alt="잡지 표지" src="${cover}"><p>${crownRank==='진'?'내일 아침, 온 마을이 내 이야기를 할 거야.':'왕관은 아쉽게 놓쳤지만 카메라는 계속 나를 따라왔다.'}</p><ul><li>등급 <b style="font-size:28px">${g}</b> · ${sc}점</li><li>시선 집중 <b>${Math.round(att)}%</b> · 실수 ${f}번</li></ul>`,'▶ 결과 받기',()=>{cleanup();resolve(end)})}

  /* ================= 입력 ================= */
  const MAP={KeyW:'w',ArrowUp:'w',KeyA:'a',ArrowLeft:'a',KeyS:'s',ArrowDown:'s',KeyD:'d',ArrowRight:'d'};
  function press_(m){if(state==='r2'){if(m==='a'||m==='w')moveSel(-1);else moveSel(1)}else dirTap(m)}
  const kd=e=>{const m=MAP[e.code];if(m){keys[m]=1;e.preventDefault();if(!e.repeat)press_(m)}else if(e.code==='KeyK'||e.code==='Space'){e.preventDefault();if(!e.repeat)kdown()}else if(e.code==='KeyR'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){e.preventDefault();restartAsk()}};
  const ku=e=>{const m=MAP[e.code];if(m)keys[m]=0;else if(e.code==='KeyK'||e.code==='Space')kup()};
  function kdown(){kHeld=true;if(state==='r1')kR1();else if(state==='r2'){if(R2.phase==='ask')choose();else if(R2.phase==='speak'){R2.m=Math.min(1,R2.m+.13);tone(880,990,.08,'sine',.07)}else if(R2.phase==='wait')R2.t=0}else if(state==='crown'&&st>10.5)st=Math.max(st,12.6)}
  function kup(){if(!kHeld)return;kHeld=false;release()}
  const blur=()=>{kHeld=false;keys.w=keys.a=keys.s=keys.d=0};
  addEventListener('keydown',kd,true);addEventListener('keyup',ku,true);addEventListener('blur',blur);wrap.addEventListener('contextmenu',e=>e.preventDefault());
  kb.addEventListener('pointerdown',e=>{e.preventDefault();kdown()});['pointerup','pointercancel','pointerleave'].forEach(n=>kb.addEventListener(n,kup));
  let sid=null,latch='';const knob=stick.firstChild;
  const sMove=e=>{const r=stick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),L=Math.hypot(dx,dy)||1,k=Math.min(1,L/44);joy.x=dx/L*k;joy.y=dy/L*k;knob.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`;
    const d=k<.65?'':Math.abs(joy.x)>Math.abs(joy.y)?(joy.x<0?'a':'d'):(joy.y<0?'w':'s');if(d&&d!==latch)press_(d);latch=d};
  stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sMove(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sMove(e)});
  const sUp=e=>{if(e.pointerId===sid){sid=null;latch='';joy.x=joy.y=0;knob.style.transform=''}};stick.addEventListener('pointerup',sUp);stick.addEventListener('pointercancel',sUp);
  const rs=document.createElement('button');rs.className='rs';rs.textContent='↻ 처음부터 (R)';wrap.appendChild(rs);let rsT=0;
  function restartAsk(){if(state==='ready'||state==='result')return;if(performance.now()-rsT<2600){rsT=0;rs.textContent='↻ 처음부터 (R)';startGame();return}rsT=performance.now();rs.textContent='한 번 더!';setTimeout(()=>{rs.textContent='↻ 처음부터 (R)'},2600)}
  rs.onclick=()=>{restartAsk();rs.blur()};
  function overlay(html,btn,cb){const o=el('ov',html+`<button>${btn}</button>`);const born=performance.now();const go=()=>{removeEventListener('keydown',kk,true);o.remove();cb()};const kk=e=>{if(e.key==='Enter'||e.key===' '||e.code==='KeyK'){e.preventDefault();e.stopPropagation();if(!e.repeat&&performance.now()-born>500)go()}};addEventListener('keydown',kk,true);o.querySelector('button').onclick=go;return o}
  function startGame(){mist=0;att=10;clock=0;end=null;cover='';flashA=shake=cheer=0;kHeld=false;sayT=0;sash.visible=bouquet.visible=crown.visible=false;shotsE.innerHTML='';bubble.classList.remove('on');fx.splice(0).forEach(f=>scene.remove(f.m));R4.hi=null;startR1()}

  /* ================= 갱신 ================= */
  function step(dt){
    st+=dt;flashA=Math.max(0,flashA-dt*2.4);shake=Math.max(0,shake-dt);cheer=Math.max(0,cheer-dt*.35);sayT=Math.max(0,sayT-dt);
    if(bigT>0){bigT-=dt;if(bigT<=0)big.classList.remove('on')}if(bubT>0){bubT-=dt;if(bubT<=0)bubble.classList.remove('on')}
    bgm(dt);
    if(state!=='ready'&&state!=='result')clock+=dt;
    if(state==='r1')stepR1(dt);else if(state==='r2')stepR2(dt);else if(state==='r3')stepR3(dt);else if(state==='crown')stepCrown(dt);
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.vy-=f.g*dt;if(f.vy<-.9&&f.g>0)f.vy=-.9;f.vx*=1-dt*1.2;f.vz*=1-dt*1.2;f.m.position.x+=f.vx*dt;f.m.position.y+=f.vy*dt;f.m.position.z+=f.vz*dt;if(f.m.isMesh){f.m.rotation.x+=f.spin*dt;f.m.rotation.y+=f.spin*.6*dt}f.m.material.opacity=clamp(f.life*1.4,0,1);if(f.life<=0||f.m.position.y<0){scene.remove(f.m);f.m.material.dispose();fx.splice(i,1)}}
    press.forEach(p=>{p.t=Math.max(0,p.t-dt);p.f.material.opacity=p.t>0?1:0});if(state!=='ready'&&Math.random()<dt*(att/22))popFlash(1)}

  function setPose(c,t){const p=c.p;c.root.position.set(c.x,0,c.z);c.root.rotation.set(0,c.yaw,0);
    if(c!==me){const hi=R4.hi===c&&state==='crown';pose(p,hi?'wave':state==='r3'&&R3.phase==='block'&&c===rv[0]?'peace':'idle',t+rv.indexOf(c)*1.7);return}
    bouquet.visible=state==='crown'&&sash.visible;
    if(state==='r1'){if(R1.posing>0){const n=['peace','wave','peace','wave'][R1.mi];pose(p,n,.6+(1.5-R1.posing)*.5);c.root.rotation.y=(R1.mi%2?.32:-.32)+(R1.mi===3?Math.min(1,(1.5-R1.posing)/.9)*Math.PI*2:0)}
        else if(R1.stun>0){pose(p,'flinch',(.22+.73*Math.min(1,1-R1.stun))*2)}else if(me.z<R1.marks[R1.mi]-.02&&st>1.2){pose(p,'walk',R1.ph*.72);p.legs.forEach(l=>l.rotation.x*=.4);p.arms.forEach(a=>a.rotation.x*=.45);p.body.rotation.z=-R1.bal*.3;p.head.rotation&&(p.head.rotation.z=R1.bal*.12)}else pose(p,'idle',t)}
    else if(state==='r2'){pose(p,'idle',t);if(p.head){p.head.rotation.y=Math.sin(t*.7)*.06;if(R2.phase==='speak')p.head.rotation.x=Math.sin(t*9)*.02;if(R2.phase==='react'&&R2.ans.q===0)pose(p,'wave',t)}}
    else if(state==='r3'){const k=R3.pose;if(k==='w')pose(p,'wave',.22);else if(k==='a'){pose(p,'peace',1.1);c.root.rotation.y=-.5}else if(k==='d'){pose(p,'dance',.27);c.root.rotation.y=.45}else if(k==='s'){pose(p,'idle',t);p.body.rotation.x=.34;p.arms[0]&&(p.arms[0].rotation.z=-.7,p.arms[1].rotation.z=.7);c.root.position.y=-.06}
        else if(k==='fin'){pose(p,'peace',.4);c.root.rotation.y=Math.min(1,R3.poseT/1)*Math.PI*2}else if(R3.phase==='block'||R3.phase==='return')pose(p,'walk',t*.8);else pose(p,'idle',t)}
    else if(state==='crown'||state==='result'){if(R4.winner===me&&R4.step>=4)pose(p,'wave',t*.8);else if(R4.hi===me)pose(p,'wave',t);else if(R4.step>=4)pose(p,'clap',t);else pose(p,'idle',t)}
    else pose(p,'idle',t)}

  /* 카메라: hw × hh (목표 지점에서 담아야 하는 반폭 · 반높이) 가 다 보이게 */
  const camP=new THREE.Vector3(0,2,8),camL=new THREE.Vector3(0,1.2,0),wantP=new THREE.Vector3(),wantL=new THREE.Vector3();let camSnap=true,lastState='';
  function aim(tx,ty,tz,ax,ay,az,hw,hh){const tan=Math.tan(cam.fov*Math.PI/360),d=Math.max(hh/tan,hw/(tan*cam.aspect)),L=hyp(ax,ay,az);wantL.set(tx,ty,tz);wantP.set(tx+ax/L*d,ty+ay/L*d,tz+az/L*d)}
  function camera(dt,t){
    const phone=cam.aspect<.8;
    if(state==='r1'){const pz=me.z;if(R1.posing>0)aim(0,1.25,pz,(R1.mi%2?-.34:.34),.08,1,.9,1.5);else aim(0,1.3,pz,0,.16,1,1.6,2.0)}
    else if(state==='r2'){const w=R2.phase==='react'&&R2.ans.q===0;if(w)aim(0,1.3,me.z,Math.sin(t*.5)*.4,.15,1,1.6,1.9);else aim(0,phone?1.45:1.36,me.z,Math.sin(t*.25)*.12,.03,1,.6,phone?1.15:.98)}
    else if(state==='r3'){if(R3.pose==='fin')aim(0,1.3,me.z,Math.sin(R3.poseT*1.3)*.6,.02,1,.9,1.35);else if(R3.phase==='block'||R3.phase==='return')aim(me.x*.4,1.2,me.z,0,.14,1,2.1,1.7);else aim(0,1.2,me.z,0,.1,1,1.5,1.75)}
    else if(state==='crown'||state==='result'){const w=st>12?me:R4.winner;if(state==='crown'&&R4.step<3){const h=R4.hi;if(h)aim(h.x,1.3,h.z,-h.x*.08,.1,1,1,1.5);else aim(0,1.2,1.4,0,.14,1,2.5,1.9)}
        else if(R4.step===3)aim(Math.sin(st*3)*.6,1.3,1.4,0,.14,1,2.3,1.8);else{const a=Math.sin((st-9.4)*.55)*.5;aim(w.x,st>12?1.66:1.3,w.z,Math.sin(a),.07,Math.cos(a),.8,st>12?1.22:1.45)}}
    else aim(0,1.3,-12,0,.16,1,1.6,2.0);
    const k=camSnap||state!==lastState?1:Math.min(1,dt*(state==='r1'&&R1.posing<=0?5:4));camSnap=false;lastState=state;camP.lerp(wantP,k);camL.lerp(wantL,k);
    const sx=shake>0?rnd(-1,1)*shake*.18:0,sy=shake>0?rnd(-1,1)*shake*.12:0;cam.position.set(camP.x+sx,camP.y+sy,camP.z);cam.lookAt(camL)}

  let frame=0,lastDraw=performance.now();
  function draw(){const now=performance.now(),t=now/1000,dt=Math.min(.1,Math.max(0,(now-lastDraw)/1000));lastDraw=now;frame++;
    setPose(me,t);rv.forEach(r=>setPose(r,t));camera(dt,t);
    /* 조명 · 객석 */
    const fc=state==='crown'?(st<6.6?R4.hi||null:st<9.4?null:R4.winner):me;
    if(fc)spot.position.set(fc.x,0,fc.z);else spot.position.set(Math.sin(st*4)*2.2,0,1.3);
    const dim=state==='r2'||(state==='crown'&&st>6.6&&st<9.4);hemi.intensity+=((dim?.42:.62)-hemi.intensity)*.08;disc.material.opacity=dim?.5:.34;
    beams.forEach((g,i)=>{g.rotation.z=Math.sin(t*.7+i*1.3)*.5;g.rotation.x=.2+Math.sin(t*.5+i)*.25});
    lamps.forEach(l=>{const on=(Math.floor(t*(4+cheer*8))-l.userData.i)%4===0;l.material.color.setHex(on?0xffffff:0xb8904a)});
    if(frame%2===0){seats.forEach((p,i)=>{const j=Math.max(0,Math.sin(t*9+p.ph))*.3*cheer;dummy.position.set(p.x,p.y+j,p.z);dummy.updateMatrix();cB.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+.44+j;dummy.updateMatrix();cH.setMatrixAt(i,dummy.matrix)});cB.instanceMatrix.needsUpdate=cH.instanceMatrix.needsUpdate=true}
    const lit=Math.floor(phones.length*att/100);phones.forEach((q,i)=>{q.s.material.opacity=i<lit?.6+.4*Math.sin(t*3+i):0});
    sash.visible=sash.visible&&state!=='r1';
    /* 왕관 */
    crown.visible=state==='crown'&&R4.step>=4||state==='result';
    if(crown.visible){const w=R4.winner,u=clamp((st-9.4)/1.6,0,1),e=1-Math.pow(1-u,3);let hx=w.x,hy=1.98,hz=w.z;if(w.p.head){w.root.updateMatrixWorld(true);_v.set(0,.8,0);w.p.head.localToWorld(_v);hx=_v.x;hy=_v.y;hz=_v.z}crown.position.set(hx,hy+(1-e)*2.4,hz);crown.rotation.y=(1-e)*9;crown.scale.setScalar(.82)}
    /* 전광판 */
    if(frame%3===0&&state!=='ready'){const w=state==='crown'?(fc||me):me;jcam.position.set(w.x+Math.sin(t*.6)*.4,1.75,w.z+3.1);jcam.lookAt(w.x,2.0,w.z);scr.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,jcam);renderer.setRenderTarget(null);scr.visible=true}
    /* HUD */
    const ri=state==='r1'?0:state==='r2'?1:state==='r3'?2:3;
    const row=ROUND.map((n,i)=>'<span class="'+(i<ri?'ok':i===ri?'on':'')+'">'+(i<3?(i+1)+'부 ':'👑 ')+n+(i<ri?' ✔':'')+'</span>').join('')+'<span>실수 '+mist+'</span>';if(rowE.innerHTML!==row)rowE.innerHTML=row;
    const at_='시선 집중 '+Math.round(att)+'%';if(attT.textContent!==at_)attT.textContent=at_;attU.style.width=att+'%';
    if(hintE.textContent!==hint)hintE.textContent=hint;hintE.className='hint '+hcls;
    balE.style.display=state==='r1'&&R1.posing<=0&&me.z<R1.marks[R1.mi]-.02?'block':'none';balI.style.left=(50+clamp(R1.bal,-1,1)*48)+'%';
    const rg=state==='r1'&&R1.posing<=0&&st>1.2&&me.z>=R1.marks[R1.mi]-.02;ringT.style.display=ringM.style.display=rg?'block':'none';
    if(rg){const[x,y]=toScreen(me.x,1.2,me.z),R0=Math.min(wrap.clientHeight*.2,wrap.clientWidth*.26),s=ringS();[[ringT,R0],[ringM,R0*s]].forEach(([e,r])=>{e.style.left=x+'px';e.style.top=y+'px';e.style.width=e.style.height=r*2+'px'});ringM.style.borderColor=Math.abs(s-1)<=.34?'#ffd447':'#fff'}
    smileI.style.left=(R2.m*100)+'%';
    if(dirs.style.display==='block'){const[x,y]=toScreen(me.x,1.2,me.z),rx=Math.min(wrap.clientWidth*.36,230),ry=Math.min(wrap.clientHeight*.24,170),P_={w:[0,-ry],a:[-rx,0],s:[0,ry],d:[rx,0]};dirs.style.left=x+'px';dirs.style.top=y+'px';[...dirs.children].forEach(c=>{const k=c.dataset.k;c.style.left=P_[k][0]+'px';c.style.top=P_[k][1]+'px';c.classList.toggle('on',k===R3.seq[R3.i])})}
    flashE.style.opacity=Math.min(.7,flashA*.7);
    renderer.render(scene,cam);
    if(capture&&flashA<.6){const f=capture;capture=null;try{f(renderer.domElement.toDataURL('image/jpeg',.8))}catch(e){}}}
  const resize=()=>{const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();camSnap=true};
  const ro=new ResizeObserver(resize);ro.observe(wrap);resize();
  let raf=0,last=performance.now(),cleaned=false;
  function cleanup(){if(cleaned)return;cleaned=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('keyup',ku,true);removeEventListener('blur',blur);ro.disconnect();try{rt.dispose();renderer.dispose();renderer.forceContextLoss()}catch(e){}try{AC&&AC.close()}catch(e){}wrap.remove()}
  function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;try{step(dt);draw()}catch(e){console.warn('[미스코리아 게임]',e);cleanup();resolve(null);return}raf=requestAnimationFrame(loop)}
  window.__mkDbg={keys,joy,step,draw,kdown,kup,press:press_,startGame,cleanup,ringS,R1,R2,R3,R4,me,get state(){return state},get st(){return st},get mist(){return mist},get att(){return att},get rank(){return crownRank}};
  startGame();state='ready';bubble.classList.remove('on');big.classList.remove('on');showOnly();balE.style.display='none';hint='생중계 시작 전';
  overlay(`<h2 class="howh">👑 생중계의 밤</h2><p>온 국민이 지켜본다.<br>런웨이, 인터뷰, 플래시 세 무대에서 시선을 모아라!</p><p>A D 균형·대답 고르기 · W A S D 플래시 쪽 보기 · K 결정<br>실수가 적을수록 진(眞)에 가까워진다.</p>`,'시작하기 (K)',()=>{ac();startGame()});
  raf=requestAnimationFrame(loop);
})}
window.MINIGAMES=window.MINIGAMES||{};
MINIGAMES.t2_missk={title:'미스코리아 게임',run};
})();
