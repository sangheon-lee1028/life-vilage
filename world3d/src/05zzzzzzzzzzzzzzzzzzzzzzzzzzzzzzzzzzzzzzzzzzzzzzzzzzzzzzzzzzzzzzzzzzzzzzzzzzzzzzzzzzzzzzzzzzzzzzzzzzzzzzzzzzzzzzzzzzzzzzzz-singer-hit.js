/* ===== 🎤 가수 3단계(히트) 전용 2개 =====
 * singer_fansign 첫 팬사인회 — 긴 테이블, 앨범 들고 줄 선 팬들, 선물 더미와 인형, 하트 풍선, 현수막, 사진 찍는 휴대폰 불빛
 * singer_radio   보이는 라디오 공개방송 — 유리 부스 안 마이크 앞 노래, 'ON AIR' 불, 창밖에서 응원 문구를 든 팬들, 카메라, 음표
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,12,8),c,x,y,z,em,op);
  const W=fn=>{try{fn()}catch(e){console.warn('singer-hit scene',e)}};
  const FAN=(i)=>({top:[0xffc8dc,0xf4f4f0,0x8ab8e8,0xc8a8e8,0xffd23f][i%5],bottom:[0x3a4a6a,0xe8d8c0,0x2a2a32][i%3]});

  /* ===================== 💗 첫 팬사인회 ===================== */
  W(()=>{const k=init(GK('singer_fansign',24,18,7,0xf4e4ea,0xffe0ec,0xe8c0d0,'wood',{pos:[6.6,3.6,6.4],look:[-1,1.4,-2]},{hemi:1,sun:.5},0xffe0ec,{x:0,y:0,z:-3.2,yaw:0}));const{B,M,zb}=k;
    /* 현수막 · 앨범 표지 대형 판 · 하트 풍선 */
    k.sign('♥ 1집 「봄날의 고백」 팬사인회 ♥',0,5.4,zb+.06,11,.9,'#fff','#ff5a8a',40);
    canvasPlane(3,3,180,180,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffb4cc');g.addColorStop(1,'#b8d8ff');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.arc(90,80,40,0,PI*2);c.fill();c.fillStyle='#ff5a8a';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('봄날의 고백',90,160)},k.root,-6.4,3,zb+.06);
    canvasPlane(3,3,180,180,(c,w,h)=>{c.fillStyle='#ffe8a0';c.fillRect(0,0,w,h);c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillStyle='#ff5a8a';c.textAlign='center';c.fillText('음원 차트',90,70);c.font="bold 60px sans-serif";c.fillText('1위',90,140)},k.root,6.4,3,zb+.06);
    const bal=[];for(let i=0;i<12;i++){const h=SPH(k,.35,[0xff5a8a,0xffb4cc,0xffffff,0xffd23f][i%4],-10+i*1.8,4.6+(i%3)*.4,zb+.8,0x301010);h.scale.y=1.15;B(.01,1,.01,0xffffff,-10+i*1.8,3.8+(i%3)*.4,zb+.8,{ns:true});bal.push({h,y:4.6+(i%3)*.4,ph:i})}
    /* 긴 테이블 (흰 천) · 앨범 더미 · 매직펜 · 선물 · 인형 */
    B(8,.9,1.1,0xf4f4f6,0,.45,-2.4);B(8.2,.04,1.3,0xffb4cc,0,.92,-2.4,{ns:true});for(let i=0;i<10;i++)B(.5,.04,.5,[0xffb4cc,0xb8d8ff][i%2],-3.6+i*.8,.96+(i%3)*.04,-2.6,{ns:true});
    for(let i=0;i<16;i++){const x=-6.6+(i%8)*.5,z=-4.2+Math.floor(i/8)*.6;B(.4,.3+((i*7)%3)*.1,.4,[0xff5a8a,0x8ab8e8,0xffd23f,0xc8a8e8][i%4],x+(i>7?11:0),.2,z,{ns:true})}
    for(let i=0;i<6;i++){const x=3.4+i*.5;SPH(k,.22,[0xf0c080,0xffb4cc,0xb8d8ff][i%3],x,1.18,-2.9,0x201008);SPH(k,.14,[0xf0c080,0xffb4cc,0xb8d8ff][i%3],x,1.46,-2.9,0x201008)}
    /* 줄 선 팬들 (앨범 들고) · 사인받는 팬 · 휴대폰 불빛 · 스태프 */
    const line=[];for(let i=0;i<18;i++){const t=i/17;line.push(Object.assign({x:-1+Math.sin(t*PI*1.4)*5.4,z:.2+t*6.4,yaw:PI+Math.sin(t*4)*.2,ph:i},FAN(i)))}PEOPLE(k,line,{anim:'wave'});
    const phones=line.filter((p,i)=>i%3===0).map(p=>G(k,.12,.2,.03,0xe8f4ff,p.x+.3,2.2,p.z-.2));
    k.npc(0,-1.4,PI,'wave',false,19,GKOUT(0xffc8dc,0x3a4a6a,{skirt:true}));for(const x of[-4.4,4.4])k.npc(x,-3.4,0,'idle',true,30,GKOUT(0x14141a,0x14141a,{}));
    const hearts=[];for(let i=0;i<10;i++){const m=canvasPlane(.4,.4,40,40,(c,w,h)=>{c.fillStyle='#ff5a8a';c.font="bold 34px sans-serif";c.fillText('♥',4,34)},k.root,0,0,0);hearts.push({m,ph:i/10})}
    k.ticks.push(T=>{bal.forEach(o=>o.h.position.y=o.y+Math.sin(T*1.2+o.ph)*.1);phones.forEach((p,i)=>p.visible=Math.sin(T*2+i*2.3)>-.2);
      hearts.forEach(o=>{const q=(T*.25+o.ph)%1;o.m.position.set(Math.sin(q*5+o.ph*9)*1.2,1.4+q*3,-2.2);o.m.material.opacity=1-q;o.m.scale.setScalar(.6+q*.8)})});GFIN(k)});

  /* ===================== 📻 보이는 라디오 공개방송 ===================== */
  W(()=>{const k=init(GK('singer_radio',22,16,6,0x3a3a42,0x2a2a38,0x4a4a52,'tile',{pos:[8.6,3.2,1.2],look:[-1,1.6,-.4]},{hemi:.7,sun:.3},0x1a1a22,{x:-.4,y:0,z:-1.6,yaw:.2}));const{B,M,zb}=k;
    /* 유리 부스 (방음 패널 · 큰 창) */
    for(let i=0;i<10;i++)B(.9,.9,.12,[0x3a3a5a,0x4a4a6a][i%2],-4.4+(i%5)*1,1.2+Math.floor(i/5)*1.1,-4.2,{ns:true});
    const glass=k.M(new THREE.BoxGeometry(10,4.6,.1),0xbfe0ff,0,2.3,1.2,0,.15);B(10.2,.2,.2,0x6a6a72,0,4.6,1.2);B(10.2,.2,.2,0x6a6a72,0,.1,1.2);
    /* 'ON AIR' 불 · 마이크 2대 · 콘솔 · 헤드폰 · DJ */
    const on=k.sign('● ON AIR',0,4,-4.1,2.4,.6,'#fff','#d8102a',30);
    for(const x of[-.4,2.2]){B(.04,1.4,.04,0x2a2a2a,x,.7,-.9,{ns:true});const m=B(.2,.3,.2,0x2a2a32,x,1.55,-.7);m.rotation.x=.4;k.M(new THREE.TorusGeometry(.18,.03,6,16),0x8a8a92,x,1.55,-.7)}
    B(3.6,.9,1.2,0x2a2a32,2.6,.45,-2.6);const fad=[];for(let i=0;i<10;i++){B(.04,.02,.4,0x8a8a92,1.2+i*.3,.92,-2.4,{ns:true});fad.push(G(k,.12,.04,.1,[0x4aff8a,0xffd23f,0xff4a6a][i%3],1.2+i*.3,.95,-2.4))}
    k.npc(2.6,-3.2,0,'typing',true,40,GKOUT(0x3a4a6a,0x2a2a32,{}));
    /* 창밖 팬들 (응원 문구 판 · 응원봉) */
    const fans=[];for(let r=0;r<3;r++)for(let c=0;c<12;c++)fans.push(Object.assign({x:-5.5+c*1,z:2.8+r*1.1,yaw:PI,ph:c+r},FAN(c+r)));PEOPLE(k,fans,{anim:'cheer'});
    const msgs=['오늘도 최고 ♥','1위 축하해!','목소리 천재','평생 갈게요','사랑해요','라디오 짱'];const boards=[];for(let i=0;i<6;i++){const p=fans[i*2];const b=canvasPlane(1,.5,100,50,(c,w,h)=>{c.fillStyle=['#ff5a8a','#ffd23f','#8ab8e8'][i%3];c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 13px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(msgs[i],w/2,30)},k.root,p.x,2.4,p.z-.3);b.rotation.y=PI;boards.push(b)}
    const sticks=fans.filter((p,i)=>i%2).map(p=>G(k,.08,.4,.08,0xff8ab8,p.x+.3,2.1,p.z));
    /* 실시간 문자 화면 · 카메라 · 음표 */
    B(3,1.8,.1,0x0a0a0e,-3.6,3,-4.1);const st={t:0};canvasPlane(2.8,1.6,280,160,(c,w,h)=>{c.fillStyle='#14141e';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 14px 'Malgun Gothic',sans-serif";c.fillText('실시간 문자 #9876',10,20);c.fillStyle='#fff';c.font="13px 'Malgun Gothic',sans-serif";
      const all=['출근길에 듣는 중 ㅠㅠ','라이브 미쳤다','신청곡 「봄날의 고백」!','고3인데 힘 얻고 가요','첫 소절에서 소름'];for(let i=0;i<4;i++)c.fillText('💬 '+all[(i+Math.floor(st.t/2))%5],10,48+i*28)},k.root,-3.6,3,-4.04);const sms=CPS[CPS.length-1];
    k.npc(-4.2,-.6,.8,'film',true,30,GKOUT(0x2a2a32,0x2a2a32,{cap:0x14141a}));
    const notes=[];for(let i=0;i<8;i++){const m=canvasPlane(.4,.4,40,40,(c,w,h)=>{c.fillStyle='#ffd23f';c.font="bold 34px serif";c.fillText(['♪','♫'][i%2],4,34)},k.root,0,0,0);notes.push({m,ph:i/8})}
    k.ticks.push(T=>{st.t=T;if(Math.floor(T)!==st.l){st.l=Math.floor(T);sms.run&&sms.run()}on.visible=Math.floor(T*1.2)%3!==0;fad.forEach((f,i)=>f.scale.z=.5+1.2*Math.abs(Math.sin(T*3+i)));
      boards.forEach((b,i)=>b.position.y=2.4+Math.abs(Math.sin(T*3+i))*.2);sticks.forEach((s,i)=>s.rotation.z=Math.sin(T*3+i)*.5);
      notes.forEach(o=>{const q=(T*.3+o.ph)%1;o.m.position.set(-.4+Math.sin(q*6+o.ph*9)*1,1.7+q*2.4,-.6);o.m.material.opacity=1-q})});GFIN(k)});
})();
