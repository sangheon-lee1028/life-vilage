/* ===== 활동 소품: 같은 '집'이어도 공부 과목·게임·취미에 따라 주인공 앞에 전혀 다른 물건이 놓인다 =====
 * 게임이 알려 주는 act(예: study, drama, gameconsole)에 맞는 소품 묶음을 주인공 앞에 보여 준다.
 * mode: 'desk' = 책상 위(앉은 자세), 'stand' = 바닥에 놓인 큰 가구·도구(선 자세) */
const ACTP={};
function addP(keys,mode,build){for(const k of keys)ACTP[k]={mode,build}}
const bk=(g,w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g,{ns:true});
const sp=(g,r,c,x,y,z)=>meshIn(g,sphOf(r),c,x,y,z,false);
const mug=(g,x,z,c)=>{bk(g,.16,.16,.16,c||0xf6f6f0,x,.1,z);bk(g,.05,.1,.04,c||0xf6f6f0,x+.1,.1,z)};
function lap(g,x,z,screen,tickFn){bk(g,.7,.03,.5,0x888890,x,.03,z);const s=bk(g,.7,.45,.03,0x1a1a22,x,.28,z-.22);s.rotation.x=-.25;const gl=glow(.64,.38,.02,screen,x,.28,z-.2,g);gl.rotation.x=-.25;return gl}
const page=(g,x,z,c)=>bk(g,.5,.02,.38,c||0xfafaf4,x,.02,z);
/* 공부 */
/* 공부: 과목별 장면 대신 하나. 쌓인 교재, 펼친 노트, 연필, 머그컵을 책상 위에 놓는다 */
addP(['study'],'table',g=>{for(let i=0;i<4;i++){const b=bk(g,.36,.07,.28,[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a][i],-.46,.05+i*.07,-.02);b.rotation.y=(i-1.5)*.08}page(g,.02,.1,0xfffaf0).scale.set(.84,1,.8);bk(g,.01,.02,.3,0x8a6a4a,.02,.03,.1);const pc=bk(g,.03,.03,.26,0xffe84a,.3,.03,.18);pc.rotation.y=.5;mug(g,.46,-.08,0xe8dcc4)});
/* 스펙 쌓기: 포트폴리오 태블릿과 서류를 책상 위에 놓는다. 집마다 책상 자리가 달라 [x, 책상면 높이, z]를 정해 둔다 */
addP(['jobprep'],'table',g=>{bk(g,.55,.03,.42,0x2a2a32,-.42,.02,0);glow(.49,.01,.36,0xff8fb8,-.42,.042,0,g);bk(g,.04,.03,.34,0x333340,-.02,.02,.02);for(let i=0;i<4;i++){const p=bk(g,.34,.012,.42,[0xfff6d8,0xd8f0ff,0xffe0e0,0xfafaf4][i],.4+i*.03,.01+i*.012,0);p.rotation.y=-.08*i}});
const DESK_AT={'home:rich':[-4.8,1.25,-5.4],'home:mid':[-3.3,1.21,-4.6],'home:poor':[-2.2,1.04,-3.2],home_goshiwon:[-1.7,1.05,-3.2],home_share:[-5,1.16,-4.6],home_oneroom:[-3,1.16,-3.5],home_jeonse:[-6,1.16,-5.6],home_newly:[-4.2,1.16,-4.6]};
/* 게임 */
addP(['gamepc'],'desk',g=>{const a=glow(.5,.34,.02,0xff4fd8,-.28,.3,-.1,g),b=glow(.5,.34,.02,0x4fd8ff,.28,.3,-.1,g);bk(g,.5,.34,.03,0x15151c,-.28,.3,-.12);bk(g,.5,.34,.03,0x15151c,.28,.3,-.12);bk(g,.7,.02,.18,0x222,0,.03,.12);glow(.5,.01,.12,0xff4fd8,0,.045,.12,g);bk(g,.3,.05,.3,0x15151c,.7,.05,.1);bk(g,.22,.2,.1,0x333,-.7,.12,.1);return{tick:T=>{setC(a,Math.sin(T*3)>0?0xff4fd8:0x8a2a7a);setC(b,Math.sin(T*3+1.5)>0?0x4fd8ff:0x2a7a8a)}}});
addP(['gameconsole'],'desk',g=>{const tv=glow(.9,.54,.02,0x3a7aff,0,.4,-.12,g);bk(g,.96,.6,.04,0x15151c,0,.4,-.14);bk(g,.3,.04,.2,0x333,0,.04,-.1);for(const dx of[-.3,.3]){bk(g,.16,.04,.1,[0xcc4a4a,0x2a5fa8][dx<0?0:1],dx,.04,.2)}bk(g,.5,.1,.3,0xf6f6f0,.7,.06,.0);return{tick:T=>{setC(tv,[0x3a7aff,0xff6a3a,0x4acc8a,0xffd23f][Math.floor(T*1.2)%4])}}});
addP(['gamemobile'],'desk',g=>{const ph=bk(g,.2,.02,.36,0x15151c,0,.03,.1);const gl=glow(.17,.01,.32,0xffd23f,0,.045,.1,g);for(let i=0;i<3;i++)bk(g,.08,.1,.08,[0xff8fb8,0x8fd3ff,0x9be07a][i],.4+i*.14,.06,.1);return{tick:T=>setC(gl,Math.sin(T*4)>0?0xffd23f:0xff8a5a)}});
addP(['gamestream'],'desk',g=>{const gl=lap(g,0,0,0x6a3aff);canvasPlane(.62,.36,310,180,(c,w,h)=>{c.fillStyle='#2a1a4a';c.fillRect(0,0,w,h);c.fillStyle='#ff4a4a';c.fillRect(12,12,54,22);c.fillStyle='#fff';c.font='bold 16px sans-serif';c.fillText('LIVE',20,29);c.fillStyle='#6a4aff';c.fillRect(30,60,170,110);c.fillStyle='#fff';c.fillText('▶',100,125)},g,0,.29,-.2).rotation.x=-.25;bk(g,.3,.12,.3,0xe8b04a,.5,.07,.1);for(let i=0;i<3;i++)bk(g,.06,.06,.06,0xcc4a4a,.45+i*.05,.16,.1)});
/* 취미 */
addP(['hobbyart'],'stand',g=>{for(const [dx,rz] of[[-.4,.2],[.4,-.2],[0,0]]){const l=bk(g,.05,1.6,.05,0x8a6a3a,dx,.8,-.2+ (dx?0:.3));l.rotation.z=rz}bk(g,.9,.7,.04,0xfafaf5,0,1.1,0);canvasPlane(.84,.64,336,256,(c,w,h)=>{c.fillStyle='#bfe8ff';c.fillRect(0,0,w,h);c.fillStyle='#7ab87a';c.fillRect(0,170,w,86);c.fillStyle='#ffd23f';c.beginPath();c.arc(260,60,28,0,7);c.fill();c.fillStyle='#cc4a4a';c.fillRect(80,110,70,60);c.fillStyle='#8a5a2b';c.beginPath();c.moveTo(70,110);c.lineTo(115,70);c.lineTo(160,110);c.fill()},g,0,1.1,.03);meshIn(g,cylOf(.18,.18,.03,12),0xe8d8b0,.7,.9,.2,false);for(let i=0;i<5;i++)sp(g,.04,[0xff4a4a,0xffd23f,0x4a8ae8,0x3add8a,0xcc4acc][i],.6+Math.cos(i)*.1,.93,.2+Math.sin(i)*.1);bk(g,.5,.3,.3,0xcc4a4a,-.9,.15,.2).visible=false});
addP(['hobbymusic'],'stand',g=>{bk(g,.34,.5,.1,0xc8784a,-.1,.6,0);bk(g,.26,.34,.1,0xc8784a,-.1,.95,0);bk(g,.06,.6,.05,0x6a3a1a,-.1,1.5,0);meshIn(g,cylOf(.07,.07,.12,10),0x222,-.1,.62,.06,false);for(let i=0;i<4;i++)bk(g,.005,.9,.005,0xe8e8e8,-.15+i*.03,.9,.07);bk(g,.04,.9,.04,0x555,.5,.45,.1);bk(g,.5,.34,.03,0xfafaf4,.5,1,.1);for(let i=0;i<8;i++)bk(g,.02,.02,.02,0x222,.3+(i%4)*.1,.9+Math.floor(i/4)*.1,.12);const n=[];for(let i=0;i<4;i++)n.push(glow(.08,.08,.02,[0xff8fb8,0xffd23f,0x8fd3ff,0x9be07a][i],0,1.6,.1,g));return{tick:T=>n.forEach((m,i)=>{const k=(T*.5+i/4)%1;m.position.set(Math.sin(T+i*2)*.5,1.2+k*.9,.2);m.scale.setScalar(1-k*.5)})}});
addP(['hobbyphoto'],'stand',g=>{for(const dx of[-.18,.18])bk(g,.04,1.3,.04,0x333,dx,.65,dx>0?.1:-.1);bk(g,.04,1.3,.04,0x333,0,.65,.2);bk(g,.34,.24,.2,0x222,0,1.4,.05);meshIn(g,cylOf(.1,.1,.18,10),0x333,0,1.4,.2,false).rotation.x=Math.PI/2;glow(.05,.05,.02,0xff2a2a,.1,1.5,-.06,g);bk(g,1.2,.02,.02,0xe8d8b0,.9,1.5,.05);for(let i=0;i<4;i++)bk(g,.2,.28,.01,[0xbfe8ff,0xffe0e0,0xe8ffe0,0xfff6d8][i],.5+i*.25,1.32,.05)});
addP(['hobbycook'],'stand',g=>{bk(g,1.5,.9,.6,0xf4f0e8,0,.45,.2);bk(g,1.56,.06,.66,0x8a8a92,0,.93,.2);meshIn(g,cylOf(.2,.2,.18,12),0xcfd2d8,-.3,1.07,.2,false);bk(g,.5,.02,.3,0x6a4a2a,.35,.97,.18);for(let i=0;i<4;i++)sp(g,.06,[0xcc4a4a,0x3f9a4a,0xffd23f,0xff8f3a][i],.2+i*.12,1.02,.18);glow(.3,.02,.3,0xff4a1a,-.3,.97,.2,g);const st=[];for(let i=0;i<6;i++)st.push(bk(g,.1,.1,.1,0xf4f4f4,-.3,1.2,.2));return{tick:T=>st.forEach((s,i)=>{const k=(T*.7+i/6)%1;s.position.set(-.3+Math.sin(T*2+i)*.08,1.2+k*.9,.2);s.scale.setScalar(.5+k)})}});
addP(['hobbywrite'],'desk',g=>{bk(g,.4,.04,.3,0xfafaf4,.0,.04,.12);bk(g,.02,.04,.3,0x8a6a4a,-.2,.04,.12);bk(g,.03,.03,.28,0x222,.3,.04,.1);const lamp=glow(.2,.04,.2,0xfff2b0,-.5,.5,.0,g);bk(g,.04,.46,.04,0x555,-.5,.25,.0);for(let i=0;i<3;i++)sp(g,.07,0xf6f6ee,.4+i*.1,.07,.28-i*.05);mug(g,.5,-.05)});
/* 쉬기·쇼핑·기타 */
addP(['drama'],'desk',g=>{const tv=glow(.9,.54,.02,0xe8788a,0,.4,-.12,g);bk(g,.96,.6,.04,0x15151c,0,.4,-.14);bk(g,.4,.12,.4,0xf6e0a0,.6,.07,.1);for(let i=0;i<5;i++)sp(g,.05,0xfff2c8,.5+(i%3)*.08,.17+Math.floor(i/3)*.05,.1);return{tick:T=>setC(tv,[0xe8788a,0x7ab8e8,0xe8d078,0xa8e8a8][Math.floor(T*.5)%4])}});
addP(['secondhand','online'],'desk',g=>{const gl=lap(g,0,0,0xffd23f);canvasPlane(.62,.36,310,180,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);for(let i=0;i<6;i++){c.fillStyle=['#ffd23f','#ff8fb8','#8fd3ff','#9be07a','#ff8f6a','#b08aff'][i];c.fillRect(10+(i%3)*98,12+Math.floor(i/3)*84,86,70)}},g,0,.29,-.2).rotation.x=-.25;for(let i=0;i<3;i++)bk(g,.3,.2,.25,[0xb08a5a,0xcfb07a,0xa07a4a][i],.55,.12+i*.2*(i?.5:0),.12-i*.05)});
addP(['heartfelt'],'desk',g=>{bk(g,.2,.1,.14,0xf6f6f0,-.3,.07,.1);bk(g,.34,.02,.24,0xfafaf4,.1,.03,.12);const lamp=glow(.16,.04,.16,0xffd8a0,.5,.4,.0,g);bk(g,.03,.36,.03,0x555,.5,.2,.0);sp(g,.1,0x3f9a4a,-.5,.2,-.05)});
/* 사업 확장: 가게 안에서 하는 일마다 다른 연출 (mode 'shop' = 손님 쪽 바닥에 놓는 큰 소품) */
const person2=(g,x,z,c,paper)=>{bk(g,.34,.56,.22,c,x,.62,z);bk(g,.14,.5,.14,0x3a3f52,x-.09,.25,z);bk(g,.14,.5,.14,0x3a3f52,x+.09,.25,z);sp(g,.17,0xf0d0b0,x,1.04,z);if(paper)bk(g,.22,.28,.02,0xfafaf4,x+.2,.7,z+.12)};
const board=(g,x,z,w,h,draw,ry)=>{bk(g,w+.08,h+.08,.06,0x6a4a2a,x,h/2+.5,z);canvasPlane(w,h,Math.round(w*200),Math.round(h*200),draw,g,x,h/2+.5,z+.04,ry||0);bk(g,.06,.6,.06,0x6a4a2a,x-w/2+.1,.3,z-.1);bk(g,.06,.6,.06,0x6a4a2a,x+w/2-.1,.3,z-.1)};
const txt=(t,sub,bg)=>(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font="bold "+Math.floor(h*.32)+"px 'Malgun Gothic',sans-serif";c.fillText(t,w/2,h*.4);c.font=Math.floor(h*.17)+"px 'Malgun Gothic',sans-serif";c.fillText(sub,w/2,h*.75)};
/* ---- 무대에서 쓰는 관리 ---- */
const ACTG={};
const DESK_Y={home_goshiwon:1.07,home_share:1.17,home_oneroom:1.17,home_jeonse:1.17,home_newly:1.17};
function deskY(){if(S.scene==='home')return S.wealth==='rich'?1.27:S.wealth==='poor'?1.08:1.23;return DESK_Y[S.scene]||1.2}
function updateActProps(){
  const a=S.act,def=a&&ACTP[a],homeLike=S.scene==='home'||S.scene.startsWith('home_');
  for(const k in ACTG){ACTG[k].was=ACTG[k].g.visible;ACTG[k].g.visible=false}
  const shopLike=S.scene.startsWith('shop_')||S.scene==='pcbang';
  if(!def||!me||(def.mode==='shop'?!shopLike:!homeLike))return;
  let G=ACTG[a];if(!G){const g=new THREE.Group();scene.add(g);const r=def.build(g);G={g,tick:r&&r.tick};ACTG[a]=G}
  const y=me.g.rotation.y,fx=Math.sin(y),fz=Math.cos(y),m=me.g.position;
  if(def.mode==='shop'){if(!(S.scene.startsWith('shop_')||S.scene==='pcbang'))return;}
  if(def.mode==='table'||def.mode==='desk'){   /* 책상 위: 집마다 정해 둔 책상 자리에 놓는다(소품이 공중에 뜨지 않게) */
    const d=DESK_AT[S.scene==='home'?'home:'+S.wealth:S.scene],h=S.scene==='home'?curHome():SCENES[S.scene],tb=def.mode==='table';
    if(d&&h){G.g.visible=true;G.g.scale.setScalar(tb?1:1.1);G.g.rotation.y=0;G.g.position.set(h.root.position.x+d[0],d[1],d[2]+(tb?.3:.1))}return}
  G.g.visible=true;G.g.rotation.y=y;
  const rx=-Math.cos(y),rz=Math.sin(y);if(def.mode==='shop'){const dx=camera.position.x-m.x,dz=camera.position.z-m.z,dl=Math.hypot(dx,dz)||1;G.g.position.set(m.x+dx/dl*3.6,0,m.z+dz/dl*3.6);G.g.rotation.y=Math.atan2(dx,dz);G.g.scale.setScalar(1.9)}else if(def.mode==='desk'){G.g.position.set(m.x+fx*.5+rx*.8,deskY(),m.z+fz*.5+rz*.8);G.g.scale.setScalar(2.2);if(!G.was||G.rot===undefined)G.rot=Math.atan2(camera.position.x-G.g.position.x,camera.position.z-G.g.position.z);G.g.rotation.y=G.rot}else{G.g.position.set(m.x+fx*1.7,0,m.z+fz*1.7);G.g.scale.setScalar(1.9)}
  if(G.tick)G.tick(T);
}
