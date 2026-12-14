/* ===== 정치인 장면 추가 4개 =====
 *  1단계 : 출근길 인사(지하철 출구 앞 거리 홍보)
 *  4단계 : 국회 본회의장 표결 (좌석 불빛이 찬성·반대로 채워지며 가결)
 *  5단계 : 대통령 취임식(광장 선서·의장대·예포·비둘기) / 대통령 집무실 첫 결재 */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x2a2a3a];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0xc83a3a});
  const DRESS=(c)=>GKOUT(c||0xe8608a,c||0xe8608a,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const cyl=(k,r1,r2,h,c,x,y,z,em,op)=>k.M(new THREE.CylinderGeometry(r1,r2,h,18),c,x,y,z,em,op);
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  function tgkDraw(c,w,h){c.fillStyle='#fff';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2,r=h*.25;c.save();c.translate(cx,cy);c.rotate(-.55);c.fillStyle='#cd2e3a';c.beginPath();c.arc(0,0,r,PI,0);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(0,0,r,0,PI);c.fill();c.fillStyle='#cd2e3a';c.beginPath();c.arc(-r/2,0,r/2,0,PI);c.fill();c.fillStyle='#0047a0';c.beginPath();c.arc(r/2,0,r/2,PI,0);c.fill();c.restore();
    const dx=w*.36,dy=h*.34,L=h*.2,t=h*.034,gap=h*.062;const tri=(pat,x,y,sx,sy)=>{const th=Math.atan2(sy*dy,sx*dx);c.save();c.translate(x,y);c.rotate(th+PI/2);c.fillStyle='#111';for(let i=0;i<3;i++){const yy=(i-1)*gap;if(pat[i])c.fillRect(-L/2,yy-t/2,L,t);else{c.fillRect(-L/2,yy-t/2,L*.45,t);c.fillRect(L*.05,yy-t/2,L*.45,t)}}c.restore()};
    tri([1,1,1],cx-dx,cy-dy,1,1);tri([0,1,0],cx+dx,cy-dy,-1,1);tri([1,0,1],cx-dx,cy+dy,1,-1);tri([0,0,0],cx+dx,cy+dy,-1,-1)}
  const tgk=(k,x,y,z,w,h,amp)=>{const m=canvasPlane(w,h,Math.round(w*100),Math.round(h*100),tgkDraw,k.root,x,y,z);m.geometry.dispose();m.geometry=new THREE.PlaneGeometry(w,h,14,3);m.material.side=THREE.DoubleSide;const pos=m.geometry.attributes.position,n=pos.count,x0=[];for(let i=0;i<n;i++)x0.push(pos.getX(i));k.ticks.push(T=>{for(let i=0;i<n;i++){const u=(x0[i]+w/2)/w;pos.setZ(i,Math.sin(T*3.4+x0[i]*2.2)*(amp||.14)*u)}pos.needsUpdate=true});return m};

  /* ================= 🚇 1단계: 출근길 인사 ================= */
  (function(){
    const k=init(GK('pol_street',34,18,9,0x4a4a52,0xbfd8f0,0x6a7a8a,'asphalt',{pos:[14,7,15],look:[0,1.4,-2]},{hemi:1,sun:.9},0xbfd8f0,{x:-1,y:0,z:-2.6,yaw:.3}));const{B,M,zb}=k;
    B(34,.2,6,0xb8b4a8,0,.1,-5.2);for(let i=0;i<12;i++)B(1.4,.04,.2,0xf4f4f0,-15+i*2.8,.04,5.4,{ns:true});
    B(7,3.4,3.6,0x8a8a94,-9,1.7,-7.4);B(2.8,2.6,.2,0x15151c,-9,1.4,-5.55);for(let i=0;i<4;i++)B(2.8,.14,.5,0x6a6a72,-9,.2+i*.02,-5.2+i*.1,{ns:true});
    k.sign('○○역 3번 출구',-9,3.8,-5.58,5,.8,'#fff','#2a8a4a',30);
    B(.14,5.2,.14,0x6a4a2a,-13,2.6,-3.8,{ns:true});B(.14,5.2,.14,0x6a4a2a,13,2.6,-3.8,{ns:true});
    canvasPlane(26,1.2,1560,72,(c,w,h)=>{c.fillStyle='#2a4a9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 46px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('출근길 인사 · 민생을 먼저 챙기겠습니다 · ○○당',w/2,h/2+2)},k.root,0,4.9,-3.8);
    for(let i=0;i<5;i++){const x=-4.5+i*2.4;k.npc(x,-3.0,0,'wave',i%2===0,26+i*3,GKOUT(0xf4f4f6,0x2a3a5a,{jacket:0x2a4a9a,tie:0xf4d83a}));B(.05,1.3,.05,0x8a6a3a,x+.5,1.7,-3.0,{ns:true});canvasPlane(1.1,.7,110,70,(c,w,h)=>{c.fillStyle=i%2?'#e8403a':'#2a4a9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 24px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(['기호 2번','○○○','민생','경제','일자리'][i],w/2,h/2)},k.root,x+.5,2.6,-3.0)}
    for(let i=0;i<6;i++){const d=i%2?1:-1,y0=-1.6-(i%3)*.4;k.walk(d>0?[[-15,y0],[15,y0],[15,y0+.3],[-15,y0+.3]]:[[15,y0],[-15,y0],[-15,y0+.3],[15,y0+.3]],.7+i*.08,i*9,i%2===0,24+i*5,i%2?DRESS(PAL[i%8]):GKOUT(PAL[(i+2)%8],0x3a3a4a,{jacket:PAL[(i+2)%8]}))}
    const van=grp(k,0,0,4);const vb=Bx(van);vb(4.4,2.2,2,0xf4f4f6,0,1.5,0,{ns:true});vb(1.5,1.4,1.9,0x2a4a9a,-2.4,1.0,0,{ns:true});vb(.6,.6,.25,0x15151c,-1.4,.3,1,{ns:true});vb(.6,.6,.25,0x15151c,1.4,.3,1,{ns:true});vb(.1,.3,.5,0x15151c,1.2,2.8,0,{ns:true});vb(.4,.3,.4,0x8a8a94,1.8,2.9,0,{ns:true});
    canvasPlane(3.6,1.6,360,160,(c,w,h)=>{c.fillStyle='#2a4a9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('기호 2번',w/2,60);c.fillText('○○○',w/2,115)},van,.1,1.5,1.02);
    treeIn(k.root,-14,-6,1.2);treeIn(k.root,14,-6.5,1.3);treeIn(k.root,3,-8,1.1);
    k.lamp(0,7,0,0xfff8e8,.8,36);
    k.ticks.push((T)=>{van.position.x=((T*2.2+10)%52)-26});
    GFIN(k);
  })();

  /* ================= 🏛️ 4단계: 국회 본회의장 표결 ================= */
  (function(){
    const k=init(GK('pol_assembly',40,26,12,0x3a3a50,0xe8e0d0,0x5a4a3a,'carpet',{pos:[4,13,24],look:[0,1.6,-6]},{hemi:.95,sun:.4},0xdfd8c8,{x:7,y:0,z:8,yaw:PI}));const{B,M,zb}=k;
    B(20,10,.4,0x8a6a4a,0,5,zb+.2);B(11,1.6,3.4,0x6a4a2a,0,.8,-9);B(9,.3,.3,0x4a2e18,0,1.75,-7.4,{ns:true});
    canvasPlane(7,1,700,100,(c,w,h)=>{c.fillStyle='#14234a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 50px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('대한민국 국회 본회의',w/2,h/2+2)},k.root,0,10,zb+.45);
    B(13,4.6,.3,0x0a0a14,0,6.8,zb+.5);const lights=[];for(let r=0;r<8;r++)for(let c=0;c<24;c++)lights.push(G(.38,.3,.04,0x3a3a44,-5.75+c*.5,8.6-r*.42,zb+.68,k.root));
    const res=k.sign('가 결',0,5.0,zb+.68,3.4,.5,'#fff','#2a8a3a',26);const tally=k.sign('재석 192 · 찬성 130 · 반대 62',0,4.5,zb+.68,8,.34,'#ffe27a','#0a0a14',20);
    addNpc(k.o,0,-9.2,0,{job:'정치인',pose:'wave',age:62,male:true,outfit:GKOUT(0xf4f4f6,0x14141a,{jacket:0x14141a,tie:0x2a4a9a}),y:1.6});
    k.npc(-3.6,-9.2,0,'idle',false,50,DRESS(0x3a3a4a));k.npc(3.6,-9.2,0,'idle',true,48,SUIT(0x2a2a3a));
    const gav=grp(k,1.4,2.0,-8.4);const gb=Bx(gav);gb(.5,.16,.16,0x6a4a2a,0,0,0,{ns:true});gb(.1,.5,.1,0x4a2e18,.35,-.1,0,{ns:true});B(.6,.12,.6,0x4a2e18,1.4,1.82,-8.4,{ns:true});
    GCROWD(k,{x0:-15,x1:15,z0:-5,rows:7,gx:1.1,gz:1.5,y:0,rise:.35,pal:[0x3a4a8a,0x8a8a9a,0x8a2a2a,0x2a5a8a,0xc8c8d0,0x4a4a5a,0x3a6a4a,0xe8e0d0]});
    for(let r=0;r<7;r++)B(31,.14,.5,0x5a3a22,0,.9+r*.35,-4.6+r*1.5,{ns:true});
    B(3,.05,20,0x8a1a2a,0,.04,6,{ns:true});
    for(const x of[-9,9])k.flag(x,-8,'#fff','#c83a3a',6);
    k.lamp(0,10,0,0xfff0d8,1.1,44);
    const ord=[];for(let i=0;i<lights.length;i++)ord.push([i,(i*7919)%lights.length]);ord.sort((a,b)=>a[1]-b[1]);
    k.ticks.push((T)=>{const f=Math.min(1,(T%16)/10),n=Math.floor(f*192);lights.forEach((l,i)=>{const rk=ord[i][1];l.material.color.setHex(rk>=192?0x3a3a44:(rk<n?(rk%3?0x3aff6a:0xff3a3a):0x3a3a44))});const done=f>=1;res.visible=done;tally.visible=done;gav.rotation.z=done?Math.sin(T*18)*.5:0;gav.position.y=2.0+(done&&Math.sin(T*18)>0?.1:0)});
    GFIN(k);
  })();

  /* ================= 🎖️ 5단계: 대통령 취임식 (광장 선서) ================= */
  (function(){
    const k=init(GK('pol_inauguration',46,28,18,0x9a968a,0xa8d0f0,0x6a7a8a,'concrete',{pos:[19,9.5,21],look:[0,3.6,-5]},{hemi:.8,sun:.7},0xa8d0f0,{x:5,y:.8,z:-3,yaw:0}));const{B,M,zb}=k;
    B(32,6,6,0xb8a888,0,3,-12);for(let i=0;i<11;i++)cyl(k,.55,.55,6,0xe8dcc4,-13.5+i*2.7,3,-8.8);B(32,1.6,6.6,0x9a8a6a,0,6.8,-12);B(20,1.4,6,0xa8987a,0,8.3,-12);
    const dome=k.M(new THREE.SphereGeometry(5,28,14,0,PI*2,0,PI/2),0x5a8aa8,0,9,-12);const dm=dome;B(.3,3,.3,0xcfcfd8,0,15.8,-12,{ns:true});
    for(let i=0;i<9;i++)B(30-i*.4,.24,2.2,0xd8d0c4,0,.12+i*.0,-6.4+i*.15-.0,{ns:true});
    k.sign('국 회 의 사 당',0,7,-8.6,10,.9,'#fff','#2a2a3a',34);
    B(18,.9,7,0x6a1a2a,0,.45,-2);B(18.2,.14,7.2,0xd8b84a,0,.95,-2,{ns:true});B(1.7,1,1,0x5a3a22,0,1.45,-3.4);k.sign('宣誓',0,1.45,-2.88,1.2,.6,'#ffe27a','#5a3a22',24);
    k.npc(0,-4.2,0,'wave',true,58,GKOUT(0xf4f4f6,0x14142a,{jacket:0x14142a,tie:0x2a4a9a}),.97);addNpc(k.o,-2.6,-3.6,.4,{job:'정치인',pose:'idle',age:64,male:true,outfit:GKOUT(0x14141a,0x14141a,{jacket:0x14141a}),y:.9});addNpc(k.o,2.8,-3.6,-.3,{pose:'clap',age:56,male:false,outfit:DRESS(0xe8608a),y:.9});
    tgk(k,-6,5.6,-6.6,3.6,2.4);tgk(k,6,5.6,-6.6,3.6,2.4);B(.14,6,.14,0xd8d8e0,-7.9,3.3,-6.6,{ns:true});B(.14,6,.14,0xd8d8e0,4.1,3.3,-6.6,{ns:true});
    B(.14,6,.14,0xd8d8e0,-7.9,3.3,-6.6,{ns:true});
    B(4,.06,24,0x8a1a2a,0,.04,10,{ns:true});
    const G0=(x,z,rot)=>{const b=Bx(k.root);};
    const FM=(x0,z0,cols,rows,gx,gz)=>PFORM(k,x0,z0,cols,rows,gx,gz,0xf4f4f6,0xf4f4f6,0xd8b84a);
    FM(-5.4,3,2,9,1.2,1.5);FM(4.2,3,2,9,1.2,1.5);
    for(let i=0;i<4;i++){k.npc(-3,4+i*1.6,PI,'idle',true,28,GKOUT(0xe8e8ee,0xd8b84a,{jacket:0xd8b84a,cap:0xd8b84a}))}
    GCROWD(k,{x0:-20,x1:20,z0:16,rows:3,gx:1,gz:1.5,y:0,rise:0,pal:[0x2a4a9a,0xf4f4f6,0xe8403a,0x3a6ae8,0xf4d83a,0x2a2a3a,0xe8608a]});
    for(const s of[-1,1]){B(.14,7,.14,0x4a4a52,s*19,3.5,2,{ns:true});B(6,3.4,.3,0x0a0a14,s*19,6.4,2.15,{ns:true});canvasPlane(5.7,3.1,570,310,(c,w,h)=>{c.fillStyle='#14335a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.font="bold 52px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('제 ○○대',w/2,90);c.fillText('대통령 취임식',w/2,170);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.fillText('LIVE',w/2,250)},k.root,s*19,6.4,2.34)}
    const cn=[];for(let i=0;i<3;i++){const x=15+i*1.6;B(1.8,.5,.6,0x3a3a42,x,.7,8-i*.2,{ns:true});B(.5,.5,.5,0x2a2a32,x-.5,.5,8-i*.2,{ns:true});B(.4,.4,.4,0x2a2a32,x+.6,.5,8-i*.2,{ns:true})}
    const puffs=[];for(let i=0;i<3;i++)for(let j=0;j<6;j++){const g=G(.9,.9,.9,0xf0f0f4,13+i*1.6,1,8-i*.2,k.root);g.visible=false;puffs.push([g,i,j])}
    const fl=[0,1,2].map(i=>G(.5,.5,.5,0xffe27a,13+i*1.6,1,8-i*.2,k.root));
    const doves=[];for(let i=0;i<12;i++){const g=grp(k,0,8,0);const b=Bx(g);b(.36,.1,.2,0xffffff,0,0,0,{ns:true});const w1=b(.5,.04,.2,0xf8f8fc,0,.03,.15,{ns:true}),w2=b(.5,.04,.2,0xf8f8fc,0,.03,-.15,{ns:true});doves.push([g,w1,w2,i])}
    for(let i=0;i<5;i++)k.flag(-16+i*8,6,['#fff','#2a4a9a','#c83a3a','#1a3a8a','#fff'][i],['#c83a3a','#f4e8a8','#fff','#d8b84a','#2a4a9a'][i],6);
    GCONF(k,{x:0,z:6,w:26,d:20,h:15,n:200,pal:[0x2a4a9a,0xffd23f,0xffffff,0xe8403a]});k.lamp(0,12,0,0xfff8e8,.9,50);
    k.ticks.push((T)=>{const ph=(T%6);fl.forEach((f,i)=>f.visible=ph>i*.45&&ph<i*.45+.12);puffs.forEach(([g,i,j])=>{const u=(ph-i*.45)/2.4;if(u<0||u>1){g.visible=false;return}g.visible=true;g.position.set(13+i*1.6-u*3,1+u*2.4+j*.12,8-i*.2+Math.sin(j+i)*.5);g.scale.setScalar(.6+u*2.2);});doves.forEach(([g,w1,w2,i])=>{const u=((T*.07+i/12)%1);g.position.set(-22+u*44,7+Math.sin(u*PI*3+i)*1.6+Math.sin(i)*1.5,-4+Math.cos(i*2)*8);g.rotation.y=PI/2;w1.rotation.x=Math.sin(T*14+i)*.7;w2.rotation.x=-Math.sin(T*14+i)*.7})});
    GFIN(k);
  })();

  /* ================= 🖋️ 5단계: 대통령 집무실 첫 결재 ================= */
  (function(){
    const k=init(GK('pol_office',28,18,8,0x6a4a2a,0xf4ecdc,0x8a6a3a,'wood',{pos:[13,7.5,15.5],look:[0,2,-4]},{hemi:.95,sun:.55},0xe8e0d0,{x:4,y:0,z:-1,yaw:-.3}));const{B,M,zb}=k;
    for(const x of[-8,0,8]){B(4.4,5.4,.1,0xf8f4e8,x,3.4,zb+.2);B(4,5,.08,0xa8d8f8,x,3.4,zb+.26,{ns:true});B(4,1.6,.08,0x5aa84a,x,1.6,zb+.3,{ns:true});B(.1,5,.1,0xf8f4e8,x,3.4,zb+.32,{ns:true})}
    const jets=[];for(let i=0;i<3;i++)jets.push(G(.16,1,.16,0xdff0ff,-1+i*1,2.2,zb+.36,k.root));B(2.6,.3,.2,0xcfd8e0,0,1.5,zb+.34,{ns:true});
    B(5.6,.18,2.6,0x4a2e18,0,1.15,-4.4);for(const dx of[-2.5,2.5])B(.3,1.1,2.4,0x3a2412,dx,.55,-4.4);k.sign('PRESIDENT',0,.7,-3.08,2.4,.4,'#ffe27a','#3a2412',20);
    k.chair(0,-5.8,0x14102a);k.npc(0,-5.8,0,'typing',true,56,GKOUT(0xf4f4f6,0x14142a,{jacket:0x14142a,tie:0x2a4a9a}));
    for(let i=0;i<4;i++)B(.7,.06+i*.03,.5,0xf8f8f0,-1.6+(i%2)*.2,1.27+i*.04,-4.5);const stack=B(.8,.3,.55,0xf8f8f0,1.6,1.35,-4.4,{ns:true});
    const stamp=grp(k,-1.2,2.2,-4.2);const sb=Bx(stamp);sb(.5,.12,.5,0x8a1a2a,0,0,0,{ns:true});sb(.12,.5,.12,0x4a2e18,0,.3,0,{ns:true});
    const ph=G(.3,.12,.2,0x15151c,2.2,1.28,-4.8,k.root);const ring=G(.1,.1,.1,0x3aff6a,2.2,1.38,-4.8,k.root);
    k.flag(-3.6,-8.1,'#fff','#c83a3a',5);canvasPlane(1.7,1.1,170,110,(c,w,h)=>{c.fillStyle='#14234a';c.fillRect(0,0,w,h);c.fillStyle='#ffe27a';c.beginPath();c.arc(w/2,h/2,34,0,PI*2);c.fill();c.fillStyle='#14234a';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('鳳',w/2,h/2+9)},k.root,3.6,3.7,-8.1);B(.07,5,.07,0xd8d8e0,3.2,2.5,-8.1,{ns:true});
    const rug=cyl(k,3.6,3.6,.04,0x8a1a2a,0,.05,-.4);cyl(k,3.1,3.1,.05,0xd8b84a,0,.055,-.4);cyl(k,2.9,2.9,.06,0x8a1a2a,0,.06,-.4);
    k.shelf(-11,-8.3,5,3.4,4);k.shelf(11,-8.3,5,3.4,4);
    k.walk([[11,2],[2.4,-1.2],[2.3,-1.4],[11,2]],.7,0,false,31,DRESS(0x3a6ae8));k.walk([[11,3.4],[1.2,-.6],[1.1,-.8],[11,3.4]],.6,6,true,34,SUIT(0x2a2a3a,0xd8b84a));
    for(let i=0;i<4;i++)k.npc(8.6+(i%2)*.6,-2+i*1.3,-PI/2,'wave',i%2===0,28+i*3,i%2?DRESS(PAL[(i+3)%8]):SUIT(0x2a2a3a,PAL[i%8]));
    k.sign('09:00 · 첫 출근 · 첫 결재',0,7.2,zb+.4,8,.8,'#ffe27a','#14234a',30);
    for(let i=0;i<5;i++)G(.3,.4,.3,0xffe8b0,-3+i*1.5,6.6,-2,k.root);k.lamp(0,6.4,-2,0xffe8c0,1.1,26);
    k.ticks.push((T)=>{const c=(T%2.4)/2.4;stamp.position.set(-1.2+Math.sin(T*.8)*.2,c<.5?2.2-c*2.2:1.4+(c-.5)*1.6,-4.2);stack.position.y=1.35+Math.floor(T/2.4)%3*.03;ring.visible=Math.sin(T*8)>0;jets.forEach((j,i)=>{const h=.7+Math.abs(Math.sin(T*2.4+i*1.4))*.9;j.scale.y=h;j.position.y=1.6+h/2})});
    GFIN(k);
  })();
})();
