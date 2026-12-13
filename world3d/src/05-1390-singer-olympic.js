/* ===== 가수 5단계 전용: 올림픽 개막식 단독 공연 — 전 세계 생중계, 드론 1천 대가 하늘에 그림을 그린다 ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const k=GK('singer_olympic',64,48,32,0x2a5a2a,0x05050c,0x2a2a32,'grass',{pos:[30,20,32],look:[0,5,-4]},{hemi:.55,sun:.2},0x03030a);k.ticks=[];const{B,M,zb}=k;
  /* 트랙과 관중석 */
  const ell=(a,b,n,f)=>{for(let i=0;i<n;i++){const t=i/n*PI*2;f(Math.cos(t)*a,Math.sin(t)*b,t,i)}};
  ell(22,14,72,(x,z,t)=>{const m=B(2.2,.04,1.4,0xc8503a,x,.03,z-2,{ns:true});m.rotation.y=-t});
  const stands=[];for(let r=0;r<5;r++){const a=25+r*1.6,b=17+r*1.4,y=r*.9;ell(a,b,64+r*6,(x,z,t,i)=>{if(z-2<-17.5)return;const m=B(2.6,.9,1.6,0x3a3a46,x,y*.5+.2,z-2,{ns:true});m.rotation.y=-t;if(i%2===0)stands.push({x,y:y+.4,z:z-2,yaw:Math.atan2(-x,-(z-2)+2),top:PAL[(i+r*3)%8],bottom:0x14141a,ph:t*6+r})})}
  PEOPLE(k,stands,{anim:'wave'});
  const sticks=[];stands.forEach((p,i)=>{if(i%3===0)sticks.push(G(.1,.5,.1,0xffffff,p.x,p.y+2.2,p.z,k.root))});
  /* 중앙 원형 무대(승강) */
  k.M(new THREE.CylinderGeometry(6,6.4,.8,32),0x14141a,0,.4,-2);const ring=k.M(new THREE.TorusGeometry(6.1,.12,8,48),0x6ad8ff,0,.85,-2,0x2a6a8a);ring.rotation.x=PI/2;
  const lift=new THREE.Group();lift.position.set(0,.8,-2);k.root.add(lift);Bx(lift)(2.4,.4,2.4,0xd8b84a,0,.2,0);
  const me=k.npc(0,-2,0,'wave',false,40,GKOUT(0xf4f4f6,0xf4f4f6,{skirt:true}));
  /* 선수단 입장: 나라별 블록 + 국기 */
  const flagC=[[0xffffff,0xc83a3a],[0x2a4a9a,0xffffff],[0xc83a3a,0xffd23f],[0x3aa86a,0xffffff],[0xf4d83a,0x3a6ae8],[0xe88a3a,0x3aa86a],[0x14141a,0xe8403a],[0x8a3ac8,0xffffff]];
  for(let n=0;n<8;n++){const t=n/8*PI*2+PI/8,cx=Math.cos(t)*15,cz=Math.sin(t)*9.5-2,yaw=Math.atan2(-cx,-(cz+2)),l=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const ox=(c-1.5)*.9,oz=(r-1)*.9;l.push({x:cx+ox*Math.cos(yaw)+oz*Math.sin(yaw),z:cz-ox*Math.sin(yaw)+oz*Math.cos(yaw),yaw,top:flagC[n][0],bottom:flagC[n][1],ph:r+c})}PEOPLE(k,l,{anim:'cheer'});B(.08,4,.08,0xcfcfd4,cx,2,cz,{ns:true});G(1.4,.9,.04,flagC[n][1],cx+.75,3.5,cz,k.root);G(1.4,.3,.05,flagC[n][0],cx+.75,3.5,cz+.01,k.root)}
  /* 성화대 */
  B(2,12,2,0x8a8a94,0,6,-22);k.M(new THREE.CylinderGeometry(2.4,1.2,1.4,16),0xd8b84a,0,12.7,-22);const fire=[];for(let i=0;i<8;i++)fire.push(G(1,1.2,1,i%2?0xff7a1a:0xffd23f,0,13.6,-22,k.root));k.lamp(0,14,-21,0xff9a4a,1.6,30);
  /* 대형 전광판 2개 */
  for(const x of[-20,20]){B(9,5.4,.3,0x0a0a12,x,10,-18);canvasPlane(8.6,5,860,500,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a1a4a');g.addColorStop(1,'#6a1a3a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#f0c8a0';c.beginPath();c.arc(w/2,h*.42,110,0,PI*2);c.fill();c.fillStyle='#2b1d14';c.beginPath();c.arc(w/2,h*.36,112,PI,0);c.fill();c.fillStyle='#fff';c.font='bold 46px sans-serif';c.textAlign='center';c.fillText('LIVE · 전 세계 40억 명 시청',w/2,h*.9)},k.root,x,10,-17.8)}
  k.sign('OPENING CEREMONY · 개막 공연 ○○○',0,17,-18,22,1.6,'#ffe27a','#14141a',56);
  /* 드론 쇼: 오륜 → 하트 → 별 → 지구 */
  const N=150,dr=[];for(let i=0;i<N;i++)dr.push(G(.28,.28,.28,0xffffff,0,20,-10,k.root));
  const shape=(s,i)=>{const cx=0,cy=22,cz=-12;if(s===0){const rc=[[0x3a6ae8,-6,0],[0x14141a,0,0],[0xe8403a,6,0],[0xf4d83a,-3,-2.6],[0x3aa86a,3,-2.6]][i%5],a=Math.floor(i/5)/30*PI*2;return [cx+rc[1]+Math.cos(a)*2.6,cy+rc[2]+Math.sin(a)*2.6,cz,rc[0]]}
    if(s===1){const t=i/N*PI*2,x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);return [cx+x*.45,cy+y*.45,cz,0xff4a7a]}
    if(s===2){const t=i/N*PI*2,r=(Math.floor(i/(N/10))%2)?3:7.5;const tt=Math.floor(i/(N/10))/10*PI*2,nx=Math.floor(i/(N/10))+1,t2=nx/10*PI*2,f=(i%(N/10))/(N/10),r2=(nx%2)?3:7.5;const x1=Math.sin(tt)*r,y1=Math.cos(tt)*r,x2=Math.sin(t2)*r2,y2=Math.cos(t2)*r2;return [cx+x1+(x2-x1)*f,cy+y1+(y2-y1)*f,cz,0xffe27a]}
    const a=i/N*PI*2*7,b=Math.acos(1-2*(i+.5)/N);return [cx+Math.sin(b)*Math.cos(a)*7,cy+Math.cos(b)*7,cz+Math.sin(b)*Math.sin(a)*7,(i%3)?0x3a8ae8:0x3aa86a]};
  const fw=[];for(let b=0;b<6;b++){const t=b/6*PI*2,cx=Math.cos(t)*24,cz=Math.sin(t)*14-6,cy=18+(b%2)*3;for(let i=0;i<20;i++){const a=Math.random()*PI*2,e=Math.acos(2*Math.random()-1);fw.push([G(.3,.3,.3,PAL[(i+b)%8],cx,cy,cz,k.root),cx,cy,cz,[Math.sin(e)*Math.cos(a),Math.sin(e)*Math.sin(a),Math.cos(e)],b])}}
  const bm=[];for(let i=0;i<12;i++){const t=i/12*PI*2;bm.push(GBEAM(k,Math.cos(t)*26,26,Math.sin(t)*17-2,[0xffffff,0x6ad8ff,0xffe27a][i%3],30,2.4))}
  k.ticks.push((T)=>{
    const ph=T/7,s=Math.floor(ph)%4,u=Math.min(1,(ph%1)/.3),ns=(s+3)%4;dr.forEach((d,i)=>{const a=shape(ns,i),b=shape(s,i);d.position.set(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u);d.material.color.setHex(u>.5?b[3]:a[3])});
    const up=Math.min(1,(T%20)/4)*2.4;lift.position.y=.8+up;if(me&&me.g)me.g.position.y=1.2+up;ring.material.color.setHSL((T*.1)%1,.8,.6);
    fire.forEach((f,i)=>{f.scale.set(1,.6+Math.abs(Math.sin(T*8+i*2))*1.3,1);f.position.set((i%3-1)*.6,13.6+f.scale.y*.6,-22+(i%2-.5)*.6)});
    sticks.forEach((s,i)=>s.material.color.setHSL(((T*.15)+(i%40)*.01)%1,.9,.65));
    fw.forEach(([m,cx,cy,cz,d,b])=>{const v=(((T+b*.7)%4)/4),w=Math.min(1,v/.7);m.visible=v<.85;m.position.set(cx+d[0]*5*w,cy+d[1]*5*w-w*w*2.5,cz+d[2]*5*w)});
    bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.5+i)*.5;b.rotation.x=Math.cos(T*.4+i)*.4})});
  GFIN(k);
})();
