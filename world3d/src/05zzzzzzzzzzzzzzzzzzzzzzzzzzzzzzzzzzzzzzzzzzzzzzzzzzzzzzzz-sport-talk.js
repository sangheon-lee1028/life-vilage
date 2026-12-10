/* ===== 운동 4단계 전용: 같은 종목 선수 4명이 함께 나가는 예능 토크쇼 (축구·야구·농구·수영 4편) ===== */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(k,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);k.root.add(g);return g};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0xc83a3a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  /* 종목별 세트 설정 */
  const TH={
    soccer:{key:'sport_talk_soccer',title:'월드컵 스타 토크쇼 · 우리가 대표팀이다!',beam:[0x6aff8a,0xffffff,0x6ac8ff],
      back:(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a3a1a');g.addColorStop(1,'#1f8a3a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<10;i++){c.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.06)';c.fillRect(i*w/10,0,w/10,h)}c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=6;c.strokeRect(60,60,w-120,h-120);c.beginPath();c.moveTo(w/2,60);c.lineTo(w/2,h-60);c.stroke();c.beginPath();c.arc(w/2,h/2,90,0,PI*2);c.stroke();c.strokeRect(60,h/2-110,150,220);c.strokeRect(w-210,h/2-110,150,220)},
      jersey:[0xd8283a,0x2a4a9a,0xf4f4f6,0xd8283a],cap:null,
      lines:['그때 슛 진짜 들어간 줄 알았다니까요 ㅋㅋ','월드컵 라커룸 비하인드 대공개!','감독님이 제일 무서웠던 순간은?','결승전 전날 밤, 다들 잠은 잤나요?'],
      prop:(k,T)=>{const b=k.M(new THREE.SphereGeometry(.28,14,10),0xf4f4f6,-.8,1.2,-1.7);for(let i=0;i<5;i++){const p=k.M(new THREE.SphereGeometry(.09,6,5),0x1a1a1a,-.8+Math.cos(i*1.26)*.2,1.2+Math.sin(i*1.26)*.2,-1.5)};T.push((t)=>{b.position.y=1.25+Math.abs(Math.sin(t*3))*.5});k.B(.7,.5,.7,0xd8b84a,.9,.55,-1.7);k.M(new THREE.SphereGeometry(.28,10,8),0xd8b84a,.9,1.0,-1.7)}},
    baseball:{key:'sport_talk_baseball',title:'메이저리거 수다 파티 · 더그아웃 토크',beam:[0xffd23f,0xffffff,0xff6a6a],
      back:(c,w,h)=>{c.fillStyle='#0a1a3a';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle='rgba(255,240,180,.85)';c.beginPath();c.arc((i*191)%w,(i*67)%(h*.45),3,0,PI*2);c.fill()}c.fillStyle='#2a6a2a';c.beginPath();c.moveTo(w/2,h*.28);c.lineTo(w*.78,h*.62);c.lineTo(w/2,h*.96);c.lineTo(w*.22,h*.62);c.closePath();c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.stroke();c.fillStyle='#fff';for(const [x,y] of[[w/2,h*.28],[w*.78,h*.62],[w/2,h*.96],[w*.22,h*.62]])c.fillRect(x-14,y-14,28,28)},
      jersey:[0xf4f4f6,0xf4f4f6,0xf4f4f6,0xf4f4f6],cap:[0x1a2a6a,0x1a2a6a,0x8a1a1a,0x1a2a6a],
      lines:['첫 홈런 치고 눈물 났던 거 아시죠? ㅋㅋ','마운드 위에서 제일 떨렸던 순간!','메이저리그 클럽하우스 먹방 후기','더그아웃 비밀 사인 공개합니다'],
      prop:(k,T)=>{k.B(.14,1.6,.14,0xc89a5a,1.4,.8,-1.2).rotation.z=.2;const g=k.M(new THREE.SphereGeometry(.18,12,10),0xf4f4f6,-.8,1.1,-1.7);k.B(.5,.1,.4,0x8a4a1a,.2,.95,-1.7);T.push((t)=>{g.position.y=1.15+Math.abs(Math.sin(t*2.6))*.45;g.position.x=-.8+Math.sin(t*1.3)*.3})}},
    basketball:{key:'sport_talk_basketball',title:'올스타 토크 라이브 · 덩크 수다',beam:[0xff8a2a,0xffffff,0xff4a4a],
      back:(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#8a4a1a');g.addColorStop(1,'#c87a3a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<16;i++){c.fillStyle=i%2?'rgba(0,0,0,.07)':'rgba(255,255,255,.05)';c.fillRect(i*w/16,0,w/16,h)}c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.arc(w/2,h*.9,150,PI,0);c.stroke();c.strokeRect(w/2-110,h*.4,220,h*.6);c.beginPath();c.arc(w/2,h/2,90,0,PI*2);c.stroke();c.fillStyle='#f4f4f4';c.fillRect(w/2-90,40,180,100);c.strokeStyle='#d8283a';c.strokeRect(w/2-90,40,180,100);c.strokeStyle='#ff6a1a';c.lineWidth=8;c.beginPath();c.ellipse(w/2,170,40,10,0,0,PI*2);c.stroke()},
      jersey:[0xf4c02a,0xd8283a,0xf4c02a,0x2a4aaa],cap:null,
      lines:['덩크 하다가 림 부러뜨린 썰 ㅋㅋㅋ','올스타전 팀 라커룸에선 무슨 일이?','신장 2m 넘으면 불편한 점 TOP3','마지막 버저비터 그 순간 기억나요?'],
      prop:(k,T)=>{const b=k.M(new THREE.SphereGeometry(.3,14,10),0xe8761a,-.6,1.4,-1.7);const ln=k.B(.02,.5,.02,0x2a1a0a,-.6,1.4,-1.7,{ns:true});T.push((t)=>{b.position.y=1.5+Math.sin(t*2.4)*.35;b.rotation.y=t*5;ln.position.y=b.position.y;ln.rotation.y=t*5});k.B(.8,.1,.5,0xffffff,.9,.95,-1.7)}},
    swim:{key:'sport_talk_swim',title:'금메달 수다 풀파티 · 수영 스타 토크쇼',beam:[0x6ad8ff,0xffffff,0x6a8aff],
      back:(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a9ae8');g.addColorStop(1,'#0a4a9a');c.fillStyle=g;c.fillRect(0,0,w,h);for(let r=0;r<5;r++){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;c.beginPath();for(let x=0;x<=w;x+=10)c.lineTo(x,60+r*58+Math.sin(x/28+r)*14);c.stroke()}const cols=['#e8403a','#f4d83a','#3aa86a','#f4f4f6','#e8403a'];for(let i=0;i<5;i++){for(let x=0;x<w;x+=40){c.fillStyle=cols[(i+x/40)%5|0];c.fillRect(x,40+i*58,28,8)}}},
      jersey:[0x1a3a8a,0x1a3a8a,0xd8283a,0x1a3a8a],cap:null,medal:true,
      lines:['고글 자국 때문에 사진 찍기 싫어요 ㅋㅋ','금메달 깨물어 본 사람 손!','새벽 훈련 5시, 진짜 수영장이 집이에요','출발대에서 제일 긴장되는 순간은?'],
      prop:(k,T)=>{k.B(.7,.12,.5,0xf4f4f6,-.9,.95,-1.7);const med=[];for(let i=0;i<3;i++){const m=k.M(new THREE.CylinderGeometry(.22,.22,.04,18),0xffd23f,.4+i*.6,1.05,-1.7,0x6a5000);m.rotation.x=PI/2;med.push(m)}T.push((t)=>med.forEach((m,i)=>{m.rotation.z=t*2+i;m.position.y=1.05+Math.abs(Math.sin(t*3+i))*.05}));k.B(.2,.5,.2,0x3a9ae8,1.9,1.1,-1.7)}}
  };
  function show(th){
    const k=GK(th.key,34,22,10,0x15151e,0x14102a,0x2a2a3a,'carpet',{pos:[5.5,3.6,9.6],look:[.4,1.7,-4.6]},{hemi:.8,sun:.3},0x0a0818,{x:4.2,y:0,z:-3.6,yaw:0});const{B,M,zb}=k;const T=[];k.ticks=[];
    B(30,9,.3,0x0a0a14,0,4.6,zb+.15,{ns:true});canvasPlane(28.4,7.8,1420,390,th.back,k.root,0,4.6,zb+.32);
    for(let i=0;i<5;i++)G(1.2,.12,.12,[0xff3a9a,0x3ad8ff,0xffd23f,0x6aff8a,0xb04aff][i],-11+i*5.5,8.8,zb+.4,k.root);
    k.sign(th.title,0,8.6,zb+.5,18,1,'#ffe27a','#14102a',34);
    /* 바닥 LED띠 + 중앙 무대 */
    B(22,.25,9,0x2a2a3a,0,.12,-4.4);B(22.4,.06,9.4,0x3ad8ff,0,.28,-4.4,{ns:true});
    /* 소파(곡선 느낌의 3단) + 낮은 테이블 */
    B(11,.5,2.2,0x8a1a3a,0,.5,-4.4);B(11,1.5,.6,0x8a1a3a,0,1.2,-5.5);B(.6,1.1,2.2,0x6a1228,-5.6,.9,-4.4);B(.6,1.1,2.2,0x6a1228,5.6,.9,-4.4);
    B(4.2,.4,1.4,0xf4f0e8,0,.5,-1.7);B(.2,.4,.2,0x8a8a94,-1.8,.2,-1.7);B(.2,.4,.2,0x8a8a94,1.8,.2,-1.7);
    th.prop({B,M},T);
    /* 게스트 4명(마지막 자리는 주인공) */
    const xs=[-4.2,-1.4,1.4,4.2];
    for(let i=0;i<3;i++){const o=GKOUT(th.jersey[i],0x2a3a5a,{jacket:null,cap:th.cap?th.cap[i]:null});k.npc(xs[i],-4.4,0,'sit',i!==1,24+i*3,o);
      canvasPlane(1.5,.36,150,36,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#14102a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(['○○○ 선수','△△△ 선수','□□□ 선수'][i],w/2,h/2)},k.root,xs[i],.75,-1.0);
      if(th.medal)for(let j=0;j<1;j++){const m=M(new THREE.CylinderGeometry(.14,.14,.03,16),0xffd23f,xs[i],1.2,-3.78,0x6a5000);m.rotation.x=PI/2}}
    canvasPlane(1.5,.36,150,36,(c,w,h)=>{c.fillStyle='#ffe27a';c.fillRect(0,0,w,h);c.fillStyle='#14102a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('나(주인공)',w/2,h/2)},k.root,xs[3],.75,-1.0);
    /* 진행자 · 보조 MC */
    B(4,1,1.2,0x2a2a3a,-10,.5,-3);B(4.2,.1,1.4,0x3ad8ff,-10,1.05,-3,{ns:true});k.npc(-10,-4.2,PI*.1,'wave',true,38,SUIT(0xd8b84a,0xc83a3a));k.npc(-7.6,-2.4,PI*.35,'wave',false,31,DRESS(0xe8608a));
    /* 객석 */
    GCROWD(k,{x0:-16,x1:-11.6,z0:-2,rows:5,gx:1,gz:1.5,y:0,rise:.3,pal:[0xe8403a,0x3a6ae8,0xf4d83a,0xf4f4f6,0x3aa86a,0xe8608a]});GCROWD(k,{x0:11.6,x1:16,z0:-2,rows:5,gx:1,gz:1.5,y:0,rise:.3,pal:[0xe8403a,0x3a6ae8,0xf4d83a,0xf4f4f6,0x3aa86a,0xe8608a]});
    /* 카메라 2대 + 붐 마이크 */
    for(const [x,z] of[[-9.5,5.4],[10,5.4]]){B(.12,1.6,.12,0x3a3a42,x,.8,z,{ns:true});B(1,.7,1.3,0x1a1a22,x,1.95,z);B(.5,.4,.5,0x2a2a32,x,1.95,z-.9,{ns:true});G(.2,.2,.1,0xff2a2a,x+.3,2.3,z-.4,k.root);k.npc(x,z+1.4,PI,'idle',true,30,GKOUT(0x2a2a3a,0x2a2a3a,{jacket:0x2a2a3a}))}
    const boom=grp(k,-2,8,-2);const bb=Bx(boom);bb(.08,.08,5,0x3a3a42,0,0,2.4,{ns:true});bb(.4,.3,.5,0x15151c,0,-.1,5,{ns:true});
    const onair=k.sign('ON AIR',-13,7.6,zb+.5,3,.8,'#fff','#c8281a',30);const app=k.sign('박 수',13,7.6,zb+.5,3,.8,'#14102a','#ffe27a',30);
    /* 예능 자막 4종 + ㅋㅋ 팝업 */
    const caps=th.lines.map(t=>k.sign(t,0,1.7,5.2,15,.9,'#fff','#14102a',32));
    caps.forEach(c=>{c.rotation.y=.12;c.position.set(-.6,1.15,6.4);c.visible=false;c.scale.setScalar(.8)});
    const laugh=k.sign('ㅋㅋㅋㅋㅋ',4.8,3.4,0,3.6,1,'#ffe27a','rgba(0,0,0,0)',60);laugh.visible=false;
    /* 조명 빔 + 효과 */
    const bms=[];for(let i=0;i<6;i++)bms.push(GBEAM(k,-12+i*4.8,9,-4,th.beam[i%3],10,1.4));
    GCONF(k,{x:0,z:-2,w:18,d:10,h:9,n:70,pal:[0xffd23f,0xffffff,0xff6a9a,0x6ac8ff]});
    k.lamp(0,8,-2,0xfff4e0,1,32);k.lamp(-8,4,-2,th.beam[0],.6,18);
    k.ticks.push((t)=>{T.forEach(f=>f(t));const c=Math.floor(t/3.2)%caps.length,ph=(t%3.2)/3.2;caps.forEach((s,i)=>s.visible=i===c);laugh.visible=ph>.55&&ph<.9;laugh.scale.setScalar(1+Math.sin(ph*PI)*.4);laugh.position.y=3.4+ph*.8;app.visible=ph>.5&&Math.sin(t*14)>-.3;onair.visible=Math.sin(t*2.4)>-.6;boom.rotation.y=Math.sin(t*.7)*.5;bms.forEach((b,i)=>{b.rotation.z=Math.sin(t*.8+i)*.5;b.rotation.x=Math.cos(t*.6+i)*.3})});
    GFIN(k);
  }
  for(const n in TH)show(TH[n]);
  try{PLACE_N.sport_talk_soccer='축구 스타 예능 토크쇼';PLACE_N.sport_talk_baseball='야구 스타 예능 토크쇼';PLACE_N.sport_talk_basketball='농구 스타 예능 토크쇼';PLACE_N.sport_talk_swim='수영 스타 예능 토크쇼'}catch(e){}
})();
