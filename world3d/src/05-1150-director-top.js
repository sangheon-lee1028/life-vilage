/* ===== 영화감독 전용: 4단계 영화제 수상 · 5단계 거장을 찾아온 사람들 ===== */
(function(){
  const PI=Math.PI;
  const GOWN=[0xc83a5a,0x2a6ac8,0xf4f4f6,0xd8b84a,0x3aa86a,0x8a3ac8,0xe88a3a,0xe8608a];
  /* ================= 🏆 영화제 수상 (4단계) ================= */
  (function(){
    const k=GK('festival_palace',42,28,18,0x8a1a2a,0x14102a,0x2a2a3a,'carpet',{pos:[26,14,25],look:[0,3.4,-4]},{hemi:.85,sun:.3},0x080614);const {B,M,zb}=k;
    B(30,.01,28,0x2a2a32,0,.02,0,{ns:true});
    /* 궁전 정면: 기둥, 지붕, 큰 계단 */
    B(26,9,3,0xe8dcc0,0,4.5,-11.4);B(28,.8,3.6,0xc8b888,0,9.4,-11.4,{ns:true});B(28.4,.3,3.8,0xd8b84a,0,9.9,-11.4,{ns:true});
    for(let i=0;i<9;i++){B(1,8,1,0xf4eedc,-11+i*2.75,4,-9.6);B(1.3,.4,1.3,0xd8b84a,-11+i*2.75,8.2,-9.6,{ns:true})}
    for(let i=0;i<7;i++)B(18-i*.2,.5,1.2,0xe0d4b8,0,.25+i*.5,-7+i*-.0+ -i*1.0+7*1.0,{ns:true});
    for(let i=0;i<7;i++)B(7,.5,1.2,0xc83a4a,0,.3+i*.5,2.6-i*1.2,{ns:true});
    B(10,4.4,.2,0x1a1438,0,6.8,-9.9,{ns:true});canvasPlane(9.4,4,940,400,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,'#3a2a0a');g.addColorStop(1,'#14102a');c.fillStyle=g;c.fillRect(0,0,cw,ch);c.strokeStyle='#d8b84a';c.lineWidth=8;c.beginPath();c.arc(cw/2-170,ch/2,110,PI*.35,PI*1.65);c.stroke();c.beginPath();c.arc(cw/2+170,ch/2,110,PI*1.35,PI*2.65);c.stroke();c.fillStyle='#ffe8a0';c.font='bold 74px sans-serif';c.textAlign='center';c.fillText('국제 영화제',cw/2,ch*.46);c.font='bold 38px sans-serif';c.fillStyle='#fff';c.fillText('경쟁 부문 시상식',cw/2,ch*.72)},k.root,0,6.8,-9.78);
    B(.8,.4,.8,0x6a4a2a,0,4.6,-8);M(new THREE.CylinderGeometry(.34,.44,.6,14),0xffd23f,0,5.2,-8,0x6a5000);M(new THREE.SphereGeometry(.5,14,10),0xffd23f,0,6,-8,0x6a5000);const gl=glow(.4,.4,.4,0xfff8c0,0,6.6,-8,k.root);
    /* 사진기자석: 양옆에 카메라 플래시 */
    const flash=[];for(const sx of[-1,1])for(let i=0;i<14;i++){const x=sx*(5+i%7*1.3),z=-1+Math.floor(i/7)*1.4;B(.5,.7,.6,0x15151c,x,.95,z+1.6,{ns:true});B(.4,.4,.7,0x2a2a32,x,1.5,z+1.4,{ns:true});flash.push(glow(.3,.3,.1,0xffffff,x,1.5,z+1.05,k.root))}
    for(const sx of[-1,1]){B(.08,1.1,8,0xd8b84a,sx*3.9,.55,.2,{ns:true})}for(let i=0;i<6;i++)for(const sx of[-1,1])B(.14,1.1,.14,0xd8b84a,sx*3.9,.55,-3.4+i*1.5,{ns:true});
    GCROWD(k,{x0:-19,x1:-9.4,z0:2.4,rows:5,gx:.9,gz:1.3,y:0,rise:.3,pal:[0x14141a,0x2a2a3a,0xf4f4f6,0x8a1a3a,0x2a3a6a,0xe8608a]});GCROWD(k,{x0:9.4,x1:19,z0:2.4,rows:5,gx:.9,gz:1.3,y:0,rise:.3,pal:[0x14141a,0x2a2a3a,0xf4f4f6,0x8a1a3a,0x2a3a6a,0xe8608a]});
    for(const [x,z] of[[-19,-10],[19,-10],[-19,10],[19,10]]){B(.4,12,.4,0x3a3a46,x,6,z);glow(2,1.2,.2,0xfff4d8,x,11.4,z+.3,k.root)}
    for(let i=0;i<4;i++){const x=-12+i*8;B(.3,3.4,.3,0x4a3422,x,1.7,-6);for(let j=0;j<5;j++)M(new THREE.ConeGeometry(.12,1.8,5),0x3a8a4a,x+Math.cos(j*1.3)*.5,3.6,-6+Math.sin(j*1.3)*.5,0x0a2a0a).rotation.z=Math.cos(j*1.3)*.9}
    const bm=[];for(let i=0;i<7;i++)bm.push(GBEAM(k,-14+i*4.6,12,-4,[0xfff0c8,0xffd890,0xa8c8ff][i%3],16,1.7));
    /* 시상: 트로피를 든 감독과 시상자, 줄지어 선 영화인들 */
    k.npc(0,-6.4,PI,'wave',true,45,GSTUX());k.npc(1.6,-6.4,PI,'idle',false,52,GKOUT(0xc83a5a,0xc83a5a,{skirt:true}));k.npc(-1.8,-6.4,PI,'idle',true,60,GSTUX(0x2a2a5a));
    for(let i=0;i<10;i++){k.npc(-2+(i%2)*4,3.8-i*1.3,PI,'idle',i%3!==0,26+i*2,i%2?GKOUT(GOWN[i%8],GOWN[i%8],{skirt:true}):GSTUX())}
    GCONF(k,{x:0,z:-2,w:24,d:16,h:16,n:300,pal:[0xffd23f,0xfff0b0,0xd8b84a,0xffffff,0xff8aa8]});
    k.ticks.push((T)=>{flash.forEach((f,i)=>{f.visible=Math.sin(T*9+i*2.3)>.7});gl.scale.setScalar(1+Math.sin(T*6)*.3);bm.forEach((b,i)=>{b.rotation.z=Math.sin(T*.7+i)*.4;b.rotation.x=Math.cos(T*.5+i)*.3})});GFIN(k);
  })();
  /* ================= 🌟 거장을 찾아온 사람들 (5단계) ================= */
  (function(){
    const k=GK('master_homage',36,26,14,0xb89a68,0xf4ead2,0x8a6a2a,'wood',{pos:[22,11,20],look:[0,2.2,-3]},{hemi:.95,sun:.35},0xe8dcc0);const {B,M,zb}=k;
    B(7,.1,24,0x8a1a2a,0,.06,0,{ns:true});
    B(18,.5,5,0x6a4a2a,0,.25,-8.6);B(18.2,.1,5.2,0xd8b84a,0,.55,-8.6,{ns:true});
    /* 거장의 자리: 높은 의자와 트로피 */
    B(2.4,.4,2.4,0x4a2a1a,0,.8,-8.6);B(2,1.6,.4,0x8a1a2a,0,1.9,-9.4);B(.3,1.2,.3,0x4a2a1a,-1.2,1.4,-9.4);B(.3,1.2,.3,0x4a2a1a,1.2,1.4,-9.4);B(2,.3,2,0x8a1a2a,0,1.1,-8.6,{ns:true});
    /* 뒷벽: 대표작 포스터 열두 장 */
    B(24,10,.3,0x3a2a1a,0,5.5,zb+.1);for(let r=0;r<2;r++)for(let c=0;c<7;c++){const x=-9+c*3,y=4+r*3.6;canvasPlane(2.2,3.2,110,160,(cx,cw,ch)=>{const g=cx.createLinearGradient(0,0,0,ch);g.addColorStop(0,['#3a1a2a','#1a2a4a','#2a3a1a','#4a2a1a','#2a1a4a','#1a3a3a','#4a3a1a'][(c+r*3)%7]);g.addColorStop(1,'#0a0a12');cx.fillStyle=g;cx.fillRect(0,0,cw,ch);cx.fillStyle='#ffe8a0';cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillText('대표작 '+(r*7+c+1),cw/2,ch-14);cx.fillStyle='rgba(255,232,160,.6)';cx.beginPath();cx.arc(cw/2,ch*.4,26,0,PI*2);cx.fill()},k.root,x,y,zb+.3);B(2.5,3.5,.1,0xd8b84a,x,y,zb+.2,{ns:true})}
    k.sign('영화계의 거장',0,9.6,zb+.3,9,1.2,'#ffe8a0','#4a1018',44);B(9.6,1.6,.1,0xd8b84a,0,9.6,zb+.22,{ns:true});
    /* 양옆 트로피 진열장 */
    for(const sx of[-1,1]){B(2,3.2,6,0x4a3018,sx*14.4,1.6,-4);B(1.8,.05,5.6,0xcfe8f4,sx*14.2,2.6,-4,{ns:true});for(let i=0;i<8;i++){M(new THREE.CylinderGeometry(.16,.2,.5,10),0xffd23f,sx*14.2,.6+(i%2)*1.1,-6.6+i*.7,0x6a5000)}
      B(2,3.2,6,0x4a3018,sx*14.4,1.6,5);for(let i=0;i<8;i++){M(new THREE.CylinderGeometry(.16,.2,.5,10),0xffd23f,sx*14.2,.6+(i%2)*1.1,2.4+i*.7,0x6a5000)}}
    /* 찾아온 사람들: 양쪽 줄 (꽃다발·시나리오·카메라) */
    GCROWD(k,{x0:-13,x1:-3.6,z0:-2,rows:6,gx:.85,gz:1.5,y:0,rise:0,pal:[0x14141a,0x2a2a3a,0xe8608a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe88a3a,0xf4f4f6]});GCROWD(k,{x0:3.6,x1:13,z0:-2,rows:6,gx:.85,gz:1.5,y:0,rise:0,pal:[0x14141a,0x2a2a3a,0xe8608a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe88a3a,0xf4f4f6]});
    for(let i=0;i<10;i++){const x=-3+((i%2)?6:0),z=-3+(i>>1)*1.8;k.npc(x*.0+(i%2?-2.4:2.4),z+1.2,i%2?PI*.5:-PI*.5,'idle',i%3!==0,24+i*3,GKOUT([0xe8608a,0x3a6ae8,0xf4d83a,0x3aa86a,0xc83a8a][i%5],0x3a3a4a));M(new THREE.SphereGeometry(.22,8,6),[0xe86a8a,0xf4f4f6,0xf4d83a][i%3],(i%2?-2.4:2.4)+(i%2?.3:-.3),1.4,z+1.2)}
    k.walk([[0,12],[0,-5],[0,-5.4],[0,12]],1,0,true,28,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0x2a2a3a}));k.walk([[1.4,12],[1.4,-5],[1.4,-5.4],[1.4,12]],.9,6,false,31,GKOUT(0xe8608a,0xe8608a,{skirt:true}));
    /* 거장 + 기자들 */
    k.npc(0,-8.6,PI,'sit',true,72,GKOUT(0xf4f4f6,0x2a2a2a,{jacket:0x2a2a3a,tie:0x8a1a2a}));
    const flash=[];for(let i=0;i<8;i++){const x=-6+i*1.7;B(.5,.7,.6,0x15151c,x,.95,-5.4,{ns:true});B(.4,.4,.7,0x2a2a32,x,1.5,-5.2,{ns:true});flash.push(glow(.3,.3,.1,0xffffff,x,1.5,-4.85,k.root))}
    for(let i=0;i<5;i++){const x=-8+i*4;B(.5,2,.5,0x8a1a2a,x,1,-9.4);for(let j=0;j<4;j++)M(new THREE.SphereGeometry(.3,8,6),[0xe86a8a,0xf4f4f6,0xf4d83a][j%3],x+(j%2?.3:-.3),2.2+Math.floor(j/2)*.4,-9.4)}
    for(const x of[-9,9]){const g=new THREE.Group();B(.2,5,.2,0xd8b84a,x,2.5,-11);glow(1.6,1,.1,0xfff4d8,x,5.4,-10.8,k.root)}
    GCONF(k,{x:0,z:0,w:18,d:18,h:13,n:200,pal:[0xffd23f,0xfff0b0,0xd8b84a,0xffffff]});
    k.lamp(0,9,0,0xffe8c0,1.1,26);
    k.ticks.push((T)=>{flash.forEach((f,i)=>{f.visible=Math.sin(T*8+i*2.1)>.75})});GFIN(k);
  })();
})();
