/* ===== 🕯️ 교주 길 장면을 음지 분위기로 다시 =====
 *  cult (덮어씀)          : 교단 설교 집회장 — 붉은 조명, 거대한 교주 초상, "의심은 죄" 구호, 손 든 흰 옷 신도들, 헌금 바구니, 지켜보는 검은 옷 감시자
 *  cult_street_recruit    : 밤 지하철 출구 포교 — "무료 마음 상담" 천막, 웃는 포교원들, 외로운 사람에게 다가가는 손길, 어둠 속 검은 승합차
 *  cult_camp              : 지하 합숙소 — 얇은 매트 줄, 휴대폰 압수함, 새벽 4시 기상 일과표, 문을 지키는 감시자, 흔들리는 전구
 *  cult_stream            : 설교 생방송 스튜디오 — 링라이트, "아멘" 댓글 폭주, 후원금 카운터, 연출된 '기적' (휠체어에서 일어나는 연기자)
 *  cult_boardroom         : 재단 이사장실 — 밤 도시 전망, 돈 세는 기계, 서류 파쇄기, 신도 명부 벽, 정치인과의 악수
 * 사이비 교단이 사람들의 삶을 무너뜨리는 범죄라는 걸 서늘하게 보여 주는 장면들이다(미화하지 않음). */
