/* ===== 공부·게임 장소 5곳: 독서실 · 스터디카페 · 학원 · 방송 부스 · 거실 게임방 =====
 * 공부(도서관·독서실·학원·스터디카페) / 게임(PC방·거실·방송 부스) 장면이 모두 '집'이던 것을 서로 다른 곳으로 나눈다.
 * 창문·햇빛·시계·게시판·문·에어컨·화분·책·컵(김)·노트북 같은 작은 물건들을 넉넉히 놓아 실제 그 장소처럼 보이게 한다. */
(function(){
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  const PI=Math.PI;
  const SIT=(x,z)=>({sit:{x,y:0,z,yaw:PI},stand:{x,y:0,z,yaw:PI}});
  /* 공통 도구 */
  const kit=(root,B)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1,side:op!=null?THREE.DoubleSide:THREE.FrontSide}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||16),sph=r=>new THREE.SphereGeometry(r,14,10);
    const chair=(x,z,c,back)=>{B(.54,.08,.54,c,x,.5,z);B(.54,.5,.07,back||c,x,.82,z+.27,{ns:true});for(const dx of[-.22,.22])for(const dz of[-.22,.22])B(.05,.48,.05,0x2a2a30,x+dx,.24,z+dz,{ns:true})};
    const plant=(x,z,s,y0)=>{s=s||1;y0=y0||0;M(cyl(.2*s,.34*s,12),0xb8683a,x,y0+.17*s,z);M(sph(.34*s),0x3a8a4a,x,y0+.62*s,z);M(sph(.24*s),0x4aa05a,x+.14*s,y0+.88*s,z+.04*s);M(sph(.2*s),0x2f7a40,x-.14*s,y0+.8*s,z)};
    const clock=(x,y,z,ry)=>canvasPlane(.7,.7,140,140,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,w/2-4,0,PI*2);c.fill();c.strokeStyle='#333';c.lineWidth=6;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h*.22);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w*.7,h*.6);c.stroke()},root,x,y,z,ry);
    const cup=(x,y,z,col)=>{M(cyl(.06,.1,12),col||0xf4ecdc,x,y+.05,z);M(cyl(.055,.01,12),0x4a2a14,x,y+.1,z);M(cyl(.025,.16,8),0xffffff,x,y+.2,z,0x555555,.25)};
    const win=(x,y,z,w,h,ry,sky)=>{ry=ry||0;const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;root.add(g);
      const bx=(bw,bh,bd,c,px,py,pz,em)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),new THREE.MeshLambertMaterial({color:c,emissive:em||0}));m.position.set(px,py,pz);g.add(m)};
      bx(w+.2,h+.2,.12,0xf4f4f0,0,0,0);bx(w,h,.06,sky||0xcfe8ff,0,0,.05,0x9fc8f0);bx(.06,h,.1,0xf4f4f0,0,0,.08);bx(w,.06,.1,0xf4f4f0,0,0,.08);bx(w+.4,.08,.3,0xe8e4dc,0,-h/2-.1,.1);return g};
    const blinds=(x,y,z,w,h,ry,col)=>canvasPlane(w,h,200,Math.round(200*h/w),(c,cw,ch)=>{c.fillStyle=col||'#d8d4c8';for(let i=0;i<ch;i+=10){c.fillRect(0,i,cw,7)}c.fillStyle='rgba(0,0,0,.15)';c.fillRect(0,0,cw,3)},root,x,y,z,ry);
    const poster=(x,y,z,w,h,draw,ry)=>{B(ry?.04:w+.1,h+.1,ry?w+.1:.04,0x3a2a1a,x,y,z,{ns:true});return canvasPlane(w,h,Math.round(w*120),Math.round(h*120),draw,root,x+(ry>0?.03:ry<0?-.03:0),y,z+(ry?0:.03),ry)};
    return {M,cyl,sph,chair,plant,clock,cup,win,blinds,poster};
  };
  const floorDecal=(root,w,d,draw,x,z,y)=>{const m=canvasPlane(w,d,Math.round(w*80),Math.round(d*80),draw,root,x,y||.02,z);m.rotation.x=-PI/2;return m};

  /* 📚 독서실 */
  (function(){
    const {root,B,o}=homeScene('study_room',12,9,3.6,0x8a8478,0xc6ced4,0x6a7278,'carpet',null,SIT(0,1.35),{pos:[3.2,3.7,6.8],look:[-.2,1.0,-1.8],near:[2.6,2.3,2.8]},{hemi:.5,sun:.18},0x2a2e34);
    const {M,cyl,sph,plant,clock,cup,win,blinds,poster}=kit(root,B);
    floorDecal(root,11.6,8.6,(c,w,h)=>{for(let i=0;i<=w;i+=w/12){c.fillStyle='rgba(30,30,40,.18)';c.fillRect(i,0,2,h)}for(let j=0;j<=h;j+=h/9){c.fillStyle='rgba(30,30,40,.18)';c.fillRect(0,j,w,2)}},0,0);
    for(const x of[-3.6,0,3.6]){win(x,2.3,-4.38,2.2,1.5);blinds(x,2.42,-4.3,2.1,.9,0,'#cfd4d8')}
    B(12,.18,.12,0x6a7278,0,.09,-4.42,{ns:true});
    canvasPlane(3,.7,300,70,(c,w,h)=>{c.fillStyle='#22402a';c.fillRect(0,0,w,h);c.strokeStyle='#e8f4e0';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#e8f4e0';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('독서실',w/2,h/2)},root,0,3.1,-4.32);
    clock(-5.0,2.9,-4.34);
    B(.1,2.1,1.1,0x7a5a3a,-5.92,1.05,2.6);B(.12,.8,.6,0xbfe2f4,-5.88,1.4,2.6,{ns:true});B(.06,.08,.2,0xd8d8d8,-5.84,1.0,2.15,{ns:true});
    canvasPlane(.7,.28,140,56,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#c33';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('정숙',w/2,h/2)},root,-5.86,2.35,2.6,PI/2);
    B(.06,1.3,2.4,0x8a5a30,-5.92,1.9,-1.4);
    canvasPlane(2.2,1.1,330,165,(c,w,h)=>{c.fillStyle='#c8a070';c.fillRect(0,0,w,h);const cl=['#fff','#ffe08a','#cfe8ff','#ffd0d8'];for(let i=0;i<9;i++){c.fillStyle=cl[i%4];c.fillRect(14+(i%5)*62,12+Math.floor(i/5)*70,52,58);c.fillStyle='#555';for(let k=0;k<4;k++)c.fillRect(20+(i%5)*62,22+Math.floor(i/5)*70+k*10,38,3)}},root,-5.86,1.9,-1.4,PI/2);
    B(.4,.5,1.6,0xf2f2f2,5.78,3.0,-1.0);for(let i=0;i<5;i++)B(.02,.03,1.4,0xbdbdbd,5.56,2.88+i*.05,-1.0,{ns:true});
    B(.5,1.0,.5,0xe8e8ec,5.6,.5,2.2);M(cyl(.18,.38,14),0x9fd8ff,5.6,1.2,2.2,0x3a6a8a,.7);B(.3,.08,.3,0x2a2a30,5.45,.8,2.2,{ns:true});
    for(let i=0;i<3;i++)B(.5,.3,1.2,0x8a6a4a,5.6,.2+i*.32,3.6);
    poster(5.88,1.9,-3.2,1.1,1.5,(c,w,h)=>{c.fillStyle='#fff8e8';c.fillRect(0,0,w,h);c.fillStyle='#c33';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('열람실 이용 안내',w/2,26);c.fillStyle='#444';c.font="14px 'Malgun Gothic',sans-serif";['· 정숙 유지','· 음식물 반입 금지','· 이용 시간 06:00~24:00','· 자리 정리 후 퇴실'].forEach((t,i)=>c.fillText(t,w/2,60+i*26))},-PI/2);
    const zs=[.3,-1.6,-3.5];
    for(let r=0;r<3;r++)for(let i=0;i<5;i++){
      const x=-3.6+i*1.8,z=zs[r];
      B(1.5,.08,.82,0xd8c8a8,x,1.0,z);B(.06,.95,.82,0xe6e2d6,x-.74,1.5,z,{ns:true});B(.06,.95,.82,0xe6e2d6,x+.74,1.5,z,{ns:true});B(1.5,.95,.06,0xe6e2d6,x,1.5,z-.4,{ns:true});
      B(1.4,.04,.28,0xc8b08a,x,2.02,z-.22,{ns:true});for(let k=0;k<4;k++)B(.1,.28,.2,[0xcc4a4a,0x4a7acc,0x4acc8a,0xccb64a,0x9a5acc][(i+k+r)%5],x-.4+k*.12,2.18,z-.22,{ns:true});
      B(.05,.7,.05,0x3a3a3e,x+.5,1.4,z-.1,{ns:true});B(.34,.06,.24,0x3a3a3e,x+.5,1.76,z-.04,{ns:true});glow(.32,.05,.24,0xfff0c0,x+.5,1.72,z-.02,root);
      B(.34,.04,.46,[0xe8e0f0,0xf0e8e0,0xdfe8f0][i%3],x-.25,1.06,z+.05,{ns:true});B(.28,.03,.4,0xfafaf8,x-.25,1.085,z+.05,{ns:true});
      B(.22,.12,.07,[0x2a6ab0,0xb02a4a,0x2ab07a][(i+r)%3],x+.15,1.1,z+.2,{ns:true});
      if(i%2===0)M(cyl(.045,.2,10),0x9fd8ff,x+.55,1.16,z+.25,0x2a4a6a,.8);
      B(.54,.08,.54,0x4a4e5a,x,.5,z+.9);B(.54,.5,.07,0x4a4e5a,x,.82,z+1.16,{ns:true});for(const dx of[-.22,.22])for(const dz of[-.22,.22])B(.05,.48,.05,0x2a2a30,x+dx,.24,z+.9+dz,{ns:true});
      if(!(r===0&&i===2))addNpc(o,x,z+.9,PI,{pose:'study',age:17+(i*3+r)%9,male:(i+r)%2===0,outfit:OUT([0xcc8a8a,0x8aa8cc,0xb8b8b8,0x9ac89a,0xe0c070][(i+r)%5])});
    }
    for(const z of[-2.6,-.7,1.2])for(const x of[-3,3])glow(2.2,.1,.5,0xf0f4ff,x,3.45,z,root);
    plant(-5.3,-3.9,1.2);plant(5.3,-3.9,1.2);
    const L=new THREE.PointLight(0xfff0d0,.6,12);L.position.set(0,3.2,-.5);root.add(L);
  })();

  /* ☕ 스터디카페 */
  (function(){
    const {root,B,o}=homeScene('study_cafe',12,9,4.2,0xb88a58,0xf0e6d6,0x7a5a38,'wood',null,{sit:{x:0,y:0,z:.85,yaw:PI},stand:{x:0,y:0,z:2.3,yaw:PI}},{pos:[3.0,3.2,6.4],look:[0,1.1,-1.0],near:[2.8,2.2,2.6]},{hemi:.7,sun:.3},0xe8dcc8);
    const {M,cyl,sph,chair,plant,clock,cup,win,poster}=kit(root,B);
    for(const x of[-3.6,-.4]){win(x,2.4,-4.38,2.6,2.0);B(.34,2.4,.08,0xe8d8b8,x-1.5,2.4,-4.3,{ns:true});B(.34,2.4,.08,0xe8d8b8,x+1.5,2.4,-4.3,{ns:true});
      const beam=M(new THREE.PlaneGeometry(1.6,5.2),0xfff4c8,x+.8,1.2,-2.1,0xfff0b0,.1);beam.rotation.x=-1.05}
    for(const x of[-3.6,-.4]){plant(x-.9,-4.1,.9,1.2);B(2.8,.06,.3,0x8a5a30,x,1.2,-4.2,{ns:true})}
    for(let i=0;i<14;i++)B(.1,3.2,.1,0x9a6a3a,1.6+i*.3,1.9,-4.38,{ns:true});
    B(3.8,.08,.5,0x7a4a28,3.9,2.4,-4.1);B(3.8,.08,.5,0x7a4a28,3.9,1.7,-4.1);
    for(let k=0;k<12;k++){B(.16,.5,.3,[0xcc4a4a,0x4a7acc,0xe8d08a,0x4acc8a,0x9a5acc,0xdd8a3a][k%6],2.2+k*.28,2.69,-4.1,{ns:true});if(k<9)B(.16,.4,.3,[0xe8e0d0,0x4a7acc,0xccb64a][k%3],2.2+k*.34,1.99,-4.1,{ns:true})}
    plant(5.4,-3.8,1.0,1.8);
    canvasPlane(2.8,.8,420,120,(c,w,h)=>{c.fillStyle='#2a1a10';c.fillRect(0,0,w,h);c.strokeStyle='#ffd88a';c.lineWidth=5;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#ffe8b8';c.font="bold 46px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('STUDY CAFE',w/2,h/2)},root,3.9,3.5,-4.3);
    clock(-5.3,3.0,-4.34);
    for(let i=0;i<3;i++)poster(-5.88,2.2,-1.5+i*1.2,.8,1.0,(c,w,h)=>{c.fillStyle=['#f8d8a8','#a8d8c8','#d8b8e8'][i];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(w/2,h*.4,w*.22,0,PI*2);c.fill();c.fillStyle='#fff9';c.fillRect(w*.2,h*.72,w*.6,6)},PI/2);
    B(7.4,.12,1.6,0x8a5a30,0,1.0,-.4);for(const dx of[-3.4,3.4])B(.16,1,1.3,0x5a3820,dx,.5,-.4,{ns:true});B(6.8,.04,.12,0x2a2a2e,0,1.08,-.4,{ns:true});
    for(let i=0;i<5;i++){const x=-2.8+i*1.4;
      B(.5,.03,.36,0xc8c8cc,x,1.08,-.38);B(.5,.32,.03,0xc8c8cc,x,1.26,-.56,{ns:true});glow(.44,.26,.02,0x9acfff,x,1.27,-.54,root);
      B(.3,.02,.22,[0xf4e8d8,0xe8f0f8,0xf8e8e8][i%3],x-.5,1.07,-.1,{ns:true});B(.04,.12,.04,0x2a6ab0,x-.62,1.12,-.08,{ns:true});cup(x+.45,1.06,-.2,[0xf4ecdc,0xc8a070,0xe8c0c8][i%3]);
      chair(x,.85,0x7a4a28);   // 가운데(x=0) 자리는 주인공 자리: 의자를 놓고 사람만 비운다(전엔 의자가 없어 옆 사람 자리에 겹쳐 앉았다)
      if(i!==2){addNpc(o,x,.85,PI,{pose:'study',age:19+i*2,male:i%2===0,outfit:OUT([0xf4a8a8,0x8ab8e8,0xe8d08a,0xa0d8b0][i%4])})}
      chair(x,-1.65,0x7a4a28);
      if(i%2===1&&i!==3)addNpc(o,x,-1.65,0,{pose:'study',age:20+i,male:i%2===1,outfit:OUT([0xe0c070,0x9ac89a][i%2])});
    }
    floorDecal(root,3.4,2.6,(c,w,h)=>{c.fillStyle='#b8684a';c.fillRect(0,0,w,h);c.fillStyle='#e8d0b0';for(let i=0;i<w;i+=26)c.fillRect(i,0,8,h)},-4.2,2.4,.03);
    B(2.4,.45,.9,0x6a8a6a,-4.4,.28,3.2);B(2.4,.7,.25,0x5a7a5a,-4.4,.65,3.62,{ns:true});B(.25,.55,.9,0x5a7a5a,-5.5,.4,3.2,{ns:true});B(.25,.55,.9,0x5a7a5a,-3.3,.4,3.2,{ns:true});
    for(const [dx,c] of[[-.6,0xe8c070],[.6,0xe88a6a]])B(.45,.4,.12,c,-4.4+dx,.62,3.3,{ns:true});
    M(cyl(.4,.05,20),0xb88a58,-4.4,.5,1.8);M(cyl(.05,.45,8),0x3a2414,-4.4,.25,1.8);cup(-4.4,.52,1.8,0xf4ecdc);
    B(.05,1.7,.05,0x2a2a30,-5.6,.9,2.4,{ns:true});M(new THREE.ConeGeometry(.3,.3,16),0xe8c070,-5.6,1.8,2.4);
    for(const x of[-3,0,3]){B(.03,.9,.03,0x2a1a10,x,3.75,-.4,{ns:true});M(new THREE.ConeGeometry(.4,.3,16),0xe8c070,x,3.25,-.4);M(sph(.12),0xfff0b8,x,3.12,-.4,0xffd88a)}
    for(const [x,z] of[[-4.9,-1.4],[4.9,-2.6],[-5.2,.9]]){B(.015,.9,.015,0x6a5a4a,x,3.7,z,{ns:true});M(cyl(.12,.14,10),0xf4ecdc,x,3.2,z);M(sph(.2),0x3a8a4a,x,3.4,z);for(let k=0;k<3;k++)B(.03,.5,.03,0x3a8a4a,x-.1+k*.1,2.9,z+.05,{ns:true})}
    const L=new THREE.PointLight(0xffd8a0,.9,16);L.position.set(0,3.2,0);root.add(L);
    B(1.6,1.0,.6,0x8a5a30,5.0,.5,-3.2);M(new THREE.BoxGeometry(1.5,.5,.5),0xdfeaf0,5.0,1.45,-3.2,0,.25);
    for(let k=0;k<4;k++){M(cyl(.14,.12,14),[0xf8c8d8,0xf4ecdc,0xc88a5a,0xe8d080][k],4.55+k*.3,1.25,-3.2)}
  })();

  /* 🏫 학원 */
  (function(){
    const {root,B,o}=homeScene('cram_school',12,9,3.8,0xc8b896,0xf2ecdc,0x8a7a5a,'wood',null,{sit:{x:1.1,y:0,z:3.1,yaw:PI},stand:{x:2.4,y:0,z:-3.2,yaw:PI}},{pos:[3.0,3.7,7.0],look:[0,1.5,-1.8],near:[2.8,2.4,2.6]},{hemi:.85,sun:.35},0xf4eedc);
    const {M,cyl,sph,plant,clock,cup,win,blinds,poster}=kit(root,B);
    B(6.2,2.3,.1,0x2a4a3a,0,2.3,-4.4);B(6.4,.12,.14,0x8a6a40,0,3.5,-4.38,{ns:true});B(6.4,.12,.14,0x8a6a40,0,1.15,-4.38,{ns:true});
    for(let i=0;i<5;i++)B(.2,.04,.08,0xf4f4e8,-2.4+i*.35,1.2,-4.3,{ns:true});
    canvasPlane(5.9,2.0,720,250,(c,w,h)=>{c.fillStyle='#244030';c.fillRect(0,0,w,h);c.fillStyle='#f4f4e8';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('f(x)=ax²+bx+c',40,60);c.fillText('x = (-b±√(b²-4ac)) / 2a',40,115);c.fillText('∫ x dx = x²/2 + C',40,170);c.fillStyle='#ffd88a';c.fillText('★ 수능 D-100',440,230);c.strokeStyle='#f4f4e8';c.lineWidth=3;c.beginPath();c.moveTo(470,40);c.lineTo(470,150);c.lineTo(660,150);c.stroke();c.beginPath();c.moveTo(470,150);c.quadraticCurveTo(560,10,660,140);c.stroke();c.fillStyle='#8ad8ff';c.fillText('Δ = b²-4ac',40,225)},root,0,2.3,-4.33);
    canvasPlane(6.2,.5,740,60,(c,w,h)=>{c.fillStyle='#b81a1a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('★ 합격 기원 · 끝까지 가자 ★',w/2,h/2)},root,0,3.75,-4.3);
    canvasPlane(2.4,.6,300,75,(c,w,h)=>{c.fillStyle='#1a3a8a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 38px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('수학 전문 학원',w/2,h/2)},root,4.5,3.2,-4.3);
    clock(-4.6,3.2,-4.34);
    poster(4.5,2.0,-4.3,1.5,1.0,(c,w,h)=>{c.fillStyle='#fff8e8';c.fillRect(0,0,w,h);c.fillStyle='#1a3a8a';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('이번 달 시간표',w/2,24);c.fillStyle='#444';c.font="13px 'Malgun Gothic',sans-serif";['월 수학 / 영어','화 과학 / 국어','수 수학 / 사회','목 영어 / 과학'].forEach((t,i)=>c.fillText(t,w/2,52+i*24))});
    poster(-4.6,2.0,-4.3,1.5,1.0,(c,w,h)=>{c.fillStyle='#fffbe0';c.fillRect(0,0,w,h);c.fillStyle='#c33';c.font="bold 18px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('성적 우수자',w/2,26);c.fillStyle='#555';c.font="14px 'Malgun Gothic',sans-serif";['1위 김○○ 98점','2위 이○○ 96점','3위 박○○ 95점'].forEach((t,i)=>c.fillText(t,w/2,60+i*26))});
    for(const z of[-2.8,-.6,1.6]){win(5.9,2.3,z,1.6,1.4,-PI/2);blinds(5.84,2.42,z,1.5,.8,-PI/2,'#e0dcc8')}
    B(.1,2.1,1.1,0x8a6a4a,-5.92,1.05,2.8);B(.12,.8,.6,0xbfe2f4,-5.88,1.4,2.8,{ns:true});
    B(.5,1.0,.5,0xe8e8ec,-5.6,.5,.4);M(cyl(.18,.38,14),0x9fd8ff,-5.6,1.2,.4,0x3a6a8a,.7);
    B(.7,.5,.3,0xf2f2f2,-5.5,3.1,-2.4);
    B(1.4,.9,.7,0x8a6a40,-2.3,.45,-3.3);B(1.5,.06,.8,0xb89a68,-2.3,.93,-3.3,{ns:true});B(.5,.03,.36,0xc8c8cc,-2.3,.97,-3.3,{ns:true});B(.5,.3,.03,0xc8c8cc,-2.3,1.13,-3.45,{ns:true});glow(.44,.24,.02,0x9acfff,-2.3,1.14,-3.43,root);
    addNpc(o,-1.3,-3.5,0,{pose:'idle',age:32,male:true,outfit:OUT(0xf4f4f6,0x3a3a4a,0x6a6a7a)});
    for(let r=0;r<3;r++)for(let i=0;i<4;i++){const x=-3.3+i*2.2,z=-1.8+r*1.9;
      B(1.05,.06,.62,0xdcc8a0,x,.95,z);B(1.0,.12,.55,0xc8b088,x,.86,z,{ns:true});for(const dx of[-.45,.45])for(const dz of[-.22,.22])B(.05,.92,.05,0x4a4a50,x+dx,.46,z+dz,{ns:true});
      B(.3,.03,.22,0xf8f8f4,x-.2,.99,z+.05,{ns:true});B(.2,.1,.06,[0x2a6ab0,0xb02a4a,0x2ab07a][(i+r)%3],x+.3,1.02,z-.12,{ns:true});
      schoolChair(root,x,z+.9,0x6a7a9a);
      if(!(r===2&&i===2))addNpc(o,x,z+.9,PI,{pose:'study',y:-.16,age:15+(i+r)%4,male:(i+r)%2===0,outfit:OUT([0x8ab8e8,0xf4a8a8,0xe8d08a,0xa0d8b0][(i*2+r)%4])})}
    for(const z of[-3,-1,1])for(const x of[-3,3])glow(2.4,.08,.4,0xfffff0,x,3.65,z,root);
    plant(-5.3,-3.9,1.1);plant(5.3,3.6,1.1);
  })();

  /* 🎙️ 방송 부스 */
  (function(){
    const {root,B,o}=homeScene('stream_booth',9,7,3.4,0x2a2a36,0x1e1e2a,0x14141c,'carpet',null,SIT(0,.55),{pos:[2.2,2.5,4.4],look:[0,1.3,-1.8],near:[1.8,1.7,2.0]},{hemi:.5,sun:.1},0x14141e);
    const {M,cyl,sph,plant,cup,poster}=kit(root,B);
    for(let i=0;i<8;i++)for(let j=0;j<3;j++){const f=M(new THREE.ConeGeometry(.3,.28,4),[0x2a2a3a,0x34344a][(i+j)%2],-3.6+i*.95,.9+j*.7,-3.38);f.rotation.x=PI/2;f.rotation.y=PI/4}
    B(8.6,.14,.14,0xb82aff,0,3.3,-3.4,{ns:true});glow(8.6,.05,.05,0xb82aff,0,3.3,-3.34,root);glow(.05,3.2,.05,0x2ad8ff,-4.3,1.7,-3.0,root);glow(.05,3.2,.05,0xff2aa8,4.3,1.7,-3.0,root);
    B(2.2,.06,.4,0x2a2a34,-2.6,2.3,-3.2);for(let k=0;k<4;k++){B(.22,.4,.18,[0xff6a8a,0x6ad8ff,0xffd23f,0x9aff9a][k],-3.4+k*.4,2.55,-3.2,{ns:true})}
    B(1.8,.06,.4,0x2a2a34,2.6,2.0,-3.2);M(cyl(.1,.2,12),0xffd23f,2.2,2.13,-3.2,0x5a4a00);M(sph(.1),0xffd23f,2.2,2.3,-3.2,0x5a4a00);B(.25,.3,.18,0xe8e8f0,2.7,2.18,-3.2,{ns:true});
    canvasPlane(1.6,.5,320,100,(c,w,h)=>{c.fillStyle='#0a0a14';c.fillRect(0,0,w,h);c.shadowColor='#ff2aa8';c.shadowBlur=14;c.fillStyle='#ff6ac8';c.font="bold 66px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('GG',w/2,h/2)},root,-3.6,1.3,-3.28);
    glow(.9,.28,.04,0xff2a2a,3.6,2.9,-3.28,root);canvasPlane(.8,.22,200,55,(c,w,h)=>{c.fillStyle='#ff3a3a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('ON AIR',w/2,h/2)},root,3.6,2.9,-3.25);
    B(3.4,.1,1.2,0x1a1a22,0,1.0,-1.6);for(const dx of[-1.55,1.55])B(.1,1,1,0x101016,dx,.5,-1.6,{ns:true});B(2.4,.02,.7,0x0a0a10,0,1.06,-1.5,{ns:true});
    for(const dx of[-.95,.95]){B(1.3,.74,.05,0x0a0a10,dx,1.78,-2.05);glow(1.22,.66,.03,0x1a2a4a,dx,1.78,-2.02,root);B(.08,.4,.08,0x2a2a30,dx,1.28,-2.0,{ns:true})}
    B(.55,.95,.05,0x0a0a10,1.8,1.7,-1.9);glow(.5,.88,.03,0x2a1a5a,1.8,1.7,-1.87,root);
    canvasPlane(1.22,.66,380,200,(c,w,h)=>{c.fillStyle='#14182a';c.fillRect(0,0,w,h);c.font="bold 19px 'Malgun Gothic',sans-serif";c.textAlign='left';[['#ffd23f','방장님 오늘도 파이팅!'],['#7ad8ff','ㅋㅋㅋ 방금 그거 뭐임'],['#ff8ad8','후원 감사합니다 ♥'],['#9aff9a','GG GG'],['#ffd23f','처음 왔어요~']].forEach((r,i)=>{c.fillStyle=r[0];c.fillText(r[1],12,30+i*34)})},root,.95,1.78,-2.0);
    canvasPlane(1.22,.66,380,200,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a1a5a');g.addColorStop(1,'#0a4a7a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 24px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('LIVE ● 1,284명',w/2,40);c.fillStyle='#ffd23f';c.beginPath();c.arc(w/2,130,34,0,PI*2);c.fill()},root,-.95,1.78,-2.0);
    B(.8,.03,.28,0x15151c,0,1.08,-1.25,{ns:true});glow(.76,.02,.02,0xb82aff,0,1.1,-1.13,root);B(.1,.04,.16,0x15151c,.7,1.08,-1.2,{ns:true});
    B(.05,.5,.05,0x6a6a72,-.8,1.3,-1.8,{ns:true});B(.3,.04,.3,0x2a2a30,-.8,1.06,-1.8,{ns:true});
    B(.04,.7,.04,0x6a6a72,.55,1.45,-1.35,{ns:true});B(.04,.04,.9,0x6a6a72,.55,1.8,-1.0,{ns:true});M(cyl(.055,.2,12),0x2a2a30,.55,1.8,-.55);M(cyl(.09,.01,16),0x1a1a20,.55,1.8,-.45).rotation.x=PI/2;
    for(const [x,c] of[[1.3,0xff3a3a],[1.45,0x3aff7a],[1.6,0x3a9aff]]){M(cyl(.04,.12,10),c,x,1.11,-1.3,0x222222)}
    B(.34,.14,.22,0xf4d8a0,-1.1,1.12,-1.35,{ns:true});plant(-1.4,-1.1,.35,1.05);
    B(.5,1.0,.9,0x14141c,2.4,.5,-1.9);glow(.02,.9,.7,0xff2aa8,2.14,.5,-1.9,root);glow(.02,.9,.1,0x2ad8ff,2.14,.5,-2.3,root);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,10,28),new THREE.MeshLambertMaterial({color:0xfff4e0,emissive:0xfff0c8}));ring.position.set(-1.7,2.2,-.5);root.add(ring);B(.05,1.7,.05,0x2a2a30,-1.7,1.3,-.5,{ns:true});B(.16,.3,.06,0x1a1a20,-1.7,2.2,-.55,{ns:true});
    for(const a of[0,2.1,4.2]){const l=B(.05,.5,.05,0x2a2a30,-1.7+Math.cos(a)*.22,.22,-.5+Math.sin(a)*.22,{ns:true});l.rotation.z=Math.cos(a)*.5;l.rotation.x=Math.sin(a)*.5}
    B(.6,.1,.6,0x1a1a22,0,.5,.4);B(.58,.4,.1,0x1a1a22,0,.82,.72,{ns:true});B(.08,.36,.12,0xff2a4a,-.27,.82,.72,{ns:true});B(.08,.36,.12,0xff2a4a,.27,.82,.72,{ns:true});
    M(cyl(.05,.25,8),0x3a3a44,0,.3,.4);for(let k=0;k<5;k++){const a=k/5*PI*2;const l=B(.34,.04,.05,0x3a3a44,Math.cos(a)*.17,.1,.4+Math.sin(a)*.17,{ns:true});l.rotation.y=-a}
    const L1=new THREE.PointLight(0xb82aff,.9,10);L1.position.set(-2.6,1.8,-1.5);root.add(L1);const L2=new THREE.PointLight(0x2ad8ff,.8,10);L2.position.set(2.6,1.8,-1.5);root.add(L2);const L3=new THREE.PointLight(0xfff0e0,.9,8);L3.position.set(0,2.6,1.2);root.add(L3);
  })();

  /* 🎮 거실 게임방 */
  (function(){
    const {root,B,o}=homeScene('living_game',12,9,3.8,0xb08a5c,0xe8dcc8,0x8a6a44,'wood',null,{sit:{x:.4,y:0,z:1.6,yaw:PI},stand:{x:.4,y:0,z:1.6,yaw:PI}},{pos:[3.2,3.3,6.6],look:[0,1.4,-2.2],near:[2.6,2.1,2.6]},{hemi:.55,sun:.2},0x2a2230);
    const {M,cyl,sph,plant,clock,cup,win,poster}=kit(root,B);
    B(5.4,.9,.5,0x5a3a22,0,.45,-4.0);B(5.4,.06,.56,0x7a5232,0,.93,-4.0,{ns:true});for(const dx of[-1.8,0,1.8])B(1.6,.6,.04,0x3a2412,dx,.45,-3.74,{ns:true});
    B(4.4,2.4,.18,0x0a0a10,0,2.3,-4.25);glow(4.6,.06,.06,0x2ad8ff,0,3.55,-4.2,root);glow(4.6,.06,.06,0xff2aa8,0,1.05,-4.2,root);
    canvasPlane(4.1,2.1,640,330,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a6ad8');g.addColorStop(1,'#a8e8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(120,70,26,0,PI*2);c.arc(150,64,30,0,PI*2);c.arc(182,72,24,0,PI*2);c.fill();c.fillStyle='#3a9a3a';c.fillRect(0,h*.72,w,h*.28);c.fillStyle='#8a5a2a';for(let i=0;i<5;i++)c.fillRect(60+i*120,h*.55,50,50);c.fillStyle='#ffd23f';c.fillRect(w*.2,h*.5,60,60);c.fillStyle='#e83a3a';c.fillRect(w*.62,h*.58,50,50);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('SCORE 12,480',20,44);c.textAlign='right';c.fillText('♥♥♥',w-20,44)},root,0,2.3,-4.15);
    const tvl=new THREE.PointLight(0x9ac8ff,.9,14);tvl.position.set(0,2.2,-2.6);root.add(tvl);
    B(.8,.12,.5,0x1a1a20,-1.4,1.0,-3.95);glow(.6,.04,.04,0x2ad8ff,-1.4,1.07,-3.69,root);B(.5,.1,.4,0xf0f0f4,-.3,.98,-3.95);
    for(const dx of[-2.4,2.4]){B(.4,1.2,.4,0x1a1a20,dx,1.5,-4.05);M(cyl(.12,.02,12),0x333333,dx,1.6,-3.84).rotation.x=PI/2}
    for(let k=0;k<5;k++)B(.2,.28,.04,[0xe83a3a,0x3a8ae8,0xffd23f,0x3ad86a,0x9a3ae8][k],1.4+k*.24,1.12,-3.86,{ns:true});
    B(1.8,.06,.3,0x7a4a28,-4.6,2.4,-4.2);B(1.8,.06,.3,0x7a4a28,-4.6,1.7,-4.2);for(let k=0;k<5;k++){B(.22,.34,.18,[0xe83a3a,0x3a8ae8,0xffd23f,0x3ad86a,0x9a3ae8][k],-5.3+k*.34,2.6,-4.2,{ns:true});M(sph(.1),[0xffb0c8,0xb0e0ff][k%2],-5.3+k*.34,1.88,-4.2)}
    poster(4.7,2.4,-4.3,1.3,1.6,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a1a5a');g.addColorStop(1,'#ff6a8a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 26px sans-serif";c.textAlign='center';c.fillText('LEVEL UP',w/2,40);c.fillStyle='#ffd23f';c.beginPath();c.moveTo(w/2,60);c.lineTo(w*.78,h*.8);c.lineTo(w*.22,h*.8);c.closePath();c.fill()});
    win(-5.9,2.2,-1.0,2.0,1.6,PI/2);B(.1,2.4,.5,0xd8c8a8,-5.78,2.2,-2.3,{ns:true});B(.1,2.4,.5,0xd8c8a8,-5.78,2.2,.3,{ns:true});plant(-5.4,-2.8,1.1);
    clock(5.5,2.8,-4.34);
    floorDecal(root,5.2,3.4,(c,w,h)=>{c.fillStyle='#2f4f8a';c.fillRect(0,0,w,h);c.strokeStyle='#e8d8a8';c.lineWidth=5;c.strokeRect(10,10,w-20,h-20);c.strokeStyle='#8ab0e8';c.lineWidth=3;c.strokeRect(24,24,w-48,h-48);c.fillStyle='#e8d8a8';for(let i=0;i<6;i++){c.beginPath();c.arc(w*(.15+i*.14),h/2,10,0,PI*2);c.fill()}},0,.4,.03);
    B(1.4,.1,.8,0x6a4426,.4,.5,-.5);for(const dx of[-.6,.6])for(const dz of[-.3,.3])B(.08,.5,.08,0x4a3018,.4+dx,.25,-.5+dz,{ns:true});
    for(let i=0;i<3;i++)M(cyl(.06,.13,10),[0xe83a3a,0xffd23f,0x3ad86a][i],-.1+i*.2,.62,-.7);B(.3,.18,.12,0xffa83a,.8,.6,-.4,{ns:true});B(.14,.04,.1,0x1a1a20,.5,.57,-.3,{ns:true});B(.14,.04,.1,0xe83a3a,.75,.57,-.25,{ns:true});
    B(2.8,.45,1.0,0x8a3a4a,0,.3,3.4);B(2.8,.85,.3,0x8a3a4a,0,.82,3.82,{ns:true});B(.3,.6,1.0,0x7a2a3a,-1.5,.55,3.4,{ns:true});B(.3,.6,1.0,0x7a2a3a,1.5,.55,3.4,{ns:true});
    for(const [dx,c] of[[-.8,0xffd23f],[.8,0x3ab8e8]])B(.5,.45,.14,c,dx,.78,3.6,{ns:true});
    M(sph(.5),0x3ab8a0,-2.7,.4,1.8).scale.set(1,.7,1);M(sph(.5),0xe8706a,4.4,.4,-2.6).scale.set(1,.7,1);
    B(.05,1.9,.05,0x2a2a30,3.3,.95,-1.6,{ns:true});M(new THREE.ConeGeometry(.3,.35,16),0xf4e8c8,3.3,1.95,-1.6,0xffe8b0);
    const L=new THREE.PointLight(0xffc880,.6,16);L.position.set(0,3.0,1);root.add(L);
    addNpc(o,-1.5,.9,PI,{pose:'game',age:16,male:false,outfit:OUT(0xa0d8b0)});
  })();
})();
