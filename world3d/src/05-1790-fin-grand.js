/* ===== 💼 회계·세무사 / 금융인 4·5단계 일하는 장면 (웅장하게) =====
 * acc_warroom   초고층 결산 감사 상황실 — 밤 도시가 보이는 통유리, 재무제표가 흐르는 대형 화면 벽, 공중의 빛나는 막대그래프,
 *               긴 탁자 두 줄의 감사팀 40명, 서류 상자 벽, '공시 마감 D-1' 시계 — 주인공은 가운데서 팀을 지휘
 * fin_command   글로벌 투자 본부 — 둥글게 도는 주가 띠, 세계 지도 화면(시장 불빛), 모니터 숲의 트레이더 60명,
 *               오르내리는 차트, '3조 원 인수 체결' 거대 화면 — 주인공은 가운데 단상에서 지휘
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const W=fn=>{try{fn()}catch(e){console.warn('fin-grand scene',e)}};
  const SUITS=[0x1a1a24,0x2a3a5a,0x3a3a42,0x14141a,0x4a4a5a];
  const SUIT=(i,f)=>GKOUT(0xf4f4f6,SUITS[i%5],{jacket:SUITS[i%5],tie:f?null:[0x8a1a2a,0x1a3a8a,0x3a3a3a][i%3],skirt:!!f});
  /* 밤 도시 창 (불 켜진 빌딩) */
  const CITY=(k,w,h,x,y,z,ry)=>canvasPlane(w,h,Math.round(w*24),Math.round(h*24),(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#060a1e');g.addColorStop(1,'#1a2a5a');c.fillStyle=g;c.fillRect(0,0,cw,ch);
    for(let i=0;i<40;i++){const bw=12+(i*7)%22,bh=ch*.3+((i*37)%100)/100*ch*.6,bx=(i*53)%cw;c.fillStyle='#0a1028';c.fillRect(bx,ch-bh,bw,bh);c.fillStyle='#ffd88a';for(let yy=ch-bh+4;yy<ch-4;yy+=7)for(let xx=bx+2;xx<bx+bw-3;xx+=5)if(((xx*13+yy*7+i)%5)<2)c.fillRect(xx,yy,2,3)}},k.root,x,y,z,ry);

  /* ===================== 📊 초고층 결산 감사 상황실 ===================== */
  W(()=>{const k=init(GK('acc_warroom',34,26,9,0x2a2a32,0x1a1e2a,0x3a3a46,'wood',{pos:[11,6.6,11],look:[-1,2.2,-4]},{hemi:.75,sun:.25},0x0a0e1a,{x:0,y:0,z:-1.2,yaw:.5}));const{B,M,zb}=k;
    B(34,.2,26,0x14161e,0,9,0,{ns:true});for(let i=0;i<5;i++)G(k,30,.05,.3,0xe8f0ff,0,8.88,-10+i*5);
    /* 통유리 밤 도시 (왼쪽 벽) */
    CITY(k,26,8,-16.8,4.4,0,PI/2);for(let i=0;i<7;i++)B(.12,8.6,.12,0x3a3a46,-16.7,4.3,-12+i*4,{ns:true});
    /* 대형 화면 벽 5장: 재무제표 · 현금흐름 · 위험 지도가 계속 바뀐다 */
    const st={t:0};const scr=[];const titles=['연결 재무상태표','손익계산서','현금흐름표','감사 위험 지도','공시 마감 체크리스트'];
    for(let i=0;i<5;i++){const x=-12+i*6;B(5.6,3.6,.2,0x0a0a10,x,4.6,zb+.15,{ns:true});
      canvasPlane(5.4,3.4,270,170,(c,w,h)=>{c.fillStyle='#0a1428';c.fillRect(0,0,w,h);c.fillStyle='#6ad0ff';c.font="bold 15px 'Malgun Gothic',sans-serif";c.fillText(titles[i],10,20);
        if(i===3){for(let a=0;a<6;a++)for(let b=0;b<4;b++){const v=(Math.sin(st.t*.7+a*1.3+b*2.1)+1)/2;c.fillStyle=`hsl(${120-v*120},70%,45%)`;c.fillRect(12+a*42,32+b*32,38,28)}}
        else if(i===4){['매출 인식 검토','재고 실사','충당금 평가','특수관계자 거래','감사의견 초안'].forEach((t,j)=>{const done=j<Math.floor(st.t*.3)%6;c.fillStyle=done?'#4aff8a':'#888';c.fillText((done?'✔ ':'□ ')+t,14,48+j*24)})}
        else{c.font="12px 'Malgun Gothic',sans-serif";for(let r=0;r<8;r++){c.fillStyle=r%2?'#9ab':'#cde';c.fillText(['자산총계','유동자산','매출채권','재고자산','부채총계','자본총계','영업이익','당기순이익'][r],12,42+r*16);const v=Math.floor(1000+Math.abs(Math.sin(st.t*.5+r+i))*90000);c.textAlign='right';c.fillStyle=(r+Math.floor(st.t))%7===0?'#ffd23f':'#e8f0ff';c.fillText(v.toLocaleString()+'억',w-12,42+r*16);c.textAlign='left'}}},k.root,x,4.6,zb+.27);scr.push(CPS[CPS.length-1])}
    k.sign('○○그룹 연결 결산 감사 · 공시 마감 D-1',0,7.4,zb+.2,16,.9,'#ffd23f','#0a0e1a',40);
    /* 큰 시계 */
    const clk=canvasPlane(2,2,120,120,(c,w,h)=>{c.fillStyle='#f4f4f6';c.beginPath();c.arc(60,60,56,0,PI*2);c.fill();c.strokeStyle='#14141a';c.lineWidth=4;const a1=st.t*.5,a2=st.t*.04;
      c.beginPath();c.moveTo(60,60);c.lineTo(60+Math.sin(a1)*44,60-Math.cos(a1)*44);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(60,60);c.lineTo(60+Math.sin(a2)*28,60-Math.cos(a2)*28);c.stroke()},k.root,14.6,6.6,zb+.2);const ck=CPS[CPS.length-1];
    /* 긴 탁자 두 줄 + 노트북 + 감사팀 */
    const lap=[];for(const z of[-4.6,2.4]){B(22,.1,1.8,0xe8e4dc,0,.8,z);for(let i=0;i<6;i++)B(.1,.78,1.6,0x3a3a46,-10+i*4,.39,z,{ns:true});
      for(let i=0;i<10;i++){const x=-9.9+i*2.2;for(const s of[-1,1]){const lz=z+s*.42;const sc=B(.56,.36,.03,0x2a2a32,x,1.06,lz+s*.12,{ns:true});sc.rotation.x=s*.25;lap.push(G(k,.5,.3,.02,0x6ad0ff,x,1.06,lz+s*.1));B(.56,.03,.38,0x8a8a92,x,.86,lz,{ns:true});
        if((i+(s>0?1:0))%2===0||i%3===0)k.npc(x,z+s*1.25,s>0?PI:0,'typing',(i+s)%3!==0,28+(i*3)%20,SUIT(i+(s>0?2:0),(i+s)%3===0))}}}
    /* 서류 · 바인더 · 상자 벽 */
    for(let i=0;i<60;i++)B(.3,.42,.36,[0x3a5aa8,0xa83a3a,0x3a8a5a,0xd8b84a,0x4a4a52][i%5],-9.6+(i%30)*.66,.86+.21,(i<30?-4.6:2.4)+(i%2?.6:-.6)*0+(i%4<2?.2:-.2),{ns:true});
    for(let r=0;r<4;r++)for(let c=0;c<8;c++)B(1,.7,.8,0xc8b088,15+(c%2)*.0,.35+r*.72,-8+c*1.05,{ns:true});k.sign('증빙 자료 2018~2026',15.4,3.6,-4.4,3.4,.5,'#fff','#5a4a2a',24,-PI/2);
    /* 가운데: 공중에 뜬 빛나는 막대그래프 + 원 */
    const bars=[];for(let i=0;i<8;i++){const b=G(k,.36,1,.36,[0x4ad8ff,0x6aff9a,0xffd23f][i%3],-2.4+i*.66,3.6,-1.2);bars.push(b)}
    const ring=k.M(new THREE.TorusGeometry(2.6,.04,6,48),0x4ad8ff,0,3.4,-1.2,0x2a8aaa);ring.rotation.x=PI/2;
    /* 서서 보고하는 매니저들 */
    k.npc(-2.4,-.2,.3,'idle',false,38,SUIT(1,true));k.npc(2.6,-.4,-.4,'readst',true,45,SUIT(3));
    k.lamp(0,7,-1,0xe8f0ff,1,24);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);scr.forEach(s=>s.run&&s.run());ck.run&&ck.run()}
      bars.forEach((b,i)=>{const h=.6+1.6*Math.abs(Math.sin(T*.6+i*.8));b.scale.y=h;b.position.y=2.8+h/2});ring.rotation.z=T*.4;lap.forEach((l,i)=>l.visible=Math.sin(T*3+i*1.7)>-.85)});GFIN(k)});

  /* ===================== 🌐 글로벌 투자 본부 ===================== */
  W(()=>{const k=init(GK('fin_command',44,34,13,0x1a1c24,0x0e1220,0x2a2e3a,'tile',{pos:[15,8.4,14],look:[-1,3,-6]},{hemi:.6,sun:.2},0x05070e,{x:0,y:1,z:-2.4,yaw:.5}));const{B,M,zb}=k;
    B(44,.2,34,0x0a0c14,0,13,0,{ns:true});for(let i=0;i<6;i++)G(k,38,.05,.25,0x4ad8ff,0,12.88,-14+i*5.4);
    const st={t:0};
    /* 세계 지도 화면 (시장 불빛이 깜빡) */
    B(24,9,.3,0x05070e,0,6.8,zb+.2,{ns:true});
    canvasPlane(23.4,8.6,600,220,(c,w,h)=>{c.fillStyle='#03101e';c.fillRect(0,0,w,h);c.fillStyle='#123a5a';
      const land=[[60,40,120,70],[90,110,60,80],[250,30,90,60],[270,90,70,90],[330,30,170,80],[440,130,70,50],[520,60,40,40]];land.forEach(([x,y,lw,lh])=>{c.beginPath();c.ellipse(x+lw/2,y+lh/2,lw/2,lh/2,0,0,PI*2);c.fill()});
      const cities=[[120,70,'뉴욕'],[300,60,'런던'],[320,70,'프랑크푸르트'],[455,80,'서울'],[480,90,'도쿄'],[440,110,'홍콩'],[400,130,'싱가포르'],[520,170,'시드니']];
      cities.forEach(([x,y,n],i)=>{const v=(Math.sin(st.t*1.3+i)+1)/2;c.fillStyle=v>.5?'#4aff8a':'#ff4a5a';c.beginPath();c.arc(x,y,4+v*5,0,PI*2);c.fill();c.fillStyle='#cfe';c.font="11px 'Malgun Gothic',sans-serif";c.fillText(n+(v>.5?' ▲':' ▼')+(v*3).toFixed(2)+'%',x+8,y+4)});
      c.strokeStyle='rgba(255,210,63,.6)';c.lineWidth=2;c.setLineDash([6,6]);c.lineDashOffset=-st.t*30;c.beginPath();c.moveTo(455,80);c.quadraticCurveTo(300,-10,120,70);c.stroke();c.beginPath();c.moveTo(455,80);c.quadraticCurveTo(380,20,300,60);c.stroke();c.setLineDash([])},k.root,0,6.8,zb+.37);const map=CPS[CPS.length-1];
    k.sign('GLOBAL INVESTMENT HQ · 글로벌 투자 본부',0,11.8,zb+.4,18,1.1,'#ffd23f','#05070e',46);
    /* 둥글게 도는 주가 띠 */
    const tk=canvasPlane(40,.8,1600,32,(c,w,h)=>{c.fillStyle='#05070e';c.fillRect(0,0,w,h);c.font="bold 20px 'Malgun Gothic',sans-serif";let x=-((st.t*90)%400);
      const it=['코스피','나스닥','S&P500','닛케이','항셍','DAX','원/달러','금','유가','비트'];for(let r=0;r<6;r++)it.forEach((n,i)=>{const up=Math.sin(st.t*.3+i*2.1+r)>0;c.fillStyle=up?'#4aff8a':'#ff4a5a';c.fillText(n+(up?' ▲':' ▼')+(Math.abs(Math.sin(i*3+r))*2.4).toFixed(2),x,24);x+=150})},k.root,0,10.6,zb+.4);const tkr=CPS[CPS.length-1];
    /* 양옆 큰 화면: 실시간 차트 · 인수 체결 */
    const scr=[];[[-17,'chart'],[17,'deal']].forEach(([x,t])=>{B(.3,6,9,0x05070e,x+(x>0?1:-1)*4.6,5.4,-6,{ns:true});
      canvasPlane(8.6,5.6,320,208,(c,w,h)=>{c.fillStyle='#071428';c.fillRect(0,0,w,h);
        if(t==='chart'){c.fillStyle='#6ad0ff';c.font="bold 16px 'Malgun Gothic',sans-serif";c.fillText('포트폴리오 실시간 수익률',10,22);c.strokeStyle='#4aff8a';c.lineWidth=3;c.beginPath();for(let i=0;i<60;i++){const y=150-i*1.2-Math.sin(i*.4+st.t*2)*18-Math.sin(i*1.3+st.t)*8;i?c.lineTo(10+i*5,y):c.moveTo(10,y)}c.stroke();
          for(let i=0;i<20;i++){const up=Math.sin(i*1.7+st.t)>0,o=150-i*4,hh=10+Math.abs(Math.sin(i+st.t))*20;c.fillStyle=up?'#4aff8a':'#ff4a5a';c.fillRect(14+i*15,o+20,8,hh*.6)}}
        else{c.fillStyle='#ffd23f';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('🤝 해외 기업 인수 체결',w/2,50);c.font="bold 44px 'Malgun Gothic',sans-serif";c.fillStyle='#fff';c.fillText('3조 원',w/2,120);
          c.font="15px 'Malgun Gothic',sans-serif";c.fillStyle='#9cf';c.fillText('서울 · 런던 · 뉴욕 동시 발표',w/2,160);if(Math.floor(st.t*2)%2===0){c.fillStyle='#ff4a5a';c.fillText('● LIVE',w/2,190)}c.textAlign='left'}},k.root,x,5.4,-6,x>0?-PI/2:PI/2);scr.push(CPS[CPS.length-1])});
    /* 트레이더 책상 3줄 (모니터 숲) */
    const mons=[];for(let r=0;r<3;r++){const z=2+r*3.2;B(28,.1,1.4,0x2a2e3a,0,.8,z);B(28,.8,.1,0x1a1c24,0,.4,z+.6,{ns:true});
      for(let i=0;i<12;i++){const x=-13.2+i*2.4;for(let m=0;m<3;m++){const mx=x-.62+m*.62,my=1.2+(m===1?.42:0);B(.6,.4,.04,0x0a0a10,mx,my,z-.4,{ns:true});mons.push(G(k,.54,.34,.02,[0x4aff8a,0xff4a5a,0x6ad0ff,0xffd23f][(i+m+r)%4],mx,my,z-.37))}
        if((i+r)%5!==4)k.npc(x,z+1.1,PI,'typing',(i+r)%3!==0,26+(i*5+r*3)%22,SUIT(i+r,(i+r)%3===0))}}
    /* 가운데 지휘 단상 + 홀로그램 지구 */
    B(5,1,3,0x2a2e3a,0,.5,-2.6);B(5.2,.05,3.2,0xd8b048,0,1.02,-2.6,{ns:true});
    const globe=new THREE.Mesh(new THREE.SphereGeometry(1.3,20,14),new THREE.MeshBasicMaterial({color:0x4ad8ff,wireframe:true,transparent:true,opacity:.5}));globe.position.set(-1.8,3.4,-3.4);k.root.add(globe);
    const orb=G(k,.16,.16,.16,0xffd23f,-1.8,3.4,-3.4);
    for(const [x,m] of[[1.8,true],[2.6,false]])k.npc(x,-3.2,-.3,'readst',m,44,SUIT(m?3:1,!m));
    k.lamp(0,9,-2,0xc8e0ff,1,30);k.lamp(0,6,-8,0x4ad8ff,.8,20);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)!==st.l){st.l=Math.floor(T*4);tkr.run&&tkr.run();if(st.l%2===0){map.run&&map.run();scr.forEach(s=>s.run&&s.run())}}
      globe.rotation.y=T*.4;const a=T*1.2;orb.position.set(-1.8+Math.cos(a)*1.6,3.4+Math.sin(a*.7)*.6,-3.4+Math.sin(a)*1.6);
      mons.forEach((m,i)=>{if((i*7+Math.floor(T*2))%23===0)setC(m,[0x4aff8a,0xff4a5a,0x6ad0ff,0xffd23f][(i+Math.floor(T))%4])})});GFIN(k)});
})();
