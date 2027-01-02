/* ===== 새 방 1: 사무·법·언론 12곳 =====
 * server_room 서버실 · meeting_room 회의실 · home_study 서재 · lounge 휴게실 · corridor 복도 · lobby 로비
 * interview_room 조사실 · seminar_hall 세미나홀 · press_room 기자실 · tv_control 주조정실 · archive_room 기록보관소 · banquet_hall 연회장 */
const rmSP=(D)=>({stand:{x:0,y:0,z:D*.1,yaw:.6},sit:{x:0,y:0,z:D*.1,yaw:.6}});
  const rmCAM=(W,D,H)=>({pos:[W*.62,H*1.3,D*.72],look:[0,1.3,-D*.06]});
  function rmR(key,W,D,H,fl,wl,tr,fk,env,bg){const r=homeScene(key,W,D,H,fl,wl,tr,fk,null,rmSP(D),rmCAM(W,D,H),env||{hemi:.8,sun:.4},bg||0xe8e0d0);const L=new THREE.PointLight(0xfff0d8,.8,32);L.position.set(0,H-.5,0);r.root.add(L);r.B.root=r.root;return r}
  const rmDesk=(B,x,z,c,mon)=>{B(2.2,.1,1,c||0x8a6a45,x,.96,z);B(2.26,.04,1.06,0x5a4028,x,.9,z,{ns:true});   // 상판
    B(.56,.86,.86,0x6a4a2e,x+.76,.45,z-.02);for(let i=0;i<3;i++){B(.48,.22,.04,c||0x8a6a45,x+.76,.2+i*.27,z+.43,{ns:true});B(.14,.035,.04,0xd8c890,x+.76,.2+i*.27,z+.47,{ns:true})}   // 서랍
    for(const dz of[-.4,.4])B(.08,.9,.08,0x4a3424,x-.98,.45,z+dz,{ns:true});B(1.3,.34,.04,0x6a4a2e,x-.3,.68,z-.42,{ns:true});
    if(mon!==false){B(.86,.54,.05,0x15151a,x-.1,1.42,z-.26,{ns:true});glow(.76,.44,.02,0x7bdcff,x-.1,1.42,z-.22,B.root);B(.08,.16,.06,0x2a2a32,x-.1,1.1,z-.27,{ns:true});B(.34,.03,.24,0x2a2a32,x-.1,1.03,z-.24,{ns:true});
      B(.7,.035,.24,0x2e2e38,x-.14,1.03,z+.18,{ns:true});B(.1,.04,.15,0x2e2e38,x+.36,1.03,z+.2,{ns:true});B(.13,.17,.13,0xd85a4a,x+.72,1.1,z+.1,{ns:true})}};
  const rmShelf=(B,x,z,w,h,rows,ry)=>{const wood=0x5a4028,side=0x6a4c30,gap=h/rows;B(w,h,.08,0x3e2c1a,x,h/2,z-.2);for(const s of[-1,1])B(.1,h,.5,side,x+s*w/2,h/2,z);B(w+.18,.1,.56,side,x,h+.02,z);
    for(let r=0;r<rows;r++){const y=.14+r*gap;B(w,.07,.46,wood,x,y,z,{ns:true});
      for(let i=0;i<Math.floor((w-.12)/.2);i++){if((i*7+r*5)%11===3)continue;const bh=Math.min(.6,gap-.14)*(.78+((i*5+r*3)%4)*.075);B(.165,bh,.32,[0xcc4a4a,0x4a7acc,0x4acc8a,0xccb64a,0x9a5acc,0xdd8a3a][(i+r)%6],x-w/2+.16+i*.2,y+.035+bh/2,z+.05,{ns:true})}}};
  const rmTable=(B,x,z,w,d,c)=>{B(w,.1,d,c||0x7a5232,x,.96,z);B(w-.24,.09,d-.24,0x5a3a24,x,.87,z,{ns:true});for(const dx of[-w/2+.15,w/2-.15])for(const dz of[-d/2+.15,d/2-.15]){B(.1,.9,.1,0x4a3020,x+dx,.45,z+dz,{ns:true});B(.13,.06,.13,0x2a1c12,x+dx,.03,z+dz,{ns:true})}};
  const rmWin=(B,x,y,z,w,h,c)=>{B(w,h,.2,0xffffff,x,y,z);B(w-.4,h-.4,.1,c||0x9fd3f2,x,y,z+.06,{ns:true})};
  /* 🖥️ 서버실 */
  (function(){const {root,B}=rmR('server_room',14,11,4.2,0x2a2e38,0x2a3040,0x1a1e28,'concrete',{hemi:.55,sun:.2},0x0e1220);B.root=root;const ms=[];
    for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=-4.6+i*1.3,z=-4.2+r*2.2;B(1.1,2.7,.9,0x20242e,x,1.35,z);B(1.0,2.5,.04,0x15181f,x,1.35,z+.47,{ns:true});for(let k=0;k<5;k++)ms.push(glow(.12,.08,.04,[0x4aff8a,0x4ab8ff,0xffd23f][(i+k+r)%3],x-.3+(k%3)*.3,.6+Math.floor(k/3)*.9+k*.2,z+.5,root))}
    B(14,.1,.4,0x555a66,0,3.6,-1.5,{ns:true});B(14,.1,.4,0x555a66,0,3.6,1.2,{ns:true});rmDesk(B,4.4,3,0x3a3e48);glow(5,.05,.05,0x4ab8ff,0,4,-5,root);
    const l=new THREE.PointLight(0x4a9aff,1.1,18);l.position.set(0,3,0);root.add(l);const o=SCENES.server_room;o.tick=T=>ms.forEach((m,i)=>m.visible=Math.sin(T*4+i*1.7)>-.4)})();
  /* 🏢 회의실 */
  (function(){const {root,B}=rmR('meeting_room',15,11,4,0xb8a888,0xe8e4dc,0xcfc6aa,'carpet');rmTable(B,0,-1.2,8,2.6,0x5a3e28);
    for(let i=0;i<5;i++){chair(root,-3.2+i*1.6,-3,0x3a3e48,0x3a3e48).rotation.y=Math.PI;/* 탁자 뒤쪽 의자는 탁자를 보게 */}for(let i=0;i<5;i++){const c=new THREE.Group();chair(root,-3.2+i*1.6,.6,0x3a3e48,0x3a3e48)}
    canvasPlane(5,2.6,500,260,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a5aaa';for(let i=0;i<6;i++)c.fillRect(40+i*72,h-30-(40+i*24),46,40+i*24);c.fillStyle='#333';c.font='bold 26px sans-serif';c.fillText('Q3 REVIEW',30,40)},root,0,2.5,-5.3);
    rmWin(B,-7.45,2.4,-2,.2,2.2,0x9fd3f2);B(.1,.1,1,0x333,-7,.9,3);B(1.4,.8,.2,0xdddddd,5.5,1.4,-5.3,{ns:true})})();
  /* 📚 서재 */
  (function(){const {root,B}=rmR('home_study',11,9,3.8,0x6a4a2e,0x7a6a52,0x4a3220,'wood',{hemi:.55,sun:.25},0x2a2018);rmShelf(B,-2,-4.2,3.4,3,4);rmShelf(B,2.2,-4.2,3.4,3,4);rmDesk(B,0,-1.2,0x5a3a22,false);B(.9,.04,.6,0xf4f0e8,-.4,1.03,-1.2,{ns:true});B(.1,.5,.1,0x333,.7,1.3,-1.3,{ns:true});glow(.5,.2,.5,0xffe8b0,.7,1.65,-1.3,root);
    sofaPair(B,1.4,.7,1.4,0x7a2a2a,3.2,.35,1.6,1,.3,1,2.2);B(3.2,.04,2.2,0x8a3a3a,-.4,.03,.6,{ns:true});rmWin(B,-5.45,2.3,0,.2,1.8,0x1a2a4a);const l=new THREE.PointLight(0xffd890,1.1,14);l.position.set(.7,1.9,-1.2);root.add(l)})();
  /* ☕ 휴게실 */
  (function(){const {root,B}=rmR('lounge',13,10,3.8,0xc8b090,0xf0e6d2,0xd8cfae,'wood');sofaPair(B,3.6,.7,1.2,0x6a8aa8,-2,.35,1.6,.9,.3,.9,2.2);B(1.6,.5,1.2,0xe8d8b0,-2,.25,-.1);B(2,.8,.3,0x4a5a7a,1.6,.4,1.2,{ns:true});
    for(let i=0;i<3;i++){B(1,2.1,.9,[0xcc3a3a,0x3a8ae8,0xffd23f][i],4+(i-1)*1.1,1.05,-4.4);glow(.7,1.2,.04,0xfff8e0,4+(i-1)*1.1,1.2,-3.92,root);cabFace(B,1,2.1,.9,[0xcc3a3a,0x3a8ae8,0xffd23f][i],4+(i-1)*1.1,1.05,-4.4,'vend')}
    B(2.6,.9,.8,0x8a6a45,-4.5,.45,-4.4);B(.5,.5,.4,0x333,-4,1.2,-4.4,{ns:true});for(const x of[-5.6,5.6])B(.9,1.2,.9,0xb06a3a,x,.6,2.8),B(1,1.3,1,0x3f9a4a,x,1.7,2.8);B(2.4,1.3,.1,0x15151c,2,2.2,-4.9,{ns:true});glow(2.2,1.1,.04,0x3a7aff,2,2.2,-4.84,root)})();
  /* 🚪 복도 */
  (function(){const {root,B}=rmR('corridor',20,7,3.8,0xc0b8a8,0xeee8dc,0xd8cfae,'tile');for(let i=0;i<5;i++){B(.15,2.4,1.2,[0x7a5232,0x6a8aa8,0x7a5232,0x8a6a4a,0x5a7a6a][i],-8+i*3.8,1.2,-3.4,{ns:true});B(.5,.2,.04,0xffffff,-8+i*3.8,2.7,-3.3,{ns:true});}
    for(let i=0;i<3;i++){B(1.8,.12,.6,0x5a4028,-6+i*6,.5,2.4);B(.1,.5,.5,0x333,-6.7+i*6,.25,2.4,{ns:true});B(.1,.5,.5,0x333,-5.3+i*6,.25,2.4,{ns:true})}
    for(let i=0;i<6;i++)glow(1.4,.06,.5,0xfff8e0,-9+i*3.6,3.7,0,root);for(let i=0;i<4;i++)B(.04,.8,.6,0x6a8aa8,-9.9,1.9,-2+i*1.5,{ns:true})})();
  /* 🏛️ 로비 */
  (function(){const {root,B}=rmR('lobby',16,12,5,0xd8d0c0,0xf2eee6,0xcfc6aa,'stone');B(5,1.1,1.2,0x3a3e48,0,.55,-3.6);B(5.1,.1,1.3,0xd8c080,0,1.15,-3.6,{ns:true});canvasPlane(4,1.1,400,110,(c,w,h)=>{c.fillStyle='#14234a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 54px sans-serif';c.textAlign='center';c.fillText('WELCOME',w/2,72)},root,0,3.4,-5.9);
    for(const x of[-5,5]){sofaPair(B,3,.7,1.2,0x6a8aa8,x,.35,1.4,.9,.3,.9,2);B(.9,1,.9,0xb06a3a,x,.5,-1.2);B(1.1,1.5,1.1,0x3f9a4a,x,1.7,-1.2)}for(let i=0;i<4;i++)B(.5,4.6,.5,0xe8e0d0,-6+i*4,2.3,-5.7);rmWin(B,-7.9,2.4,0,.2,3,0x9fd3f2)})();
  /* 🕶️ 조사실 */
  (function(){const {root,B}=rmR('interview_room',8,7,3.2,0x4a4e58,0x5a5e68,0x3a3e48,'concrete',{hemi:.4,sun:.15},0x14161c);rmTable(B,0,-.6,3,1.4,0x7a7e88);chair(root,-.9,-1.9,0x3a3e48,0x3a3e48);chair(root,.9,.7,0x3a3e48,0x3a3e48);B(3.4,2,.1,0x1a1e28,-1.2,1.6,-3.4,{ns:true});glow(3.2,1.8,.04,0x2a3040,-1.2,1.6,-3.34,root);B(.5,.2,.3,0x15151a,-1,1.1,-.6,{ns:true});
    const l=new THREE.PointLight(0xffe8c0,1.6,10);l.position.set(0,2.6,-.4);root.add(l);glow(1.1,.12,.5,0xfff8e0,0,3.1,-.4,root)})();
  /* 🎓 세미나홀 */
  (function(){const {root,B}=rmR('seminar_hall',18,13,5,0x5a4a38,0x8a7a68,0x4a3a28,'carpet');B(8,.5,3,0x3a2e22,0,.25,-4.4);B(1.4,1.3,.8,0x5a3a22,-1.6,1.1,-4.2);canvasPlane(7,3.4,490,238,(c,w,h)=>{c.fillStyle='#10223c';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font='bold 44px sans-serif';c.textAlign='center';c.fillText('SEMINAR 2026',w/2,80);c.fillStyle='#7bdcff';c.fillRect(70,120,350,8);c.fillRect(70,150,250,8)},root,0,3.4,-6.2);
    for(let r=0;r<4;r++)for(let i=0;i<7;i++){B(.7,.5,.52,0x3a4a6a,-5.4+i*1.8,.25,.89+r*1.7,{ns:true});B(.7,.5,.13,0x3a4a6a,-5.4+i*1.8,.75,1.12+r*1.7,{ns:true})}
    Object.assign(SCENES.seminar_hall.spots.sit,{z:.85,yaw:Math.PI,h:.5})})();   // 주인공도 가운데 의자에 앉는다
  /* 📰 기자실 */
  (function(){const {root,B}=rmR('press_room',15,11,3.8,0x8a8e98,0xc8ccd4,0x6a6e78,'carpet');for(let r=0;r<2;r++)for(let i=0;i<4;i++){rmDesk(B,-5+i*3,-3.4+r*3.4,0x9a9aa8);chair(root,-5+i*3,-2.6+r*3.4,0x3a3e48,0x3a3e48)}
    for(let i=0;i<3;i++){B(2.2,1.4,.12,0x15151c,-3+i*3,3,-5.4,{ns:true});glow(2,1.2,.04,[0x3a7aff,0x7a3aff,0xff3a3a][i],-3+i*3,3,-5.34,root)}B(.12,2.4,3,0xeeeeee,-7.3,1.4,0,{ns:true});B(3,.14,.4,0xb01a1a,0,2.1,-5.35,{ns:true})})();
  /* 🎛️ 주조정실 */
  (function(){const {root,B}=rmR('tv_control',14,10,3.6,0x1e2028,0x2a2e38,0x15171c,'carpet',{hemi:.45,sun:.15},0x0a0c12);const ms=[];for(let r=0;r<3;r++)for(let i=0;i<6;i++){B(1.5,.9,.1,0x15151a,-4.2+i*1.7,1.8+r*1.0,-4.6,{ns:true});ms.push(glow(1.3,.7,.04,[0x4a7aff,0xff4a4a,0x4aff8a,0xffd23f,0x7a4aff,0x4ab8ff][(i+r)%6],-4.2+i*1.7,1.8+r*1.0,-4.54,root))}
    B(7,.3,1.6,0x2a2e38,0,.95,-1.6);for(let i=0;i<14;i++)B(.14,.06,.5,[0x4aff8a,0xffd23f,0xff4a4a][i%3],-3+i*.46,1.15,-1.6,{ns:true});chair(root,-1,-.4,0x15151a,0x15151a);chair(root,1.4,-.4,0x15151a,0x15151a);
    const l=new THREE.PointLight(0x6a8aff,1,16);l.position.set(0,2.6,-2);root.add(l);SCENES.tv_control.tick=T=>ms.forEach((m,i)=>setC(m,[0x4a7aff,0xff4a4a,0x4aff8a,0xffd23f,0x7a4aff,0x4ab8ff][(i+Math.floor(T*1.4+i*.3))%6]))})();
  /* 🗄️ 기록보관소 */
  (function(){const _r=rmR('archive_room',14,11,4.4,0x8a8272,0xb8b0a0,0x6a6252,'concrete',{hemi:.6,sun:.25},0x2a2620);const {root,B}=_r;_r.o.spots.stand.z=3.1;_r.o.spots.sit.z=3.1;for(let i=0;i<5;i++){B(.5,3.4,5,0x6a6a72,-4.6+i*2.4,1.7,-1.5);for(let k=0;k<4;k++)for(let j=0;j<5;j++)B(.4,.5,.8,[0xc8b080,0xa89870,0xd8c8a0][(j+k)%3],-4.6+i*2.4+.04,.5+k*.8,-3.4+j*1.05,{ns:true})}
    rmTable(B,4,2.6,3,1.4,0x7a5232);B(.4,.1,.5,0xf4f0e8,3.4,1.03,2.6,{ns:true});B(.05,2.6,.05,0x888,4.6,1.4,2.6,{ns:true});glow(.4,.2,.4,0xffe8b0,4.6,2.7,2.6,root);const l=new THREE.PointLight(0xffe8c0,.9,14);l.position.set(3,3.6,2);root.add(l)})();
  /* 🥂 연회장 */
  (function(){const {root,B}=rmR('banquet_hall',20,14,5.6,0x6a3a2a,0xe8dcc0,0xc8a850,'wood',{hemi:.75,sun:.3},0x2a1c14);B(8,.4,3,0x4a2e1c,0,.2,-5.4);for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=-5+i*5,z=-.8+r*4.4;meshIn(root,cylOf(1.3,1.3,.1,20),0xf8f4ec,x,.95,z);box(.12,.95,.12,0x8a6a45,x,.47,z,root,{ns:true});for(let k=0;k<6;k++){const a=k*1.05;box(.5,.1,.5,0x6a1a2a,x+Math.cos(a)*1.8,.46,z+Math.sin(a)*1.8,root)}}
    for(let i=0;i<4;i++){for(let k=0;k<6;k++)glow(.3,.3,.3,0xfff0c0,-6+i*4+Math.cos(k)*.9,5,-1.5+Math.sin(k)*.9,root);box(.05,1,.05,0x888,-6+i*4,5.2,-1.5,root,{ns:true})}
    for(const s of[-1,1]){box(.1,4.4,.1,0xdddddd,s*3.3,2.2,-6.7,root,{ns:true});box(2,1.3,.05,s<0?0xcc3a3a:0x3a8ae8,s*3.3-s*1.1,4,-6.7,root,{ns:true})}})();

