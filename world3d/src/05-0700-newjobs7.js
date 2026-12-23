/* ===== 💞 스타 커플 장면 2곳: 🌃 옥상 비밀 데이트 · 💒 스타 웨딩(플래시 세례) ===== */
(function(){
  const SUIT={top:0xf4f0e8,bottom:0x15151a,jacket:0x1a1a2a,tie:0x8a1a2a,skirt:false,ribbon:null,shoe:0x222,cap:null};
  /* ===== 🌃 옥상 테라스 데이트: 도시 야경 · 촛불 테이블 · 전구 조명 ===== */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,120,100,0x14141c);
    B(16,.3,12,0x3a3a46,0,.15,-1);B(16.2,.06,12.2,0x5a5a6a,0,.33,-1,{ns:true});
    B(16,1,.14,0x9fc8e8,0,.9,-7,{ns:true}).material.transparent=true;B(.14,1,12,0x9fc8e8,-8,.9,-1,{ns:true});B(.14,1,12,0x9fc8e8,8,.9,-1,{ns:true});
    const wins=[];
    for(let i=0;i<14;i++){const h=8+((i*7)%16),x=-34+i*5.2,z=-24-((i*5)%10);B(4,h,4,[0x1e2236,0x262a42,0x1a1e30][i%3],x,h/2-2,z);for(let k=0;k<h*.8;k++)if(RND()<.55)wins.push(glow(.5,.5,.04,0xffe49a,x-1.4+(k%3)*1.2,1+Math.floor(k/3)*1.4,z+2.04,root))}
    glow(3,3,.2,0xfff4d0,18,22,-48,root);
    for(let i=0;i<60;i++)glow(.16,.16,.04,0xffffff,rand(-40,40),rand(14,40),-60,root);
    B(3,.1,3,0x2a2a34,0,1,-2.2);B(.2,.7,.2,0x2a2a34,0,.65,-2.2,{ns:true});B(3.1,.04,3.1,0xf4f0e8,0,1.07,-2.2,{ns:true});
    const cand=[];for(const [x,z] of[[-.5,-2.2],[.5,-2.2]]){B(.1,.3,.1,0xf4efe4,x,1.25,z,{ns:true});cand.push(glow(.1,.1,.1,0xffd070,x,1.45,z,root))}
    for(const [x,z] of[[-1,-1.6],[1,-1.6],[-1,-2.8],[1,-2.8]]){meshIn(root,cylOf(.1,.06,.22,10),0xe8f0f8,x*.5,1.2,z,false)}
    meshIn(root,sphOf(.22),0xff6a9a,0,1.3,-2.2,false);
    const bulbs=[];for(let i=0;i<16;i++)bulbs.push(glow(.2,.2,.2,[0xfff0b0,0xffd070][i%2],-7.5+i,3.4+Math.sin(i*.6)*.2,-6.4,root));
    for(let i=0;i<16;i++)bulbs.push(glow(.2,.2,.2,[0xfff0b0,0xffd070][i%2],-7.5+i,3.4+Math.sin(i*.6)*.2,4.6,root));
    B(.1,3.6,.1,0x666,-7.7,1.8,-6.4,{ns:true});B(.1,3.6,.1,0x666,7.7,1.8,-6.4,{ns:true});B(.1,3.6,.1,0x666,-7.7,1.8,4.6,{ns:true});B(.1,3.6,.1,0x666,7.7,1.8,4.6,{ns:true});
    for(const [x,z] of[[-6.6,-5.6],[6.6,-5.6]]){meshIn(root,cylOf(.5,.4,.8,10),0x3a3a46,x,.7,z,false);for(let k=0;k<5;k++)meshIn(root,sphOf(.3),[0xff6a9a,0xffffff,0xb06aff][k%3],x+(k%2?.2:-.2),1.3+k*.05,z+(k%3-1)*.15,false)}
    const o=regScene('celeb_date',{root,cx,spots:{stand:{x:0,y:.33,z:-.3,yaw:Math.PI},sit:{x:0,y:.33,z:-.3,yaw:Math.PI}},cam:{pos:[4.4,2.8,5],look:[0,1.6,-2.6]},env:{hemi:.7,sun:.1},bg:0x080a14});
    const pF=addNpc(o,0,-4.4,0,{fam:'mate',famG:'f',pose:'cheers',y:.33,age:27,male:false,grade:'A',body:'fit',outfit:{top:0xe8a0b8,bottom:0xe8a0b8,jacket:null,tie:null,skirt:true,ribbon:0xffd23f,shoe:0xeee,cap:null}});const pM=addNpc(o,0,-4.4,0,{fam:'mate',famG:'m',pose:'cheers',y:.33,age:28,male:true,grade:'A',body:'fit',outfit:{...SUIT}});
    const L=new THREE.PointLight(0xffb870,1.1,14);L.position.set(0,2.4,-2.2);root.add(L);const L2=new THREE.PointLight(0x6a8aff,.5,40);L2.position.set(0,10,-8);root.add(L2);
    o.tick=T=>{pF.g.visible=!!S.male;pM.g.visible=!S.male;cand.forEach((m,i)=>setC(m,Math.sin(T*9+i*2)>-.6?0xffd070:0xc89040));L.intensity=1+Math.sin(T*4)*.08;bulbs.forEach((m,i)=>setC(m,Math.sin(T*2+i)>-.7?(i%2?0xfff0b0:0xffd070):0x8a7a48));wins.forEach((w,i)=>{if(i%9===0)setC(w,Math.sin(T*1.3+i)>-.3?0xffe49a:0x40301a)})};
  })();
  /* ===== 💒 스타 웨딩홀: 흰 카펫 · 꽃 아치 · 샹들리에 · 하객 스타들 · 플래시 ===== */
  (function(){
    const {root,B,o}=homeScene('celeb_wed',28,20,10,0xf4f0e8,0xe8e0f0,0xd8cce8,'wood',null,{stand:{x:.7,y:.05,z:-5.2,yaw:Math.PI},sit:{x:.7,y:.05,z:-5.2,yaw:Math.PI}},{pos:[0,4.4,11.5],look:[0,2.4,-6]},{hemi:1,sun:.5},0x201a2a);
    B(3.2,.06,18,0xffffff,0,.06,0,{ns:true});B(3.3,.04,18.2,0xe8c870,0,.03,0,{ns:true});
    B(6,.4,4,0xf4efe4,0,.2,-6.6);
    /* 꽃 아치 */
    B(.3,6.4,.3,0xf4efe4,-3.2,3.2,-8,{ns:true});B(.3,6.4,.3,0xf4efe4,3.2,3.2,-8,{ns:true});B(6.8,.3,.3,0xf4efe4,0,6.4,-8,{ns:true});
    for(let i=0;i<30;i++)meshIn(root,sphOf(.3+(i%3)*.08),[0xffc0d8,0xffffff,0xff8ab0,0xe8c0ff][i%4],-3.6+((i*7)%14)*.5,.4+((i*5)%13)*.5,-8+((i%3)-1)*.2,false);
    for(const sx of[-1,1])for(let i=0;i<10;i++)meshIn(root,sphOf(.35),[0xffc0d8,0xffffff,0xff8ab0][i%3],sx*(1.9+((i*3)%4)*.2),.9+(i%5)*.3,3.6-i*1.6,false);   // 통로 꽃장식
    /* 의자 */
    for(let r=0;r<7;r++)for(const sx of[-1,1])for(let i=0;i<3;i++)B(.8,.5,.8,0xf4f0e8,sx*(3.6+i*1.1),.25,2.8-r*1.5,{ns:true});
    const chand=[];for(let i=0;i<4;i++){chand.push(glow(1.6,.5,1.6,0xfff4d0,0,8.6,-6+i*4.4,root));B(.06,1.4,.06,0x888,0,9.3,-6+i*4.4,{ns:true})}
    /* 하객: 정장·드레스 */
    const GC=[0xff6a9a,0x6ab8ff,0xb06aff,0xffd23f,0x15151a,0xe8e0f0];
    for(let r=0;r<5;r++)for(const sx of[-1,1])for(let i=0;i<3;i++)addNpc(o,sx*(3.6+i*1.1),2.8-r*1.5,sx<0?-Math.PI/2:Math.PI/2,{pose:(i+r)%3?'clap':'wave',y:.5,age:23+((i*5+r*3)%25),male:(i+r+(sx>0?1:0))%2===0,grade:'A',body:'fit',outfit:(i+r)%2?{top:GC[(i+r)%6],bottom:GC[(i+r)%6],jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee,cap:null}:{...SUIT,jacket:0x1a1a2a}});
    /* 카메라 구역과 플래시 */
    const fl=[];for(const sx of[-1,1])for(let i=0;i<6;i++){addNpc(o,sx*7.6,3-i*1.8,sx<0?Math.PI/2:-Math.PI/2,{pose:'film',age:30+i,male:i%2===0,outfit:{top:0x15151a,bottom:0x15151a,jacket:0x15151a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null}});fl.push(glow(.5,.5,.5,0xffffff,sx*6.6,2.2,3-i*1.8,root));fl[fl.length-1].visible=false}
    /* 신랑신부 맞은편 파트너(외모가 뛰어난 스타)와 주례 */
    const wF=addNpc(o,-.7,-6.2,0,{pose:'wave',y:.4,age:28,male:false,grade:'A',body:'fit',outfit:{top:0xffffff,bottom:0xffffff,jacket:null,tie:null,skirt:true,ribbon:0xffd23f,shoe:0xeee,cap:null}});const wM=addNpc(o,-.7,-6.2,0,{pose:'wave',y:.4,age:29,male:true,grade:'A',body:'fit',outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0xf4f0e8,tie:0xe8c870,skirt:false,ribbon:null,shoe:0x222,cap:null}});
    addNpc(o,0,-7.2,0,{pose:'idle',y:.4,age:55,male:true,outfit:{top:0xf4f0e8,bottom:0x15151a,jacket:0x2a2a38,tie:0xe8c870,skirt:false,ribbon:null,shoe:0x222,cap:null}});
    const pet=[];for(let i=0;i<60;i++)pet.push(glow(.14,.14,.04,[0xffc0d8,0xffffff,0xff8ab0][i%3],rand(-5,5),rand(1,9),rand(-9,6),root));
    const L=new THREE.PointLight(0xfff0d0,1,30);L.position.set(0,7,-2);root.add(L);
    o.tick=T=>{wF.g.visible=!!S.male;wM.g.visible=!S.male;fl.forEach((f,i)=>{f.visible=Math.sin(T*10+i*3.3)>.9});chand.forEach((m,i)=>setC(m,Math.sin(T*1.2+i)>-.9?0xfff4d0:0xc8b890));pet.forEach((m,i)=>{m.position.y-=.03+(i%4)*.01;m.position.x+=Math.sin(T+i)*.008;if(m.position.y<.2)m.position.y=9})};
  })();
})();
