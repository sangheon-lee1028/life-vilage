/* ===== 👑 회계·세무사 / 금융인 5단계 전용 (아주 웅장하게) =====
 * acc_nation 국가 결산 검증 본부 — 지름 40m 원형 아트리움, 4층 원형 발코니마다 분석가들, 위로 흐르는 데이터 기둥,
 *            공중에서 도는 거대한 국가 예산 원그래프 홀로그램, 유리 단상에서 주인공이 최종 검증을 지휘, 금빛 '검증 완료' 도장
 * fin_bell   세계 거래소 상장 타종 — 3면을 두른 초대형 LED 벽, 발코니 단상의 금빛 종, 아래 거래장의 트레이더 수백 명,
 *            '시가총액 100조' 로켓 차트, 금빛 꽃가루와 조명 빔, 생중계 카메라
 * 주의: 줄 끝 주석은 꼭 블록 주석으로 쓴다. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const W=fn=>{try{fn()}catch(e){console.warn('fin-top scene',e)}};
  const DS=(geo,c,em,op)=>new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0,side:THREE.DoubleSide,transparent:op!=null,opacity:op!=null?op:1}));
  const SUITS=[0x1a1a24,0x2a3a5a,0x3a3a42,0x14141a,0x4a4a5a];
  const SUIT=(i,f)=>GKOUT(0xf4f4f6,SUITS[i%5],{jacket:SUITS[i%5],tie:f?null:[0x8a1a2a,0x1a3a8a,0x3a3a3a][i%3],skirt:!!f});

  /* ===================== 🏛️ 국가 결산 검증 본부 ===================== */
  W(()=>{const k=init(GK('acc_nation',50,50,30,0x1a1e2a,0x0c101c,0x2a2e3a,'tile',{pos:[9.8,4.6,11.4],look:[-.6,5.8,-2]},{hemi:.6,sun:.2},0x04060c,{x:0,y:1.6,z:1.2,yaw:.45}));const{B,M}=k;
    /* 천장 돔 빛 고리 */
    B(50,.3,50,0x0a0c14,0,30,0,{ns:true});const dome=[];for(let r=0;r<4;r++){const t=k.M(new THREE.TorusGeometry(4+r*4,.08,6,64),0xffd23f,0,29.4-r*.2,0,0x8a6a10);t.rotation.x=PI/2;dome.push(t)}
    /* 원형 발코니 4층 (유리 난간 빛) + 각 층 분석가들 */
    const ppl=[];const floors=[5,10,15,20];floors.forEach((y,f)=>{const R=17+f*.6;
      const ring=DS(new THREE.RingGeometry(R-2.6,R,64,1,0,PI*2),0x1e2230);ring.rotation.x=-PI/2;ring.position.y=y;k.root.add(ring);
      const rail=DS(new THREE.CylinderGeometry(R-2.6,R-2.6,1,64,1,true),0x6ad0ff,0x1a4a6a,.25);rail.position.y=y+.5;k.root.add(rail);
      const edge=k.M(new THREE.TorusGeometry(R-2.6,.05,6,96),0x6ad0ff,0,y+1,0,0x4ad8ff);edge.rotation.x=PI/2;
      const n=34+f*2;for(let i=0;i<n;i++){const a=i/n*PI*2;if(Math.sin(a)>.55&&Math.cos(a)>-.2)continue;const rr=R-1.4;ppl.push({x:Math.sin(a)*rr,y,z:Math.cos(a)*rr,yaw:a+PI,top:SUITS[(i+f)%5],bottom:0x1a1a22,ph:i})}
      for(let i=0;i<24;i++){const a=i/24*PI*2;G(k,.7,.45,.04,[0x4aff8a,0x6ad0ff,0xffd23f][(i+f)%3],Math.sin(a)*(R-.3),y+1.4,Math.cos(a)*(R-.3)).rotation.y=a+PI}});
    PEOPLE(k,ppl,{anim:'still'});
    /* 아트리움 벽 기둥 + 위로 흐르는 데이터 기둥 8개 */
    const streams=[];for(let i=0;i<8;i++){const a=i/8*PI*2+PI/8,x=Math.sin(a)*12,z=Math.cos(a)*12;const col=k.M(new THREE.CylinderGeometry(.5,.5,28,12,1,true),0x4ad8ff,x,14,z,0x1a6a8a,.18);
      for(let j=0;j<14;j++)streams.push({m:G(k,.14,.5,.14,[0x6ad0ff,0x4aff8a,0xffd23f][j%3],x+Math.sin(j*2.3)*.25,0,z+Math.cos(j*2.3)*.25),ph:j/14,x,z})}
    /* 가운데 유리 단상 + 계단 + 검증 콘솔 */
    const plat=DS(new THREE.CylinderGeometry(4.2,4.4,1.6,48),0x9ad8ff,0x1a3a5a,.55);plat.position.y=.8;k.root.add(plat);
    const prim=k.M(new THREE.TorusGeometry(4.3,.08,6,64),0xffd23f,0,1.62,0,0xaa8a20);prim.rotation.x=PI/2;
    for(let i=0;i<4;i++)B(2.4,.4*(i+1),.6,0x2a2e3a,0,.2*(i+1),7.2-i*.6);
    B(2.6,1,1.1,0x14161e,-1.6,2.1,-.6);const con=G(k,2.4,.04,.9,0x4ad8ff,-1.6,2.62,-.6);
    /* 공중 국가 예산 원그래프 홀로그램 (조각이 천천히 돈다) */
    const pie=new THREE.Group();pie.position.set(0,11,0);k.root.add(pie);const parts=[[.24,0x4ad8ff,'복지'],[.16,0x6aff9a,'교육'],[.12,0xffd23f,'국방'],[.1,0xff6a8a,'산업'],[.14,0xb86aff,'지방'],[.24,0x6a8aff,'기타']];
    let acc=0;const slices=[];parts.forEach(([p,c],i)=>{const g=new THREE.CylinderGeometry(5,5,.6,32,1,false,acc*PI*2,p*PI*2-.04);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.6}));pie.add(m);slices.push({m,mid:(acc+p/2)*PI*2});acc+=p});
    const pieRing=new THREE.Mesh(new THREE.TorusGeometry(5.6,.06,6,64),new THREE.MeshBasicMaterial({color:0xffffff}));pieRing.rotation.x=PI/2;pie.add(pieRing);
    /* 홀로그램 아래 큰 숫자판 (네 방향) */
    const st={t:0};const nums=[];for(let i=0;i<4;i++){const a=i*PI/2;canvasPlane(7,1.6,420,96,(c,w,h)=>{c.fillStyle='rgba(4,8,20,.85)';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 22px 'Malgun Gothic',sans-serif";c.textAlign='center';
      c.fillText(['국가 결산 총액','검증 완료 기관','남은 검증 항목','오차율'][i],w/2,30);c.fillStyle='#fff';c.font="bold 34px 'Malgun Gothic',sans-serif";
      c.fillText([(656+Math.floor(st.t*.7)%9)+'.'+(Math.floor(st.t*13)%10)+'조 원',(Math.min(312,280+Math.floor(st.t*2)))+' / 312곳',Math.max(0,48-Math.floor(st.t*1.5))+'건','0.000'+(Math.floor(st.t)%3)+'%'][i],w/2,76)},k.root,Math.sin(a)*6.4,7.2,Math.cos(a)*6.4,a);nums.push(CPS[CPS.length-1])}
    /* 금빛 '검증 완료' 도장 (주기적으로 쾅) */
    const seal=canvasPlane(3,3,200,200,(c,w,h)=>{c.strokeStyle='#e8283a';c.lineWidth=12;c.beginPath();c.arc(100,100,86,0,PI*2);c.stroke();c.fillStyle='#e8283a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('검증',100,92);c.fillText('완료',100,140)},k.root,-5.4,6.6,-3.6,.9);
    k.sign('국가 결산 최종 검증 본부',0,26,-24.6,18,1.6,'#ffd23f','#04060c',70);
    for(const [x,z,y] of[[2.4,-1.2,.6],[2.6,1.6,-.9]])addNpc(k.o,x,z,y,{pose:'readst',y:1.6,age:46,male:x<2.5,outfit:SUIT(x<2.5?3:1,x>2.5)});
    k.lamp(0,14,0,0xc8e0ff,1.2,40);k.lamp(0,4,0,0x6ad0ff,.9,12);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*2)!==st.l){st.l=Math.floor(T*2);nums.forEach(n=>n.run&&n.run())}
      pie.rotation.y=T*.2;slices.forEach((s,i)=>{const o=.3+.3*Math.max(0,Math.sin(T*.8+i));s.m.position.set(Math.sin(s.mid)*o,Math.sin(T+i)*.1,Math.cos(s.mid)*o)});
      streams.forEach(s=>{const q=(T*.25+s.ph)%1;s.m.position.y=q*28});dome.forEach((d,i)=>d.rotation.z=T*(i%2?.1:-.1));
      const q=(T*.25)%1;seal.scale.setScalar(q<.08?2.4-q/.08*1.4:1);seal.material.opacity=q<.7?1:1-(q-.7)/.3;con.material.color&&(con.scale.x=.9+.1*Math.sin(T*4))});GFIN(k)});

  /* ===================== 🔔 세계 거래소 상장 타종 ===================== */
  W(()=>{const k=init(GK('fin_bell',56,40,22,0x2a2620,0x0e0c10,0x3a3024,'wood',{pos:[3,12,18.6],look:[0,6.4,-9]},{hemi:.7,sun:.3},0x06050a,{x:1.2,y:7.4,z:-11.4,yaw:.1}));const{B,M,zb}=k;
    B(56,.3,40,0x0e0c10,0,22,0,{ns:true});
    /* 3면 초대형 LED 벽 */
    const st={t:0};const led=[];
    const DRAW=(i)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#08142e');g.addColorStop(1,'#1a0a2e');c.fillStyle=g;c.fillRect(0,0,w,h);
      if(i===0){c.fillStyle='#ffd23f';c.font="bold 34px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('🔔 상장 첫날 · 시가총액 100조 원 돌파',w/2,52);
        c.strokeStyle='#4aff8a';c.lineWidth=6;c.beginPath();for(let x=0;x<=60;x++){const y=h-30-Math.pow(x/60,2.2)*(h-110)-Math.sin(x*.8+st.t*3)*6;x?c.lineTo(40+x*(w-80)/60,y):c.moveTo(40,y)}c.stroke();
        const ex=w-40,ey=h-30-(h-110);c.font="40px sans-serif";c.fillText('🚀',ex-10,ey+10+Math.sin(st.t*4)*4);c.fillStyle='#4aff8a';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText('▲ +'+(28+Math.abs(Math.sin(st.t*.6))*14).toFixed(1)+'%',w/2,h-40)}
      else{c.font="bold 22px 'Malgun Gothic',sans-serif";for(let r=0;r<7;r++){const up=Math.sin(st.t*.5+r*1.9+i*3)>-.2;c.fillStyle=up?'#4aff8a':'#ff4a5a';c.textAlign='left';c.fillText(['반도체','2차전지','바이오','자동차','플랫폼','에너지','금융'][r],24,44+r*40);c.textAlign='right';c.fillText((up?'▲ ':'▼ ')+(Math.abs(Math.sin(r*7+st.t*.4+i))*6).toFixed(2)+'%',w-24,44+r*40)}}};
    B(30,12,.4,0x020204,0,12,zb+.2,{ns:true});canvasPlane(29.4,11.4,600,240,DRAW(0),k.root,0,12,zb+.42);led.push(CPS[CPS.length-1]);
    for(const s of[-1,1]){B(.4,12,16,0x020204,s*27.6,12,-8,{ns:true});canvasPlane(15.4,11.4,320,300,DRAW(s>0?2:1),k.root,s*27.38,12,-8,-s*PI/2);led.push(CPS[CPS.length-1])}
    /* 주가 띠 2줄 */
    const tk=[];for(const y of[5.4,18.6]){canvasPlane(54,.9,2000,34,(c,w,h)=>{c.fillStyle='#020204';c.fillRect(0,0,w,h);c.font="bold 22px 'Malgun Gothic',sans-serif";let x=-((st.t*120+y*40)%300);for(let r=0;r<10;r++)['코스피','나스닥','다우','닛케이','항셍','DAX','FTSE','상해'].forEach((n,i)=>{const up=Math.sin(st.t*.3+i*2+r)>0;c.fillStyle=up?'#4aff8a':'#ff4a5a';c.fillText(n+(up?' ▲':' ▼')+(Math.abs(Math.sin(i+r))*2).toFixed(2),x,25);x+=170})},k.root,0,y,zb+.45);tk.push(CPS[CPS.length-1])}
    /* 타종 발코니 (금빛 난간) + 종 + 귀빈 */
    B(16,.6,5,0x2a2016,0,7.1,-12.4);B(16.2,.12,5.2,0xd8b048,0,7.42,-12.4,{ns:true});B(16,7,1,0x1a140e,0,3.5,-14.4);
    for(let i=0;i<17;i++)k.M(new THREE.CylinderGeometry(.06,.08,1,8),0xd8b048,-8+i,7.9,-9.95);B(16,.1,.14,0xd8b048,0,8.42,-9.95,{ns:true});
    k.sign('LISTING DAY · 상장 기념 타종',0,8.9,-9.8,10,.9,'#ffd23f','#1a140e',44);
    const bellG=new THREE.Group();bellG.position.set(-1.6,9.6,-11.8);k.root.add(bellG);
    const bell=new THREE.Mesh(new THREE.CylinderGeometry(.35,.75,1.1,24,1,true),new THREE.MeshLambertMaterial({color:0xe8c050,emissive:0x5a4010,side:THREE.DoubleSide}));bellG.add(bell);
    const bt=new THREE.Mesh(new THREE.SphereGeometry(.36,16,10),new THREE.MeshLambertMaterial({color:0xe8c050,emissive:0x5a4010}));bt.position.y=.5;bellG.add(bt);
    B(.12,2.4,.12,0x3a2a1a,-2.6,8.6,-11.8);B(.12,2.4,.12,0x3a2a1a,-.6,8.6,-11.8);B(2.2,.12,.12,0x3a2a1a,-1.6,9.9,-11.8);
    const ringW=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(1,.04,6,40),new THREE.MeshBasicMaterial({color:0xffe080,transparent:true,opacity:0}));r.position.set(-1.6,9.4,-11.6);k.root.add(r);ringW.push(r)}
    for(let i=0;i<6;i++){const x=-6.4+i*1.4+(i>2?4.6:0);addNpc(k.o,x,-12.6,.1,{job:'금융인',pose:i%2?'idle':'wave',y:7.42,age:44+i*3,male:i%3!==1,outfit:SUIT(i,i%3===1)})}
    /* 아래 거래장: 둥근 거래 부스 + 트레이더 수백 명 (환호) */
    [-23,-18,18,23].forEach((x,i)=>{const z=-1+(i%2)*5;k.M(new THREE.CylinderGeometry(2,2,1.1,24),0x2a2a34,x,.55,z);G(k,3.6,.5,.06,[0x4aff8a,0x6ad0ff,0xffd23f,0xff6a8a][i],x,1.6,z+1.9);for(let m=0;m<6;m++){const a=m/6*PI*2;G(k,.5,.32,.04,0x4aff8a,x+Math.sin(a)*1.7,1.4,z+Math.cos(a)*1.7).rotation.y=a}});
    const trad=[];for(let r=0;r<8;r++)for(let c=0;c<18;c++){const x=-15.3+c*1.8+(r%2)*.9,z=-7.4+r*1.6;trad.push({x,z,yaw:PI,top:[0xf4f4f6,0x2a3a6a,0x1a1a24,0x6a8ad8,0xe8e4d8][(c+r)%5],bottom:0x1a1a22,ph:c*.3+r*.7})}
    PEOPLE(k,trad,{anim:'cheer'});
    /* 조명 빔 · 금빛 꽃가루 · 생중계 카메라 */
    const beams=[];for(let i=0;i<8;i++)beams.push(GBEAM(k,-21+i*6,16,-4,[0xffd23f,0xfff0c8,0x6ad0ff,0xff8ab8][i%4],12,1.6));
    GCONF(k,{n:260,x:0,w:44,z:0,d:26,h:20,pal:[0xffd23f,0xffe8a0,0xffffff,0xd8b048,0x4aff8a]});
    for(const [x,z] of[[-12,-7],[12,-7]]){B(.06,2.4,.06,0x2a2a2a,x,1.2,z,{ns:true});B(.6,.4,.9,0x14141a,x,2.5,z);G(k,.12,.12,.04,0xff2a2a,x+.2,2.8,z+.46)}
    k.lamp(0,12,-10,0xfff0d0,1.6,20);k.lamp(0,14,6,0xc8d8ff,.8,40);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)!==st.l){st.l=Math.floor(T*3);tk.forEach(t=>t.run&&t.run());if(st.l%2===0)led.forEach(l=>l.run&&l.run())}
      bellG.rotation.z=Math.sin(T*3.2)*.28;const q=(T*1.6)%1;ringW.forEach((r,i)=>{const p=(q+i/3)%1;r.scale.setScalar(.6+p*4);r.material.opacity=.6*(1-p)});
      beams.forEach((b,i)=>b.rotation.z=Math.sin(T*.7+i)*.35)});GFIN(k)});
})();
