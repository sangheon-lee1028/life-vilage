/* ===== 우주정거장 품질 업그레이드: 외부(트러스·태양광 날개·방열판·모듈·큐폴라·로봇팔·소유즈) + 내부(랙·해치·큐폴라·핸드레일·식물·노트북) ===== */
function issExterior(root,B){
  const PI=Math.PI,anim=[];
  const Lm=(c,em)=>new THREE.MeshLambertMaterial({color:c,emissive:em||0});
  const add=(g,geo,c,x,y,z,rx,ry,rz,em)=>{const m=new THREE.Mesh(geo,Lm(c,em));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);g.add(m);return m};
  const bx=(g,w,h,d,c,x,y,z)=>box(w,h,d,c,x,y,z,g,{ns:true});
  const cylX=(g,r,l,c,x,y,z,rot,seg)=>{const m=add(g,new THREE.CylinderGeometry(r,r,l,seg||22),c,x,y,z);if(rot==='x')m.rotation.z=PI/2;else if(rot==='z')m.rotation.x=PI/2;return m};
  /* 트러스: 사각 단면 격자 + 대각 보강 */
  const tr=new THREE.Group();tr.position.set(0,1.5,-4.4);root.add(tr);
  for(const [y,z] of[[.5,.5],[.5,-.5],[-.5,.5],[-.5,-.5]])bx(tr,37,.14,.14,0xe8eaee,0,y,z);
  for(let i=0;i<23;i++){const x=-18+i*1.64;bx(tr,.1,1,.1,0xcfd2d8,x,0,.5);bx(tr,.1,1,.1,0xcfd2d8,x,0,-.5);bx(tr,.1,.1,1,0xcfd2d8,x,.5,0);bx(tr,.1,.1,1,0xcfd2d8,x,-.5,0);const d=bx(tr,.07,1.3,.07,0xaaaeb8,x+.82,0,.5);d.rotation.z=.6;const d2=bx(tr,.07,1.3,.07,0xaaaeb8,x+.82,0,-.5);d2.rotation.z=-.6}
  /* 태양광 날개 4장(셀 무늬 + 금색 테두리), 천천히 해를 따라 기울어진다 */
  const wings=[];
  const cellTex=(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#10286e');g.addColorStop(1,'#1c44a8');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(150,190,255,.55)';c.lineWidth=1;for(let x=0;x<=w;x+=w/8){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<=h;y+=h/36){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}c.strokeStyle='#d8b050';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,0,w*.35,h)};
  for(const x of[-15,-9.5,9.5,15]){const wg=new THREE.Group();wg.position.set(x,1.5,-4.4);root.add(wg);cylX(wg,.14,13.6,0xcfd2d8,0,0,0,'z',10);
    for(const sx of[-1,1]){const p=canvasPlane(3.3,12.6,132,504,cellTex,wg,sx*1.9,0,0);p.rotation.x=-PI/2;p.material.side=THREE.DoubleSide;bx(wg,.12,.1,12.8,0xd8b050,sx*3.6,0,0);bx(wg,.12,.1,12.8,0xd8b050,sx*.2,0,0)}
    bx(wg,7.6,.14,.3,0xaaaeb8,0,0,6.5);bx(wg,7.6,.14,.3,0xaaaeb8,0,0,-6.5);cylX(wg,.5,1.1,0x8a8e98,0,0,0,'x',14);wings.push(wg)}
  anim.push((T)=>wings.forEach((w,i)=>{w.rotation.x=Math.sin(T*.18+i*.8)*.28}));
  /* 방열판 */
  for(const x of[-6.5,-2.6,6.5]){const rd=bx(root,4.8,.06,3.2,0xf0f2f6,x,3.1,-4.4);for(let i=0;i<5;i++)bx(root,.05,.08,3.2,0xcfd4dc,x-2+i,3.15,-4.4);bx(root,.14,1.6,.14,0xaaaeb8,x,2.3,-4.4)}
  /* 가압 모듈(이음 링·창·핸드레일·금색 단열재·도킹 포트) */
  const mods=[[6,2.2,-6.6,2.1,10],[-8,1.9,-7,1.7,7.5],[-1,2.4,-8.2,1.5,5]];
  mods.forEach(([x,y,z,r,l],mi)=>{const g=new THREE.Group();g.position.set(x,y,z);root.add(g);cylX(g,r,l,0xf2f3f6,0,0,0,'x');for(let i=0;i<Math.floor(l/1.6);i++)cylX(g,r+.05,.12,0x8a90a0,-l/2+.8+i*1.6,0,0,'x');
    for(let i=0;i<4;i++)bx(g,1.1,.3,.06,0x15151c,-l/2+1.5+i*(l/4.4),r*.55,r*.84);
    bx(g,l-1.5,.08,.08,0xe8c82a,0,-r*.9,r*.5);bx(g,l-1.5,.08,.08,0xe8c82a,0,-r*.9,-r*.5);
    for(let i=0;i<3;i++)bx(g,1.6,.04,r*.6,0xd8b04a,-l/2+1.4+i*2.4,r*.97,0);
    cylX(g,r*.5,.9,0x8a8e98,l/2+.4,0,0,'x',16);cylX(g,r*.6,.16,0xcfd2d8,l/2+.9,0,0,'x',16);cylX(g,r*.5,.7,0x8a8e98,-l/2-.3,0,0,'x',16)});
  /* 큐폴라(창 7장 돔) + 연결 노드 */
  const cp=new THREE.Group();cp.position.set(-1,.2,-7.2);root.add(cp);add(cp,new THREE.CylinderGeometry(1.0,1.2,.5,7),0xcfd4dc,0,.25,0);const dm=add(cp,new THREE.SphereGeometry(.95,7,3,0,PI*2,0,PI/2),0x1a2a3a,0,.5,0,0,0,0,0x0a1a2a);for(let i=0;i<7;i++){const a=i/7*PI*2;bx(cp,.2,.1,.5,0xcfd4dc,Math.cos(a)*.7,.9,Math.sin(a)*.7).rotation.y=-a}
  cylX(root,.9,3.2,0xe8eaee,-1,1.2,-6.2,'z',14);
  /* 소유즈형 우주선 도킹 */
  const sz=new THREE.Group();sz.position.set(11.8,2.2,-6.6);root.add(sz);cylX(sz,.9,2,0xd8c8a8,.4,0,0,'x');const cone=add(sz,new THREE.ConeGeometry(.9,1.6,16),0xe8e0d0,2.2,0,0);cone.rotation.z=-PI/2;cylX(sz,1,1.6,0x9a8a6a,-1.2,0,0,'x');for(const s of[-1,1])bx(sz,.1,.2,3.6,0x1a3a8a,-1.6,0,s*2.5);
  /* 안테나·접시 + 깜빡이는 표시등 */
  bx(root,.1,5,.1,0xcfcfd8,-12,4,-4.4);const dish=add(root,new THREE.ConeGeometry(1,.5,16),0xe8e8ee,-12,6.6,-4.4,PI*.8,0,0);bx(root,.08,3,.08,0xcfcfd8,12.5,3.4,-6.6);
  const lights=[];[[10.8,2.5,-6.4,0xff3a3a],[-12.5,2.2,-7,0x3aff6a],[18.2,1.5,-4.4,0xffffff],[-18.2,1.5,-4.4,0xff3a3a],[-1,3.9,-8.2,0xffd23f]].forEach(([x,y,z,c])=>lights.push(glow(.35,.35,.35,c,x,y,z,root)));
  anim.push((T)=>{lights.forEach((m,i)=>m.visible=Math.sin(T*3+i*1.7)>-.2);dish.rotation.z=Math.sin(T*.4)*.3});
  /* 로봇 팔(어깨·팔꿈치·손목 관절) */
  const arm=new THREE.Group();arm.position.set(2.6,.1,-2.4);root.add(arm);bx(arm,.7,.5,.7,0xe8eaee,0,.25,0);const sh=add(arm,new THREE.SphereGeometry(.34,12,8),0xcfd4dc,0,.6,0);const a1=new THREE.Group();a1.position.set(0,.6,0);arm.add(a1);bx(a1,.3,3.4,.3,0xf4f4f6,0,1.7,0);const el=add(a1,new THREE.SphereGeometry(.3,12,8),0xcfd4dc,0,3.4,0);const a2=new THREE.Group();a2.position.set(0,3.4,0);a1.add(a2);bx(a2,3.6,.3,.3,0xf4f4f6,1.8,0,0);add(a2,new THREE.SphereGeometry(.28,12,8),0xcfd4dc,3.6,0,0);bx(a2,.5,.7,.5,0xc8ccd4,3.9,-.3,0);
  anim.push((T)=>{a1.rotation.z=Math.sin(T*.35)*.12;a2.rotation.z=Math.sin(T*.5+1)*.25});
  return (T)=>anim.forEach(f=>f(T));
}

