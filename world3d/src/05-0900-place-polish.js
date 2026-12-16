/* ===== 기존 장소 다듬기: 자주 나오는 장소 11곳에 작은 물건·조명·간판·게시물을 더해 밀도를 높인다 =====
 * 도서관 · PC방 · 보드게임 카페 · 노래방 · 볼링장 · 인생네컷 · 홈파티 · 식당 · 클럽 · 지하철 · 신혼집 식탁(가족 식사)
 * 이미 있는 장면 위에 aug()로 물건을 더한다. 카메라는 뒷벽과 왼쪽 벽 쪽을 보므로, 그 벽과 바닥 위주로 놓는다. */
(function(){
  const PI=Math.PI;
  const tools=(root,B)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1,side:op!=null?THREE.DoubleSide:THREE.FrontSide}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||16),sph=r=>new THREE.SphereGeometry(r,14,10);
    const plant=(x,z,s,y0)=>{s=s||1;y0=y0||0;M(cyl(.22*s,.36*s,12),0xb8683a,x,y0+.18*s,z);M(sph(.38*s),0x3a8a4a,x,y0+.66*s,z);M(sph(.27*s),0x4aa05a,x+.15*s,y0+.95*s,z+.04*s);M(sph(.22*s),0x2f7a40,x-.15*s,y0+.86*s,z)};
    const clock=(x,y,z,ry)=>canvasPlane(.8,.8,140,140,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,w/2-4,0,PI*2);c.fill();c.strokeStyle='#333';c.lineWidth=6;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h*.22);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w*.7,h*.6);c.stroke()},root,x,y,z,ry);
    const sign=(x,y,z,w,h,txt,bg,fg,ry,fs)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg;c.font="bold "+(fs||Math.round(ch*.5))+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2)},root,x,y,z,ry);
    const lamp=(x,y,z,c,r)=>{B(.03,.8,.03,0x2a1a10,x,y+.6,z,{ns:true});M(new THREE.ConeGeometry(r||.4,.3,16),c||0xe8c070,x,y,z);M(sph(.12),0xfff0b8,x,y-.12,z,0xffd88a)};
    const poster=(x,y,z,w,h,draw,ry)=>{B(ry?.04:w+.1,h+.1,ry?w+.1:.04,0x2a2a30,x,y,z,{ns:true});return canvasPlane(w,h,Math.round(w*120),Math.round(h*120),draw,root,x+(ry>0?.03:ry<0?-.03:0),y,z+(ry?0:.03),ry)};
    const beam=(x,y,z,c,len,rx,rz)=>{const m=M(new THREE.CylinderGeometry(.06,.5,len,10,1,true),c,x,y,z,c,.14);m.rotation.x=rx||0;m.rotation.z=rz||0;return m};
    return {M,cyl,sph,plant,clock,sign,lamp,poster,beam};
  };
  const decal=(root,w,d,draw,x,z,y)=>{const m=canvasPlane(w,d,Math.round(w*70),Math.round(d*70),draw,root,x,y||.03,z);m.rotation.x=-PI/2;return m};

  /* 📚 도서관 (16x12x6) */
  aug('library',(root,B,o,tick)=>{
    const {M,cyl,sph,plant,clock,sign,lamp,poster}=tools(root,B);
    sign(0,5.5,-5.8,5,.9,'도서관 · LIBRARY','#3a2a1a','#ffe8b8');
    clock(-7.85,4.6,3.0,PI/2);
    decal(root,12.4,7.6,(c,w,h)=>{c.fillStyle='#7a2a2a';c.fillRect(0,0,w,h);c.strokeStyle='#e8c878';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.lineWidth=2;c.strokeRect(20,20,w-40,h-40)},0,1.6);
    for(const [x,z] of[[-3,-.5],[1,-.5],[5,-.5],[-3,3.3],[1,3.3],[5,3.3]])lamp(x,3.4,z,0x2f7a4a,.45);
    for(const x of[-3,1,5]){B(.3,.04,.4,0xf4f4f0,x+.9,1.07,-.5,{ns:true});M(cyl(.07,.1,10),0xf4ecdc,x-.9,1.12,3.3)}
    /* 사서 데스크와 책 수레 */
    B(3.4,1.1,1.0,0x6a4a2a,-5.6,.55,4.6);B(3.6,.08,1.1,0xc8a878,-5.6,1.14,4.6,{ns:true});B(.7,.45,.05,0x20222a,-5.0,1.4,4.45,{ns:true});B(.7,.4,.02,0x7bdcff,-5.0,1.4,4.42,{ns:true,glow:1});
    B(1.2,.9,.6,0x8a6a3a,6.2,.45,-4.3);for(let k=0;k<5;k++)B(.2,.34,.4,[0xcc4a4a,0x4a7acc,0x4acc8a,0xe0b04a,0x9a5acc][k],5.8+k*.22,1.05,-4.3,{ns:true});M(cyl(.45,.7,18),0x4a7acc,7.0,.4,-4.8).scale.set(1,.9,1);M(sph(.38),0x2a6ab0,7.0,1.05,-4.8);M(cyl(.02,.5,6),0x888888,7.0,.7,-4.8);
    plant(-7.2,-5.2,1.3);plant(7.2,-5.2,1.3);plant(7.2,5.0,1.2);
    poster(7.92,2.4,-1.2,2.0,1.4,(c,w,h)=>{c.fillStyle='#fff4d8';c.fillRect(0,0,w,h);c.fillStyle='#c33';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('이달의 추천 도서',w/2,34);c.fillStyle='#555';c.font="16px 'Malgun Gothic',sans-serif";['· 어린 왕자','· 데미안','· 나의 라임 오렌지나무'].forEach((t,i)=>c.fillText(t,w/2,70+i*28))},-PI/2);
    for(let k=0;k<3;k++)B(.5,.04,.35,[0xcc4a4a,0x4a7acc,0xe0b04a][k],-2.6+k*.2,1.1+k*.04,3.3,{ns:true});
  });

  /* 🖥️ PC방 (16x12x5.4): 장면 키는 pcbang */
  aug('pcbang',(root,B,o,tick)=>{
    const {M,cyl,sph,plant,clock,sign,poster,beam}=tools(root,B);
    glow(15,.1,.1,0xb82aff,0,4.9,-5.85,root);glow(.1,.1,11,0x2ad8ff,-7.85,4.9,0,root);
    B(3.6,1.0,1.0,0x1a1a24,-5.6,.5,-5.2);B(3.8,.08,1.1,0x2a2a38,-5.6,1.04,-5.2,{ns:true});
    for(let k=0;k<6;k++)M(cyl(.06,.1,8),[0xe83a3a,0xffd23f,0x3ad86a,0x3a8ae8,0xff8a3a,0xb82aff][k],-6.8+k*.45,1.14,-5.1);
    B(.9,1.7,.8,0xe8eef4,-3.0,.85,-5.4);glow(.7,1.4,.04,0x9ad8ff,-3.0,.9,-4.98,root);for(let r=0;r<4;r++)for(let c=0;c<3;c++)M(cyl(.07,.2,8),[0xe83a3a,0x3a8ae8,0xffd23f][c],-3.25+c*.25,.4+r*.35,-4.95);
    for(let i=0;i<3;i++)poster(-7.9,2.4+((i*3)%2)*.1,-3.6+i*2.4,1.4,1.9,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,['#ff2a6a','#2a8aff','#ffd23f'][i]);g.addColorStop(1,'#14141f');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 34px sans-serif";c.textAlign='center';c.fillText(['FPS','MOBA','RPG'][i],w/2,60);c.fillStyle='#ffffff55';c.beginPath();c.arc(w/2,h*.6,40,0,PI*2);c.fill()},PI/2);
    sign(0,4.3,-5.82,4.4,.8,'1시간 1,000원','#14141f','#4fd8ff');
    clock(-7.85,3.4,3.4,PI/2);
    plant(-7.3,-5.2,1.1);B(.5,.5,.5,0x2a2a32,-7.2,.25,5.0);glow(.3,.04,.3,0xff2aa8,-7.2,.53,5.0,root);
    for(let k=0;k<4;k++)beam(-6+k*4,.05,5.4,0x4fd8ff,0,0,0).visible=false;
    decal(root,14,.3,(c,w,h)=>{c.fillStyle='rgba(79,216,255,.55)';c.fillRect(0,0,w,h)},0,-5.6,.04);
  });

  /* 🎲 보드게임 카페 (13x10x4.6) */
  aug('boardcafe',(root,B,o,tick)=>{
    const {M,cyl,sph,plant,clock,sign,lamp,poster}=tools(root,B);
    for(const [x,z] of[[-3,.5],[2.5,1],[-.5,3.6]])lamp(x,3.9,z,0xe8a050,.28);
    sign(-6.4,3.6,-1.5,3.0,.8,'BOARD CAFE','#2a1a10','#ffd88a',PI/2);
    B(.06,1.6,2.4,0x2a3a2a,-6.45,2.2,2.0);canvasPlane(2.2,1.4,300,190,(c,w,h)=>{c.fillStyle='#24302a';c.fillRect(0,0,w,h);c.fillStyle='#f4f4e8';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='left';['시간당 3,000원','음료 포함 +2,000','신작 게임 입고!','단체 예약 환영'].forEach((t,i)=>c.fillText(t,22,44+i*38))},root,-6.38,2.2,2.0,PI/2);
    clock(-6.35,3.9,3.9,PI/2);
    for(let k=0;k<6;k++)B(.9,.22+(k%3)*.04,.65,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc,0xff8a3a][k],-5.7+(k%2)*.1,.12+k*.23,-3.4,{ns:true});
    B(1.0,.9,.7,0x6a4a2a,5.4,.45,-3.8);for(let k=0;k<4;k++)B(.22,.3,.5,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a][k],5.1+k*.25,1.05,-3.8,{ns:true});
    plant(-6.0,-4.4,1.2);plant(6.0,4.0,1.1);
    for(const [x,z] of[[-3,.5],[2.5,1],[-.5,3.6]]){for(let k=0;k<2;k++)M(cyl(.07,.12,10),0xf4ecdc,x-.5+k*1.0,1.16,z+.9-k*.5);M(new THREE.BoxGeometry(.3,.3,.3),0xfaf8f0,x+.3,1.25,z-.3)}
    decal(root,9.5,6,(c,w,h)=>{c.fillStyle='#3a2a4a';c.fillRect(0,0,w,h);c.strokeStyle='#8a6aaa';c.lineWidth=4;c.strokeRect(8,8,w-16,h-16)},0,1.4,.03);
  });

  /* 🎤 노래방 (11x9x4.4) */
  aug('karaoke',(root,B,o,tick)=>{
    const {M,cyl,sph,sign,beam,poster}=tools(root,B);
    sign(-5.4,3.4,-1.0,2.6,.7,'KARAOKE','#14081c','#ff6ad8',PI/2);
    for(const dx of[-2.4,2.4]){B(.7,1.6,.6,0x14141a,dx,.8,-4.2);M(cyl(.22,.05,16),0x2a2a30,dx,1.1,-3.88).rotation.x=PI/2;M(cyl(.12,.05,12),0x2a2a30,dx,.5,-3.88).rotation.x=PI/2}
    for(const [x,c] of[[-3,0xff4fd8],[3,0x4fd8ff],[0,0xffd23f]])beam(x,2.0,-1.0,c,3.6,0,0);
    B(1.4,.1,.8,0x3a2a4a,-2.4,.55,1.2);for(const dx of[-.5,.5])B(.06,.5,.06,0x2a1a3a,-2.4+dx,.28,1.2,{ns:true});
    B(.4,.06,.3,0x3a8ae8,-2.6,.62,1.1,{ns:true});M(cyl(.07,.12,10),0xf4ecdc,-2.1,.66,1.25);M(cyl(.07,.12,10),0xffd23f,-1.95,.66,1.05);
    M(cyl(.18,.03,18),0xe8c070,-3.6,.9,3.4);M(cyl(.18,.03,18),0xe8c070,-3.3,.9,3.3);
    for(let k=0;k<6;k++)B(.1,.1,.1,[0xff4fd8,0x4fd8ff,0xffd23f,0x7aff9a,0xff8a3a,0x8a5aff][k],-4+k*1.5,.06,2.6+(k%2)*.8,{ns:true});
    B(.06,1.8,2.2,0x2a1a3a,-5.4,1.6,2.4);canvasPlane(2.0,1.6,300,240,(c,w,h)=>{c.fillStyle='#1a0e24';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 24px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('인기곡 TOP 5',w/2,36);c.fillStyle='#fff';c.font="19px 'Malgun Gothic',sans-serif";['1. 벚꽃 엔딩','2. 밤편지','3. 사건의 지평선','4. Hype Boy','5. 첫눈처럼 너에게'].forEach((t,i)=>c.fillText(t,w/2,76+i*34))},root,-5.34,1.6,2.4,PI/2);
  });

  /* 🎳 볼링장 (18x14x5) */
  aug('bowling',(root,B,o,tick)=>{
    const {M,cyl,sph,sign,poster,plant}=tools(root,B);
    for(let i=0;i<3;i++){const x=-5+i*5;B(3.4,.9,.12,0x0a0a10,x,3.6,-6.2);glow(3.2,.7,.05,[0x1a2a5a,0x3a1a5a,0x1a4a4a][i],x,3.6,-6.14,root);
      canvasPlane(3.1,.66,310,66,(c,w,h)=>{c.fillStyle='#0e1428';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 34px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(['STRIKE!','SPARE','TURKEY'][i]+'  '+['9','2','3'][i]+'0',w/2,h/2)},root,x,3.6,-6.1)}
    sign(0,4.6,-6.4,5,.8,'BOWLING · 2G','#14141f','#ff6ad8');
    for(let r=0;r<3;r++)for(let k=0;k<6;k++)M(sph(.22),[0xcc2f3f,0x2a5fa8,0xe0b04a,0x3add8a,0x9a5acc,0xff8a3a][(k+r)%6],-8.3,.55+r*.55,3+k*.55);B(.5,1.8,3.8,0x3a3a4a,-8.5,.9,4.5);
    B(3.2,1.1,1.0,0x4a3a2a,7.2,.55,6.0);B(3.4,.08,1.1,0xb8986a,7.2,1.14,6.0,{ns:true});for(let k=0;k<5;k++)B(.34,.2,.14,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0x9a5acc][k],6.2+k*.4,1.28,6.0,{ns:true});
    for(const x of[-6,-1,4])for(let k=0;k<3;k++){B(.5,.06,.5,[0x4a7acc,0xcc4a4a,0xe0b04a][k],x+k*.6,.5,7.0);B(.5,.4,.06,[0x4a7acc,0xcc4a4a,0xe0b04a][k],x+k*.6,.75,7.25,{ns:true})}
    plant(8.0,-6.3,1.4);plant(-8.2,-6.3,1.4);
    for(let k=0;k<9;k++){const m=M(new THREE.ConeGeometry(.2,.5,3),[0xff4fd8,0x4fd8ff,0xffd23f][k%3],-8+k*2,4.7,-6.9);m.rotation.z=PI}
  });

  /* 📸 인생네컷 (11x9x4.4) */
  aug('photobooth',(root,B,o,tick)=>{
    const {M,cyl,sph,sign,poster}=tools(root,B);
    decal(root,10.8,8.6,(c,w,h)=>{const n=12,m=9;for(let i=0;i<n;i++)for(let j=0;j<m;j++){c.fillStyle=(i+j)%2?'#ffe4ee':'#fff8fb';c.fillRect(i*w/n,j*h/m,w/n+1,h/m+1)}},0,0,.035);
    canvasPlane(10.8,3.6,860,290,(c,w,h)=>{c.fillStyle='#ffe0ec';c.fillRect(0,0,w,h);c.fillStyle='#ffc8dc';for(let i=0;i<w;i+=70)c.fillRect(i,0,35,h);c.fillStyle='#ffffffaa';for(let i=0;i<22;i++)for(let j=0;j<6;j++){c.beginPath();c.arc(20+i*40+(j%2)*20,24+j*46,6,0,Math.PI*2);c.fill()}},root,0,1.8,-4.38);
    canvasPlane(8.6,3.6,690,290,(c,w,h)=>{c.fillStyle='#e0f0ff';c.fillRect(0,0,w,h);c.fillStyle='#c8e4ff';for(let i=0;i<w;i+=70)c.fillRect(i,0,35,h)},root,-5.44,1.8,0,PI/2);
    canvasPlane(1.6,1.4,200,175,(c,w,h)=>{c.fillStyle='#0e0a14';c.fillRect(0,0,w,h);c.shadowColor='#ff4fa8';c.shadowBlur=18;c.fillStyle='#ff6ab8';c.beginPath();c.moveTo(w/2,h*.85);c.bezierCurveTo(w*.05,h*.5,w*.1,h*.1,w/2,h*.3);c.bezierCurveTo(w*.9,h*.1,w*.95,h*.5,w/2,h*.85);c.fill()},root,-2.2,3.1,-4.32);
    for(let k=0;k<14;k++)glow(.1,.1,.1,[0xffe08a,0xff8fb8,0x8fd3ff][k%3],-4.8+k*.74,3.95-Math.abs(Math.sin(k*.9))*.15,-4.2,root);
    for(let k=0;k<2;k++){B(.015,.015,10,0xf0c0d0,0,3.6-k*.25,-4.2+k*0,{ns:true}).rotation.y=PI/2}
    B(10,.02,.02,0xe8a0b8,0,3.7,-3.4,{ns:true});
    for(let i=0;i<10;i++){B(.36,1.0,.02,[0xffd0e0,0xd0e8ff,0xfff0b0,0xd8f0d0][i%4],-4.5+i*1.0,3.15,-3.4,{ns:true});for(let j=0;j<4;j++)B(.28,.18,.02,[0xffffff,0xf8e0ec][j%2],-4.5+i*1.0,3.45-j*.22,-3.38,{ns:true})}
    sign(-5.4,2.9,-2.2,2.6,.7,'LIFE 4 CUTS','#ff8fb8','#ffffff',PI/2);
    for(let k=0;k<8;k++)poster(-5.43,1.6+(k%2)*.8,.2+Math.floor(k/2)*.75,.55,.65,(c,w,h)=>{c.fillStyle=['#ffd0e0','#d0e8ff','#fff0b0','#d8f0d0'][k%4];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(w/2,h*.4,w*.2,0,PI*2);c.fill()},PI/2);
    B(1.4,.6,.7,0xfff0f6,4.2,.3,3.2);for(const [x,c] of[[3.8,0xff8fb8],[4.2,0x8fd3ff],[4.6,0xffe08a]]){M(new THREE.ConeGeometry(.2,.35,12),c,x,.75,3.2)}
    M(sph(.18),0xffffff,3.5,.8,3.0);M(sph(.14),0xffd0e0,4.8,.78,3.1);
    for(const [x,z,c] of[[-3.8,-3.8,0xff8fb8],[4.0,-3.8,0x8fd3ff],[-4.4,3.6,0xffe08a]])for(let k=0;k<3;k++)M(sph(.26),c,x+(k-1)*.3,2.6+k*.35,z);
  });

  /* 🎂 홈파티 (14x11x4.6) */
  aug('home_party',(root,B,o,tick)=>{
    const {M,cyl,sph}=tools(root,B);
    canvasPlane(6,1.1,720,130,(c,w,h)=>{c.fillStyle='#ff8fb8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 66px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('HAPPY PARTY!',w/2,h/2)},root,0,3.9,-5.4);
    for(const [x,z,c] of[[-6.2,-5,0xff8fb8],[-5.6,-5.1,0xffd23f],[-5.0,-5.0,0x8fd3ff],[5.4,-5.1,0xa0e8b0],[6.0,-5.0,0xff8fb8],[6.5,-5.1,0xffd23f],[-6.4,-3.5,0x8fd3ff],[-6.3,-2.9,0xff8fb8]]){M(sph(.34),c,x,2.6+((x*3)%1+1)%1*.4,z);B(.01,1.6,.01,0xffffff,x,1.6,z,{ns:true})}
    for(let k=0;k<16;k++)B(.1,.1,.1,[0xffd23f,0xff4fd8,0x4fd8ff,0x7aff9a][k%4],-3+((k*37)%60)/10,3.3+Math.sin(k)*.2,-5.4,{ns:true,glow:1});
    for(let k=0;k<26;k++)B(.1,.02,.1,[0xff8fb8,0xffd23f,0x8fd3ff,0xa0e8b0][k%4],-5+((k*53)%100)/10,.04,-3+((k*29)%60)/10,{ns:true});
  });

  /* 🍽️ 식당 (12x9x4.6) */
  aug('restaurant',(root,B,o,tick)=>{
    const {M,cyl,sph,plant,sign,lamp}=tools(root,B);
    for(const [x,z] of[[-2.6,1.2],[3,2.6]])lamp(x,3.4,z,0xd8402a,.5);
    sign(-5.9,3.6,-1.2,2.4,.7,'RISTORANTE','#2a1418','#ffd88a',PI/2);
    B(.4,2.4,2.6,0x4a2a1a,-5.7,1.2,2.0);for(let r=0;r<5;r++)for(let k=0;k<4;k++){const b=M(cyl(.07,.3,8),[0x4a1a2a,0x2a4a2a,0x6a3a1a][(r+k)%3],-5.5,.5+r*.42,1.0+k*.5);b.rotation.z=PI/2}
    canvasPlane(2.0,1.3,260,170,(c,w,h)=>{c.fillStyle='#22201c';c.fillRect(0,0,w,h);c.fillStyle='#ffe8b8';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('오늘의 메뉴',w/2,34);c.font="20px 'Malgun Gothic',sans-serif";['스테이크  38,000','파스타     18,000','리조또     19,000','티라미수   8,000'].forEach((t,i)=>c.fillText(t,w/2,72+i*30))},root,-5.45,2.7,-1.2,PI/2);
    plant(-5.2,-3.9,1.2);plant(5.2,-3.9,1.2);
    for(const [x,z] of[[-2.6,1.2],[3,2.6]]){M(cyl(.05,.3,10),0xfff4e0,x+.2,1.22,z+.3,0xffd88a);M(cyl(.07,.14,10),0xe8e0f0,x-.3,1.14,z-.3);M(cyl(.07,.14,10),0xe8e0f0,x-.1,1.14,z-.45)}
  });

  /* 🎧 클럽 (14x11x5.4) */
  aug('club',(root,B,o,tick)=>{
    const {M,cyl,sph,sign,beam}=tools(root,B);
    sign(-6.9,3.9,-2.0,3.0,.8,'NIGHT CLUB','#0c0814','#4fd8ff',PI/2);
    for(const dx of[-3.2,3.2]){B(1.0,2.2,.9,0x0e0e14,dx,1.1,-4.2);M(cyl(.32,.06,18),0x2a2a30,dx,1.5,-3.72).rotation.x=PI/2;M(cyl(.2,.06,14),0x2a2a30,dx,.7,-3.72).rotation.x=PI/2}
    for(const [x,c,rz] of[[-3,0x4fff9a,-.5],[0,0xff4fd8,0],[3,0x4fd8ff,.5]])beam(x,2.6,-1.2,c,5.2,.5,rz);
    for(let i=0;i<5;i++)for(let j=0;j<4;j++)B(.9,.03,.9,[0xff4fd8,0x4fd8ff,0xffd23f,0x7aff9a][(i+j)%4],-2+i*1.0,.07,-1.2+j*1.0,{ns:true,glow:1});
    B(.4,.4,.4,0x2a2a30,5.4,.2,3.4);for(let k=0;k<3;k++){const bt=M(cyl(.07,.4,8),[0x2a6a3a,0x6a3a1a,0x4a6a9a][k],4.6+k*.35,1.4,-4.2);bt.position.y=1.65}
    for(const x of[5.6,6.2]){M(cyl(.22,.06,14),0x6a4a8a,x,.8,3.0);M(cyl(.04,.7,8),0x888888,x,.4,3.0)}
  });

  /* 🚇 지하철 (16x6x3.6) */
  aug('subway',(root,B,o,tick)=>{
    const {M,cyl,poster,sign}=tools(root,B);
    canvasPlane(6,.4,800,56,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#2a8a3a';c.fillRect(20,24,w-40,8);const st=['강남','역삼','선릉','삼성','종합운동장','잠실'];st.forEach((t,i)=>{const x=40+i*(w-80)/5;c.fillStyle='#fff';c.beginPath();c.arc(x,28,10,0,PI*2);c.fill();c.strokeStyle='#2a8a3a';c.lineWidth=4;c.stroke();c.fillStyle='#222';c.font="bold 15px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(t,x,52-34)})},root,0,3.0,-2.9);
    for(let i=0;i<3;i++)poster(-5+i*5,2.2,-2.95,1.6,.9,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,['#ff8a3a','#3a8ae8','#e83a8a'][i]);g.addColorStop(1,'#fff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#222';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText(['여름 특가','신작 개봉','청년 월세 지원'][i],14,44)});
  });
})();
