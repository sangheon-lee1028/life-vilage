/* ===== 운동 5단계 전용: 전설이 되어 하는 인터뷰 (축구·야구·농구·수영 4편) =====
 * 수백 개의 시선: 기자석 4열 + 포토 라인 플래시 + 방송 카메라 + 양옆 방청객, 중앙에서 마이크 앞에 앉은 전설 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const SUITC=[0x2a2a3a,0x3a3a5a,0x5a2a2a,0x2a4a4a,0x6a5a3a,0x4a3a5a];
  const TH={
    soccer:{key:'sport_legend_soccer',name:'축구',main:'#0a3a1a',acc:'#2aa84a',jersey:0xd8283a,num:'10',head:'월드컵 득점왕, 축구의 전설로 남다',
      lines:['"우승 트로피는 저 혼자 든 게 아닙니다"','"다시 태어나도 축구화를 신겠습니다"','"관중석의 함성이 제 심장이었어요"'],
      draw:(c,x,y,r)=>{c.fillStyle='#f4f4f6';c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();c.fillStyle='#1a1a1a';c.beginPath();c.arc(x,y,r*.4,0,PI*2);c.fill()},
      prop:(k,T)=>{const b=k.M(new THREE.SphereGeometry(.3,14,10),0xf4f4f6,-2.4,1.5,-4.4);const tr=grp(k,2.6,.95,-4.4),tb=Bx(tr);tb(.5,.1,.5,0x8a6a1a,0,0,0);tb(.14,.4,.14,0xe8c25a,0,.25,0);const cup=new THREE.Mesh(new THREE.CylinderGeometry(.3,.12,.5,12),new THREE.MeshLambertMaterial({color:0xe8c25a,emissive:0x4a3a08}));cup.position.y=.7;tr.add(cup);T.push((t)=>{b.position.y=1.45+Math.abs(Math.sin(t*2.4))*.25;cup.rotation.y=t})}},
    baseball:{key:'sport_legend_baseball',name:'야구',main:'#0a1a3a',acc:'#e8403a',jersey:0xf4f4f6,num:'21',head:'메이저리그 명예의 전당 헌액, 야구의 전설',
      lines:['"마지막 공까지 마운드가 제 집이었어요"','"홈런보다 값진 건 동료의 박수였습니다"','"유니폼은 벗어도 야구는 못 벗겠네요"'],
      draw:(c,x,y,r)=>{c.fillStyle='#f4f4f6';c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();c.strokeStyle='#c82a2a';c.lineWidth=2;c.beginPath();c.arc(x-r*.9,y,r*.8,-.9,.9);c.stroke();c.beginPath();c.arc(x+r*.9,y,r*.8,PI-.9,PI+.9);c.stroke()},
      prop:(k,T)=>{const g=k.M(new THREE.SphereGeometry(.2,12,10),0xf4f4f6,-2.4,1.4,-4.4);const bt=k.B(.14,1.5,.14,0xc89a5a,2.8,1.2,-4.4);bt.rotation.z=.25;const gl=k.B(.6,.2,.5,0x8a4a1a,2,.95,-4.4);T.push((t)=>{g.position.y=1.35+Math.abs(Math.sin(t*2.2))*.3})}},
    basketball:{key:'sport_legend_basketball',name:'농구',main:'#3a1a0a',acc:'#e8761a',jersey:0xf4c02a,num:'23',head:'NBA 레전드, 영구결번으로 코트를 떠나다',
      lines:['"마지막 버저비터는 아직도 꿈에 나와요"','"코트가 좁아 보인 적은 없었습니다"','"제 번호가 천장에 걸리다니 믿기지 않네요"'],
      draw:(c,x,y,r)=>{c.fillStyle='#e8761a';c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();c.strokeStyle='#2a1a0a';c.lineWidth=2;c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke()},
      prop:(k,T)=>{const b=k.M(new THREE.SphereGeometry(.3,14,10),0xe8761a,-2.4,1.6,-4.4);const ring=new THREE.Mesh(new THREE.TorusGeometry(.4,.04,6,18),new THREE.MeshBasicMaterial({color:0xff5a1a}));ring.rotation.x=PI/2;ring.position.set(2.7,2.4,-4.4);k.root.add(ring);k.B(.05,1.5,.05,0x8a8a94,2.7,1.6,-4.6,{ns:true});T.push((t)=>{b.position.y=1.6+Math.sin(t*2.4)*.35;b.rotation.y=t*5})}},
    swim:{key:'sport_legend_swim',name:'수영',main:'#06306a',acc:'#3ad8ff',jersey:0x1a3a8a,num:'1',head:'올림픽 금메달 6관왕, 수영의 전설',
      lines:['"물속에서만큼은 세상이 조용했어요"','"금메달보다 새벽 5시의 훈련이 소중해요"','"이제는 후배들의 레인을 열어 주고 싶어요"'],
      draw:(c,x,y,r)=>{c.strokeStyle='#cfeaff';c.lineWidth=3;c.beginPath();for(let i=-2;i<=2;i++)c.arc(x+i*r*.7,y,r*.5,0,PI);c.stroke()},
      prop:(k,T)=>{const med=[];for(let i=0;i<3;i++){const m=k.M(new THREE.CylinderGeometry(.24,.24,.04,18),0xffd23f,-3+i*.7,1.05,-4.4,0x6a5000);m.rotation.x=PI/2;med.push(m)}k.B(.2,.6,.2,0x3a9ae8,2.8,1.2,-4.4);T.push((t)=>med.forEach((m,i)=>{m.rotation.z=t*2+i;m.position.y=1.05+Math.abs(Math.sin(t*3+i))*.06}))}}
  };
  function show(th){
    const k=GK(th.key,34,24,10,0x14141e,0x10101c,0x20202e,'carpet',{pos:[0,11.5,25],look:[0,1.6,-5]},{hemi:.85,sun:.25},0x06060e,{x:0,y:0,z:-5.8,yaw:0});const{B,M,zb}=k;const T=[];k.ticks=[];
    const st={t:0};
    /* 배경 스폰서월: 종목 색 + 흐르는 공 패턴 + 큰 제목 */
    B(32,9.6,.3,0x0a0a12,0,4.8,zb+.15,{ns:true});
    canvasPlane(30,8.8,1500,440,(c,w,h)=>{c.fillStyle=th.main;c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,.0)');g.addColorStop(.5,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(((st.t*120)%(w*1.6))-w*.3,0,w*.3,h);
      for(let i=0;i<14;i++)for(let j=0;j<4;j++){const x=(i*110+j*55+st.t*30*(j%2?1:-1))%(w+100)-50,y=50+j*100;c.globalAlpha=.18;th.draw(c,x,y,24);c.globalAlpha=1}
      c.fillStyle='rgba(0,0,0,.45)';c.fillRect(w*.12,h*.3,w*.76,h*.46);c.strokeStyle=th.acc;c.lineWidth=6;c.strokeRect(w*.12,h*.3,w*.76,h*.46);
      c.fillStyle='#ffe27a';c.font="bold 76px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('전설의 마지막 인터뷰',w/2,h*.46);c.fillStyle='#fff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.fillText(th.head,w/2,h*.62)},k.root,0,4.8,zb+.4);const bit=CPS[CPS.length-1];
    /* 영구결번 유니폼 */
    const jg=grp(k,-12.4,6.2,zb+.8);canvasPlane(2.6,3.2,260,320,(c,w,h)=>{c.fillStyle='#1a1a22';c.fillRect(0,0,w,h);c.strokeStyle='#e8c25a';c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#'+th.jersey.toString(16).padStart(6,'0');c.beginPath();c.moveTo(60,30);c.lineTo(100,30);c.quadraticCurveTo(130,70,160,30);c.lineTo(200,30);c.lineTo(250,90);c.lineTo(215,125);c.lineTo(195,105);c.lineTo(195,290);c.lineTo(65,290);c.lineTo(65,105);c.lineTo(45,125);c.lineTo(10,90);c.closePath();c.fill();c.fillStyle='#14142a';c.font='bold 120px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(th.num,w/2,190)},jg,0,0,0);
    G(.1,2.4,.1,0xe8c25a,-12.4,3,zb+.8,k.root);
    /* 연단 + 긴 테이블 + 마이크 + 명패 */
    B(16,.5,6,0x1a1a26,0,.25,-5.2);B(16.4,.06,6.4,0xe8c25a,0,.52,-5.2,{ns:true});
    B(1.8,.5,1.5,0x2a2a3a,0,.5,-6.8);B(.6,1.3,.3,0x2a2a3a,0,1.1,-7.5);
    B(8.4,.18,1.5,0x6a4a2a,0,1.38,-4.4);B(8.4,1.4,.12,0x4a2e1c,0,.7,-3.7,{ns:true});
    canvasPlane(2.4,.5,240,50,(c,w,h)=>{c.fillStyle='#e8c25a';c.fillRect(0,0,w,h);c.fillStyle='#14142a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('전설 ○○○ ('+th.name+')',w/2,h/2)},k.root,0,1.15,-3.62);
    for(let i=0;i<7;i++){const x=-3.4+i*1.15;B(.05,.5,.05,0x14141a,x,1.7,-4.2,{ns:true});G(.12,.12,.12,0x14141a,x,2,-4.2,k.root);G(.12,.22,.12,i%2?0xff3a3a:0x3a8aff,x+.1,1.55,-4.5,k.root)}
    th.prop({B,M,root:k.root},T);
    /* 반대편 의자: 사회자·대변인 */
    B(1.5,.5,1.2,0x2a2a3a,-4.2,.5,-6.8);B(1.5,.5,1.2,0x2a2a3a,4.2,.5,-6.8);
    k.npc(-4.2,-6.8,0,'sit',true,42,GKOUT(0xf4f4f6,0x1a1a2a,{jacket:0x2a2a3a,tie:0xc83a3a}));k.npc(4.2,-6.8,0,'sit',false,36,GKOUT(0xf4f4f6,0x1a1a2a,{jacket:0x6a2a4a,tie:null}));
    /* 기자석 4열 + 질문 손 + 질문지 */
    const rep=[];for(let r=0;r<4;r++){B(26,.3*(r+1)*0+.25,1.6,0x14141e,0,.12+r*.15,3.2+r*2,{ns:true});
      for(let i=0;i<10;i++){const x=-11.4+i*2.53+(r%2)*.7;const ask=((i*3+r*5)%7===0);addNpc(k.o,x,3.2+r*2,PI,{pose:ask?'wave':((i+r)%3===0?'film':'idle'),y:r*.15,age:27+((i*7+r*5)%30),male:(i+r)%3!==1,outfit:GKOUT(0xf4f4f6,0x1a1a2a,{jacket:SUITC[(i+r*2)%6],tie:(i+r)%2?0x2a4a9a:null})});rep.push(k.o.npcs[k.o.npcs.length-1].p)}}
    /* 포토 라인: 무릎쏴 사진기자 + 대형 렌즈 + 플래시 */
    const fl=[];const fx=[-9,-6,-3,3,6,9];fx.forEach((x,i)=>{addNpc(k.o,x,-.4,PI*(i<3?.96:1.04),{pose:'film',y:0,age:30+i*3,male:i%2===0,outfit:GKOUT(0x2a2a32,0x1a1a22,{jacket:0x2a2a32})});B(.5,.5,1,0x14141a,x,1.3,-1.3,{ns:true});const f=G(.6,.6,.06,0xffffff,x,1.5,-1.9,k.root);f.visible=false;fl.push(f)});
    const fa=new THREE.PointLight(0xffffff,0,34);fa.position.set(-5,5,2);k.root.add(fa);const fb=new THREE.PointLight(0xffffff,0,34);fb.position.set(5,5,2);k.root.add(fb);
    /* 방송 카메라 3대 + ON AIR */
    for(const x of[-8,0,8]){const z=11.4;B(.14,2.4,.14,0x3a3a42,x,1.2,z,{ns:true});B(.9,.9,1.8,0x1a1a22,x,2.6,z);B(.5,.5,.8,0x2a2a32,x,2.6,z-1.2,{ns:true});G(.22,.22,.1,0xff2a2a,x+.4,3.1,z-.9,k.root);addNpc(k.o,x,z+1.6,PI,{pose:'idle',y:0,age:34,male:true,outfit:GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a})})}
    const onair=k.sign('ON AIR · LIVE',-12.6,9,zb+.5,5,.9,'#fff','#c8281a',34);
    /* 속보 자막(3종 + 인용 한 마디) */
    const ticker=k.sign('속보  전설의 선수, 마지막 기자회견 생중계',0,9.2,zb+.5,15,1,'#fff','#c8281a',34);
    const quotes=th.lines.map(t=>k.sign(t,0,1.7,5.2,16,1,'#fff','#14102a',34));quotes.forEach(q=>{q.position.set(0,4.3,-1.6);q.scale.setScalar(.72);q.visible=false});
    /* 양옆 방청객: 선 자세로 빽빽 */
    for(const s of[-1,1])for(let r=0;r<5;r++)for(let i=0;i<3;i++)addNpc(k.o,s*(13.2+i*1.1+(r%2)*.4),2+r*1.6,s*PI*.5+PI*.5*0+(s<0?-PI*.5:PI*.5)*0,{pose:(r+i)%3===0?'cheers':'idle',y:r*.3,age:20+((r*5+i*3)%30),male:(r+i)%2===0,outfit:GKOUT(th.jersey,0x2a3a5a,{jacket:null})});
    /* 사람들이 든 팻말 */
    const sg=[];for(let i=0;i<6;i++){const s=k.sign(['레전드','감사합니다','GOAT','영원히','사랑해요','고마워요'][i],(i<3?-1:1)*(10.4+(i%3)*1.4),3.2,5+(i%3)*2,3,.8,'#14142a','#ffe27a',30);s.rotation.y=(i<3?1:-1)*.5;sg.push(s)}
    /* 조명 */
    const bms=[];for(let i=0;i<6;i++)bms.push(GBEAM(k,-12+i*4.8,9.4,-5,[0xffd23f,0xffffff,0x6ac8ff][i%3],10,1.4));
    GCONF(k,{x:0,z:-3,w:18,d:8,h:9,n:60,pal:[0xffd23f,0xffffff,th.jersey,0x6ac8ff]});
    k.lamp(0,8.6,-4,0xfff4e0,1.1,34);k.lamp(-9,5,0,0xffe8c0,.6,20);k.lamp(9,5,0,0xffe8c0,.6,20);
    let nr=0;
    k.ticks.push((t)=>{st.t=t;if(t>=nr){bit.run();nr=t+.08}T.forEach(f=>f(t));
      const p=(t*2.2)%1,ph=Math.floor(t*2.2);const on=(Math.sin(ph*12.9898)*43758.5453)%1;const fireA=Math.sin(t*17)>.55,fireB=Math.sin(t*13+1.7)>.6;fa.intensity=fireA?3.2:0;fb.intensity=fireB?3.2:0;
      fl.forEach((f,i)=>f.visible=(Math.sin(t*(11+i*1.7)+i*2.1)>.75));
      const c=Math.floor(t/3.6)%quotes.length;quotes.forEach((q,i)=>q.visible=i===c);onair.visible=Math.sin(t*2.4)>-.6;ticker.position.x=Math.sin(t*.4)*.8;
      rep.forEach((p2,i)=>{p2.g.position.y=(Math.floor(i/10))*.15+Math.max(0,Math.sin(t*2.5+i*1.3))*.03});
      sg.forEach((s,i)=>s.position.y=3.2+Math.sin(t*2+i)*.12);
      bms.forEach((b,i)=>{b.rotation&&(b.rotation.z=Math.sin(t*.8+i)*.25)})});
    GFIN(k);
  }
  for(const n in TH)show(TH[n]);
  try{PLACE_N.sport_legend_soccer='축구 전설 마지막 인터뷰';PLACE_N.sport_legend_baseball='야구 전설 마지막 인터뷰';PLACE_N.sport_legend_basketball='농구 전설 마지막 인터뷰';PLACE_N.sport_legend_swim='수영 전설 마지막 인터뷰'}catch(e){}
})();