function issDetail(k,opt){
  opt=opt||{};const{B,M,zb,W,D,H}=k;k.ticks=k.ticks||[];const PI=Math.PI;
  const GL=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);k.root.add(m);return m};
  const leds=[];const L4=[0x4aff8a,0xffd23f,0x4ab8ff,0xff6a4a];
  const rack=(x,y,z,w,h,face,ci)=>{/* face: 'z'(정면) | 'x'(옆면) | 'y'(아래향) */
    const cols=[0xd8dce4,0xc8ccd6,0xe4e6ec,0xb8bec8,0xf0f0f4];const c=cols[ci%5];
    if(face==='z'){B(w,h,.5,c,x,y,z);B(w-.15,.1,.06,0x8a92a2,x,y+h*.28,z+.28,{ns:true});B(w-.15,.1,.06,0x8a92a2,x,y-h*.1,z+.28,{ns:true});B(.14,.14,.05,0xffd23f,x-w*.38,y+h*.4,z+.28,{ns:true});for(let i=0;i<4;i++)leds.push(GL(.1,.07,.04,L4[(i+ci)%4],x-w*.3+i*.2,y+h*.12,z+.29));B(w*.6,.18,.05,ci%2?0xe86a2a:0x2a6ad8,x,y+h*.42,z+.28,{ns:true})}
    else if(face==='x'){B(.5,h,w,c,x,y,z);B(.06,.1,w-.15,0x8a92a2,x+.28,y+h*.28,z,{ns:true});B(.06,.1,w-.15,0x8a92a2,x+.28,y-h*.1,z,{ns:true});for(let i=0;i<4;i++)leds.push(GL(.04,.07,.1,L4[(i+ci)%4],x+.29,y+h*.12,z-w*.3+i*.2));B(.05,.18,w*.6,ci%2?0xe86a2a:0x2a6ad8,x+.28,y+h*.42,z,{ns:true})}
    else{B(w,.5,h,c,x,y,z);B(w-.15,.06,.1,0x8a92a2,x,y-.28,z,{ns:true});for(let i=0;i<4;i++)leds.push(GL(.1,.04,.07,L4[(i+ci)%4],x-w*.3+i*.2,y-.29,z))}};
  /* 뒷벽: 2단 랙 + 이름표 */
  const names=['ECLSS','LAB-3','COLUMBUS','EXPRESS','FOOD','COMM'];
  for(let r=0;r<2;r++)for(let c=0;c<7;c++){const x=-W/2+2+c*((W-4)/6.2);if(opt.hatch&&c===5&&r<2)continue;rack(x,1.1+r*2.2,zb+.3,1.9,2,'z',c+r);if(r===0&&c<6)k.sign(names[c],x,2.45,zb+.58,1.5,.28,'#14234a','#e8ecf4',13)}
  /* 왼쪽 벽 랙 줄 */
  for(let i=0;i<6;i++){rack(-W/2+.4,1.4,-D/2+2.2+i*1.9,1.8,2.2,'x',i);if(i%2===0)rack(-W/2+.4,3.7,-D/2+2.2+i*1.9,1.8,2,'x',i+2)}
  /* 천장 랙(아래를 향함) + 바닥 랙 + 조명 띠 */
  for(let i=0;i<7;i++){rack(-W/2+3+i*3.1,H-.3,-D/2+2,2.4,1.6,'y',i);rack(-W/2+3+i*3.1,H-.3,-D/2+5,2.4,1.6,'y',i+3);rack(-W/2+3+i*3.1,.3,-D/2+2.2,2.4,1.4,'y',i+1)}
  for(let i=0;i<6;i++)GL(3.4,.06,.5,0xfff8e8,-W/2+3.6+i*3.6,H-1.2,-1+(i%2)*2);
  k.lamp(0,H-1.6,-1,0xfff4e0,.9,26);k.lamp(-W/2+3,3,0,0x9ad0ff,.5,12);
  /* 핸드레일·케이블·발 고정대·사다리 */
  for(const y of[.9,2.3,3.6])B(W-2,.09,.09,0xe8c82a,0,y,zb+.7,{ns:true});
  for(let i=0;i<14;i++)B(.09,.45,.09,0xe8c82a,-W/2+1.4+i*1.78,2.0,zb+.7,{ns:true});
  for(let i=0;i<7;i++)B(.09,.09,.9,0xe8c82a,-W/2+.85,2.5+(i%3)*.5,-D/2+2+i*1.2,{ns:true});
  const cabs=[0xcc3a3a,0x3a8ad8,0x2a2a32,0xf4d23f,0x3aa86a];cabs.forEach((c,i)=>{B(W-3,.07,.07,c,0,.6+i*.35,zb+.95,{ns:true});B(.07,.07,6,c,-W/2+1.2,1+i*.5,-3,{ns:true})});
  /* 해치(다음 모듈로 이어지는 원형 통로) */
  if(opt.hatch){const hx=-W/2+2+5*((W-4)/6.2);const ring=M(new THREE.TorusGeometry(1.25,.16,10,24),0xcfd4dc,hx,2.3,zb+.55);const tube=M(new THREE.CylinderGeometry(1.1,1.1,4,20,1,true),0x6a7080,hx,2.3,zb-1);tube.rotation.x=PI/2;tube.material.side=THREE.BackSide;M(new THREE.CircleGeometry(1.1,20),0xfff2d0,hx,2.3,zb-2.9,0xffe8b0);k.lamp(hx,2.3,zb+.2,0xffe8b0,.6,8)}
  /* 노트북 · 장비 · 식물 재배 랙 */
  const lap=(x,y,z)=>{B(.9,.06,.6,0x3a3e48,x,y,z,{ns:true});const s=B(.9,.6,.05,0x15151c,x,y+.3,z-.3,{ns:true});GL(.8,.5,.02,0x6ad8ff,x,y+.3,z-.27)};lap(-W/2+3,1.2,zb+.95);lap(-W/2+7,2.5,zb+.95);
  const veg=[];if(opt.garden!==false){B(2.6,1.8,.5,0x2a2e38,W/2-3.2,1.2,zb+.3);GL(2.2,.12,.04,0xff7ad8,W/2-3.2,2.0,zb+.58);for(let i=0;i<5;i++){veg.push(B(.34,.5,.3,0x3aaa5a,W/2-4+i*.4,1.0,zb+.62,{ns:true}))}}
  k.ticks.push((T)=>{leds.forEach((l,i)=>l.visible=Math.sin(T*(2+i%5*.7)+i*1.9)>-.55);veg.forEach((v,i)=>{v.scale.y=.8+Math.sin(T*.5+i)*.12;v.position.y=.95+v.scale.y*.25})});
}

