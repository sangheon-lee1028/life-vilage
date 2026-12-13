/* ===== 👑 지역의 왕 5단계 전용: 다른 지역의 왕과 정면 대결 =====
 * gang_bridge_war 비 내리는 밤 대교 위 대치 — 다리 양쪽을 메운 검은 양복과 흰 양복 수백 명, 헤드라이트 줄, 빗줄기, 가운데서 마주 선 두 왕, 번개
 * gang_port_clash 항구 컨테이너 부두 최후의 결전 — 쌓인 컨테이너와 크레인, 드럼통 불길, 한가운데서 뒤엉킨 두 조직, 튀는 불티, 다가오는 경찰 헬기 탐조등
 * (싸움은 흉내뿐이고 결과는 글로 전한다) · 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('gang-war scene',e)}};
  const OPEN=(k,stops)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*4,k.H*6,0,k.H*1.4,-k.D/2-k.D*1.2,0);sky(k.D*4,k.H*6,-k.W/2-k.W*1.2,k.H*1.4,0,PI/2)};
  const BLK=()=>GKOUT(0x14141a,0x14141a,{jacket:0x14141a,tie:0x0a0a0a,shoe:0x0a0a0a});
  const WHT=()=>GKOUT(0xf4f4f0,0xe8e4dc,{jacket:0xf4f4f0,tie:0x8a1a1a,shoe:0xe8e4dc});
  /* 검은 차 (헤드라이트) */
  const CAR=(k,x,z,ry,col)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;k.root.add(g);const CB=Bx(g);CB(4,.9,1.8,col,0,.7,0);CB(2.2,.7,1.6,col,-.2,1.4,0);CB(2,.5,1.62,0x1a2a3a,-.2,1.4,0,{ns:true});
    for(const z2 of[-.6,.6]){const h=new THREE.Mesh(new THREE.BoxGeometry(.06,.2,.36),new THREE.MeshBasicMaterial({color:0xfff4d8}));h.position.set(2.02,.8,z2);g.add(h)}
    const b=new THREE.Mesh(new THREE.ConeGeometry(2.4,14,14,1,true),new THREE.MeshBasicMaterial({color:0xfff4d8,transparent:true,opacity:.08,side:THREE.DoubleSide,depthWrite:false}));b.rotation.z=PI/2;b.position.set(9,.8,0);g.add(b);return g};

  /* ===================== 🌉 비 내리는 밤 대교 위 대치 ===================== */
  W(()=>{const k=init(GK('gang_bridge_war',70,40,30,0x3a3a42,0x05060e,0x2a2a32,'concrete',{pos:[0,7,15],look:[0,2,-4]},{hemi:.35,sun:.08},0x02030a,{x:-1.4,y:0,z:-1,yaw:PI/2}));const{B,M}=k;
    OPEN(k,['#01020a','#0a0e20','#1a1e30']);if(k.root.children[0])k.root.children[0].visible=false;
    /* 다리: 상판 · 난간 · 주탑 · 케이블 · 아래 검은 강과 도시 불빛 */
    B(80,.6,14,0x3a3a42,0,-.3,-2);for(const s of[-1,1]){B(80,1,.3,0x5a5a62,0,.5,-2+s*7);for(let i=0;i<40;i++)G(k,.2,.2,.2,0xffd88a,-39+i*2,1.1,-2+s*7)}
    for(let i=0;i<20;i++)B(4,.04,.3,0xf4f4f0,-38+i*4,.01,-2,{ns:true});
    for(const x of[-30,30]){for(const s of[-1,1])B(1.2,26,1.2,0x6a6a72,x,13,-2+s*6.6);B(1.4,1.2,14,0x6a6a72,x,24,-2)}
    for(const X of[-30,30])for(let i=1;i<9;i++)for(const d of[-1,1]){const x2=X+d*i*3;if(Math.abs(x2)>38)continue;const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(X,24-i*.5,-8.6),new THREE.Vector3(x2,.8,-8.6)]);k.root.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0x8a8a92})))}
    const river=k.M(new THREE.PlaneGeometry(300,200),0x05080e,0,-12,-40,0x020306);river.rotation.x=-PI/2;
    for(let i=0;i<50;i++){const x=-90+i*3.6,h=6+(i*7)%22;B(3,h,3,0x0a0c14,x,-12+h/2,-70-(i%3)*6,{ns:true});for(let j=0;j<3;j++)G(k,.5,.3,.05,0xffd88a,x,-12+h*.3+j*h*.2,-68.4-(i%3)*6)}
    /* 양쪽 차량 행렬 (헤드라이트가 가운데를 비춤) */
    for(let i=0;i<4;i++){CAR(k,-28-i*5,-5+(i%2)*6,0,0x0a0a0e);CAR(k,28+i*5,-5+(i%2)*6,PI,0xe8e8ec)}
    /* 두 조직 수백 명 (검정 ← → 흰색), 들썩이며 마주본다 */
    const L=[],R=[];for(let r=0;r<12;r++)for(let c=0;c<6;c++){const z=-7+c*2.2+(r%2)*.6;L.push({x:-4.4-r*1.6,z,yaw:PI/2,top:0x14141a,bottom:0x14141a,hair:0x0a0a0a,ph:r*.3+c});R.push({x:4.4+r*1.6,z,yaw:-PI/2,top:0xf4f4f0,bottom:0xe8e4dc,hair:0x2a1a10,ph:r*.3+c+1})}
    PEOPLE(k,L,{anim:'cheer'});PEOPLE(k,R,{anim:'cheer'});
    /* 상대 지역의 왕 (흰 코트) + 양쪽 부하 */
    k.npc(1.4,-1,-PI/2,'idle',true,46,GKOUT(0xf4f4f0,0xe8e4dc,{jacket:0xe8e4dc,tie:0xc8283a}));
    for(const [x,z] of[[-3,-2.6],[-3,.6]])k.npc(x,z,PI/2,'idle',true,34,BLK());for(const [x,z] of[[3,-2.6],[3,.6]])k.npc(x,z,-PI/2,'idle',true,34,WHT());
    /* 빗줄기 · 번개 · 우산 든 구경꾼 없음, 대신 가운데 웅덩이 반짝 */
    const rain=[];for(let i=0;i<160;i++)rain.push({m:G(k,.03,1.1,.03,0xa8b8d8,-34+(i*37)%68,0,-10+(i*23)%18),ph:(i*.137)%1});
    const pud=[];for(let i=0;i<10;i++){const p=k.M(new THREE.CircleGeometry(.6+(i%3)*.3,16),0x3a4a6a,-6+(i*1.3)%12,.02,-6+(i*2.1)%10,0x1a2a4a,.6);p.rotation.x=-PI/2;pud.push(p)}
    const flash=new THREE.PointLight(0xc8d8ff,0,200);flash.position.set(0,40,-20);k.root.add(flash);const bolt=G(k,.4,30,.4,0xe8f0ff,20,30,-60);
    const cap=k.sign('두 지역의 왕, 대교 위에서 마주 서다',0,9,-9,14,1,'#ff5a5a','#02030a',44);
    k.ticks.push(T=>{rain.forEach(o=>{const q=(T*1.8+o.ph)%1;o.m.position.y=20-q*20});const q=(T*.2)%1,fl=(q>.5&&q<.53)||(q>.57&&q<.59);flash.intensity=fl?5:0;bolt.visible=fl;
      pud.forEach((p,i)=>p.scale.setScalar(1+.1*Math.sin(T*6+i)));cap.visible=Math.floor(T/3)%2===0});GFIN(k)});

  /* ===================== ⚓ 항구 부두 최후의 결전 ===================== */
  W(()=>{const k=init(GK('gang_port_clash',70,50,30,0x3a3a40,0x0a0a14,0x2a2a32,'concrete',{pos:[14,8,18],look:[-1,2.4,-4]},{hemi:.4,sun:.1},0x05050e,{x:2,y:0,z:4,yaw:-2.4}));const{B,M}=k;
    OPEN(k,['#02020a','#140a1a','#3a1a1a']);
    /* 컨테이너 더미 (색색) · 갠트리 크레인 · 배 · 바다 */
    const cc=[0xc8402a,0x2a6ab8,0xe8a020,0x3a8a4a,0x8a3a6a,0x6a6a72];for(let i=0;i<40;i++){const x=-30+(i%10)*6.2,z=-16-(Math.floor(i/10)%2)*3,y=1.3+Math.floor(i/20)*2.6;if(i%7===3)continue;B(6,2.6,2.6,cc[(i*7)%6],x,y,z)}
    for(let i=0;i<12;i++){const x=(i%2?-22:20)+(i%3)*.0,z=-4+Math.floor(i/2)*2.8;B(6,2.6,2.6,cc[i%6],x+(i%4)*.4,1.3+(i%3===0?2.6:0),z)}
    const cr=new THREE.Group();cr.position.set(-6,0,-24);k.root.add(cr);const CB=Bx(cr);for(const x of[-6,6])CB(.8,22,.8,0xe8a020,x,11,0);CB(14,1.2,1.2,0xe8a020,0,22,0);CB(1.2,1.2,26,0xe8a020,0,22,6);const sp=new THREE.Group();sp.position.set(0,20,10);cr.add(sp);Bx(sp)(2,1,2,0x3a3a42,0,0,0);
    const sea=k.M(new THREE.PlaneGeometry(300,100),0x05080e,0,-.2,-70,0x020306);sea.rotation.x=-PI/2;const ship=B(40,8,8,0x2a2a32,10,2,-40);
    /* 드럼통 불길 (여러 개) + 불티 */
    const fires=[];for(const [x,z] of[[-12,2],[8,-2],[-2,8],[14,6],[-18,-6]]){k.M(new THREE.CylinderGeometry(.5,.5,1.2,12),0x3a2a2a,x,.6,z);const f=[0,1,2].map(i=>k.M(new THREE.ConeGeometry(.5-i*.12,1.4-i*.3,8),[0xff4a0a,0xff8a1a,0xffd06a][i],x,1.6,z,[0xff3a0a,0xff6a1a,0xffb04a][i]));const l=new THREE.PointLight(0xff7a2a,1.6,12);l.position.set(x,2.4,z);k.root.add(l);fires.push({f,l,x,z})}
    const emb=[];for(let i=0;i<40;i++)emb.push({m:G(k,.07,.07,.07,0xffb84a,0,0,0),ph:i/40,src:fires[i%5]});
    /* 한가운데 뒤엉킨 두 조직 (밀고 밀리는 파도처럼) */
    const mob=[];for(let i=0;i<180;i++){const side=i%2,a=i*2.399,r=Math.sqrt(i)*.9;mob.push({x:Math.cos(a)*r*1.6+(side?2.4:-2.4),z:Math.sin(a)*r*.9-2,yaw:side?-PI/2+Math.sin(i)*.8:PI/2+Math.sin(i)*.8,top:side?0xf4f4f0:0x14141a,bottom:side?0xe8e4dc:0x14141a,ph:i*.37})}
    const up=PEOPLE(k,mob,{anim:'wave'});
    /* 상대 왕 (컨테이너 위에서 내려다봄) · 다가오는 경찰 헬기 탐조등 · 사이렌 빛 */
    addNpc(k.o,-22,-4,PI/2,{pose:'idle',y:5.2,age:50,male:true,outfit:GKOUT(0xf4f4f0,0xe8e4dc,{jacket:0xe8e4dc,tie:0xc8283a})});
    const heli=new THREE.Group();k.root.add(heli);const HB=Bx(heli);HB(3.4,1.2,1.4,0x14141a,0,0,0);HB(3,.3,.3,0x14141a,2.6,.2,0);const rot=new THREE.Group();rot.position.y=.8;heli.add(rot);Bx(rot)(7,.05,.25,0x3a3a3a,0,0,0);Bx(rot)(.25,.05,7,0x3a3a3a,0,0,0);
    const hb=new THREE.Mesh(new THREE.ConeGeometry(3,18,16,1,true),new THREE.MeshBasicMaterial({color:0xf4f8ff,transparent:true,opacity:.12,side:THREE.DoubleSide,depthWrite:false}));k.root.add(hb);
    const siren=[G(k,.6,.3,.3,0xff2a2a,30,1,20),G(k,.6,.3,.3,0x2a6aff,30.8,1,20)];
    const sparks=[];for(let i=0;i<20;i++)sparks.push({m:G(k,.06,.06,.06,0xfff0a0,0,0,0),ph:i/20});
    const cap=k.sign('항구 부두 · 두 왕의 마지막 결전',0,12,-15,14,1,'#ff5a5a','#05050e',44);
    k.ticks.push(T=>{fires.forEach((o,i)=>{o.f.forEach((f,j)=>f.scale.y=.8+.4*Math.abs(Math.sin(T*8+i+j)));o.l.intensity=1.4+.5*Math.sin(T*9+i)});
      emb.forEach(o=>{const q=(T*.5+o.ph)%1;o.m.position.set(o.src.x+Math.sin(o.ph*30)*q,1.8+q*5,o.src.z+Math.cos(o.ph*20)*q);o.m.visible=q<.9});
      const sway=Math.sin(T*.8)*1.2;mob.forEach((p,i)=>{p.x+=(Math.sin(T*.8+p.ph)*.004)});
      const ha=T*.15;heli.position.set(-30+((T*3)%80),18,-6+Math.sin(ha)*4);rot.rotation.y=T*20;hb.position.set(heli.position.x,9,heli.position.z);
      siren[0].visible=Math.floor(T*4)%2===0;siren[1].visible=!siren[0].visible;sp.position.z=10+Math.sin(T*.2)*6;
      sparks.forEach(o=>{const q=(T*1.6+o.ph)%1;o.m.position.set(Math.cos(o.ph*30)*q*2,1.2+q*1.5-q*q*2,-2+Math.sin(o.ph*30)*q*2);o.m.visible=q<.7&&Math.sin(T*2+o.ph*9)>0})});GFIN(k)});
})();
