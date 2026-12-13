/* ===== 가게 8곳 + 편의점: 치킨 · 피자 · 고기 · 햄버거 · 카페 · 분식 · 온라인 · (PC방은 기존) · 편의점 =====
 * 사장(주인공)은 카운터 뒤에 서서 손님을 맞는다(앞을 보고 서 있어서 얼굴이 보인다). 온라인 쇼핑몰은 책상에서 포장하고 주문을 본다. */
const STAFF_OUT={top:0xffffff,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x2a2a2a};
function shopRoom(key,o){
  const {root,cx}=newRoot(),B=Bx(root),W=14,D=10,H=4.6;
  roomShell(root,W,D,H,o.floor,o.wall,o.trim,o.fk||'tile');
  const sc=regScene(key,{root,cx,spots:{stand:{x:0,y:0,z:-4.1,yaw:0},sit:null},cam:{pos:[11.5,7.6,9.5],look:[-.4,1.6,-.8]},env:{hemi:.8,sun:.5},bg:o.bg||0xe8e2d6});
  // 간판 겸 메뉴판 (글자 없는 색 막대)
  B(7,1.6,.12,o.board,0,3.6,-D/2+.1,{ns:true});for(let i=0;i<5;i++)B(.9,.9,.05,o.items[i%o.items.length],-2.8+i*1.4,3.6,-D/2+.18,{ns:true});
  sign(o.name,4.4,1,o.signBg,o.signFg,root,0,4.5,-D/2+.18,0,{border:o.signBd});
  // 카운터
  B(8,1.2,1.6,o.counter,0,.6,-2.6);B(8.2,.12,1.8,o.top,0,1.26,-2.6);B(1,.8,.7,0x20222a,2.6,1.7,-2.6);glow(.8,.5,.04,0x7aff9a,2.6,1.8,-2.22,root);
  // 창가 · 장식
  B(.2,2.2,3.4,0xffffff,-W/2+.1,2.8,1.5);B(.1,1.8,3,0x9fd3f2,-W/2+.17,2.8,1.5,{ns:true});
  const cust=[];
  o.build(root,B,sc);
  // 손님 테이블 2~3개
  for(const [x,z] of o.tables||[[-3,2.6],[2,3.2]]){B(1.8,.12,1.8,o.tableC||0xb08a5a,x,1,z);B(.2,.95,.2,0x6a4a2a,x,.5,z,{ns:true});chair(root,x-.5,z+1.2,0x8a5a2b,0x8a5a2b);chair(root,x+.5,z-1.2,0x8a5a2b,0x8a5a2b);B(.4,.1,.4,o.dish||0xf6f6f6,x,1.12,z,{ns:true})}
  addNpc(sc,-3,3.8,Math.PI,{pose:'sit',age:22});addNpc(sc,2.5,2,0,{pose:'sit',age:24,male:false});
  addNpc(sc,-5,-1,1.3,{pose:'idle',age:20,male:false,outfit:STAFF_OUT});
  const l=new THREE.PointLight(o.light||0xfff0d0,.6,24);l.position.set(0,4,1);root.add(l);
  return sc;
}

/* 온라인 쇼핑몰: 방에서 포장하고 주문 확인 */
(function(){
  const {root,cx}=newRoot(),B=Bx(root),W=13,D=10,H=4.6;
  roomShell(root,W,D,H,0xc8b896,0xeeeadc,0xc9c0a8,'wood');
  for(let i=0;i<3;i++){B(1.4,3.6,3.6,0x8a6a4a,-5.4,1.8,-3.2+i*3.6);for(let r=0;r<3;r++)for(let c=0;c<4;c++)B(.7,.8,.5,[0xb08a5a,0xcfb07a,0xa07a4a][(r+c)%3],-4.6,.7+r*1.1,-4.4+i*3.6+c*.8,{ns:true})}
  B(3.6,.12,1.8,0xb8a07a,0,1.1,-3.8);for(const dx of[-1.6,1.6])B(.14,1.05,1.5,0x8a7a5a,dx,.55,-3.8,{ns:true});
  B(1.2,.85,.1,0x15151c,.4,1.75,-4.3);glow(1.05,.7,.04,0x7bdcff,.4,1.75,-4.24,root);B(1.2,.7,1,0xb08a5a,-1,1.5,-3.8);B(1.4,.1,1.1,0xe8d8a0,-1,1.9,-3.8,{ns:true});
  for(const [x,z,h] of[[3,0,1],[4,1,.8],[2.6,1.8,1.2],[4.4,-1.2,.9]])B(1.2,h,1.2,0xb08a5a,x,h/2,z);
  const o=regScene('shop_shop',{root,cx,spots:{sit:{x:0,y:0,z:-2.4,yaw:Math.PI},stand:{x:0,y:0,z:1,yaw:.5}},cam:{pos:[10.5,7,9],look:[-.3,1.5,-1]},env:{hemi:.8,sun:.45},bg:0xe4e0d2});
  chair(root,0,-2.4,0x2f4a7a,0x2f4a7a);
  const l=new THREE.PointLight(0xfff4e0,.6,24);l.position.set(0,4,0);root.add(l);
})();