/* ===== 새 우주정거장 내부 장면 ===== */
(function(){
  const PI=Math.PI;
  const POLO=(c,sk)=>GKOUT(c,0x8a8a94,{jacket:null});
  const k=GK('space_station',26,14,9,0xd8dce4,0xdfe4ec,0x8a9ab0,'tile',{pos:[2.6,3.8,13.5],look:[0,3,-2.4]},{hemi:.95,sun:.2},0x060a14,{x:3,y:1.7,z:1.6,yaw:PI});const{B,M,zb,W}=k;k.ticks=[];
  B(26,.4,14,0xd8dce4,0,-.2,0,{ns:true});
  issDetail(k,{hatch:true,garden:true});
  /* 큐폴라: 지구가 보이는 큰 창 */
  const cx0=-3.5;B(7.4,6.4,.5,0x4a5262,cx0,3.7,zb+.28,{ns:true});
  const earth=canvasPlane(6.6,5.6,660,560,(c,w,h)=>{c.fillStyle='#02040a';c.fillRect(0,0,w,h);for(let i=0;i<160;i++){c.fillStyle='#fff';c.fillRect(Math.random()*w,Math.random()*h*.4,2,2)}const g=c.createRadialGradient(w/2,h*1.9,10,w/2,h*1.9,h*1.45);g.addColorStop(0,'#2a8aea');g.addColorStop(.72,'#1a5ab0');g.addColorStop(1,'#9ae0ff');c.fillStyle=g;c.fillRect(0,h*.36,w,h);c.fillStyle='rgba(60,170,90,.85)';c.beginPath();c.ellipse(210,h*.74,140,40,.25,0,PI*2);c.fill();c.beginPath();c.ellipse(500,h*.82,160,36,-.2,0,PI*2);c.fill();c.fillStyle='rgba(255,255,255,.55)';for(const [x,y,rw] of[[120,h*.62,70],[360,h*.66,100],[560,h*.72,60]]){c.beginPath();c.ellipse(x,y,rw,11,0,0,PI*2);c.fill()}c.fillStyle='#9ae8ff';c.fillRect(0,h*.355,w,4)},k.root,cx0,3.7,zb+.56);
  const cl=[];for(let i=0;i<8;i++)cl.push(M(new THREE.BoxGeometry(1.4+(i%3)*.5,.1,.5),0xffffff,cx0-3+i*.85,2.5+(i%3)*.3,zb+.6));
  M(new THREE.TorusGeometry(3.6,.16,8,40),0x8a92a2,cx0,3.7,zb+.6).scale.set(1,.88,1);
  /* 승무원들: 떠서 일하고 먹고 읽는다 */
  const fl=[];const crew=[[-9.2,-1.0,-PI/2,'typing',0x2a4a9a,3.3,0,-.25],[-2.4,-2.6,0,'idle',0xd83a3a,6.2,PI,0],[3.6,-1.2,.7,'carry',0x3aa86a,3.0,PI/2,0],[8.4,.6,-.3,'wave',0xe8a838,2.0,-.5,.25],[-5.4,-4.2,PI*.9,'idle',0x8a3ac8,2.4,-PI/2,.1]];
  crew.forEach(([x,z,yw,po,c,y,rz,rx],i)=>{addNpc(k.o,x,z,yw,{job:'NASA 연구원',pose:po,y:y,age:34+i*3,male:i%2===0,outfit:POLO(c)});fl.push([k.o.npcs[k.o.npcs.length-1].p,y,rz,i,rx||0])});
  const items=[];for(let i=0;i<12;i++){const m=B(.3+(i%3)*.12,.2,.24,[0xe8a838,0x6ac85a,0xe86a4a,0xf4f4f0,0x3a8ad8][i%5],-8+i*1.5,1.6+(i*7%30)/10,-1+(i%4)*.9,{ns:true});items.push([m,m.position.x,m.position.y,m.position.z,i])}
  const bub=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),new THREE.MeshBasicMaterial({color:0x9ad8ff,transparent:true,opacity:.55}));bub.position.set(3.4,3.2,-1);k.root.add(bub);
  k.sign('국제 우주정거장 · 거주 모듈',5.6,7.0,zb+.4,8,.7,'#fff','#14234a',26);
  k.ticks.push((T)=>{cl.forEach(c=>{c.position.x+=.01;if(c.position.x>cx0+3.4)c.position.x=cx0-3.4});fl.forEach(([p,y,rz,i,rx])=>{p.g.position.y=y+Math.sin(T*.8+i*2)*.35;p.g.rotation.z=rz+Math.sin(T*.5+i)*.12;p.g.rotation.x=rx+Math.cos(T*.4+i)*.08});items.forEach(([m,x,y,z,i])=>{m.position.set(x+Math.sin(T*.6+i)*.25,y+Math.sin(T*.9+i*2)*.25,z+Math.cos(T*.5+i)*.2);m.rotation.set(T*.4+i,T*.3,T*.5)});bub.scale.set(1+Math.sin(T*3)*.1,1-Math.sin(T*3)*.1,1);bub.position.y=3.2+Math.sin(T*.8)*.3});
  GFIN(k);const base=k.o.tick;k.o.tick=(T,pose,me)=>{base(T);if(me){placePerson(me,k.o.cx+1.6,4.4+Math.sin(T*.8+9)*.35,2.2,PI*.85);me.g.rotation.z=PI*.28+Math.sin(T*.5+3)*.12}};
})();
