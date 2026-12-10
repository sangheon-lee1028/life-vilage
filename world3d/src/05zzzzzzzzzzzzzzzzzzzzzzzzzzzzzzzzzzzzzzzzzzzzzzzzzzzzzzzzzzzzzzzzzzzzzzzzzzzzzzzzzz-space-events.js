/* ===== 우주 체류 중 이벤트 장면 2개 =====
 *  space_aurora : 정거장 큐폴라 창밖으로 보이는 오로라(궤도에서 본 지구의 밤)
 *  space_call   : 지구의 가족과 하는 영상통화 */
(function(){
  const PI=Math.PI;
  const POLO=(c)=>GKOUT(c,0x8a8a94,{jacket:null});
  const SU=(c)=>({top:c||0xf4f4f6,bottom:c||0xf4f4f6,jacket:0xf4f4f6,tie:null,skirt:false,ribbon:null,shoe:0xdddddd,cap:null,helmet:true,pack:true});
  const GL=(k,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);k.root.add(m);return m};
  function build(key,cam,env,drawView,vw,vh,crew,extra,pl){
    const k=GK(key,22,12,8,0xd8dce4,0xdfe4ec,0x8a9ab0,'tile',cam,env,0x04060e,{x:-1,y:1.7,z:2.4,yaw:PI});const{B,M,zb}=k;k.ticks=[];
    B(22,.4,12,0xd8dce4,0,-.2,0,{ns:true});
    issDetail(k,{garden:false});
    const st={t:0};B(vw+.9,vh+.8,.5,0x3a4252,0,3.9,zb+.3,{ns:true});
    canvasPlane(vw,vh,Math.round(vw*100),Math.round(vh*100),(c,w,h)=>drawView(c,w,h,st.t),k.root,0,3.9,zb+.6);const vit=CPS[CPS.length-1];
    M(new THREE.TorusGeometry(vw*.5+.35,.15,8,36),0x8a92a2,0,3.9,zb+.62).scale.set(1,vh/vw,1);
    const fl=[];crew.forEach(([x,z,yw,po,c,y,rz,rx],i)=>{addNpc(k.o,x,z,yw,{pose:po,y:y,age:32+i*4,male:i%2===0,outfit:POLO(c)});fl.push([k.o.npcs[k.o.npcs.length-1].p,y,rz,i,rx||0])});
    const ex=extra?extra(k,st):null;let nextRun=0;
    k.ticks.push((T)=>{st.t=T;if(T>=nextRun){vit.run();nextRun=T+.05}fl.forEach(([p,y,rz,i,rx])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.3;p.g.rotation.z=rz+Math.sin(T*.5+i)*.12;p.g.rotation.x=rx+Math.cos(T*.4+i)*.08});if(ex)ex(T)});
    GFIN(k);const base=k.o.tick;k.o.tick=(T,pose,me)=>{base(T);if(me){placePerson(me,k.o.cx+pl.x,pl.y+Math.sin(T*.8+9)*.3,pl.z,pl.yaw);me.g.rotation.z=pl.rz+Math.sin(T*.5+3)*.1}};
    return k}

  /* ---- 오로라 ---- */
  build('space_aurora',{pos:[0,3.6,14],look:[0,3.4,-3]},{hemi:.5,sun:.1},(c,w,h,t)=>{
    c.fillStyle='#02040c';c.fillRect(0,0,w,h);c.fillStyle='#fff';for(let i=0;i<150;i++){c.globalAlpha=.4+.5*Math.abs(Math.sin(t*.8+i));c.fillRect((i*173)%w,(i*89)%(h*.55),i%7===0?3:2,i%7===0?3:2)}c.globalAlpha=1;
    const eg=c.createRadialGradient(w/2,h*1.9,10,w/2,h*1.9,h*1.45);eg.addColorStop(0,'#06142e');eg.addColorStop(.8,'#0a2a5a');eg.addColorStop(.97,'#3a8ac8');eg.addColorStop(1,'rgba(100,200,255,0)');c.fillStyle=eg;c.fillRect(0,h*.4,w,h);
    c.fillStyle='#ffd88a';for(let i=0;i<70;i++)c.fillRect(((i*97)%w),h*.66+((i*53)%(h*.3)),2,2);
    c.globalCompositeOperation='lighter';
    for(let l=0;l<3;l++){const g=c.createLinearGradient(0,h*.15,0,h*.65);g.addColorStop(0,l===1?'rgba(170,90,255,0)':'rgba(40,255,150,0)');g.addColorStop(.5,l===1?'rgba(170,90,255,.45)':'rgba(60,255,160,.5)');g.addColorStop(1,'rgba(40,200,255,0)');c.fillStyle=g;
      for(let x=0;x<w;x+=5){const y=h*.42+Math.sin(x*.011+t*.6+l*1.7)*34+Math.sin(x*.027-t*.9+l)*14,hh=70+Math.sin(x*.019+t*.5+l*2)*50+l*14;c.globalAlpha=.55+.35*Math.sin(x*.02+t*1.3+l);c.fillRect(x,y-hh,5,hh+30)}}
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
  },9.4,5.4,[[-4.2,-2.6,PI,'idle',0x2a4a9a,4.2,.5,0],[-.8,-2.2,PI*1.05,'film',0xd83a3a,3.0,-.2,0],[3.4,-2.8,PI*.92,'idle',0x3aa86a,2.2,-1.3,.3],[6.4,-1.4,PI*1.2,'wave',0xe8a838,4.8,.9,0]],(k,st)=>{
    const g1=k.lamp(0,3.8,-3,0x6aff9a,.8,16);return (T)=>{g1.intensity=.55+Math.sin(T*.8)*.25}},{x:1.6,y:3.4,z:-.6,yaw:PI,rz:.35});

  /* ---- 가족과 영상통화 ---- */
  build('space_call',{pos:[1.5,3.6,14],look:[0,3.4,-3]},{hemi:.85,sun:.15},(c,w,h,t)=>{
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7ac4f4');g.addColorStop(1,'#d8f0ff');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#4aa84a';c.fillRect(0,h*.72,w,h);c.fillStyle='#ffe27a';c.beginPath();c.arc(w*.86,h*.2,40,0,PI*2);c.fill();
    c.fillStyle='#e8c89a';c.fillRect(w*.08,h*.38,w*.3,h*.38);c.fillStyle='#c8483a';c.beginPath();c.moveTo(w*.06,h*.38);c.lineTo(w*.23,h*.14);c.lineTo(w*.4,h*.38);c.fill();c.fillStyle='#6a4a2a';c.fillRect(w*.2,h*.56,w*.06,h*.2);c.fillStyle='#9ad8ff';c.fillRect(w*.11,h*.46,w*.06,h*.08);c.fillRect(w*.3,h*.46,w*.06,h*.08);
    const person=(x,y,s,col,i)=>{c.fillStyle=col;c.fillRect(x-14*s,y,28*s,46*s);c.fillStyle='#f0c8a0';c.beginPath();c.arc(x,y-10*s,13*s,0,PI*2);c.fill();c.fillStyle='#2a2a2a';c.fillRect(x-6*s,y-12*s,3*s,3*s);c.fillRect(x+3*s,y-12*s,3*s,3*s);c.strokeStyle='#f0c8a0';c.lineWidth=6*s;const a=Math.sin(t*5+i*2)*.7;c.beginPath();c.moveTo(x+14*s,y+8*s);c.lineTo(x+(30+Math.cos(a)*10)*s,y-(14+Math.sin(a)*16)*s);c.stroke();c.beginPath();c.moveTo(x-14*s,y+8*s);c.lineTo(x-24*s,y+24*s);c.stroke()};
    person(w*.52,h*.52,1.5,'#e8608a',0);person(w*.66,h*.5,1.6,'#3a6ae8',1);person(w*.77,h*.62,1.1,'#f4d83a',2);person(w*.88,h*.66,.9,'#3aa86a',3);
    for(let i=0;i<6;i++){const u=((t*.5+i/6)%1);c.fillStyle=`rgba(255,100,150,${1-u})`;c.font='bold 34px sans-serif';c.fillText('♥',w*(.45+i*.08),h*(.4-u*.3))}
    c.fillStyle='rgba(8,14,30,.82)';c.fillRect(0,h-44,w,44);c.fillStyle='#8fffd0';c.font="bold 24px 'Malgun Gothic',sans-serif";c.fillText('● LIVE  지구 ↔ 정거장 영상통화 · 신호 양호',16,h-14);for(let i=0;i<4;i++){c.fillStyle=i<3||Math.sin(t*4)>0?'#3aff7a':'#1a4a2a';c.fillRect(w-80+i*16,h-14-i*6,10,6+i*6)}
  },9.2,5.2,[[-5.6,-.4,PI*.2,'wave',0x2a4a9a,3.0,-.8,0],[5.8,.2,-PI*.3,'idle',0x3aa86a,4.2,.9,0],[2.6,-1.8,PI,'wave',0xe8a838,3.4,-.4,.2],[-2.8,-1.2,PI*.9,'idle',0xd83a3a,2.2,.6,-.2]],(k,st)=>{
    const hearts=[];for(let i=0;i<10;i++)hearts.push(GL(k,.22,.22,.06,0xff6a9a,-1+(i%5)*.5,2,2.4));
    const led=GL(k,.2,.2,.1,0x3aff7a,0,6.6,-3);
    return (T)=>{hearts.forEach((h,i)=>{const u=((T*.5+i*.11)%1);h.position.set(-1.5+Math.sin(i*3+T*2)*.9,2.4+u*2.6,2.2);h.scale.setScalar(1-u*.5)});led.visible=Math.sin(T*3)>-.3}},{x:.4,y:2.2,z:2.6,yaw:PI,rz:-.1});
  try{PLACE_N.space_aurora='우주에서 본 오로라';PLACE_N.space_call='가족과 영상통화'}catch(e){}
})();
