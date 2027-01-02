/* ===== 가게 3곳을 저마다 다른 구조로: 숯불 고깃집 · 카페 · 편의점 =====
 * (05-0080-shops 의 공통 틀 shopRoom 대신, 각 가게가 자기만의 방 크기·주방·좌석·소품을 가진다) */
function shopBase(key,W,D,H,floor,wall,trim,fk,wk,stand,cam,o2){
  const {root,cx}=newRoot(),B=Bx(root);
  roomShell(root,W,D,H,floor,wall,trim,fk||'tile',wk);
  const sc=regScene(key,Object.assign({root,cx,spots:{stand,sit:null},cam,env:{hemi:.8,sun:.5},bg:0xe8e2d6},o2||{}));
  const l=new THREE.PointLight(0xfff0d0,.6,26);l.position.set(0,H-.6,1);root.add(l);
  return {root,cx,B,sc};
}
const STAFF2=(c)=>({top:c||0xffffff,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x2a2a2a});
const stool=(B,x,z,c)=>{B(.5,.1,.5,c,x,.71,z);B(.42,.04,.42,0x4a4a52,x,.64,z,{ns:true});B(.09,.58,.09,0x8a8e96,x,.34,z,{ns:true});B(.3,.03,.3,0x8a8e96,x,.3,z,{ns:true});B(.44,.06,.44,0x3a3a42,x,.03,z,{ns:true})};
/* ---- 숯불 고깃집: 낮은 천장 + 불판 + 후드 + 육류 진열 냉장고 ---- */
(function(){
  const {root,B,sc}=shopBase('shop_meat',15,10,4,0x5a4a3a,0xd9c0a0,0x3a2a22,'wood','wood',{x:5.2,y:0,z:-3.4,yaw:0},{pos:[11.5,7.2,9.5],look:[-.2,1.3,-.8]},{bg:0x2a2018});
  for(let i=0;i<6;i++){glow(.5,.5,.5,0xff5a3a,-6+i*2.4,3.4,.5,root);B(.03,.6,.03,0x333,-6+i*2.4,3.7,.5,{ns:true})}
  // 육류 진열 냉장고
  B(5,1.4,1.2,0x2a2a30,5,.7,-3.8);glow(4.6,.9,.1,0xffb0a8,5,.95,-3.18,root);for(let i=0;i<6;i++)B(.5,.3,.4,0xcc3a3a,2.8+i*.8,1.1,-3.85,{ns:true});B(5,.1,1.2,0x888,5,1.45,-3.8,{ns:true});
  // 주방 입구 + 술병 상자
  for(let i=0;i<5;i++)B(.5,.7,.5,0x3f7a4a,-6.6+i*.55,.4,-4,{ns:true});B(3,2.6,.2,0x2a2a30,-5.6,1.3,-4.7);
  // 숯불 테이블 6개: 환풍 후드
  for(const [x,z] of[[-5,1.8],[-1.5,1.4],[2,1.8],[-4.6,-1.4],[-1,-1.6],[2.6,-1.4]]){B(1.8,.14,1.4,0x8a6a4a,x,.98,z);B(.2,.95,.2,0x4a3a2a,x,.5,z,{ns:true});B(.7,.12,.7,0x2a2a30,x,1.08,z);glow(.55,.05,.55,0xff4a1a,x,1.15,z,root);B(.14,1.5,.14,0x888,x,2.8,z,{ns:true});B(1.4,.45,1.2,0x888,x,2.2,z,{ns:true});
    for(const dz of[-1.1,1.1])B(1.6,.4,.4,0x8a3a2a,x,.4,z+dz*1.14,{ns:true})}
  addNpc(sc,-5,2.8,Math.PI,{pose:'sit',age:34});addNpc(sc,-1.5,.2,0,{pose:'sit',age:29,male:false});addNpc(sc,2.6,-2.5,Math.PI,{pose:'sit',age:40});addNpc(sc,2,2.9,Math.PI,{pose:'sit',age:31,male:false});addNpc(sc,-4.6,-.3,0,{pose:'sit',age:33});
})();
/* ---- 감성 카페: 식물 · 쇼케이스 · 소파 · 책장 · 큰 창 ---- */
(function(){
  const {root,B,sc}=shopBase('shop_cafe',14,11,4.6,0xc89a62,0xf4ecdc,0x9a7a4a,'wood',null,{x:-3.6,y:0,z:-3.1,yaw:0},{pos:[11.2,8,10],look:[0,1.3,-.8]});
  // 에스프레소 바 (L자) + 머신 + 그라인더
  B(6.4,1.2,1.2,0x6a4a2a,-2.6,.6,-2.1);B(6.6,.12,1.3,0xe8dcc4,-2.6,1.26,-2.1);B(1.4,.9,.9,0xb8bcc4,-4.6,1.78,-2.1);B(.9,.45,.9,0x20222a,-4.6,2.45,-2.1);B(.4,.6,.4,0x333,-3.2,1.6,-2.1,{ns:true});
  B(1.2,1.2,3,0x6a4a2a,.9,.6,-3.2);B(1.3,.12,3.1,0xe8dcc4,.9,1.26,-3.2);
  // 베이커리 쇼케이스
  B(2.6,.9,1,0x9aa0a8,2.8,.45,-1.8);B(2.6,.8,.9,0xbfe4ff,2.8,1.3,-1.8,{ns:true});for(let i=0;i<5;i++)B(.4,.25,.4,[0xe8b86a,0xf4d8a0,0xc88a4a,0xffc0d0,0xe8b86a][i],1.9+i*.45,1.1,-1.8,{ns:true});
  // 책장 벽 + 큰 창
  B(.5,3.4,6,0x6a4a2a,-W7()+.3,1.8,-.4);for(let r=0;r<4;r++)for(let c=0;c<10;c++)B(.35,.6,.34,[0xcc4a4a,0x4a7acc,0xe0b04a,0x6aaa7a][(r+c)%4],-W7()+.7,.5+r*.8,-3+c*.6,{ns:true});
  function W7(){return 7}
  B(5,3,.14,0xbfe4ff,3.6,2.4,-D6()+.1,{ns:true});B(5.2,.14,.2,0xffffff,3.6,3.95,-D6()+.15,{ns:true});
  function D6(){return 5.5}
  // 소파 코너 + 커피 테이블 + 식물 다수
  sofaPair(B,3.4,.6,1.2,0x7a8a6a,4.2,.3,3.6,.9,.3,.8,4.1);B(1.4,.1,1,0x9a7a52,4.2,.55,2.2);
  for(const [x,z,h] of[[-6,2,1.4],[6.2,-1,1.8],[-6.2,5,1.2],[1.8,4.8,1.1]]){B(.7,.6,.7,0xb06a3a,x,.3,z);B(1,h,1,0x3f9a4a,x,.6+h/2,z)}
  for(const [x,z] of[[-3.2,1.2],[-.4,2.4],[-4,4.4]]){B(1.2,.1,1.2,0xe8dcc4,x,.95,z);B(.12,.9,.12,0x6a4a2a,x,.48,z,{ns:true});B(.2,.2,.2,0xf6f6f6,x,1.12,z,{ns:true});chair(root,x-.4,z+1,0xcaa75a,0xcaa75a);const g=new THREE.Group();g.position.set(x+.4,0,z-1);g.rotation.y=Math.PI;root.add(g);chair(g,0,0,0xcaa75a,0xcaa75a)}
  sc.spots.sit={x:5.33,y:0,z:3.65,yaw:Math.PI,h:.6};   /* 주인공은 앞쪽 소파 빈 칸에: 화분에 가리지 않게 */
  addNpc(sc,-3.6,2.2,Math.PI,{pose:'sit',age:24,male:false});addNpc(sc,0,1.4,0,{pose:'sit',age:27});addNpc(sc,4.2,3.7,Math.PI,{pose:'sit',age:22,male:false,y:-.1});addNpc(sc,-1.4,-3.1,0,{job:'바리스타',pose:'idle',age:23,male:false,outfit:Object.assign(STAFF2(0x8a6a4a),{})});
})();
/* ---- 편의점: 진열 통로 + 냉장 쇼케이스 + 창가 취식대 + ATM ---- */
(function(){
  const {root,B,sc}=shopBase('shop_conv',24,14,4.8,0xe8eaee,0xf4f6fa,0x2f9a5a,'tile',null,{x:-5.4,y:0,z:-3.3,yaw:0},{pos:[17,12.6,15.5],look:[1,1.2,.4]});
  B(24,.9,.14,0x2f9a5a,0,4.3,-7,{ns:true});sign('24시',2.4,.8,'#ffffff','#2f9a5a',root,-5.4,3.5,-4.9,0);
  // 계산대 + 담배·복권 진열 + 삼각김밥 쇼케이스
  B(4,1.1,1.2,0xf4f6fa,-5.4,.55,-2.2);B(4.2,.1,1.3,0xdfe6ee,-5.4,1.15,-2.2);B(.9,.7,.7,0x20222a,-6.9,1.55,-2.2);glow(.7,.45,.04,0x7aff9a,-6.9,1.6,-1.86,root);
  B(3,2.4,.3,0xdfe6ee,-5.4,1.2,-4.6);for(let r=0;r<4;r++)for(let c=0;c<8;c++)B(.28,.35,.2,[0xcc2f3f,0x2a5fa8,0xffd23f,0x222][(r+c)%4],-6.4+c*.3,.5+r*.55,-4.4,{ns:true});
  B(1.8,.5,.8,0xfff0c8,-7.1,1.35,-2.2,{ns:true});for(let i=0;i<5;i++)B(.3,.3,.3,0xf4f4f0,-7.7+i*.35,1.7,-2.2,{ns:true});
  // 진열 통로 3줄 (상품 색이 층마다 다름)
  for(const z of[.6,2.6,4.6])for(const x of[-1.6,1.9]){B(3.2,1.8,.7,0xf4f6fa,x,.9,z);for(let r=0;r<4;r++)for(let c=0;c<7;c++)B(.36,.38,.5,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a,0xff8fb8,0x9a6acc][(r*2+c+Math.floor(z))%6],x-1.3+c*.43,.4+r*.42,z+.35,{ns:true})}
  // 냉장 쇼케이스 벽(유리문 빛) + 음료
  B(.9,3.4,8,0xcfd2d8,7.2,1.7,-.4);for(let i=0;i<4;i++)glow(.12,2.8,1.7,0x8ec9ee,6.7,1.8,-3.2+i*2.1,root);for(let r=0;r<4;r++)for(let c=0;c<14;c++)B(.2,.34,.3,[0xcc4a4a,0x4a7acc,0xe0b04a,0x3add8a][(r+c)%4],6.9,.5+r*.7,-4+c*.55,{ns:true});
  // 창가 취식대 + 컵라면 + ATM + 전자레인지
  B(4,.12,.7,0xb08a5a,-1,1.3,5.1);for(let i=0;i<4;i++)stool(B,-2.4+i*1.1,5.9,0x2f9a5a);B(.3,.3,.3,0xcc2f3f,-2.2,1.5,5.1,{ns:true});B(.3,.3,.3,0xffd23f,-.6,1.5,5.1,{ns:true});
  B(1.2,2.2,.9,0x2a5fa8,-7.4,1.1,3);glow(.8,.6,.05,0x8fd3ff,-7.4,1.7,3.46,root);B(.9,.6,.7,0x888,-3.4,1.5,-4.5,{ns:true});
  // 가게를 넓힌 오른쪽 구역: 진열대 한 줄 · 아이스크림 냉동고 · 두 번째 취식 코너 (전부 실내)
  for(const z of[.6,2.6])B(3.2,1.8,.7,0xf4f6fa,10,.9,z);for(let r=0;r<4;r++)for(let c=0;c<7;c++){B(.36,.38,.5,[0xe0b04a,0xcc4a4a,0x4a7acc,0x3add8a][(r+c)%4],8.7+c*.43,.4+r*.42,.95,{ns:true});B(.36,.38,.5,[0x9a6acc,0xff8fb8,0xe0b04a][(r+c)%3],8.7+c*.43,.4+r*.42,2.95,{ns:true})}
  B(2.6,1,1.2,0xdfe6ee,10,.5,-4.2);glow(2.2,.05,.9,0xaee4ff,10,1.03,-4.2,root);
  B(3.4,.12,.7,0xb08a5a,9,1.3,6.1);for(let i=0;i<3;i++)stool(B,7.8+i*1.2,6.9,0x2f9a5a);B(.3,.3,.3,0xcc2f3f,8,1.5,6.1,{ns:true});B(.3,.3,.3,0xffd23f,9.4,1.5,6.1,{ns:true});
  addNpc(sc,7.8,6.9,Math.PI,{pose:'sit',y:.15,age:24});addNpc(sc,-1.4,6.9,Math.PI,{pose:'sit',y:.15,age:19,male:true});addNpc(sc,9.6,-1,Math.PI,{pose:'idle',age:33,male:false});
  addNpc(sc,-2.4,6.9,Math.PI,{pose:'sit',y:.15,age:21,male:false});addNpc(sc,3.4,1.6,1.2,{pose:'idle',age:30});addNpc(sc,-5.4,1,Math.PI,{pose:'idle',age:25,male:false});
})();
