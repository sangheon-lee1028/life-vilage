/* ===== 과학 연구원 공통 1단계: 연구실에서 전문가답게 공부하는 장면 ===== */
(function(){
  const PI=Math.PI;
  const LAB=(c)=>GKOUT(0xf4f4f6,0x3a3a4a,{jacket:0xf4f4f6,tie:c||null});
  const k=GK('science_study',18,11,4.6,0xc8ccd4,0xeef0f4,0x6a7a9a,'concrete');const {B,M,zb}=k;
  /* 뒷벽: 칠판 가득한 수식, 논문 게시판 */
  B(9,2.6,.1,0x2a4a3a,-3.4,2.4,zb+.08,{ns:true});canvasPlane(8.8,2.4,880,240,(c,cw,ch)=>{c.fillStyle='#1e3a2c';c.fillRect(0,0,cw,ch);c.fillStyle='#e8f4e8';c.font='bold 26px monospace';const f=['∇·E = ρ/ε₀','F = G m₁m₂ / r²','ΔV = I · R','E = mc²','∫ f(x) dx','v = √(GM/r)','P(A|B) = P(B|A)P(A)/P(B)','λ = h / p'];f.forEach((s,i)=>c.fillText(s,24+(i%2)*430,44+Math.floor(i/2)*52));c.strokeStyle='#e8f4e8';c.lineWidth=2;c.beginPath();c.arc(780,150,48,0,PI*2);c.stroke();c.beginPath();c.moveTo(780,150);c.lineTo(820,130);c.stroke()},k.root,-3.4,2.4,zb+.15);
  B(4.4,2.6,.1,0xd8c8a8,3.4,2.4,zb+.08,{ns:true});for(let i=0;i<8;i++)B(.9,1.1,.02,[0xf4f4f6,0xf4e8a8,0xcfe8f4][i%3],1.9+(i%4)*1.05,3+(i<4?0:-1.3)+.0,zb+.16,{ns:true});
  k.sign('연구실 · 문헌 검토 중',0,3.9,zb+.1,5,.4,'#fff','#2a3a5a',20);
  /* 긴 연구 테이블 3개: 논문, 노트북, 현미경, 노트 */
  for(const [x,z] of[[-4.2,-.4],[.4,-.4],[4.6,-.4]]){k.desk(x,z,3.4,1.3,0xe8e4dc,true);B(3.4,.04,1.3,0x8aa0b8,x,.84,z,{ns:true});k.papers(x-1.1,.9,z,5);k.papers(x+.2,.9,z+.2,3,0xe8f0f8);B(.6,.5,.4,0xcfd8e0,x+1.2,1.08,z-.1,{ns:true});M(new THREE.CylinderGeometry(.09,.14,.5,8),0x2a2a32,x+1.2,1.3,z-.1);B(.34,.04,.44,0xf4f4f6,x-.2,.88,z+.4,{ns:true});k.chair(x,z+1.2,0x3a4a6a)}
  /* 서가: 두꺼운 전공서와 학술지 */
  k.shelf(-7.4,-1.6,3,3,5,PI/2);k.shelf(7.4,-1.6,3,3,5,-PI/2);
  B(1.2,.9,.6,0xe8e4dc,-7.5,.45,2.4);B(.3,1.4,.3,0xcfd8e0,-7.5,1.1,2.4,{ns:true});
  /* 쌓인 논문과 커피, 스탠드 */
  for(const x of[-4.2,.4,4.6]){k.lamp(x,1.6,-.4,0xfff4e0,.35,5);M(new THREE.CylinderGeometry(.1,.08,.18,8),0xf4f4f6,x+.8,.95,.3)}
  /* 전문가들: 노트를 쓰며 읽는 연구원들 */
  k.npc(-4.2,.8,PI,'readst',true,26,LAB());k.npc(.4,.8,PI,'readst',false,24,LAB(0x3a5a8a));k.npc(4.6,.8,PI,'readst',true,27,LAB());
  k.npc(-5.8,-2.6,0,'idle',true,52,GKOUT(0xe8e4dc,0x3a3a4a,{jacket:0xf4f4f6}));k.npc(6.6,2.4,PI*.7,'read',false,34,LAB());
  /* 창밖 낮 빛 */
  k.win(-.4,2.6,zb+.2,2.6,1.6,0xa8d8f8);
  k.lamp(0,3.8,0,0xf4f8ff,1,16);
})();
