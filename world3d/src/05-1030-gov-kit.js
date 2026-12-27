/* ===== 법·행정 장면 공통 도구: GK(방 만들기) · 간판 · 책상 · 모니터 · 서가 · 깃발 · 인물 ===== */
const GKPI=Math.PI;
const GKOUT=(t,b,x)=>Object.assign({top:t,bottom:b,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222222,cap:null},x||{});
const GKSUIT=(c)=>GKOUT(0xf4f4f6,c||0x2a2a3a,{jacket:c||0x2a2a3a,tie:0x8a2a3a});
const GKCOP=()=>GKOUT(0x2a4a7a,0x1a2a4a,{jacket:0x2a4a7a,cap:0x1a2a4a});
const GKFIRE=(h)=>GKOUT(0x3a3a42,0x3a3a42,{jacket:0xd8a82a,cap:h||0xd8a82a});
const GKSPY=()=>GKOUT(0x1a1a22,0x1a1a22,{jacket:0x2a2a34,cap:null});
const GKTRAIN=(c)=>GKOUT(c||0x4a7ac8,0x2a2a3a);
const GKJUDGE=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a});
function GK(key,W,D,H,fl,wl,tr,fk,cam,env,bg,spot){
  const sp=spot||{x:1,y:0,z:1.8,yaw:GKPI};
  const {root,B,o}=homeScene(key,W,D,H,fl,wl,tr,fk||'wood',null,{stand:sp,sit:sp},cam||{pos:[W*.62,H*1.25,D*.9],look:[0,1.1,-D*.08]},env?Object.assign({},env,{hemi:Math.max(env.hemi||0,.82),sun:Math.max(env.sun||0,.24)}):{hemi:.9,sun:.5},bg||0xe8e8ee);   /* 분위기는 색으로 내고, 빛은 형체가 뭉개지지 않을 만큼은 준다 */
  const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
  const k={root,B,o,M,W,D,H,zb:-D/2+.3};
  k.sign=(text,x,y,z,w,h,fg,bgc,fs,ry)=>canvasPlane(w,h,Math.round(w*100),Math.round(h*100),(c,cw,ch)=>{c.fillStyle=bgc||'#f4f4f6';c.fillRect(0,0,cw,ch);c.fillStyle=fg||'#222';c.font=`bold ${fs||Math.round(ch*.52)}px 'Malgun Gothic',sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,cw/2,ch/2+2)},root,x,y,z,ry);
  k.mon=(x,y,z,glc,ry)=>{const b=B(.7,.46,.06,0x15151c,x,y,z,{ns:true});if(ry)b.rotation.y=ry;glow(.6,.36,.03,glc||0x6ad0ff,x,y,z+.04,root);return b};
  k.desk=(x,z,w,d,col,mon)=>{w=w||2;d=d||.9;B(w,.08,d,col||0x7a5a3a,x,.78,z);for(const [dx,dz] of[[-1,-1],[1,-1],[-1,1],[1,1]])B(.08,.76,.08,0x4a3a2a,x+dx*(w/2-.1),.38,z+dz*(d/2-.1),{ns:true});if(mon)k.mon(x,1.08,z-d*.25,mon===true?0x6ad0ff:mon);return k};
  k.chair=(x,z,c)=>{chair(root,x,z,c||0x3a3a46,c||0x3a3a46)};
  k.papers=(x,y,z,n,col)=>{for(let i=0;i<(n||3);i++)B(.5,.08+i*.02,.36,col||0xf4f0e0,x+(i%2)*.08,y+.04+i*.09,z+(i%3)*.04,{ns:true})};
  k.shelf=(x,z,w,h,rows,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);if(ry)g.rotation.y=ry;root.add(g);const cols=[0xa83a3a,0x3a5aa8,0x3a8a5a,0xd8b84a,0x6a4a8a,0x8a8a8a,0x7a4a2a];const BB=Bx(g);BB(w,h,.1,0x5a3a22,0,h/2,0,{ns:true});BB(.1,h,.5,0x5a3a22,-w/2,h/2,.2,{ns:true});BB(.1,h,.5,0x5a3a22,w/2,h/2,.2,{ns:true});for(let r=0;r<(rows||5);r++){const y=.15+r*(h-.2)/(rows||5);BB(w,.06,.5,0x5a3a22,0,y,.2,{ns:true});for(let i=0;i<Math.floor(w/.2);i++){const bh=.3+((i*7+r*3)%5)*.05;BB(.16,bh,.34,cols[(i+r*2)%cols.length],-w/2+.2+i*.2,y+bh/2+.03,.22,{ns:true})}}return g};
  k.flag=(x,z,c1,c2,h)=>{h=h||3;B(.06,h,.06,0xcfcfd8,x,h/2,z,{ns:true});B(.04,.1,.04,0xd8b84a,x,h+.04,z,{ns:true});canvasPlane(.9,.6,90,60,(c,cw,ch)=>{c.fillStyle=c1||'#fff';c.fillRect(0,0,cw,ch);c.fillStyle=c2||'#c83a3a';c.beginPath();c.arc(cw/2,ch/2,ch*.28,0,Math.PI*2);c.fill();c.fillStyle='#2a4a9a';c.beginPath();c.arc(cw/2,ch/2,ch*.28,0,Math.PI);c.fill()},root,x+.5,h-.4,z)};
  k.plant=(x,z,s)=>{s=s||1;B(.4*s,.4*s,.4*s,0x8a5a3a,x,.2*s,z,{ns:true});M(new THREE.SphereGeometry(.4*s,8,6),0x3a8a4a,x,.75*s,z,0x0a2a0a)};
  k.lamp=(x,y,z,c,i,d)=>{const l=new THREE.PointLight(c||0xffe8c8,i||.8,d||10);l.position.set(x,y,z);root.add(l);return l};
  k.npc=(x,z,yaw,pose,male,age,outfit)=>addNpc(o,x,z,yaw||0,{pose:pose||'idle',age:age||32,male:male!==false,outfit:outfit||GKSUIT()});
  k.walk=(path,sp,d,male,age,outfit)=>addNpc(o,0,0,0,{path,sp:sp||1.1,d:d||0,age:age||30,male:male!==false,outfit:outfit||GKSUIT()});
  k.win=(x,y,z,w,h,c)=>{B(w+.2,h+.2,.12,0xe8e8ee,x,y,z,{ns:true});B(w,h,.08,c||0xa8d8f8,x,y,z+.05,{ns:true})};
  return k}
