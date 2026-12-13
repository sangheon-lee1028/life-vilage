/* ===== 법조인 4·5단계 전용 권위 장면 2개 =====
 *  law_judge_appoint (4단계 전용): 판사 임관식 — 대리석 대강당, 붉은 카펫, 법복·임명장 수여
 *  law_en_banc       (5단계 전용): 대법원 전원합의체 선고 — 법복 대법관 9인, 황금 저울 문장, 의사봉 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const ROBE=(acc)=>({top:0x14141a,bottom:0x14141a,jacket:0x14141a,tie:acc==null?0xffffff:acc,skirt:false,ribbon:null,shoe:0x111,cap:null});
  const SUIT=(c)=>({top:0xf4f4f6,bottom:0x2a2a3a,jacket:c,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
  /* 황금 저울 문장 */
  const emblem=(c,w,h,txt)=>{c.fillStyle='#10213f';c.fillRect(0,0,w,h);const g=c.createRadialGradient(w/2,h*.46,20,w/2,h*.46,h*.62);g.addColorStop(0,'#2a4a88');g.addColorStop(1,'#10213f');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle='#e8c25a';c.fillStyle='#e8c25a';c.lineWidth=w*.012;const cx=w/2,top=h*.22;c.beginPath();c.moveTo(cx,top);c.lineTo(cx,h*.72);c.stroke();c.beginPath();c.moveTo(cx-w*.2,top+h*.04);c.lineTo(cx+w*.2,top+h*.04);c.stroke();
    for(const s of[-1,1]){const x=cx+s*w*.2;c.beginPath();c.moveTo(x,top+h*.04);c.lineTo(x-w*.07,h*.46);c.moveTo(x,top+h*.04);c.lineTo(x+w*.07,h*.46);c.stroke();c.beginPath();c.arc(x,h*.46,w*.075,0,PI);c.fill()}
    c.beginPath();c.arc(cx,top,w*.018,0,PI*2);c.fill();c.fillRect(cx-w*.1,h*.72,w*.2,h*.04);c.fillRect(cx-w*.14,h*.76,w*.28,h*.035);
    c.font='bold '+Math.round(h*.085)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cx,h*.9)};
  const colonnade=(k,x,z,h)=>{const B=k.B;B(1.3,.5,1.3,0xd8d4cc,x,.25,z,{ns:true});B(.9,h,.9,0xf0ece4,x,h/2+.5,z);B(1.3,.5,1.3,0xd8d4cc,x,h+.7,z,{ns:true})};

  /* ================= ⚖️ 4단계: 판사 임관식 ================= */
  (function(){
    const k=GK('law_judge_appoint',26,15,9.5,0xe8e2d6,0x8a7a5a,0xcfc8b8,'tile',{pos:[0,5,16.5],look:[0,3.6,-5]},{hemi:1,sun:.3},0x10141e,{x:0,y:0,z:-1.4,yaw:0});const{B,M,zb}=k;k.ticks=[];
    /* 바닥 문양(체크 대리석) + 붉은 카펫 */
    for(let i=0;i<13;i++)for(let j=0;j<7;j++)if((i+j)%2)B(2,.02,2,0xc8c2b4,-12+i*2,.01,-6+j*2.2,{ns:true});
    B(5,.06,16,0x8a1a2a,0,.04,2,{ns:true});B(5.4,.04,16,0xe8c25a,0,.03,2,{ns:true});
    /* 벽 장식: 짙은 목재 패널 + 거대한 문장 + 현수막 */
    B(26,6.2,.4,0x3a2412,0,3.1,zb+.2,{ns:true});
    for(let i=0;i<9;i++)B(2.4,5.4,.1,0x4a2e1c,-10.4+i*2.6,3.1,zb+.46,{ns:true});
    canvasPlane(8,6,640,480,(c,w,h)=>emblem(c,w,h,'대한민국 법원'),k.root,0,5.4,zb+.7);
    for(const x of[-9,9]){B(.2,7,.2,0xe8c25a,x,3.5,zb+.6,{ns:true});B(3,5.4,.12,0x8a1a2a,x,4,zb+.54,{ns:true});B(2.6,.2,.14,0xe8c25a,x,1.5,zb+.62,{ns:true})}
    canvasPlane(14,1.3,1400,130,(c,w,h)=>{c.fillStyle='#10213f';c.fillRect(0,0,w,h);c.strokeStyle='#e8c25a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#e8c25a';c.font="bold 60px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('판사 임관식',w/2,h/2+3)},k.root,0,9.3,zb+.6);
    /* 열주 */
    for(let i=0;i<4;i++){colonnade(k,-11.6,-4+i*4.6,7.2);colonnade(k,11.6,-4+i*4.6,7.2)}
    /* 단상: 3단 계단 + 연단 + 의사봉 + 두 개의 깃발 */
    B(10,.5,4.4,0x6a4a2a,0,.25,zb+3.4);B(8,.5,3.6,0x7a5a34,0,.75,zb+3.4);B(5.6,.5,2.8,0x8a6a3a,0,1.25,zb+3.4);
    B(2.2,1.6,1.1,0x4a2e1c,0,2.3,zb+3.4);B(2.4,.14,1.3,0xe8c25a,0,3.12,zb+3.4,{ns:true});B(.7,.18,.3,0x6a3a1a,.5,3.28,zb+3.2,{ns:true});
    k.flag(-3.4,zb+3,'#fff','#c83a3a',4);k.flag(3.4,zb+3,'#2a4a9a','#f4e8a8',4);
    /* 임명장 + 법복 — 대법원장(연단), 신임 판사 맞은편 */
    k.npc(0,zb+3.9,0,'idle',true,64,ROBE(0xffffff));
    const pap=grp(k.root,0,2.6,zb+4.4);const pb=Bx(pap);pb(1,.06,1.4,0xfff8e0,0,0,0,{ns:true});pb(.8,.02,.1,0xc8402a,0,.05,.3,{ns:true});
    /* 신임 판사 줄 — 법복 차림으로 양쪽에 서서 박수 */
    for(let i=0;i<5;i++){k.npc(-6.6+i*.4,.4+i*1.6,PI*.7,i%2?'cheers':'idle',i%2===0,34+i*2,ROBE(0xffffff));k.npc(6.6-i*.4,.4+i*1.6,-PI*.7,i%2?'idle':'cheers',i%2===1,36+i*2,ROBE(0xffffff))}
    /* 하객 뒷줄: 정장 */
    for(let i=0;i<8;i++){k.npc(-9+i*2.6,9.4,PI,i%3===0?'wave':'idle',i%2===0,40+i*3,SUIT([0x2a2a3a,0x3a3a5a,0x4a2a2a][i%3]))}
    /* 의장대 + 샹들리에 */
    for(const x of[-2.8,2.8])k.npc(x,.6,PI,'idle',true,28,{top:0xf4f4f6,bottom:0x1a2a5a,jacket:0x1a2a5a,tie:null,skirt:false,ribbon:null,shoe:0x111,cap:0x1a2a5a});
    const ch=[];for(let i=0;i<3;i++){const g=grp(k.root,-6+i*6,8,-1+i*0);B(.1,1.5,.1,0xe8c25a,-6+i*6,8.8,-1,{ns:true});for(let j=0;j<8;j++){const a=j*PI/4;const m=G(.2,.28,.2,0xfff2c0,-6+i*6+Math.cos(a)*.9,8,-1+Math.sin(a)*.9,k.root);ch.push(m)}k.lamp(-6+i*6,7.6,-1,0xffe8b0,.9,14)}
    const bulbs=ch;
    k.ticks.push((T)=>{bulbs.forEach((b,i)=>b.visible=Math.sin(T*4+i*1.7)>-.8);pap.position.y=2.6+Math.sin(T*1.2)*.04;pap.rotation.z=Math.sin(T*1.1)*.05});
    GFIN(k);
  })();

  /* ================= ⚖️ 5단계: 대법원 전원합의체 선고 ================= */
  (function(){
    const k=GK('law_en_banc',28,16,10,0x2a2018,0x4a2e1c,0x2a1a0c,'wood',{pos:[0,4.4,17],look:[0,3.8,-5]},{hemi:.85,sun:.2},0x0a0c12,{x:0,y:1.3,z:-4.4,yaw:0});const{B,M,zb}=k;k.ticks=[];
    /* 벽: 짙은 월넛 패널 + 중앙의 거대한 황금 저울 */
    B(28,8,.5,0x2a1608,0,4,zb+.25,{ns:true});for(let i=0;i<10;i++)B(2.2,6.6,.12,0x3a2010,-12.6+i*2.8,3.9,zb+.55,{ns:true});
    const st={t:0};canvasPlane(9,7,720,560,(c,w,h)=>{emblem(c,w,h,'대법원 · 전원합의체');c.globalCompositeOperation='lighter';const g=c.createRadialGradient(w/2,h*.46,10,w/2,h*.46,h*.5);g.addColorStop(0,'rgba(255,220,120,'+(.14+.06*Math.sin(st.t*1.5))+')');g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'},k.root,0,6.4,zb+.8);const eit=CPS[CPS.length-1];
    for(const x of[-9.8,9.8]){B(.5,8.4,.5,0xd8d4cc,x,4.2,zb+.9);B(.9,.4,.9,0xc8c2b4,x,.2,zb+.9,{ns:true});B(.9,.4,.9,0xc8c2b4,x,8.4,zb+.9,{ns:true})}
    /* 재판부 법대: 3단 높이 + 9개의 고풍 의자 + 명패 */
    B(22,1.1,3,0x2a1608,0,.55,zb+4.2);B(20,.22,3.2,0x5a3418,0,1.2,zb+4.2);B(20,.9,.3,0x3a2010,0,1.75,zb+5.7,{ns:true});
    B(24,.9,6,0x1a0e04,0,.45,zb+4,{ns:true});
    const judges=[];for(let i=0;i<9;i++){const x=-8+i*2,chief=i===4;B(1.2,2.6,.3,0x5a1a1a,x,2.5,zb+3.1,{ns:true});B(1.2,.2,1,0x5a1a1a,x,1.3,zb+3.7,{ns:true});B(.8,.3,.1,0xe8c25a,x,2.0,zb+5.85,{ns:true});
      if(!chief)addNpc(k.o,x,zb+3.6,0,{job:'법조인',pose:'idle',y:1.3,age:52+i*2,male:i%3!==2,outfit:ROBE(0xffffff)})}
    /* 중앙 연단: 플레이어(재판장)는 가운데에서 선고, 의사봉 */
    const gv=grp(k.root,1.3,2.6,zb+5.3);const gb=Bx(gv);gb(.9,.14,.18,0x6a3a1a,0,0,0);gb(.22,.34,.22,0x8a4a1a,.4,.1,0);gb(.7,.1,.7,0x3a1a08,.9,-.12,0);
    /* 방청석: 양쪽 + 기자석 */
    for(let r=0;r<4;r++)for(const s of[-1,1]){B(8.4,.9,.8,0x3a2410,s*7.6,.45,2.6+r*1.8,{ns:true});B(8.4,.26,.6,0x2a1608,s*7.6,1.1,2.9+r*1.8,{ns:true})}
    for(let r=0;r<4;r++)for(let i=0;i<4;i++)for(const s of[-1,1])if((r+i)%3!==2)k.npc(s*(4.7+i*2.2),2.5+r*1.8,PI,r%2?'idle':'cheers',(r+i)%2===0,28+r*5+i,{top:[0x3a3a5a,0x4a2a2a,0x2a2a2a,0x5a5a70][(r+i)%4],bottom:0x222,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x111,cap:null});
    /* 속기사·사무관 + 정리 + 마이크 */
    for(const x of[-5,5])k.npc(x,zb+6.4,0,'idle',x<0,34,SUIT(0x2a3a5a));
    for(let i=0;i<5;i++)B(.12,.7,.12,0x8a8a94,-6+i*3,1.9,zb+5.4,{ns:true});
    /* 기자 플래시 */
    const fl=new THREE.PointLight(0xffffff,0,28);fl.position.set(0,6,10);k.root.add(fl);const fb=[];for(let i=0;i<6;i++)fb.push(G(.5,.5,.1,0xffffff,-10+i*4,.8,8.6,k.root));
    for(let i=0;i<6;i++){k.npc(-10+i*4,9.4,PI,'film',i%2===0,32+i*3,SUIT(0x2a2a3a))}
    k.lamp(0,8.8,-2,0xffe0a0,1,22);k.lamp(-8,8,2,0xffe0a0,.7,16);k.lamp(8,8,2,0xffe0a0,.7,16);
    const flag1=k.flag(-12,zb+4,'#fff','#c83a3a',5.4),flag2=k.flag(12,zb+4,'#2a4a9a','#f4e8a8',5.4);
    let nr=0;
    k.ticks.push((T)=>{st.t=T;if(T>=nr){eit.run();nr=T+.1}const p=T%6;gv.rotation.z=p<.5?-1.2*Math.sin(p/.5*PI):0;gv.position.y=2.6+(p<.5?Math.sin(p/.5*PI)*.3:0);
      fl.intensity=(p>4.4&&p<4.6)||(p>5.1&&p<5.25)?4:0;fb.forEach((b,i)=>b.visible=((p>4.4&&p<4.6)||(p>5.1&&p<5.25))&&i%2===(p>5?1:0))});
    GFIN(k);
  })();
  try{PLACE_N.law_judge_appoint='판사 임관식';PLACE_N.law_en_banc='대법원 전원합의체 선고'}catch(e){}
})();
