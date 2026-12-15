/* ===== 야외 장소 다듬기: 공원 · 한강 · 놀이공원 =====
 * 잔디와 광장만 휑하던 곳에 꽃밭·분수·오리·정자·텐트·자전거·노점·롤러코스터·깃발·간판 같은 것을 더한다.
 * (카메라가 보는 쪽 — 뒤쪽과 왼쪽 — 위주로 놓는다) */
(function(){
  const PI=Math.PI;
  const kit=(root,B)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1,side:op!=null?THREE.DoubleSide:THREE.FrontSide}));m.position.set(x,y,z);m.castShadow=false;root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||14),sph=r=>new THREE.SphereGeometry(r,12,9);
    const flowers=(x,z,w,d,cols)=>{B(w,.18,d,0x6a4a2a,x,.1,z,{ns:true});for(let i=0;i<Math.round(w*d*2.2);i++){const fx=x-w/2+.2+((i*53)%100)/100*(w-.4),fz=z-d/2+.2+((i*31)%100)/100*(d-.4);M(sph(.13),cols[i%cols.length],fx,.32+((i*7)%3)*.04,fz);B(.03,.18,.03,0x3a8a3a,fx,.2,fz,{ns:true})}};
    const hedge=(x,z,w,d)=>{B(w,.8,d,0x2f7a3a,x,.4,z,{ns:true});B(w-.2,.2,d-.2,0x3a8a46,x,.85,z,{ns:true})};
    const bike=(x,z,ry,c)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);for(const dx of[-.55,.55]){const w=new THREE.Mesh(new THREE.TorusGeometry(.32,.04,8,18),new THREE.MeshLambertMaterial({color:0x2a2a30}));w.position.set(dx,.34,0);g.add(w)}const bx=(bw,bh,bd,col,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),new THREE.MeshLambertMaterial({color:col}));m.position.set(px,py,pz);g.add(m);return m};bx(.9,.06,.06,c,0,.55,0);bx(.05,.4,.05,c,-.3,.4,0).rotation.z=.3;bx(.05,.45,.05,c,.3,.45,0).rotation.z=-.3;bx(.28,.05,.16,0x2a2a30,-.3,.75,0);bx(.05,.05,.4,0x2a2a30,.55,.78,0)};
    const sign=(x,y,z,w,h,txt,bg,fg,ry)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=5;c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg;c.font="bold "+Math.round(ch*.46)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2)},root,x,y,z,ry);
    const stall=(x,z,col1,col2,label,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);const bx=(bw,bh,bd,c,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),new THREE.MeshLambertMaterial({color:c}));m.position.set(px,py,pz);g.add(m);return m};
      bx(2.2,1.0,1.2,0xf4f0e0,0,.5,0);bx(2.3,.1,1.3,0xb8986a,0,1.05,0);for(const dx of[-1.05,1.05])bx(.1,2.2,.1,0x8a6a40,dx,1.1,-.5);
      for(let i=0;i<8;i++)bx(.3,.08,1.5,i%2?col1:col2,-1.05+i*.3,2.25,-.1).rotation.x=.2;
      const m=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.4),new THREE.MeshBasicMaterial({map:(()=>{const cv=document.createElement('canvas');cv.width=320;cv.height=80;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,320,80);c.fillStyle='#c33';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(label,160,42);return new THREE.CanvasTexture(cv)})()}));m.position.set(0,1.75,.62);g.add(m);return g};
    const tent=(x,z,c,ry)=>{const m=M(new THREE.ConeGeometry(1.1,1.2,4),c,x,.6,z);m.rotation.y=PI/4+(ry||0);m.scale.set(1,1,1.2);B(.5,.6,.04,0x2a2a30,x,.32,z+.65,{ns:true})};
    const duck=(x,z)=>{M(sph(.22),0xfff0a0,x,.2,z).scale.set(1.2,.8,1);M(sph(.13),0xffe070,x+.2,.36,z);M(new THREE.ConeGeometry(.05,.1,5),0xff9a2a,x+.32,.36,z).rotation.z=-PI/2};
    return {M,cyl,sph,flowers,hedge,bike,sign,stall,tent,duck};
  };

  /* 🌸 공원 */
  aug('park',(root,B,o,tick)=>{
    const {M,cyl,sph,flowers,hedge,bike,sign,stall,duck}=kit(root,B);
    /* 꽃밭·산울타리 */
    flowers(-5.5,-5.5,3.6,2.2,[0xff8fb8,0xffe08a,0xc78cff,0xffffff]);flowers(-6,2.5,3,2,[0xff6a8a,0xffd23f,0xffffff,0xff9a4a]);flowers(13,-9,4,2,[0xff8fb8,0xffe08a,0x9ad8ff]);
    hedge(1,-10.7,10,.9);hedge(-12,5.4,.9,6);hedge(13.5,3,.9,7);
    /* 분수와 오리 */
    M(cyl(.9,.5,20),0xe8e4d8,6,.3,-3);M(cyl(.7,.12,20),0x9fd8ff,6,.6,-3,0x2a5a8a,.8);M(cyl(.12,1.5,10),0xe8e4d8,6,1.2,-3);
    for(let k=0;k<8;k++){const a=k/8*PI*2;const w=M(cyl(.03,.9,6),0xcfeaff,6+Math.cos(a)*.45,1.7,-3+Math.sin(a)*.45,0x6ab0e8,.55);w.rotation.z=Math.cos(a)*.5;w.rotation.x=-Math.sin(a)*.5}
    M(sph(.3),0xcfeaff,6,2.1,-3,0x6ab0e8,.55);
    duck(3,-1.8);duck(8.4,-4.6);duck(9.6,-.6);duck(2.4,-5.8);
    /* 정자 */
    for(const [dx,dz] of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])B(.22,2.6,.22,0xb8452a,-13+dx,1.3,-7+dz);
    const roof=M(new THREE.ConeGeometry(2.9,1.4,4),0x5a3a2a,-13,3.3,-7);roof.rotation.y=PI/4;B(3.6,.15,3.6,0xb8452a,-13,2.65,-7,{ns:true});B(3,.12,3,0xc8a878,-13,.15,-7,{ns:true});B(2.2,.12,.6,0x8a5a2b,-13,.5,-6.2,{ns:true});
    /* 노점·표지판·자전거 */
    stall(-6,8.4,0xff8fb8,0xffffff,'아이스크림',0);stall(-2.5,8.4,0xffd23f,0xffffff,'호떡',0);
    sign(12.6,1.8,7.4,2.6,.9,'시민공원 ♣','#2f6a3a','#ffffff');B(.12,1.8,.12,0x6a4a2a,11.4,.9,7.4,{ns:true});B(.12,1.8,.12,0x6a4a2a,13.8,.9,7.4,{ns:true});
    bike(11.6,3.8,.4,0xe84a4a);bike(11.6,4.8,.4,0x3a8ae8);bike(11.6,5.8,.4,0xffd23f);
    for(const [x,z] of[[4,4.9],[-5,-7.6],[12,-4]]){M(cyl(.26,.7,10),0x4a6a8a,x,.35,z);M(cyl(.28,.06,10),0x2a3a4a,x,.73,z)}
    /* 연과 풍선, 벚꽃잎 */
    for(const [x,y,z,c] of[[-4,6.4,2.6,0xe83a3a],[-7,7.4,-1.5,0x3a8ae8],[3,7.0,-8,0xffd23f]]){const k=M(new THREE.BoxGeometry(.9,.9,.03),c,x,y,z);k.rotation.z=PI/4;M(new THREE.CylinderGeometry(.01,.01,y-.2,5),0xdddddd,x,y/2,z+.01)}
    for(const [x,z,c] of[[-7,9,0xff4a6a],[-6.4,9.3,0xffd23f],[-5.8,9.1,0x4aa0ff]]){M(sph(.34),c,x,2.6+(x%1)*.2,z);B(.02,2.3,.02,0xdddddd,x,1.3,z,{ns:true})}
    for(let k=0;k<30;k++)B(.1,.02,.1,0xffc8dc,-10+((k*47)%200)/10,.06,-9+((k*61)%160)/10,{ns:true});
    for(const [x,z,yaw] of[[-5,1.2,Math.PI],[-6.4,1.8,Math.PI*.6]]){const g=new THREE.Group();g.position.set(x,.1,z);g.rotation.y=yaw-Math.PI;root.add(g);chair(g,0,0,0x3a7a5a,0x3a7a5a);addNpc(o,x,z,yaw,{pose:'sit',age:x>-6?20:21,male:x<=-6,y:-.06})}
    B(2.4,.06,1.8,0xe85a7a,-5.7,.09,1.5,{ns:true});B(.5,.3,.4,0xb88a58,-5.6,.28,2.7,{ns:true});
  });

  /* 🌇 한강 */
  aug('hangang',(root,B,o,tick)=>{
    const {M,cyl,sph,flowers,hedge,bike,sign,stall,tent,duck}=kit(root,B);
    /* 노을 해와 다리 불빛 */
    const sun=M(new THREE.CircleGeometry(4,28),0xffb060,-6,5.5,-26,0xff8a30);
    for(let i=0;i<8;i++)glow(.3,.3,.3,0xfff0b0,-24+i*7,5.4,-17.2,root);
    /* 텐트와 돗자리 */
    tent(8,5,0x3a8ae8);tent(11,6.2,0xff8a4a,.2);tent(5,8,0x7aff9a,-.2);B(4,.05,3,0xf4f0e0,8,.1,7.4,{ns:true});
    for(let i=0;i<4;i++)B(.3,.5,.3,[0xcc2f3f,0xe0b04a,0x3add8a,0x4a7acc][i],7+i*.5,.3,7.4,{ns:true});
    /* 자전거 대여소 */
    sign(-11,1.6,-3.2,2.6,.8,'자전거 대여','#1a3a6a','#ffffff');B(.12,1.6,.12,0x6a6a72,-12.1,.8,-3.2,{ns:true});B(.12,1.6,.12,0x6a6a72,-9.9,.8,-3.2,{ns:true});
    for(let k=0;k<5;k++)bike(-12+k*.9,-1.8,PI/2,[0xe84a4a,0x3a8ae8,0xffd23f,0x3add8a,0xff8a3a][k]);
    /* 푸드트럭과 치킨 */
    B(3.4,1.8,1.8,0xf4f0e0,12,.9,2);B(3.5,.15,1.9,0xcc2f3f,12,1.9,2,{ns:true});B(1.8,.8,.05,0x2a2a30,12,1.2,1.08,{ns:true,});glow(1.6,.6,.04,0xffd88a,12,1.2,1.1,root);sign(12,2.7,1.2,2.4,.6,'치킨·라면','#cc2f3f','#ffffff');
    for(const dx of[-1.2,1.2]){M(cyl(.3,.2,14),0x2a2a30,12+dx,.2,3.1).rotation.x=PI/2}
    /* 줄전구 */
    for(let k=0;k<20;k++)glow(.12,.12,.12,[0xffe08a,0xff8fb8,0x8fd3ff][k%3],-9.5+k*1.0,3.4-Math.sin(k*.35)*.18,-3.6,root);
    for(const x of[-10,10])B(.1,3.5,.1,0x4a4a56,x,1.75,-3.6,{ns:true});
    /* 백조 보트 */
    for(const [x,z] of[[4,-9],[-6,-11.5],[12,-12]]){M(sph(.55),0xffffff,x,.3,z).scale.set(1.3,.6,.9);M(new THREE.CylinderGeometry(.08,.1,.7,8),0xffffff,x+.55,.75,z);M(sph(.14),0xffffff,x+.55,1.15,z);M(new THREE.ConeGeometry(.05,.14,5),0xff9a2a,x+.7,1.15,z).rotation.z=-PI/2}
    /* 버스킹: 기타와 앰프 */
    B(.6,.5,.4,0x2a2a30,-8,.25,2.2);B(.6,.04,.4,0x6a4a2a,-8.4,.05,3.2,{ns:true});
    addNpc(o,-8.6,3.0,PI*.8,{pose:'idle',age:25,male:true});addNpc(o,-6.8,3.8,PI*1.1,{pose:'sit',age:22,male:false,y:.1});addNpc(o,-5.8,4.4,PI*1.2,{pose:'sit',age:23,male:true,y:.1});
    flowers(-5,-3.3,5,1.2,[0xffd23f,0xff8fb8,0xffffff]);flowers(5,-3.3,5,1.2,[0xff6a8a,0xffd23f,0xc78cff]);
  });

  /* 🎡 놀이공원 */
  aug('amuse',(root,B,o,tick)=>{
    const {M,cyl,sph,flowers,hedge,sign,stall}=kit(root,B);
    /* 광장 모자이크 바닥 */
    const dec=canvasPlane(26,8,780,240,(c,w,h)=>{c.fillStyle='#f8ecd0';c.fillRect(0,0,w,h);for(let i=0;i<26;i++)for(let j=0;j<8;j++){c.fillStyle=['#ffd0e0','#d0e8ff','#fff0b0','#d8f0d0'][(i+j)%4];c.fillRect(i*30+2,j*30+2,26,26)}},root,0,.07,2);dec.rotation.x=-PI/2;
    /* 롤러코스터 레일 */
    for(let i=0;i<24;i++){const x=-24+i*1.1,y=3.6+Math.sin(i*.45)*2.4+Math.sin(i*.9)*.8;B(1.2,.18,.5,0xe83a3a,x,y,-14,{ns:true});B(.15,.15,.55,0xffd23f,x,y+.15,-14,{ns:true});if(i%3===0)B(.18,y,.18,0x8a8a92,x,y/2,-14,{ns:true})}
    for(const x of[-18,-12]){B(1.0,.5,.7,0x4a7acc,x,6.6+Math.sin((x+24)/1.1*.45)*2.4+.4,-14,{ns:true})}
    /* 자유낙하 타워 */
    B(.7,13,.7,0x4a7acc,14,6.5,-10,{ns:true});B(2.4,.5,2.4,0xe83a3a,14,9,-10,{ns:true});for(let k=0;k<4;k++)B(.4,.5,.4,0xffd23f,14+Math.cos(k*PI/2)*.9,8.6,-10+Math.sin(k*PI/2)*.9,{ns:true});M(new THREE.ConeGeometry(1.1,1.4,8),0xffd23f,14,13.5,-10);
    /* 입구 아치와 간판 */
    sign(-15,5.4,-3,6,1.2,'DREAM PARK','#2a2a6a','#ffd23f');for(const dx of[-2.8,2.8])B(.4,5.4,.4,0xe83a3a,-15+dx,2.7,-3,{ns:true});
    for(let k=0;k<12;k++)glow(.2,.2,.2,[0xffd23f,0xff8fb8,0x8fd3ff][k%3],-17.7+k*.5,4.7,-2.95,root);
    /* 노점 */
    stall(4,-.4,0xff4a6a,0xffffff,'팝콘',0);stall(-10,-1,0x4aa0ff,0xffffff,'솜사탕',0);stall(13,3,0xffd23f,0xffffff,'핫도그',-.4);
    for(let k=0;k<4;k++){M(cyl(.35,.5,14),[0xff8fb8,0xa0e8ff,0xffe08a,0xc78cff][k],-10.8+k*.5,1.4,-1.3)}
    /* 분수 */
    M(cyl(2.2,.5,26),0xe8e4d8,-2,.3,-4);M(cyl(1.9,.2,26),0x9fd8ff,-2,.55,-4,0x2a5a8a,.8);M(cyl(.3,1.4,10),0xe8e4d8,-2,1.2,-4);
    for(let k=0;k<10;k++){const a=k/10*PI*2;const w=M(cyl(.04,1.4,6),0xcfeaff,-2+Math.cos(a)*.7,1.9,-4+Math.sin(a)*.7,0x6ab0e8,.55);w.rotation.z=Math.cos(a)*.6;w.rotation.x=-Math.sin(a)*.6}
    /* 깃발 줄과 가로등 */
    for(const x of[-14,14])B(.15,5,.15,0x8a8a92,x,2.5,6.5,{ns:true});
    for(let k=0;k<22;k++){const x=-14+k*1.3;const f=M(new THREE.ConeGeometry(.28,.6,3),[0xff4a6a,0xffd23f,0x4aa0ff,0x4add8a][k%4],x,4.6-Math.sin(k/22*PI)*.8*-1,6.5);f.rotation.z=PI}
    for(const x of[-12,-3,6,15])B(.14,3.4,.14,0x4a4a56,x,1.7,8.2,{ns:true}),M(sph(.28),0xfff4c8,x,3.5,8.2,0xffe8a0);
    /* 꽃밭과 산울타리 */
    flowers(-14,2,4,2,[0xff8fb8,0xffe08a,0xc78cff]);flowers(16,6,4,2,[0xff6a8a,0xffd23f,0xffffff]);hedge(-14,5,4.2,.8);hedge(16,9,4.2,.8);
    /* 구름 */
    for(const [x,y,z,s] of[[-16,15,-18,2],[4,17,-22,2.6],[20,14,-16,1.8]]){for(let k=0;k<4;k++)M(sph(s*(.9-k*.1)),0xffffff,x+k*s*.9,y+(k%2)*.4,z)}
    addNpc(o,-2,-1.5,Math.PI,{pose:'idle',age:8,male:false,scale:.6});addNpc(o,8,2.4,1.1,{pose:'idle',age:24,male:true});
  });
})();
