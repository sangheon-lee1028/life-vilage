/* ===== 가게 7곳을 저마다 전혀 다른 구조로: 치킨호프 · 화덕 피자 · 숯불 고깃집 · 다이너 버거 · 감성 카페 · 분식 포장마차식 · 편의점 =====
 * (05-0080-shops 의 공통 틀 shopRoom 대신, 각 가게가 자기만의 방 크기·주방·좌석·소품을 가진다) */
function shopBase(key,W,D,H,floor,wall,trim,fk,wk,stand,cam,o2){
  const {root,cx}=newRoot(),B=Bx(root);
  roomShell(root,W,D,H,floor,wall,trim,fk||'tile',wk);
  const sc=regScene(key,Object.assign({root,cx,spots:{stand,sit:null},cam,env:{hemi:.8,sun:.5},bg:0xe8e2d6},o2||{}));
  const l=new THREE.PointLight(0xfff0d0,.6,26);l.position.set(0,H-.6,1);root.add(l);
  return {root,cx,B,sc};
}
const STAFF2=(c)=>({top:c||0xffffff,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x2a2a2a});
const stool=(B,x,z,c)=>{B(.5,.12,.5,c,x,.7,z);B(.1,.65,.1,0x777,x,.34,z,{ns:true})};
/* ---- 치킨호프: 넓은 홀 + 개방 주방 + 생맥주 + 배달 오토바이 ---- */
(function(){
  const {root,B,sc}=shopBase('shop_chicken',17,9,4.6,0xb8905a,0xffe9a0,0xcc2f3f,'wood',null,{x:-4.5,y:0,z:-3.4,yaw:0},{pos:[12.5,7.6,10],look:[-.6,1.4,-1]});
  B(17,.12,.12,0xcc2f3f,0,3.7,-4.4,{ns:true});sign('치킨',3.4,1.1,'#cc2f3f','#ffe9a0',root,-4.5,4.3,-4.4,0);
  // 개방 주방: 튀김기 3개 + 후드 + 닭 박스
  for(let i=0;i<3;i++){B(1.5,1.1,1.2,0xb0b4ba,-7+i*1.7,.55,-3.9);B(1.3,.1,1,0x333,-7+i*1.7,1.15,-3.9,{ns:true});glow(1.1,.06,.8,0xffb830,-7+i*1.7,1.2,-3.9,root)}
  B(5.6,.8,1.4,0x888,-5.6,3.2,-3.9,{ns:true});B(1.4,.9,1,0xcfd2d8,-1.8,.45,-3.9);for(let i=0;i<4;i++)B(.5,.4,.4,0xe8c878,-2.2+i*.35,1.05,-3.9,{ns:true});
  // 주문 카운터 + 배달 박스
  B(4,1.2,1.2,0xcc2f3f,-4.5,.6,-2.4);B(4.2,.1,1.3,0xf4f0e0,-4.5,1.25,-2.4);for(let i=0;i<4;i++)B(.7,.5,.7,0xffd23f,-6+i*.8,1.55,-2.3,{ns:true});
  // 생맥주 탭 바
  B(5,1.1,.9,0x6a4a2a,4.5,.55,-3.9);B(5.2,.1,1,0x3a2a1a,4.5,1.15,-3.9);for(let i=0;i<4;i++)B(.1,.5,.1,0xcfd2d8,2.8+i*.7,1.5,-3.8,{ns:true});for(let i=0;i<5;i++)stool(B,2.6+i,-2.7,0x8a2a2a);
  // 홀 테이블 6개 (둥근 스툴)
  for(const [x,z] of[[-1,1.8],[2,2.2],[5,2],[-5,2.4],[7,.4],[7.4,3]]){B(1.6,.12,1.6,0xe8d8b0,x,.95,z);B(.18,.9,.18,0x6a4a2a,x,.48,z,{ns:true});B(.3,.4,.3,0xe0a030,x,1.2,z,{ns:true});B(.3,.5,.3,0xf6f6f6,x+.4,1.25,z+.2,{ns:true});for(const [dx,dz] of[[-1.1,0],[1.1,0],[0,1.1]])stool(B,x+dx,z+dz,0xcc2f3f)}
  // 야구 중계 TV
  B(2.2,1.3,.14,0x15151c,7.2,3.2,-4.3,{ns:true});canvasPlane(2,1.1,200,110,(c,w,h)=>{c.fillStyle='#2a7a3a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 18px sans-serif';c.fillText('LIVE  3 : 2',50,60)},root,7.2,3.2,-4.2);
  // 배달 오토바이
  const bike=new THREE.Group();bike.position.set(-8.2,0,2.4);root.add(bike);box(1.8,.3,.5,0xcc2f3f,0,.6,0,bike);box(.5,.4,.5,0x222,.6,.95,0,bike);box(.6,.6,.7,0xffd23f,-.7,1,0,bike);for(const x of[-.7,.7])box(.2,.7,.7,0x111,x,.35,0,bike,{ns:true});
  addNpc(sc,-1,3.4,Math.PI,{pose:'sit',age:26});addNpc(sc,2.5,.8,0,{pose:'sit',age:28,male:false});addNpc(sc,5,3.4,Math.PI,{pose:'sit',age:24});addNpc(sc,-6.6,-2.4,0,{pose:'idle',age:22,male:false,outfit:STAFF2(0xcc2f3f)});
})();
/* ---- 화덕 피자: 둥근 벽돌 화덕 + 체크 식탁보 + 조명 줄 ---- */
(function(){
  const {root,B,sc}=shopBase('shop_pizza',13,11,4.8,0xb8935a,0xf3e0bc,0x6a4a2a,'checker',null,{x:2.2,y:0,z:-2.4,yaw:0},{pos:[11,8.2,10],look:[.4,1.4,-.8]});
  // 벽돌 화덕
  B(4,2.2,3,0xb0522a,-2.4,1.1,-3.9);meshIn(root,sphOf(2.1),0xa8462a,-2.4,2.2,-3.9).scale.set(1,.8,.8);B(1.5,1,.2,0x15151c,-2.4,1.3,-2.4,{ns:true});glow(1.2,.8,.1,0xff7a2a,-2.4,1.3,-2.32,root);B(.6,1.2,.6,0x7a3a1a,-2.4,3.8,-3.9);
  // 도우 작업대(대리석) + 밀대 + 피자 삽
  B(4,.12,1.4,0xe8e8ec,3,1.0,-3.6);B(3.8,.9,1.3,0x8a6a4a,3,.5,-3.6);for(let i=0;i<3;i++)meshIn(root,cylOf(.5,.5,.06,18),0xf3e6c4,2+i*1.1,1.1,-3.6);B(.2,2,.1,0xb08a5a,5.5,1.4,-4.1,{ns:true});
  // 메뉴 칠판
  canvasPlane(3.6,1.4,360,140,(c,w,h)=>{c.fillStyle='#2a3a2a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 24px 'Malgun Gothic',sans-serif";c.fillText('마르게리타   12,000',20,40);c.fillText('콰트로 치즈  15,000',20,80);c.fillText('페퍼로니     14,000',20,120)},root,.4,3.4,-D5()+.1);
  function D5(){return 5.5}
  // 조명 줄 (전구)
  for(let i=0;i<9;i++)glow(.18,.18,.18,0xfff2b0,-5.5+i*1.4,3.9-Math.sin(i/8*Math.PI)*.35,0,root);
  // 빨간 체크 식탁보 테이블 + 촛불
  for(const [x,z] of[[-4,1.4],[0,2.2],[4,1.6],[-4.2,4.4],[2,4.8],[5,4.2]]){B(1.7,.1,1.7,0xcc2f3f,x,.95,z);B(1.7,.11,.28,0xffffff,x,.96,z,{ns:true});B(.18,.9,.18,0x6a4a2a,x,.48,z,{ns:true});glow(.1,.28,.1,0xffe08a,x,1.16,z,root);chair(root,x-.5,z+1.2,0x7a4a2a,0x7a4a2a);chair(root,x+.5,z-1.2,0x7a4a2a,0x7a4a2a)}
  // 와인 선반
  B(3,2.4,.5,0x5a3a22,-6,1.2,-1.2);for(let r=0;r<4;r++)for(let c=0;c<5;c++)meshIn(root,cylOf(.12,.12,.5,8),[0x7a1f2b,0x2f5a3a][c%2],-7+c*.5,.3+r*.55,-1.2).rotation.z=Math.PI/2;
  addNpc(sc,-4,2.6,Math.PI,{pose:'sit',age:27,male:false});addNpc(sc,4,2.8,Math.PI,{pose:'sit',age:30});addNpc(sc,-2.4,-1.6,0,{pose:'idle',age:36,outfit:Object.assign(STAFF2(0xffffff),{cap:0xffffff})});
})();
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
    for(const dz of[-1.1,1.1])B(1.6,.4,.5,0x8a3a2a,x,.4,z+dz,{ns:true})}
  addNpc(sc,-5,2.8,Math.PI,{pose:'sit',age:34});addNpc(sc,-1.5,.2,0,{pose:'sit',age:29,male:false});addNpc(sc,2.6,-2.5,Math.PI,{pose:'sit',age:40});addNpc(sc,2,2.9,Math.PI,{pose:'sit',age:31,male:false});addNpc(sc,-4.6,-.3,0,{pose:'sit',age:33});
})();
/* ---- 다이너 버거: 바 카운터 스툴 + 부스석 + 네온 + 주크박스 ---- */
(function(){
  const {root,B,sc}=shopBase('shop_burger',15,10,4.4,0xe8e4d8,0xfff0c8,0xcc2f3f,'checker',null,{x:-1,y:0,z:-.9,yaw:0},{pos:[10.8,7.2,9.2],look:[-.2,1.3,-.2]});
  // 긴 바 카운터 + 빨간 스툴 (주인공은 바 안쪽)
  B(9,1.2,1,0xffd23f,-.5,.6,-1.9);B(9.2,.12,1.2,0xf4f0e0,-.5,1.25,-1.9);B(9,.12,.9,0xffffff,-.5,1.3,0,{ns:true}).visible=false;
  for(let i=0;i<7;i++)stool(B,-4+i*1.3,.2,0xcc2f3f);
  // 주방 통로 + 그릴 + 패티 라인
  B(9,2.4,.4,0xcfd2d8,-.5,1.2,-4.7);B(5,.9,1.2,0x333,-2.5,.45,-3.7);glow(4.6,.06,1,0x5a2a1a,-2.5,.96,-3.7,root);for(let i=0;i<3;i++){B(.9,.1,.9,0xd9852a,2+i*1.1,1.45,-1.9,{ns:true});B(.9,.2,.9,0x8a4a2a,2+i*1.1,1.58,-1.9,{ns:true});B(.9,.1,.9,0x6ab84a,2+i*1.1,1.72,-1.9,{ns:true});B(.9,.1,.9,0xd9852a,2+i*1.1,1.84,-1.9,{ns:true})}
  // 창가 부스석 (ㄷ자 빨간 가죽) 3개
  for(const z of[2,4.4,6.8].slice(0,3)){B(.6,.9,2.1,0xcc2f3f,-6.9,.45,z-3);B(.6,.9,2.1,0xcc2f3f,-4.6,.45,z-3);B(1.8,.12,1.4,0xf4f0e0,-5.75,.95,z-3);B(.3,.14,.3,0xffd23f,-5.75,1.1,z-3,{ns:true})}
  // 주크박스 + 네온
  B(1.2,2.2,.8,0x2a2a8a,6.2,1.1,-4);glow(.9,1.4,.06,0xff8fd8,6.2,1.5,-3.58,root);meshIn(root,cylOf(.6,.6,.12,16),0xffd23f,6.2,2.3,-3.7).rotation.x=Math.PI/2;
  sign('DINER',3.2,.9,'#15151c','#4fd8ff',root,-3.5,3.8,-4.8,0,{border:'#ff4fd8'});
  addNpc(sc,-2.7,.4,Math.PI,{pose:'sit',y:.2,age:23});addNpc(sc,1.2,.4,Math.PI,{pose:'sit',y:.2,age:26,male:false});addNpc(sc,-5.75,-.6,0,{pose:'sit',age:22,male:false});addNpc(sc,-1,-3.4,0,{pose:'idle',age:25,male:false,outfit:STAFF2(0xcc2f3f)});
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
  B(3.4,.6,1.2,0x7a8a6a,4.2,.3,3.6);B(3.4,.9,.3,0x7a8a6a,4.2,.8,4.1);B(1.4,.1,1,0x9a7a52,4.2,.55,2.2);
  for(const [x,z,h] of[[-6,2,1.4],[6.2,-1,1.8],[-6.2,5,1.2],[1.8,4.8,1.1]]){B(.7,.6,.7,0xb06a3a,x,.3,z);B(1,h,1,0x3f9a4a,x,.6+h/2,z)}
  for(const [x,z] of[[-3.2,1.2],[-.4,2.4],[-4,4.4]]){B(1.2,.1,1.2,0xe8dcc4,x,.95,z);B(.12,.9,.12,0x6a4a2a,x,.48,z,{ns:true});B(.2,.2,.2,0xf6f6f6,x,1.12,z,{ns:true});chair(root,x-.4,z+1,0xcaa75a,0xcaa75a);const g=new THREE.Group();g.position.set(x+.4,0,z-1);g.rotation.y=Math.PI;root.add(g);chair(g,0,0,0xcaa75a,0xcaa75a)}
  addNpc(sc,-3.6,2.2,Math.PI,{pose:'sit',age:24,male:false});addNpc(sc,0,1.4,0,{pose:'sit',age:27});addNpc(sc,4.2,3.7,Math.PI,{pose:'sit',age:22,male:false,y:-.1});addNpc(sc,-1.4,-3.1,0,{job:'바리스타',pose:'idle',age:23,male:false,outfit:Object.assign(STAFF2(0x8a6a4a),{})});
})();
/* ---- 분식집: 개방형 조리대 + 철판 + 빨간 스툴 ---- */
(function(){
  const {root,B,sc}=shopBase('shop_snack',12,8,4.2,0xd8d0c0,0xfff4d8,0xcc4a2a,'tile',null,{x:0,y:0,z:-1.9,yaw:0},{pos:[9,6.6,8],look:[0,1.2,-.6]});
  // ㄷ자 조리대: 스테인리스
  B(9,1.1,1.2,0xcfd2d8,0,.55,-3.2);B(9.2,.1,1.3,0xe8eaee,0,1.15,-3.2);B(1.2,1.1,3.4,0xcfd2d8,-4.6,.55,-1.5);B(1.2,1.1,3.4,0xcfd2d8,4.6,.55,-1.5);
  // 떡볶이 철판 · 어묵 통 · 튀김 · 김밥 도마
  B(2.6,.2,1,0xcc2f3f,-2.4,1.3,-3.2);glow(2.3,.05,.8,0xff4a2a,-2.4,1.42,-3.2,root);for(let i=0;i<8;i++)meshIn(root,cylOf(.12,.12,.4,8),0xf4d8a0,-3.3+i*.25,1.55,-3.1);
  B(1.3,.7,1,0x888,-.4,1.5,-3.2,{ns:true});glow(1.1,.1,.8,0xc88a4a,-.4,1.88,-3.2,root);for(let i=0;i<6;i++)B(.04,.5,.04,0xc9a877,-.8+i*.15,2.1,-3.1,{ns:true});
  B(1.6,.1,.9,0xb08a5a,1.8,1.25,-3.2);for(let i=0;i<4;i++)meshIn(root,cylOf(.18,.18,.8,10),i%2?0x2a2a2a:0xf4f0e0,1.2+i*.4,1.4,-3.2).rotation.z=Math.PI/2;
  B(1.8,.6,.8,0xe0b04a,3.4,1.5,-3.2,{ns:true});
  // 손글씨 메뉴판
  canvasPlane(4.4,1.2,440,120,(c,w,h)=>{c.fillStyle='#fff4d8';c.fillRect(0,0,w,h);c.fillStyle='#cc2f3f';c.font="bold 24px 'Malgun Gothic',sans-serif";c.fillText('떡볶이 4,000 · 순대 4,000',16,40);c.fillStyle='#333';c.fillText('김밥 3,500 · 튀김 500 · 어묵 1,000',16,86)},root,0,3.4,-D8()+.1);
  function D8(){return 4}
  sign('분식',2.6,.9,'#ff6a2a','#ffffff',root,0,3.9,-D8()+.2,0);
  // 빨간 플라스틱 스툴 + 낮은 식탁
  for(const x of[-3,-1,1,3])B(1.4,.12,.9,0xf4f0e0,x,.85,1.6);for(let i=0;i<4;i++)for(const dz of[.9,2.3])B(.5,.5,.5,0xcc2f3f,-3+i*2,.25,dz,{ns:true});
  addNpc(sc,-1,1.2,Math.PI,{pose:'sit',y:.1,age:19,male:false});addNpc(sc,1.2,1.2,Math.PI,{pose:'sit',y:.1,age:21});addNpc(sc,3.2,2.3,0,{pose:'sit',y:.1,age:17,male:false});addNpc(sc,-2.4,-3.9,0,{job:'바리스타',pose:'idle',age:48,male:false,outfit:Object.assign(STAFF2(0xe8a84a),{})});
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