(function(){
  const PI=Math.PI;
  const WHITE=()=>GKOUT(0xf2f2f2,0xf2f2f2,{});
  const GREY=()=>GKOUT(0x8a8a86,0x7a7a76,{});
  const BLACK=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a,tie:0x14141a,shoe:0x080808});
  const CAS=(t,b)=>GKOUT(t,b||0x3a4a6a,{});
  const IN=(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot)=>{const k=GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot);k.ticks=[];k.npcY=(x,z,yaw,pose,male,age,outfit,y)=>addNpc(k.o,x,z,yaw||0,{pose,age,male,outfit,y});return k};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(sphOf(r),c,x,y,z,em,op);
  const TXT=(k,text,x,y,z,w,h,bg,fg,font,ry)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font=font||`bold ${Math.round(ch*.5)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+3)},k.root,x,y,z,ry);
  const HAZE=(k,n,col,w,z0,d)=>{const s=[];for(let i=0;i<n;i++)s.push(SPH(k,1.3,col,-w/2+i*(w/n),.6,z0+(i%3)*d,0,.22));k.ticks.push(T=>s.forEach((m,i)=>{m.position.y=.6+Math.sin(T*.4+i)*.35;m.material.opacity=.16+.08*Math.sin(T*.6+i)}))};
  const CANDLES=(k,pts)=>{const fl=pts.map(([x,y,z])=>{k.B(.1,.4,.1,0xf4f0e0,x,y+.2,z,{ns:true});return glow(.08,.16,.08,0xffb84a,x,y+.5,z,k.root)});k.ticks.push(T=>fl.forEach((f,i)=>f.scale.y=.8+.4*Math.abs(Math.sin(T*8+i*1.7))))};
  const W=(fn)=>{try{fn()}catch(e){console.warn('cult scene',e)}};

  /* ============ 교단 설교 집회장 (기존 'cult' 장면을 덮어쓴다: 앉는 자리·연단 자리 유지) ============ */
  W(()=>{const k=IN('cult',24,18,8,0x1a0e14,0x140a10,0x2a1018,'carpet',{pos:[11,8.4,12],look:[0,2,-2]},{hemi:.28,sun:.05},0x060204,{x:-1.9,y:0,z:4.5,yaw:PI});const{B,M,zb}=k;
    /* 연단 + 마이크 + 붉은 융단 */
    B(10,1,4,0x2a0a10,0,.5,zb+2.4);B(10.2,.06,4.2,0x8a0a1a,0,1.03,zb+2.4,{ns:true});B(1.6,1.4,.8,0x3a1a10,0,1.7,zb+2.8);for(const x of[-.3,.3])B(.04,.5,.04,0x1a1a1a,x,2.6,zb+2.9,{ns:true});
    /* 거대한 교주 초상 (금테) + 새빛 문장 */
    const st={t:0};canvasPlane(5,6,400,480,(c,w,h)=>{c.fillStyle='#d8b84a';c.fillRect(0,0,w,h);c.fillStyle='#1a0a10';c.fillRect(18,18,w-36,h-36);const g=c.createRadialGradient(w/2,h*.42,20,w/2,h*.42,220);g.addColorStop(0,'#fff2c0');g.addColorStop(1,'#3a0a14');c.fillStyle=g;c.fillRect(18,18,w-36,h-36);
      c.fillStyle='#f3c9a0';c.beginPath();c.arc(w/2,h*.4,80,0,PI*2);c.fill();c.fillStyle='#2b1d14';c.fillRect(w/2-84,h*.4-96,168,56);c.fillStyle='#14141a';c.beginPath();c.arc(w/2-30,h*.4,9,0,PI*2);c.arc(w/2+30,h*.4,9,0,PI*2);c.fill();c.strokeStyle='#5a2a1a';c.lineWidth=5;c.beginPath();c.arc(w/2,h*.44,26,.2,PI-.2);c.stroke();
      c.fillStyle='#f2f2f2';c.fillRect(w/2-110,h*.6,220,h*.36);c.fillStyle='#d8b84a';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('참 빛의 아버지',w/2,h-36);
      c.strokeStyle=`rgba(255,220,120,${.3+.3*Math.abs(Math.sin(st.t))})`;c.lineWidth=6;c.strokeRect(10,10,w-20,h-20)},k.root,0,5,zb+.25);const por=CPS[CPS.length-1];
    /* 구호 현수막 */
    TXT(k,'의심은 죄다',-8,5.4,zb+.2,4.4,1,'#5a0a14','#f4d8a0');TXT(k,'모든 것을 바쳐라',8,5.4,zb+.2,4.4,1,'#5a0a14','#f4d8a0');
    for(const s of[-1,1])TXT(k,s<0?'세상은 곧 끝난다':'우리만 구원받는다',s*11.8,3.6,-2,5,.9,'#2a0a10','#ff6a6a',null,s<0?PI/2:-PI/2);
    /* 신도석 (기존 장면과 같은 자리) */
    const seats=[];for(let r=0;r<4;r++)for(let c=-3;c<=3;c++){if(c===0)continue;const x=c*1.9,z=-1+r*2.2;B(1.4,.16,.9,0x2a1a20,x,.5,z);seats.push({x,z:z+.1,r,c})}
    const me=seats.find(s=>s.r===2&&s.c===-1);k.o.seats=seats;k.o.me=me;
    k.o.spots={sit:{x:me.x,y:.02,z:me.z,yaw:PI},stand:{x:me.x,y:0,z:me.z+1.8,yaw:PI},pulpit:{x:0,y:1,z:zb+2.2,yaw:0}};
    const hands=[];for(const s of seats){if(s===me)continue;if((s.r+s.c+7)%5===0)continue;const p=addNpc(k.o,s.x,s.z,PI,{pose:(s.r+s.c)%3===0?'wave':'sit',y:.02,outfit:WHITE(),age:20+((s.r*17+s.c*7+40)%45),male:(s.r+s.c)%2===0});hands.push(p)}
    k.o.preacher=addNpc(k.o,0,zb+2.2,0,{pose:'preach',y:1,outfit:GKOUT(0xf2f2f2,0xf2f2f2,{jacket:0xd8b84a}),age:50});
    /* 통로의 검은 옷 감시자 + 헌금 바구니 돌리는 사람 */
    for(const [x,z] of[[-10,0],[10,0],[-10,5],[10,5]])k.npc(x,z,x<0?PI/2:-PI/2,'idle',true,34,BLACK());
    const bk=grp(k.root,0,1,1.2);Bx(bk)(.7,.35,.5,0x8a6a3a,0,0,0);for(let i=0;i<5;i++)Bx(bk)(.26,.08,.14,0x5a9a4a,-.2+(i%3)*.2,.22,-.1+(i%2)*.2,{ns:true});k.npc(.6,1.4,PI,'carry',false,40,BLACK());
    /* 헌금 목표 전광판 */
    canvasPlane(3,1.4,300,140,(c,w,h)=>{c.fillStyle='#0a0204';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('이번 달 헌금 목표',12,30);const p=Math.min(1,.62+((st.t*.02)%.5));c.fillStyle='#3a0a10';c.fillRect(12,48,w-24,30);c.fillStyle='#ffb84a';c.fillRect(12,48,(w-24)*p,30);c.fillStyle='#fff';c.font="bold 32px sans-serif";c.fillText(Math.round(p*100)+'%',12,120)},k.root,-8,2.6,zb+.2);const board=CPS[CPS.length-1];
    CANDLES(k,Array.from({length:12},(_,i)=>[-4.6+i*.84,1,zb+.8]));
    const lr=[];[[0xc81a2a,-5,1.6],[0x6a1aa8,5,1.4],[0xffd8a0,0,1.2]].forEach(([c,x,i])=>{const l=new THREE.PointLight(c,i,22);l.position.set(x,5,zb+3);k.root.add(l);lr.push(l)});
    HAZE(k,10,0x5a1a2a,20,-1,2.4);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){por.run();board.run();nr=T+.2}lr[0].intensity=1.2+.6*Math.abs(Math.sin(T*1.3));bk.position.x=Math.sin(T*.4)*5;bk.position.z=1.2+Math.cos(T*.4)*.2});GFIN(k);
  });

  /* ============ 밤 지하철 출구 포교 ============ */
  W(()=>{const k=IN('cult_street_recruit',24,16,7,0x3a3a42,0x1a1e2a,0x2a2e3a,'tile',{pos:[0,6,14],look:[0,1.8,-3]},{hemi:.35,sun:.08},0x06080e,{x:1.4,y:0,z:-.6,yaw:.4});const{B,M,zb}=k;
    /* 지하철 출구 + 네온 간판 거리 */
    B(6,4,.4,0x4a4e5a,-6,2,zb+.4);B(5,3,.2,0x0a0a10,-6,1.5,zb+.62,{ns:true});TXT(k,'🚇 3번 출구',-6,3.8,zb+.66,3,.6,'#2a5aa8','#fff');
    for(let i=0;i<4;i++)glow(2.2,.5,.1,[0xff3a8a,0x3ad8ff,0xf4d83a,0x8a3aff][i],2+i*2.6,4.6+(i%2)*.6,zb+.3,k.root);
    /* 포교 천막 */
    B(4,.08,2.4,0xf4f4f6,3,2.6,-3,{ns:true});for(const [x,z] of[[1.1,-4.1],[4.9,-4.1],[1.1,-1.9],[4.9,-1.9]])B(.08,2.6,.08,0xcfcfd8,x,1.3,z,{ns:true});
    B(3,.9,1,0xf4f4f6,3,.45,-2.2);TXT(k,'무료 마음 상담 · 행복 설문',3,2.2,-1.9,3.6,.6,'#fff6e0','#c8508a');
    for(let i=0;i<4;i++)B(.3,.4,.02,0xfff8e0,2+i*.6,.92,-2.2,{ns:true});
    /* 웃는 포교원들 (흰 조끼) — 외로운 사람을 둘러싼다 */
    const VEST=()=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6});
    k.npc(-1.6,.6,.8,'wave',false,26,VEST());k.npc(-.2,1.8,PI*.9,'idle',true,30,VEST());k.npc(-2.8,2.2,PI*.6,'readst',false,24,VEST());
    k.npc(-1.4,2.2,-.3,'idle',true,21,CAS(0x5a5a62,0x2a2a32));   /* 지친 퇴근길 청년 */
    for(let i=0;i<3;i++)k.npc(3.4+i*.8,-3.4,0,'wave',i%2===0,28+i*4,VEST());
    /* 바쁘게 지나가는 사람들 */
    for(let i=0;i<5;i++)k.npc(-9+i*4.2,5+(i%2),PI/2,'idle',i%2===0,25+i*6,CAS([0x3a3a4a,0x6a4a3a,0x2a3a5a,0x5a5a62,0x4a2a3a][i]));
    /* 어둠 속 검은 승합차 + 지켜보는 사람 */
    const van=grp(k.root,9,0,-1),vb=Bx(van);vb(2.2,2.2,5,0x0e0e12,0,1.3,0);vb(2.24,.9,4,0x05050a,0,1.8,-.2,{ns:true});for(const [wx,wz] of[[-1,-1.6],[1,-1.6],[-1,1.6],[1,1.6]])vb(.3,.7,.7,0x050505,wx,.35,wz);
    k.npc(7.4,1.6,-PI*.6,'idle',true,40,BLACK());
    const lamp=new THREE.SpotLight(0xffd8a0,2,12,.6,.5);lamp.position.set(3,4,-1);lamp.target.position.set(3,0,-3);k.root.add(lamp);k.root.add(lamp.target);
    const rain=[];for(let i=0;i<80;i++)rain.push([box(.02,.4,.02,0x8ab8e8,0,0,0,k.root,{ns:true}),Math.random()*22-11,Math.random()*6,Math.random()*14-8,Math.random()]);
    k.ticks.push(T=>rain.forEach(([m,x,y0,z,o])=>{const y=((y0-T*8*(.7+o))%6+6)%6;m.position.set(x,y,z)}));GFIN(k);
  });

  /* ============ 지하 합숙소 ============ */
  W(()=>{const k=IN('cult_camp',20,14,4,0x4a4640,0x3a3630,0x2a2620,'concrete',{pos:[0,6,12],look:[0,1,-2]},{hemi:.25,sun:.03},0x060504,{x:3,y:0,z:-3.4,yaw:.6});const{B,M,zb}=k;
    /* 얇은 매트 줄 + 회색 옷 신도들 (누운 사람, 무릎 꿇고 앉은 사람) */
    for(let r=0;r<3;r++)for(let i=0;i<7;i++){const x=-8+i*2.4,z=-2.6+r*2.6;B(1,.06,2,0x8a8478,x,.03,z,{ns:true});if((i+r)%3===0)addNpc(k.o,x,z,0,{pose:'sleep',age:20+((i*7+r*11)%40),male:(i+r)%2===0,outfit:GREY(),y:.08});else if((i+r)%3===1)k.npcY(x,z,PI,'sit',(i+r)%2===1,22+((i*5+r*9)%40),GREY(),-.4)}
    /* 휴대폰 압수함 */
    B(2.4,1.4,.6,0x5a5a62,-6.4,1.6,zb+.4);for(let r=0;r<3;r++)for(let c=0;c<6;c++){B(.3,.38,.04,0x14141a,-7.4+c*.4,1.15+r*.42,zb+.72,{ns:true});if((r+c)%2)glow(.24,.3,.02,0x6ac8ff,-7.4+c*.4,1.15+r*.42,zb+.75,k.root)}TXT(k,'휴대폰 보관함 (외부 연락 금지)',-6.4,2.6,zb+.4,3.4,.4,'#2a2a2a','#ff8a8a');
    /* 일과표 */
    canvasPlane(3,2.2,300,220,(c,w,h)=>{c.fillStyle='#f0e8d8';c.fillRect(0,0,w,h);c.fillStyle='#2a1a1a';c.font="bold 24px 'Malgun Gothic',sans-serif";c.fillText('합숙 일과',16,32);c.font="18px 'Malgun Gothic',sans-serif";['04:00 기상 · 회개 기도','06:00 교리 암송','09:00 포교 할당 (1인 5명)','13:00 헌금 서약','21:00 간증 · 고백','23:00 취침 (외출 금지)'].forEach((t,i)=>{c.fillStyle=i===3?'#c81a2a':'#2a1a1a';c.fillText(t,16,66+i*26)})},k.root,2,2.4,zb+.12);
    /* 확성기 + 철문 + 열쇠 든 감시자 */
    B(.5,.4,.4,0x6a6a6a,6,3.4,zb+.4);B(2.4,3.2,.2,0x3a3a40,8,1.6,zb+.2);for(let i=0;i<3;i++)B(.1,3,.08,0x5a5a62,7.2+i*.8,1.6,zb+.34,{ns:true});k.npc(6.6,zb+1.2,0,'idle',true,38,BLACK());
    /* 흔들리는 전구 하나 */
    const bulb=grp(k.root,0,4,0);Bx(bulb)(.02,1,.02,0x2a2a2a,0,-.5,0);const g=glow(.25,.3,.25,0xffd890,0,-1.1,0,bulb);const L=new THREE.PointLight(0xffd890,1.4,14);L.position.set(0,2.8,0);k.root.add(L);
    k.ticks.push(T=>{bulb.rotation.z=Math.sin(T*1.2)*.2;L.position.x=Math.sin(T*1.2)*.6;const fl=Math.sin(T*23)>.97?.3:1;L.intensity=1.3*fl;g.visible=fl>.5});GFIN(k);
  });

  /* ============ 설교 생방송 스튜디오 ============ */
  W(()=>{const k=IN('cult_stream',20,14,6,0x14161c,0x0e1016,0x1a1c24,'tile',{pos:[0,5.6,12],look:[0,2,-2]},{hemi:.3,sun:.04},0x040508,{x:0,y:.6,z:-3.6,yaw:0});const{B,M,zb}=k;
    /* 배경 LED 벽: 십자 빛 + 교단 이름 */
    const st={t:0};canvasPlane(12,4.6,960,368,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'#fff0c0');g.addColorStop(.4,'#d8a84a');g.addColorStop(1,'#1a0a04');c.fillStyle=g;c.fillRect(0,0,w,h);c.globalAlpha=.6+.3*Math.sin(st.t);c.fillStyle='#fff';c.fillRect(w/2-14,30,28,h-60);c.fillRect(w/2-120,h*.34,240,28);c.globalAlpha=1;c.fillStyle='#3a0a04';c.font="bold 46px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('새빛 구원회 · 오늘의 기적',w/2,h-26)},k.root,0,3.4,zb+.2);const wall=CPS[CPS.length-1];
    B(6,.6,3,0x1a1a24,0,.3,-3.6);
    /* 링라이트 + 카메라 */
    for(const x of[-3,3]){B(.06,2.6,.06,0x2a2a2a,x,1.3,-.6,{ns:true});const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,8,24),new THREE.MeshBasicMaterial({color:0xffffff}));r.position.set(x,2.6,-.6);k.root.add(r)}
    const cam=grp(k.root,0,0,2.4),cb=Bx(cam);cb(.1,1.6,.1,0x2a2a2a,0,.8,0);cb(.9,.6,1.2,0x14141a,0,1.8,0);cb(.4,.4,.4,0x2a2a32,0,1.8,-.7);glow(.12,.12,.04,0xff2a2a,.3,2.1,-.3,cam);
    /* 연출된 '기적': 휠체어에서 일어나는 연기자 */
    const wc=grp(k.root,-2.2,.6,-3.4),wb=Bx(wc);wb(.8,.1,.8,0x2a2a2a,0,.5,0);wb(.8,.8,.1,0x2a2a2a,0,.9,-.4);for(const s of[-1,1])wc.add((()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.4,.05,6,18),new THREE.MeshLambertMaterial({color:0x5a5a5a}));m.position.set(s*.45,.4,0);m.rotation.y=PI/2;return m})());
    const actor=addNpc(k.o,-2.2,-3.2,0,{pose:'wave',age:55,male:true,outfit:CAS(0xd8d0c0,0x5a5a6a),y:.6});
    /* 모니터: 댓글 폭주 + 후원금 */
    canvasPlane(3.4,2.2,340,220,(c,w,h)=>{c.fillStyle='#0a0a10';c.fillRect(0,0,w,h);c.font="16px 'Malgun Gothic',sans-serif";const L=['아멘!!!','할렐루야 ㅠㅠ','기적이다','아버지 감사합니다','💰 100,000원 후원','저도 고쳐 주세요','아멘','💰 500,000원 후원','눈물이 나요'];for(let i=0;i<9;i++){const t=L[(i+Math.floor(st.t*2))%L.length];c.fillStyle=t.includes('💰')?'#ffd84a':'#cfe4ff';c.fillText(t,10,22+i*22)}},k.root,6.4,2.4,zb+.2);const chat=CPS[CPS.length-1];
    canvasPlane(3,1,300,100,(c,w,h)=>{c.fillStyle='#1a0a04';c.fillRect(0,0,w,h);c.fillStyle='#ffd84a';c.font="bold 40px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('₩ '+(48210000+Math.floor(st.t*137000)).toLocaleString(),w/2,h/2)},k.root,-6.4,2.8,zb+.2);const cnt=CPS[CPS.length-1];
    /* 스태프: 조작하는 PD, 박수 유도 */
    B(3,.9,1,0x2a2a32,6,.45,2);for(let i=0;i<3;i++)k.mon(5+i,1.2,1.8,0x6ac8ff);k.npc(6,3,PI,'typing',true,32,BLACK());k.npc(-6,1,PI*.8,'wave',false,30,BLACK());
    TXT(k,'● LIVE',-1,5.4,zb+.25,1.6,.5,'#c81a2a','#fff');
    const sp=new THREE.SpotLight(0xfff4d8,2.2,14,.4,.4);sp.position.set(0,5.4,-1);sp.target.position.set(0,0,-3.6);k.root.add(sp);k.root.add(sp.target);
    let nr=0;k.ticks.push(T=>{st.t=T;if(T>=nr){wall.run();chat.run();cnt.run();nr=T+.25}const u=(T%6)/6;if(actor.g){actor.g.position.y=u<.4?.6+.0:.6+Math.min(.5,(u-.4)*3)*.0;actor.g.visible=true}wc.rotation.y=u>.5?Math.sin(T*3)*.05:0});GFIN(k);
  });

  /* ============ 재단 이사장실 (밤) ============ */
  W(()=>{const k=IN('cult_boardroom',18,13,5,0x2a1e18,0x1e1612,0x3a2a1e,'wood',{pos:[0,5.6,11.4],look:[0,1.8,-2]},{hemi:.3,sun:.05},0x050304,{x:0,y:0,z:-3.4,yaw:0});const{B,M,zb}=k;
    /* 통유리 밤 도시 */
    canvasPlane(16,3.6,1280,288,(c,w,h)=>{c.fillStyle='#04060e';c.fillRect(0,0,w,h);for(let i=0;i<34;i++){const bh=60+(i*41)%200;c.fillStyle='#10141e';c.fillRect(i*38,h-bh,34,bh);c.fillStyle='#f4d86a';for(let j=0;j<8;j++)if((i+j)%3)c.fillRect(i*38+6+(j%2)*14,h-bh+10+Math.floor(j/2)*22,8,10)}c.fillStyle='#fff6d0';c.beginPath();c.arc(w*.82,40,18,0,6.3);c.fill()},k.root,0,2.6,zb+.15);for(let i=0;i<5;i++)B(.12,3.8,.1,0x14141a,-8+i*4,2.6,zb+.2,{ns:true});
    /* 큰 책상 + 지폐 계수기 + 돈다발 */
    B(5,.12,2,0x3a2414,0,1,-3.6);B(4.6,.9,1.6,0x2a180c,0,.5,-3.6);const ctr=grp(k.root,-1.4,1.06,-3.4);Bx(ctr)(.6,.3,.5,0x2a2a2a,0,.15,0);const bills=[];for(let i=0;i<6;i++){const b=box(.3,.02,.15,0x5a9a4a,0,.32+i*.03,-.05,ctr,{ns:true});bills.push(b)}
    for(let i=0;i<12;i++)B(.4,.14,.22,0x5a9a4a,.4+(i%4)*.44,1.13+Math.floor(i/4)*.14,-3.6+(i%2)*.3,{ns:true});
    /* 서류 파쇄기 */
    B(.7,1,.5,0x3a3a3a,3.8,.5,-3.2);const shred=[];for(let i=0;i<10;i++){const s=box(.04,.3,.01,0xf4f4f0,3.6+(i%5)*.1,.9,-3.2,k.root,{ns:true});shred.push(s)}
    /* 신도 명부 벽 */
    for(let r=0;r<4;r++)for(let i=0;i<8;i++){B(.5,.6,.02,0xf0e8d8,-8.2+i*.58,1.4+r*.72,-2+(-.0),{ns:true})}
    canvasPlane(4.6,.5,460,50,(c,w,h)=>{c.fillStyle='#2a0a10';c.fillRect(0,0,w,h);c.fillStyle='#f4d8a0';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('신도 명부 · 재산 현황',w/2,h/2)},k.root,-6.2,4.4,-1.99);
    /* 정치인과의 악수, 변호사 */
    k.npc(3.2,-1.2,-PI/2,'wave',true,58,GKSUIT(0x2a2a3a));k.npc(4.6,-.2,-PI*.7,'idle',true,44,GKSUIT(0x3a2a2a));k.npc(-3,-1.8,PI/2,'readst',false,36,GKSUIT(0x14141a));
    B(.9,.5,.6,0x14141a,3.6,.25,-.4);
    const lamp=new THREE.PointLight(0xffb86a,1.3,10);lamp.position.set(0,2.6,-3.4);k.root.add(lamp);glow(.4,.3,.4,0xffd8a0,1.8,1.4,-3.8,k.root);
    k.ticks.push(T=>{bills.forEach((b,i)=>{const u=(T*3+i/6)%1;b.position.y=.32+u*.25;b.rotation.x=u*PI});shred.forEach((s,i)=>{const u=(T*.8+i/10)%1;s.position.y=.9-u*.4;s.visible=u<.9});lamp.intensity=1.1+.2*Math.sin(T*2)});GFIN(k);
  });

  try{Object.assign(PLACE_N,{cult:'교단 설교 집회장',cult_street_recruit:'밤거리 포교',cult_camp:'지하 합숙소',cult_stream:'설교 생방송 스튜디오',cult_boardroom:'재단 이사장실'})}catch(e){}
})();
