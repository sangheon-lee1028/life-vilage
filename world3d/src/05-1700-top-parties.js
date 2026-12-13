/* ===== 5단계 전용 취임 축하 장면 3개 =====
 *  law_chief_party    (법조인 5 · 법원장)     : 법원 청사 대리석 계단 위 취임 축하
 *  diplo_minister_party (외교관 5 · 외교부 장관): 외교부 청사 리셉션 — 세계지도·만국기·샴페인 타워
 *  spy_director_party (정보요원 5 · 정보기관 국장): 어두운 상황실 — 비디오월·배지 수여·검은 케이크 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const ROBE=()=>({top:0x14141a,bottom:0x14141a,jacket:0x14141a,tie:0xffffff,skirt:false,ribbon:null,shoe:0x111,cap:null});
  const SUIT=(c)=>({top:0xf4f4f6,bottom:0x2a2a3a,jacket:c,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const BLK=()=>({top:0x14141a,bottom:0x14141a,jacket:0x14141a,tie:0xc82a2a,skirt:false,ribbon:null,shoe:0x080808,cap:null});

  /* ================= ⚖️ 법원장 취임 축하 (법원 청사 앞) ================= */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root),ticks=[];
    canvasPlane(500,260,800,420,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);[[0,'#4a8ad8'],[.7,'#cfe4f8'],[1,'#fff4e0']].forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<7;i++){c.beginPath();c.arc((i*131)%w,h*.3+((i*37)%70),30+(i%3)*10,0,PI*2);c.fill()}},root,0,50,-110).material.fog=false;
    ground(root,220,140,0xcfcdc6,0);B(40,.05,6,0x8a1a2a,0,.03,12,{ns:true});
    /* 청사 정면: 석조 벽 + 열주 6 + 삼각 박공 */
    B(34,13,3,0xe4dfd2,0,6.5,-17);B(34,1,4,0xc8c2b2,0,13.4,-16.5,{ns:true});
    for(let i=0;i<7;i++){B(1.7,.5,1.7,0xd0ccc0,-12+i*4,.25+2,-14,{ns:true});B(1.3,10,1.3,0xf4f0e6,-12+i*4,7,-14);B(1.7,.5,1.7,0xd0ccc0,-12+i*4,12.3,-14,{ns:true})}
    B(32,1.1,3.2,0xe4dfd2,0,13.1,-14);const pd=new THREE.Mesh(new THREE.CylinderGeometry(0,9,3.2,4),new THREE.MeshLambertMaterial({color:0xe4dfd2}));pd.rotation.y=PI/4;pd.scale.set(2.4,1,.35);pd.position.set(0,15.2,-14);root.add(pd);
    canvasPlane(5,3.6,500,360,(c,w,h)=>{c.fillStyle='#10213f';c.fillRect(0,0,w,h);c.strokeStyle='#e8c25a';c.fillStyle='#e8c25a';c.lineWidth=7;const cx2=w/2;c.beginPath();c.moveTo(cx2,40);c.lineTo(cx2,h*.8);c.stroke();c.beginPath();c.moveTo(cx2-130,60);c.lineTo(cx2+130,60);c.stroke();for(const s of[-1,1]){const x=cx2+s*130;c.beginPath();c.moveTo(x,60);c.lineTo(x-50,170);c.moveTo(x,60);c.lineTo(x+50,170);c.stroke();c.beginPath();c.arc(x,170,50,0,PI);c.fill()}c.fillRect(cx2-60,h*.8,120,14)},root,0,15.2,-12.3);
    /* 계단 5단 + 붉은 카펫 + 현수막 */
    for(let i=0;i<5;i++)B(22-i*1.2,.4*(i+1),2.2,0xd8d4c8,0,.2*(i+1),-4-i*2);for(let i=0;i<5;i++)B(5,.03,2.2,0x8a1a2a,0,.4*(i+1)+.03,-4-i*2,{ns:true});
    canvasPlane(18,1.5,1800,150,(c,w,h)=>{c.fillStyle='#10213f';c.fillRect(0,0,w,h);c.strokeStyle='#e8c25a';c.lineWidth=7;c.strokeRect(7,7,w-14,h-14);c.fillStyle='#e8c25a';c.font="bold 70px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('법원장 취임을 축하합니다',w/2,h/2+4)},root,0,10.6,-12.3);
    /* 화환 줄 + 꽃바구니 */
    for(let i=0;i<8;i++){const x=-18+i*5.2+(i>3?1:0),g=grp(root,x,0,2+((i%2)*1.4)),gb=Bx(g);gb(.1,2.4,.1,0xcfcfd8,0,1.2,0,{ns:true});gb(1.5,1.5,.3,PAL[i%8],0,3,0);gb(1.2,1.2,.1,0xfff4e0,0,3,.2,{ns:true});gb(.9,.2,.1,0xe8c25a,0,3,.28,{ns:true})}
    /* 깃발 */
    for(const x of[-9,9]){B(.14,8,.14,0xcfcfd8,x,4,-7.6,{ns:true});B(2.4,1.5,.06,x<0?0xf4f4f6:0x2a4a9a,x+1.2,7.2,-7.6,{ns:true})}
    const o=regScene('law_chief_party',{root,cx,spots:{stand:{x:0,y:2,z:-11.2,yaw:0}},cam:{pos:[0,6.5,16],look:[0,5.4,-8]},env:{hemi:1.1,sun:1},bg:0xcfe4f8});
    for(let i=0;i<5;i++){const y=.4*(i+1),z=-4-i*2;for(const s of[-1,1])addNpc(o,s*(4.4+i*.6),z,0,{job:'법조인',pose:i%2?'cheers':'idle',y:y,age:42+i*3,male:(i+(s>0))%2===0,outfit:ROBE()})}
    [[-1.8,-5.6],[1.8,-5.6],[0,-4.2]].forEach(([x,z],i)=>addNpc(o,x,z,0,{pose:'wave',y:.8,age:60+i,male:i!==1,outfit:{top:0xf4f4f6,bottom:0x2a2a3a,jacket:0x14141a,tie:0xe8c25a,skirt:false,ribbon:null,shoe:0x111,cap:null}}));
    for(let i=0;i<9;i++)addNpc(o,-12+i*3,8+(i%3),PI,{pose:i%3===0?'film':'cheers',y:0,age:30+i*3,male:i%2===0,outfit:SUIT([0x2a2a3a,0x3a3a5a,0x5a2a2a][i%3])});
    const bq=grp(root,-.9,2.5,-10);const bb=Bx(bq);bb(.2,.4,.2,0x3aa86a,0,0,0,{ns:true});for(let i=0;i<6;i++)bb(.34,.34,.34,PAL[i%8],Math.cos(i)*.3,.4+Math.sin(i)*.1,Math.sin(i)*.3,{ns:true});
    const cf=[];for(let i=0;i<70;i++)cf.push(G(.16,.16,.02,PAL[i%8],0,0,0,root));
    const fl=new THREE.PointLight(0xffffff,0,40);fl.position.set(0,6,14);root.add(fl);
    ticks.push((T,pose,me)=>{cf.forEach((c,i)=>{const u=(T*.22+i*.0143)%1;c.position.set(-14+(i*7)%28+Math.sin(T+i)*.5,14-u*14,-12+(i*5)%22);c.rotation.set(T+i,T*1.2+i,0)});
      const p=T%5;fl.intensity=(p>3.6&&p<3.75)||(p>4.2&&p<4.3)?5:0;bq.position.y=2.5+Math.sin(T*2)*.04;
      if(me)placePerson(me,cx+0,2,-11.2,0)});
    o.tick=(T,pose,me)=>ticks.forEach(f=>f(T,pose,me));
  })();

  /* ================= 🌐 외교부 장관 취임 리셉션 ================= */
  (function(){
    const k=GK('diplo_minister_party',26,15,9,0xe8e2d6,0x1a2a4a,0xe8e2d6,'tile',{pos:[0,5,16.5],look:[0,4,-5]},{hemi:1,sun:.3},0x0c1424,{x:0,y:0,z:-1.6,yaw:0});const{B,M,zb}=k;k.ticks=[];
    for(let i=0;i<13;i++)for(let j=0;j<7;j++)if((i+j)%2)B(2,.02,2,0xc8c2b4,-12+i*2,.01,-6+j*2.2,{ns:true});
    B(26,7,.4,0x14223e,0,3.5,zb+.2,{ns:true});
    /* 거대한 세계지도 + 빛나는 외교 항로 */
    const st={t:0};canvasPlane(15,7,1050,490,(c,w,h)=>{c.fillStyle='#0a1a38';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,170,255,.15)';c.lineWidth=1;for(let x=0;x<w;x+=50){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=50){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
      c.fillStyle='#2a5a9a';const land=[[.18,.34,.1,.16],[.24,.62,.05,.17],[.5,.3,.04,.1],[.52,.5,.06,.2],[.62,.34,.16,.18],[.82,.7,.05,.08],[.12,.22,.05,.06]];land.forEach(([x,y,rw,rh])=>{c.beginPath();c.ellipse(w*x,h*y,w*rw,h*rh,0,0,PI*2);c.fill()});
      const nodes=[[.22,.36],[.5,.3],[.74,.4],[.52,.64],[.26,.64],[.84,.7]];const kr=[.78,.36];c.lineWidth=3;nodes.forEach(([x,y],i)=>{const u=((st.t*.4+i*.17)%1);c.strokeStyle='rgba(255,220,120,.55)';c.beginPath();c.moveTo(w*kr[0],h*kr[1]);c.quadraticCurveTo(w*(x+kr[0])/2,h*(Math.min(y,kr[1])-.18),w*x,h*y);c.stroke();const px=(1-u)*(1-u)*w*kr[0]+2*(1-u)*u*w*(x+kr[0])/2+u*u*w*x,py=(1-u)*(1-u)*h*kr[1]+2*(1-u)*u*h*(Math.min(y,kr[1])-.18)+u*u*h*y;c.fillStyle='#fff';c.beginPath();c.arc(px,py,6,0,PI*2);c.fill();c.fillStyle='rgba(255,220,120,.9)';c.beginPath();c.arc(w*x,h*y,8+Math.sin(st.t*3+i)*3,0,PI*2);c.fill()});
      c.fillStyle='#e8403a';c.beginPath();c.arc(w*kr[0],h*kr[1],14,0,PI*2);c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(w*kr[0],h*kr[1],14+((st.t*20)%26),0,PI*2);c.stroke()},k.root,0,4.7,zb+.6);const mit=CPS[CPS.length-1];
    B(15.6,.3,.5,0xe8c25a,0,8.3,zb+.6,{ns:true});B(15.6,.3,.5,0xe8c25a,0,1.1,zb+.6,{ns:true});
    canvasPlane(16,1.3,1600,130,(c,w,h)=>{c.fillStyle='#8a1a2a';c.fillRect(0,0,w,h);c.strokeStyle='#e8c25a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ffe8a0';c.font="bold 62px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('외교부 장관 취임을 축하합니다',w/2,h/2+3)},k.root,0,9.5,zb+.7);
    /* 만국기: 양 벽에 줄지어 */
    const FC=[['#fff','#c83a3a'],['#2a4a9a','#f4e8a8'],['#c83a3a','#fff'],['#2a8a4a','#fff'],['#f4d83a','#2a4a9a'],['#14141a','#e8c25a'],['#e8403a','#f4f4f6'],['#3a6ae8','#fff']];
    for(let i=0;i<8;i++){k.flag(-11.4,-5+i*1.6,FC[i][0],FC[i][1],4.6);k.flag(11.4,-5+i*1.6,FC[(i+3)%8][0],FC[(i+3)%8][1],4.6)}
    /* 연단 + 태극기 + 꽃 장식 */
    B(7,.5,3.2,0x6a4a2a,0,.25,zb+3.6);B(2,1.5,1,0x3a2412,0,1.25,zb+3.6);B(2.2,.12,1.2,0xe8c25a,0,2.06,zb+3.6,{ns:true});k.flag(-3,zb+3.4,'#fff','#c83a3a',4.4);k.flag(3,zb+3.4,'#2a4a9a','#f4e8a8',4.4);
    for(const x of[-3.2,3.2]){B(.9,.9,.9,0x3a2412,x,.7,zb+5,{ns:true});for(let j=0;j<7;j++)G(.3,.3,.3,PAL[(j+(x>0?3:0))%8],x+Math.cos(j)*.35,1.4+(j%2)*.2,zb+5+Math.sin(j)*.35,k.root)}
    /* 샴페인 타워 */
    const ct=grp(k.root,0,0,2.6);const cb=Bx(ct);cb(2.6,.1,2.6,0xcfd8e4,0,.9,0);for(let r=0;r<4;r++){const n=4-r;for(let i=0;i<n;i++)for(let j=0;j<n;j++)G(.4,.5,.4,0xe8f4ff,(i-(n-1)/2)*.55,1.2+r*.5,(j-(n-1)/2)*.55,ct)}G(.12,.3,.12,0xffe08a,0,3.3,0,ct);B(2.2,.9,2.2,0x4a2e1c,0,.45,2.6,{ns:true});
    const sp=[];for(let i=0;i<14;i++)sp.push(G(.08,.08,.08,0xffffff,0,0,0,ct));
    /* 하객: 각국 대사(정장·전통 색상) + 악수 */
    const COLS=[0x2a2a3a,0x3a3a5a,0x8a2a2a,0x2a5a4a,0x5a3a6a,0xc8a02a];
    for(let i=0;i<7;i++){k.npc(-9+i*3,5.2+(i%2)*1.2,PI,i%3===0?'wave':'cheers',i%2===0,42+i*3,SUIT(COLS[i%6]))}
    for(let i=0;i<4;i++){k.npc(-7+i*4.6,1.6,PI*.9+(i%2)*.2,i%2?'idle':'wave',i%2===1,38+i*4,SUIT(COLS[(i+2)%6]))}
    k.npc(-2.8,-1.8,-PI*.2,'wave',true,62,SUIT(0x14223e));k.npc(2.8,-1.8,PI*.2,'cheers',false,48,{top:0xf4f4f6,bottom:0x2a2a3a,jacket:0xc82a4a,tie:null,skirt:true,ribbon:null,shoe:0x222,cap:null});
    const bl=[];for(let i=0;i<16;i++){const m=M(new THREE.SphereGeometry(.3,10,8),PAL[i%8],-9+i*1.2,8+(i%3)*.4,3);bl.push(m)}
    for(let i=0;i<3;i++)k.lamp(-6+i*6,8,0,0xffe8b0,.9,14);
    GCONF(k,{x:0,z:1,w:16,d:9,h:7.5,n:140,pal:[0xffd23f,0xe8403a,0xffffff,0x3a6ae8,0x6aff8a]});
    let nr=0;
    k.ticks.push((T)=>{st.t=T;if(T>=nr){mit.run();nr=T+.07}sp.forEach((s,i)=>{const u=(T*.7+i*.07)%1;s.position.set(Math.cos(i*2)*u*.9,3.1+u*1.4-u*u*1.1,Math.sin(i*2)*u*.9);s.visible=u<.9});bl.forEach((m,i)=>m.position.y=8+(i%3)*.4+Math.sin(T*1.4+i)*.15)});
    GFIN(k);
  })();

  /* ================= 🕶️ 정보기관 국장 취임 (비밀 상황실) ================= */
  (function(){
    const k=GK('spy_director_party',24,14,7.5,0x14182a,0x0e1424,0x0a0e18,'tile',{pos:[0,5,15.5],look:[0,3.4,-4]},{hemi:.42,sun:.08},0x04060c,{x:0,y:.6,z:-2,yaw:0});const{B,M,zb}=k;k.ticks=[];
    B(24,6.8,.4,0x0a1020,0,3.4,zb+.2,{ns:true});
    /* 비디오월: 세계 지도 + 점멸 노드 + 스캔 라인 */
    const st={t:0};canvasPlane(17,5,1190,350,(c,w,h)=>{c.fillStyle='#02060e';c.fillRect(0,0,w,h);c.strokeStyle='rgba(50,200,140,.18)';c.lineWidth=1;for(let x=0;x<w;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
      c.fillStyle='rgba(30,120,90,.55)';[[.2,.36,.1,.2],[.26,.66,.05,.18],[.5,.32,.05,.12],[.54,.54,.06,.22],[.66,.36,.16,.2],[.84,.7,.05,.08]].forEach(([x,y,rw,rh])=>{c.beginPath();c.ellipse(w*x,h*y,w*rw,h*rh,0,0,PI*2);c.fill()});
      for(let i=0;i<14;i++){const x=(i*173)%w,y=60+(i*97)%(h-120),on=Math.sin(st.t*3+i*1.7)>0;c.fillStyle=on?'#ff3a3a':'#3aff9a';c.beginPath();c.arc(x,y,on?8:5,0,PI*2);c.fill();if(on){c.strokeStyle='rgba(255,60,60,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,12+((st.t*30+i*5)%30),0,PI*2);c.stroke()}}
      const sx=((st.t*140)%w);const g=c.createLinearGradient(sx-60,0,sx,0);g.addColorStop(0,'rgba(60,255,160,0)');g.addColorStop(1,'rgba(60,255,160,.45)');c.fillStyle=g;c.fillRect(sx-60,0,60,h);
      c.fillStyle='rgba(2,6,14,.8)';c.fillRect(0,h-44,w,44);c.fillStyle='#6affc0';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('상황 정상 · 국내외 거점 전원 응답 · 보안등급 1',16,h-14)},k.root,0,4.4,zb+.6);const vit=CPS[CPS.length-1];
    B(17.6,5.6,.3,0x1a2030,0,4.4,zb+.45,{ns:true});
    canvasPlane(15,1.3,1500,130,(c,w,h)=>{c.fillStyle='#0a0a10';c.fillRect(0,0,w,h);c.strokeStyle='#c82a2a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#ff4a4a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('■ TOP SECRET',22,32);c.fillStyle='#fff';c.font="bold 58px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('정보기관 국장 취임을 축하합니다',w/2,h/2+6)},k.root,0,7.9,zb+.7);
    /* 지휘 데스크 3열: 모니터가 푸르게 빛남 */
    const mons=[];for(let r=0;r<3;r++){for(const s of[-1,1]){B(8,.12,1.4,0x2a3040,s*6.4,.95,2.2+r*2.6,{ns:true});for(let i=0;i<4;i++){const m=G(1.2,.9,.06,0x2a8aff,s*6.4-3+i*2,1.7,1.9+r*2.6,k.root);mons.push(m);B(1.3,1,.1,0x14141a,s*6.4-3+i*2,1.7,1.84+r*2.6,{ns:true})}}}
    /* 연단: 낮은 단상 + 배지 + 검은 케이크 */
    B(8,.6,4,0x1a2030,0,.3,zb+4);B(6,.6,3.4,0x242c40,0,.9,zb+4);B(5.8,.05,3.2,0xc82a2a,0,1.22,zb+4,{ns:true});
    const ck=grp(k.root,0,1.2,zb+4.4),kb=Bx(ck);kb(1.3,.5,1.3,0x14141a,0,.25,0);kb(.9,.4,.9,0x1a1a24,0,.7,0);G(.5,.5,.1,0xe8c25a,0,.75,.5,ck);const cn=[];for(let i=0;i<3;i++)cn.push(G(.06,.12,.06,0xffa83a,-.2+i*.2,1.05,0,ck));
    const bd=grp(k.root,1.4,2.7,zb+4.6),bdb=Bx(bd);bdb(.9,1.1,.12,0x14141a,0,0,0);bdb(.6,.7,.06,0xe8c25a,0,.05,.08,{ns:true});
    /* 요원들: 검은 정장 · 열 맞춰 박수 */
    for(let i=0;i<6;i++){k.npc(-9+i*3.6,6.2,PI,i%2?'cheers':'idle',i%2===0,32+i*3,BLK())}
    for(let i=0;i<4;i++){k.npc(-4.6+i*3.1,3.2,PI*.95,i%2?'idle':'cheers',i%2===1,34+i*2,BLK())}
    k.npc(-3.2,-1.6,-PI*.2,'wave',true,58,SUIT(0x14141a));k.npc(3.2,-1.6,PI*.2,'wave',false,46,SUIT(0x2a1a3a));
    /* 점멸 사이렌과 조명 */
    const sr=new THREE.PointLight(0xff2a2a,0,16);sr.position.set(-9,6,0);k.root.add(sr);const sr2=new THREE.PointLight(0x2a8aff,.9,20);sr2.position.set(9,6,0);k.root.add(sr2);k.lamp(0,7,-3,0x9ad0ff,1.2,20);
    const beams=[];for(const x of[-6,0,6]){const c=new THREE.Mesh(new THREE.ConeGeometry(1.6,7,16,1,true),new THREE.MeshBasicMaterial({color:0xcfe4ff,transparent:true,opacity:.1,depthWrite:false,side:THREE.DoubleSide}));c.position.set(x,3.6,-1);k.root.add(c);beams.push(c)}
    GCONF(k,{x:0,z:0,w:14,d:8,h:6.4,n:90,pal:[0xff3a3a,0xffffff,0x3a8aff,0xe8c25a]});
    let nr=0;
    k.ticks.push((T)=>{st.t=T;if(T>=nr){vit.run();nr=T+.07}mons.forEach((m,i)=>m.material.color.setHex((Math.sin(T*2+i)>.3)?0x6ac8ff:0x2a8aff));cn.forEach((c,i)=>c.scale.y=.8+Math.abs(Math.sin(T*9+i))*.5);sr.intensity=Math.sin(T*5)>.4?1.6:0;bd.rotation.y=Math.sin(T*1.2)*.25;beams.forEach((b,i)=>b.material.opacity=.07+.05*Math.sin(T*1.5+i))});
    GFIN(k);
  })();
  try{PLACE_N.law_chief_party='법원장 취임 축하';PLACE_N.diplo_minister_party='외교부 장관 취임 축하';PLACE_N.spy_director_party='정보기관 국장 취임 축하'}catch(e){}
})();
