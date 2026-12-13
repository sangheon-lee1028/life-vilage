/* ===== 부사관·장교 전용 장면 3곳 =====
 * training_ground 분대 전투 훈련장(부사관) · command_post 대대 지휘소(장교) · army_bbq 부대 고기 파티(병사 복무·부사관·장교 공통) */
(function(){
  const PI=Math.PI;
  const FAT=(cap)=>({top:0x4f5f3a,bottom:0x3f4d2e,shoe:0x222222,jacket:null,tie:null,skirt:false,ribbon:null,cap:cap===false?null:0x3d4a2c});
  const OFF=()=>({top:0x4f5f3a,bottom:0x3f4d2e,shoe:0x222222,jacket:0x3d4a2c,tie:null,skirt:false,ribbon:null,cap:0x2f3a22});
  const tools=(root,B)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1,side:op!=null?THREE.DoubleSide:THREE.FrontSide}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||14),sph=r=>new THREE.SphereGeometry(r,12,9);
    const sign=(x,y,z,w,h,txt,bg,fg,ry)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=5;c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg;c.font="bold "+Math.round(ch*.42)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2)},root,x,y,z,ry);
    const flag=(x,z,col)=>{B(.1,5,.1,0xb8b8c0,x,2.5,z,{ns:true});B(1.3,.8,.04,col||0xd83a3a,x+.7,4.5,z,{ns:true})};
    const tree=(x,z,s)=>{treeIn(root,x,z,s||1)};
    return {M,cyl,sph,sign,flag,tree};
  };
  const outdoor=(key,gc,cam,env,bg)=>{const {root,cx}=newRoot(),B=Bx(root);ground(root,60,44,gc);const o=regScene(key,{root,cx,big:true,spots:{stand:{x:-2,y:0,z:5.2,yaw:PI*.9},sit:{x:-2,y:0,z:5.2,yaw:PI*.9}},cam,env,bg});return {root,B,o}};

  /* 🎯 분대 전투 훈련장: 장애물 코스, 철조망 포복, 사격 레인, 교관 단상 */
  (function(){
    const {root,B,o}=outdoor('training_ground',0xb89a6a,{pos:[14,10,14],look:[0,1,-1]},{hemi:.9,sun:.9},0xbfe4ff);
    const {M,cyl,sph,sign,flag,tree}=tools(root,B);
    /* 흙길과 구역 구분 */
    B(30,.06,3,0xa88a5a,0,.06,5.6,{ns:true});B(30,.04,.2,0xffffff,0,.1,3.9,{ns:true});
    /* 장애물 코스 (왼쪽): 낮은 벽, 허들, 외줄 로프 네트, 타이어 */
    B(.5,1.2,3,0x8a6a3a,-9,.6,-3);B(.5,1.8,3,0x8a6a3a,-6.4,.9,-3);B(.5,2.4,3,0x8a6a3a,-3.8,1.2,-3);
    for(let k=0;k<3;k++){B(.2,.7,.2,0x6a4a20,-9.4+k*1.1,.35,.2,{ns:true});B(.2,.7,.2,0x6a4a20,-9.4+k*1.1,.35,1.4,{ns:true});B(.12,.12,1.4,0x8a6a3a,-9.4+k*1.1,.75,.8,{ns:true})}
    for(let i=0;i<5;i++)M(new THREE.TorusGeometry(.4,.14,8,16),0x1a1a1e,-10+i*.9,.18,2.8).rotation.x=PI/2;
    for(let i=0;i<7;i++)B(.04,2.4,.04,0x6a4a20,-8+i*.3,1.2,-5.8,{ns:true});for(let r=0;r<6;r++)B(2.0,.04,.04,0x6a4a20,-7,.4+r*.4,-5.8,{ns:true});B(.2,2.6,.2,0x5a3a18,-9,1.3,-5.8);B(.2,2.6,.2,0x5a3a18,-5.2,1.3,-5.8);B(4,.14,.14,0x5a3a18,-7.1,2.6,-5.8);
    /* 철조망 포복 구간: 모래주머니와 가시철사, 흙 웅덩이 */
    B(7,.05,2.6,0x8a6a3a,3,.08,-1.2,{ns:true});for(let k=0;k<7;k++)B(.1,.55,.1,0x4a4a52,-.2+k*1.0,.3,-2.4,{ns:true});for(let r=0;r<3;r++)B(7,.03,.03,0x8a8a92,3,.35+r*.0,-2.4+0,{ns:true});
    for(let k=0;k<7;k++)B(.1,.5,.1,0x4a4a52,-.2+k*1.0,.3,.0,{ns:true});B(7,.03,.03,0x8a8a92,3,.55,-2.4,{ns:true});B(7,.03,.03,0x8a8a92,3,.55,0,{ns:true});
    for(let k=0;k<9;k++)B(.5,.18,.3,0xc8a870,-.4+k*.8,.12,-3.0,{ns:true});
    /* 사격 레인(오른쪽): 모래주머니 사대, 표적 */
    for(let k=0;k<3;k++){B(2,.45,.5,0xc8a870,7+k*2.1,.22,3.0);B(2,.2,.5,0xb89a60,7+k*2.1,.55,3.0,{ns:true})}
    for(let k=0;k<3;k++){B(.05,1.5,.05,0x6a4a20,7+k*2.1,1.1,-6,{ns:true});const t=M(cyl(.5,.05,20),0xf4f4f0,7+k*2.1,1.5,-6);t.rotation.x=PI/2;M(cyl(.34,.06,20),0xd83a3a,7+k*2.1,1.5,-5.97).rotation.x=PI/2;M(cyl(.14,.08,16),0xf4f4f0,7+k*2.1,1.5,-5.94).rotation.x=PI/2}
    B(14,.5,.2,0x6a5a3a,10,.25,-6.5);
    /* 교관 단상(감시탑)과 깃발, 천막 */
    B(1.8,.2,1.8,0x6a5a3a,2,3.0,5.8);for(const [dx,dz] of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])B(.14,3,.14,0x5a4a2a,2+dx,1.5,5.8+dz,{ns:true});B(.14,1.0,1.8,0x6a5a3a,2.9,3.6,5.8,{ns:true});
    for(let k=0;k<6;k++)B(.9,.12,.5,0x6a5a3a,.7+k*.0,.3+k*.5,5.8+3,{ns:true});
    flag(-14,-6,0x2a5aa8);
    sign(-1,2.8,-6.6,4,.8,'분대 전투 훈련장','#3d4a2c','#ffe8a8');B(.1,2.6,.1,0x5a4a2a,-3.1,1.3,-6.6,{ns:true});B(.1,2.6,.1,0x5a4a2a,1.1,1.3,-6.6,{ns:true});
    for(const [x,z,w,d] of[[-14,3,5,3.6]]){B(w,.1,d,0x4a5a2e,x,2.5,z);for(const dx of[-w/2+.2,w/2-.2])for(const dz of[-d/2+.2,d/2-.2])B(.12,2.5,.12,0x5a4a2a,x+dx,1.25,z+dz,{ns:true});B(2.4,.1,.6,0x8a6a3a,x,.45,z,{ns:true})}
    for(const [x,z] of[[-18,-10],[16,-12],[18,6],[-17,9]])tree(x,z,1.2);
    /* 훈련 중인 병사들과 교관(부사관) */
    addNpc(o,-8,-1.0,0,{pose:'lift',age:21,male:true,outfit:FAT(true)});addNpc(o,-5.2,-1.0,.2,{pose:'lift',age:22,male:true,outfit:FAT(true)});addNpc(o,2.2,-.9,-.4,{pose:'idle',age:21,male:true,outfit:FAT(true)});addNpc(o,8,4.0,PI,{pose:'idle',age:20,male:false,outfit:FAT(true)});addNpc(o,10,4.0,PI,{pose:'idle',age:21,male:true,outfit:FAT(true)});
    addNpc(o,2,5.8,PI*.8,{job:'장교',pose:'idle',y:3.1,age:30,male:true,outfit:OFF()});addNpc(o,-13,3.2,PI*.6,{pose:'sit',age:22,male:true,y:0,outfit:FAT(true)});addNpc(o,-14.8,3.4,PI*.4,{pose:'sit',age:21,male:true,outfit:FAT(true)});
    o.tick=(T)=>{};
  })();

  /* 📡 대대 지휘소 (14x10x4.4) */
  (function(){
    const {root,B,o}=homeScene('command_post',14,10,4.4,0x3a4048,0x4a5058,0x20262c,'carpet',null,{stand:{x:0,y:0,z:3.2,yaw:PI},sit:{x:0,y:0,z:3.2,yaw:PI}},{pos:[8.6,6.0,7.6],look:[0,1.2,-.8]},{hemi:.85,sun:.2},0x1a2028);
    const {M,cyl,sph,sign,flag}=tools(root,B);
    /* 앞 대형 상황판: 작전 지도 */
    B(6.6,2.8,.18,0x05070c,0,3.0,-4.36);
    const cv=document.createElement('canvas');cv.width=660;cv.height=280;const g=cv.getContext('2d');const tex=new THREE.CanvasTexture(cv);const scr=new THREE.Mesh(new THREE.PlaneGeometry(6.4,2.7),new THREE.MeshBasicMaterial({map:tex}));scr.position.set(0,3.0,-4.26);root.add(scr);
    const draw=T=>{g.fillStyle='#0a1a14';g.fillRect(0,0,660,280);g.strokeStyle='#1a4a34';g.lineWidth=1;for(let x=0;x<660;x+=33){g.beginPath();g.moveTo(x,0);g.lineTo(x,280);g.stroke()}for(let y=0;y<280;y+=28){g.beginPath();g.moveTo(0,y);g.lineTo(660,y);g.stroke()}
      g.strokeStyle='#4a7a5a';g.lineWidth=3;g.beginPath();g.moveTo(0,160);g.bezierCurveTo(140,100,220,220,330,150);g.bezierCurveTo(430,90,520,200,660,140);g.stroke();g.beginPath();g.moveTo(120,0);g.bezierCurveTo(160,90,100,170,180,280);g.stroke();
      for(const [x,y,c] of[[110,90,'#4a8aff'],[200,200,'#4a8aff'],[300,120,'#4a8aff'],[470,70,'#ff4a4a'],[560,170,'#ff4a4a'],[420,210,'#ff4a4a']]){g.fillStyle=c;g.fillRect(x-14,y-9,28,18);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(x-14,y-9,28,18)}
      const bx=((T*20)%360)+60;g.strokeStyle='#ffd23f';g.setLineDash([6,5]);g.beginPath();g.moveTo(110,90);g.lineTo(bx,120+Math.sin(T)*8);g.stroke();g.setLineDash([]);
      g.fillStyle='#7aff9a';g.font="bold 20px 'Malgun Gothic',sans-serif";g.fillText('상황판 · 제1대대 작전지역',14,28);g.fillStyle=(Math.floor(T*2)%2)?'#ff4a4a':'#7a1a1a';g.beginPath();g.arc(620,24,10,0,PI*2);g.fill();g.fillStyle='#ffd23f';g.fillText('경계 태세: 2단계',14,268);tex.needsUpdate=true};
    draw(0);
    B(2.4,1.4,.1,0x05070c,-4.8,2.8,-4.36);canvasPlane(2.2,1.2,220,120,(c,w,h)=>{c.fillStyle='#0c1420';c.fillRect(0,0,w,h);c.fillStyle='#7ad8ff';c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('통신 점검',12,30);c.fillStyle='#7aff9a';['중대 ○','1중대 정상','2중대 정상','3중대 점검'].forEach((t,i)=>c.fillText(t,12,58+i*24))},root,-4.8,2.8,-4.26);
    B(2.4,1.4,.1,0x05070c,4.8,2.8,-4.36);canvasPlane(2.2,1.2,220,120,(c,w,h)=>{c.fillStyle='#14100a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 20px 'Malgun Gothic',sans-serif";c.fillText('기상 · 가시거리',12,30);c.fillStyle='#fff';['맑음 18℃','바람 3m/s','가시 12km'].forEach((t,i)=>c.fillText(t,12,62+i*28))},root,4.8,2.8,-4.26);
    /* 태극기·부대기, 시계 3개 */
    B(.05,2.4,.05,0xb8b8c0,-6.4,1.4,-4.0,{ns:true});B(1.3,.85,.04,0xffffff,-5.75,2.3,-4.0,{ns:true});M(sph(.2),0xd83a3a,-5.74,2.34,-3.98);B(.05,2.4,.05,0xb8b8c0,6.4,1.4,-4.0,{ns:true});B(1.3,.85,.04,0x2a5aa8,6.35,2.3,-4.0,{ns:true});
    for(let k=0;k<3;k++){canvasPlane(.5,.5,100,100,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,w/2-3,0,PI*2);c.fill();c.strokeStyle='#222';c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h*.2);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w*.7,h*.6);c.stroke()},root,-1.4+k*1.4,4.0,-4.3)}
    sign(0,4.1,-4.28,2.4,.4,'대대 지휘소 · 보안 구역','#3d4a2c','#ffe8a8');
    /* 중앙 지도 테이블 (지형 모형) */
    B(4.6,.9,2.6,0x3a2a1a,0,.45,-.6);B(4.4,.1,2.4,0x6a8a4a,0,.95,-.6,{ns:true});
    for(const [x,z,h,c] of[[-1.4,-.6,.5,0x7a6a4a],[-.6,-1.2,.7,0x8a7a5a],[.4,-.4,.4,0x6a5a3a],[1.2,-1.0,.6,0x7a6a4a]])B(1.0,h,.8,c,x,.95+h/2,z,{ns:true});
    for(const [x,z,c] of[[-1.6,-1.4,0x4a8aff],[-.4,.2,0x4a8aff],[1.4,-.2,0xff4a4a],[.6,-1.4,0xff4a4a]]){B(.18,.18,.18,c,x,1.15,z,{ns:true})}
    for(const dx of[-2.1,2.1])for(const dz of[-.9,.9])B(.14,.9,.14,0x2a1a10,dx,.45,-.6+dz,{ns:true});
    B(.5,.06,.4,0xf4f4f0,-1.6,1.03,.4,{ns:true});M(cyl(.05,.5,8),0xd83a3a,-1.0,1.2,.4).rotation.z=PI/2;
    /* 통신병·상황병 데스크 */
    for(let i=0;i<3;i++){const x=-5.2+i*2.0;B(1.8,.1,.9,0x3a3a44,x,1.0,2.2-0);B(.1,.95,.8,0x20242a,x-.8,.5,2.2,{ns:true});B(.1,.95,.8,0x20242a,x+.8,.5,2.2,{ns:true});
      for(let m=0;m<2;m++){B(.5,.34,.04,0x05070c,x-.28+m*.56,1.4,1.9,{ns:true});glow(.44,.28,.02,[0x1a6a4a,0x1a3a8a][(i+m)%2],x-.28+m*.56,1.4,1.93,root)}
      B(.3,.25,.3,0x2a2a30,x+.5,1.18,2.4,{ns:true});M(cyl(.05,.12,8),0xd83a3a,x-.5,1.1,2.4);
      B(.54,.08,.54,0x20242a,x,.5,3.0);B(.54,.5,.07,0x20242a,x,.82,3.26,{ns:true});
      addNpc(o,x,3.0,PI,{pose:'study',age:21+i,male:i!==1,outfit:FAT(false)})}
    addNpc(o,2.2,.6,-PI*.7,{job:'장교',pose:'idle',age:33,male:true,outfit:OFF()});addNpc(o,-2.6,-2.4,PI*.3,{job:'장교',pose:'idle',age:29,male:false,outfit:OFF()});
    B(.5,1.0,.5,0x2a2a32,6.4,.5,2.4);glow(.3,.04,.3,0xff4a4a,6.4,1.02,2.4,root);
    for(const x of[-4,0,4])for(const z of[-2,1.2])glow(2.0,.06,.4,0x9ac8ff,x,4.3,z,root);
    const alarm=glow(.4,.3,.4,0xff2a2a,-6.6,4.0,-4.0,root);
    o.tick=(T)=>{if(Math.floor(T*4)!==o._l){o._l=Math.floor(T*4);draw(T)}alarm.visible=Math.sin(T*3)>.4};
  })();

  /* 🍖 부대 고기 파티: 막사 앞마당, 불판, 군용 천막, 둘러앉은 병사들 */
  (function(){
    const {root,B,o}=outdoor('army_bbq',0x8aa860,{pos:[12,8.6,13],look:[0,1,-1.6]},{hemi:.85,sun:.7},0xf6c8a8);
    const {M,cyl,sph,sign,flag,tree}=tools(root,B);
    /* 뒤쪽 막사 건물과 국기 게양대 */
    B(26,3.6,5,0xc8c4a8,0,1.8,-9.6);B(26,.4,5.4,0x4a5a3a,0,3.8,-9.6);for(let k=0;k<8;k++){B(1.4,1.2,.1,0x9fd8ff,-10.5+k*3,2.0,-7.1,{ns:true})}B(1.6,2.4,.1,0x5a4a3a,0,1.2,-7.08,{ns:true});
    sign(0,3.3,-7.0,5,.7,'제 1 중대 · 단결 회식','#3d4a2c','#ffe8a8');
    B(.12,6,.12,0xb8b8c0,-12,3,-5.5,{ns:true});B(1.4,.9,.04,0xffffff,-11.3,5.4,-5.5,{ns:true});M(sph(.22),0xd83a3a,-11.3,5.44,-5.48);
    /* 군용 천막(위장망) */
    for(const [dx,dz] of[[-5,-3.4],[5,-3.4],[-5,3.4],[5,3.4]])B(.16,3.2,.16,0x5a4a2a,dx,1.6,dz,{ns:true});B(10.8,.14,.3,0x4a5a2e,0,3.3,-3.5);for(let k=0;k<6;k++)B(.9,.04,.3,[0x3d4a2c,0x6a7a42,0x4a3a20][k%3],-4.6+k*1.8,3.4,-3.5,{ns:true});
    /* 긴 테이블 2줄 + 불판 */
    const smoke=[];
    for(const z of[-1.6,1.6]){B(8.4,.12,1.5,0x8a6a3a,0,.95,z);for(const dx of[-3.8,3.8])B(.14,.95,1.3,0x5a4020,dx,.47,z,{ns:true});
      for(let k=0;k<3;k++){const gx=-2.8+k*2.8;B(1.0,.12,1.0,0x2a2a30,gx,1.05,z);M(cyl(.45,.06,18),0x3a3a44,gx,1.14,z);glow(.7,.04,.7,0xff6a2a,gx,1.08,z,root);
        for(let m=0;m<6;m++){const a=m*1.05;B(.34,.04,.2,[0xe88a8a,0xf4c8c8,0xe8a0a0][m%3],gx+Math.cos(a)*.22,1.18,z+Math.sin(a)*.22,{ns:true}).rotation.y=a}
        smoke.push(steam(root,gx,1.3,z,5,0xe8e8ec,1.8,.35,.22))}
      for(let k=0;k<4;k++){const px=-3.2+k*2.1;B(.6,.05,.4,0xf4f4f0,px,1.03,z+(z<0?.5:-.5),{ns:true});for(let l=0;l<3;l++)M(sph(.12),0x3ad86a,px-.1+l*.1,1.1,z+(z<0?.5:-.5));B(.2,.1,.2,0xc8683a,px+.3,1.08,z+(z<0?.45:-.45),{ns:true})}
      for(let k=0;k<7;k++)M(cyl(.06,.12,10),[0xf4ecdc,0xe8a838,0xc83a3a][k%3],-3.6+k*1.2,1.06,z+(z<0?.65:-.65))}
    /* 둘러앉은 병사들·간부 */
    const seat=(x,z,ry,pose,age,male,out)=>{B(.5,.06,.5,0x6a5a3a,x,.5,z);for(const dx of[-.2,.2])for(const dz of[-.2,.2])B(.05,.48,.05,0x3a2a14,x+dx,.24,z+dz,{ns:true});addNpc(o,x,z,ry,{pose,age,male,outfit:out})};
    for(let k=0;k<5;k++){seat(-3.6+k*1.8,-2.8,0,'sit',20+k,k%4!==1,FAT(k%2===0));}
    for(let k=0;k<5;k++){seat(-3.0+k*1.8,2.8,PI,'sit',21+k,k%3!==1,FAT(k%2===1));}
    addNpc(o,-4.6,0,PI/2,{job:'장교',pose:'wave',age:34,male:true,outfit:OFF()});addNpc(o,4.6,0,-PI/2,{pose:'clap',age:28,male:true,outfit:FAT(true)});
    /* 음료 박스, 아이스박스, 장작 더미, 줄전구, 풍선 */
    for(let k=0;k<3;k++)B(1.0,.6,.6,[0x2a6aa8,0xd83a3a,0xffd23f][k],6.6,.3+k*.0,-3+k*.9);B(.8,.5,.6,0x2a6aa8,-6.4,.25,-2.6);for(let k=0;k<4;k++)B(.4,.3,.3,0x6a4a20,-6.4+k*.0,.15+k*.3,3.6,{ns:true});
    for(let k=0;k<22;k++){glow(.14,.14,.14,[0xffe08a,0xff8fb8,0x8fd3ff][k%3],-5.2+k*.5,3.1-Math.sin(k*.4)*.2,-3.4,root);glow(.14,.14,.14,[0xffe08a,0xff8fb8,0x8fd3ff][k%3],-5.2+k*.5,3.1-Math.sin(k*.4)*.2,3.4,root)}
    for(const [x,z] of[[-8,-2],[9,1],[-9,5],[10,-4]])tree(x,z,1.2);
    const L=new THREE.PointLight(0xffb060,1.0,16);L.position.set(0,2.6,0);root.add(L);
    o.tick=(T,pose,me)=>{smoke.forEach(f=>f(T))};
  })();
})();
