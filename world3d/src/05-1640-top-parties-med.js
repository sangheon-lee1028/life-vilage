/* ===== 5단계 전용 취임 축하: 🏥 의료 (med_chief_party) =====
 * 병원 로비 2층 높이 홀. 흰 가운의 의사들과 간호사들이 박수 치고, 단상 위에서 취임 축하를 받는다.
 * 현수막 글자는 직업에 맞게 바뀐다: 병원장 · 치과병원장 · 한방병원장 · 동물병원 그룹 대표 · 제약회사 임원 · 간호부장 */
(function(){
  const PI=Math.PI;
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const grp=(p,x,y,z)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);p.add(g);return g};
  const PAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8];
  const COAT=(c)=>({top:0xdfe8f0,bottom:c||0x2a3a5a,jacket:0xf8f8fa,tie:0x3a6ae8,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const NURSE=()=>({top:0xcfe8f0,bottom:0xcfe8f0,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xf4f4f6,cap:null});
  const SUIT=(c)=>({top:0xf4f4f6,bottom:0x2a2a3a,jacket:c,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null});
  const TXT={'정신과 의사':'병원장','치과의사':'치과병원장','한의사':'한방병원장','수의사':'동물병원 그룹 대표','약사':'제약회사 임원','간호사':'간호부장','의사':'병원장'};
  const k=GK('med_chief_party',24,15,8,0xe8eef0,0xf4f6f6,0xcfdce4,'tile',{pos:[0,5,16],look:[0,3.4,-4]},{hemi:1.05,sun:.35},0xdfeaf0,{x:0,y:.55,z:-3.2,yaw:0});
  const {B,M,zb}=k;k.ticks=[];
  /* 바닥: 연한 민트 대리석 줄 + 단상까지 붉은 카펫 */
  for(let i=0;i<12;i++)B(2,.02,15,i%2?0xdde8e6:0xeef4f2,-11+i*2,.01,0,{ns:true});
  B(3,.03,13,0x8a1a2a,0,.03,1.2,{ns:true});
  /* 뒷벽: 큰 유리창 + 병원 십자 간판 */
  for(let i=0;i<5;i++)k.win(-9.6+i*4.8,4.6,zb+.1,3.8,4.2,0xbfe0f4);
  B(24,.4,.4,0xcfdce4,0,7.8,zb+.2,{ns:true});
  const cross=grp(k.root,0,5.1,zb+.5),cb=Bx(cross);cb(1.6,.5,.15,0x2aa86a,0,0,0);cb(.5,1.6,.15,0x2aa86a,0,0,0);
  const glowC=new THREE.PointLight(0x6affb0,.6,8);glowC.position.set(0,5.1,zb+1.4);k.root.add(glowC);
  /* 현수막: 직업에 맞게 글자가 바뀐다 */
  const st={title:'병원장'};
  canvasPlane(14,1.3,1400,130,(c,w,h)=>{c.fillStyle='#1a5a8a';c.fillRect(0,0,w,h);c.strokeStyle='#f4d83a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#fff';c.font="bold 60px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(`${st.title} 취임을 축하합니다`,w/2,h/2+3)},k.root,0,7.1,zb+.7);
  const ban=CPS[CPS.length-1];
  /* 단상 + 꽃다발 탁자 + 케이크 */
  B(9,.5,4,0xd8e4ea,0,.25,zb+4.2);B(9.2,.06,4.2,0x8a1a2a,0,.53,zb+4.2,{ns:true});
  B(1.8,1.2,.8,0x6a4a2a,-2.6,1.15,zb+3.4);B(2,.1,1,0xe8c25a,-2.6,1.8,zb+3.4,{ns:true});
  const ck=grp(k.root,2.6,.55,zb+3.6),kb=Bx(ck);kb(1.6,.8,1.2,0x6a4a2a,0,.4,0);kb(1.2,.45,1.2,0xf8f4ee,0,1.02,0);kb(.8,.4,.8,0xf8f4ee,0,1.45,0);kb(.6,.06,.06,0x2aa86a,0,1.7,0,{ns:true});kb(.06,.06,.6,0x2aa86a,0,1.7,0,{ns:true});
  const cn=[];for(let i=0;i<4;i++)cn.push(G(.06,.14,.06,0xffa83a,-.24+i*.16,1.75,.25,ck));
  /* 화환 줄 (양옆) */
  for(let i=0;i<5;i++)for(const s of[-1,1]){const g=grp(k.root,s*(10.4-i*.1),0,zb+2+i*2.2),gb=Bx(g);gb(.08,2.4,.08,0xcfcfd8,0,1.2,0,{ns:true});gb(1.4,1.4,.3,PAL[(i+(s>0?3:0))%8],0,3,0);gb(1.1,1.1,.1,0xfff4e0,0,3,.2,{ns:true});if(s>0)g.rotation.y=-PI/2;else g.rotation.y=PI/2}
  /* 사람들: 원로 의사(꽃다발 전달) · 의사 줄 · 간호사 줄 · 환자 가족 */
  k.npc(-1.8,zb+4,PI*.1,'wave',true,64,COAT(0x2a2a3a));k.npc(1.8,zb+4,-PI*.1,'cheers',false,52,COAT(0x3a3a5a));
  for(let i=0;i<7;i++)k.npc(-9+i*3,3.6+(i%2)*.8,PI,i%2?'cheers':'wave',i%2===0,34+i*4,COAT([0x2a3a5a,0x3a4a3a,0x4a2a2a][i%3]));
  for(let i=0;i<6;i++)k.npc(-7.5+i*3,6.4,PI,i%3===0?'wave':'cheers',false,26+i*3,NURSE());
  for(let i=0;i<3;i++)k.npc(-4+i*4,1.2,PI*.95,i===1?'film':'cheers',i!==1,40+i*8,SUIT([0x3a3a5a,0x5a3a3a,0x2a4a5a][i]));
  /* 풍선 + 조명 + 꽃가루 */
  /* 풍선은 현수막을 가리지 않게 양옆 기둥 위에 묶음으로 */
  const bl=[];for(let i=0;i<14;i++){const s=i<7?-1:1,j=i%7;bl.push(M(new THREE.SphereGeometry(.32,10,8),[0xf4f4f6,0x6ac8a8,0x3a8ae8,0xf4d83a][i%4],s*(8.6+(j%3)*.7),5.2+Math.floor(j/3)*.7+(j%2)*.2,zb+1.4+(j%2)*.5))}
  k.lamp(-6,7,0,0xfff4e0,.8,16);k.lamp(6,7,0,0xfff4e0,.8,16);
  GCONF(k,{x:0,z:0,w:14,d:9,h:7,n:120,pal:[0xffffff,0x6ac8a8,0x3a8ae8,0xf4d83a,0xe8608a]});
  k.ticks.push((T)=>{
    const t=TXT[window.__jobTitle]||'병원장';   /* 게임 쪽(77g)이 지금 직업 이름을 알려 준다 (world3d 의 S 는 무대 상태라 다름) */if(t!==st.title){st.title=t;ban.run()}
    cn.forEach((c,i)=>c.scale.y=.8+Math.abs(Math.sin(T*9+i))*.5);bl.forEach((m,i)=>{const j=i%7;m.position.y=5.2+Math.floor(j/3)*.7+(j%2)*.2+Math.sin(T*1.3+i)*.12});
    glowC.intensity=.5+.3*Math.sin(T*2);cross.scale.setScalar(1+.03*Math.sin(T*2))});
  GFIN(k);
  try{PLACE_N.med_chief_party='취임 축하 (의료)'}catch(e){}
})();
