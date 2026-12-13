/* ===== 행동 디테일: 하는 일이 눈에 보이게 =====
 * 볼링: 공을 들고 던지면 레인을 굴러가 핀이 쓰러진다 · 노래방: 마이크를 들고 노래하며 가사 막대와 음표가 흐른다
 * 보드게임 카페: 카드를 들고 주사위를 굴리고 말이 한 칸씩 움직인다 */
/* 🎳 볼링 */
aug('bowling',(root,B,o,tick)=>{
  o.spots.stand.yaw=Math.PI;o.spots.bowl.yaw=Math.PI;   // 핀 쪽(안쪽)을 보고 던진다
  const sx=o.spots.stand.x,sz=o.spots.stand.z;
  const ball=meshIn(root,sphOf(.3),0x2a5fa8,sx,.6,sz,false);ball.visible=false;[[.1,.1,.2],[-.08,.12,.2],[.0,.2,.22]].forEach(([a,b,c])=>meshIn(ball,sphOf(.04),0x111111,a,b,c,false));
  const pins=root.children.filter(m=>m.geometry&&m.geometry.parameters&&m.geometry.parameters.height===.7&&Math.abs(m.position.x-sx)<1.4&&m.position.z<-3.5);
  const base=pins.map(p=>[p.position.x,p.position.y,p.position.z]);
  tick((T,pose)=>{
    if(pose!=='bowl'){ball.visible=false;pins.forEach((p,i)=>{p.rotation.set(0,0,0);p.position.set(base[i][0],base[i][1],base[i][2])});return}
    const k=(T*.5)%1;
    if(k<.5){ball.visible=true;ball.position.set(sx+.32,.55,sz-.15);}                      // 공을 들고 준비
    else if(k<.56){ball.visible=true;const u=(k-.5)/.06;ball.position.set(sx+.32,.55-.35*u,sz-.15-.6*u)}   // 뒤로 크게 휘두른 뒤
    else if(k<.86){ball.visible=true;const u=(k-.56)/.3;ball.position.set(sx+Math.sin(u*3)*.12,.3,sz-.8+(-4.8-(sz-.8))*u);ball.rotation.x=-u*30}   // 레인을 굴러간다
    else ball.visible=false;
    pins.forEach((p,i)=>{
      if(k>=.86||k<.12){const pr=k>=.86?Math.min(1,(k-.86)/.1):1,d=(i%2?1:-1)*(1+(i%3)*.4);p.rotation.z=d*1.45*pr;p.rotation.x=(i%3-1)*.5*pr;p.position.set(base[i][0]+d*.45*pr,base[i][1]-.2*pr,base[i][2]-.25*pr*(1+i%2))}   // 핀이 쓰러진다
      else{p.rotation.set(0,0,0);p.position.set(base[i][0],base[i][1],base[i][2])}   // 새 핀이 내려와 다시 선다
    })
  })
});
/* 🎤 노래방 */
aug('karaoke',(root,B,o,tick)=>{
  const mic=new THREE.Group();const hd=box(.05,.2,.05,0x1a1a20,0,-.08,0,mic,{ns:true});const hh=meshIn(mic,sphOf(.075),0xc8c8d0,0,.07,0,false);scene.add(mic);mic.visible=false;
  const notes=[];for(let i=0;i<7;i++)notes.push(glow(.14,.2,.04,[0xff4fd8,0x4fd8ff,0xffd23f,0x7aff9a][i%4],0,0,0,root));
  const bar=glow(.18,.1,.04,0xffd23f,-1.4,2.15,-4.2,root);glow(2.9,.04,.03,0x6a4a9a,0,2.15,-4.22,root);
  tick((T,pose,me)=>{
    const on=pose==='sing'&&me;mic.visible=!!on;
    if(on){const y=me.g.rotation.y,m=me.g.position,s=me.g.scale.y||1;mic.position.set(m.x+Math.sin(y)*.3*s,m.y+1.42*s,m.z+Math.cos(y)*.3*s);mic.rotation.set(-.5,y,0)}
    bar.position.x=-1.4+((T*.45)%1)*2.8;   // 가사 위를 지나가는 노래 막대
    notes.forEach((n,i)=>{const ph=(T*.6+i/7)%1,cx0=me?me.g.position.x-o.cx:0,cz0=me?me.g.position.z:1;n.visible=!!on;n.position.set(cx0+Math.sin(ph*6+i)*.6+.3,1.6+ph*1.8,cz0+.1);n.rotation.z=Math.sin(T*3+i)*.4})
  })
});
/* 🎲 보드게임 카페 */
aug('boardcafe',(root,B,o,tick)=>{
  const tx=-3,tz=.5,ty=1.12;
  const dice=B(.2,.2,.2,0xffffff,tx+.4,ty+.1,tz,{ns:true});[[.1,.1,.101],[-.1,-.1,.101]].forEach(([a,b,c])=>B(.04,.04,.01,0x15151a,tx+.4+a,ty+.1+b,tz+c,{ns:true}));
  const pawns=[0xcc4a4a,0x4a7acc,0xe0b04a].map((c,i)=>{const m=meshIn(root,cylOf(.1,.14,.3,10),c,tx-.6+i*.2,ty+.15,tz-.5,false);return m});
  const cards=new THREE.Group();scene.add(cards);cards.visible=false;for(let i=0;i<4;i++){const c=box(.28,.4,.015,[0xfafaf4,0xffd8d8,0xd8e8ff,0xfff0b8][i],0,0,0,cards,{ns:true});c.rotation.z=(i-1.5)*.28;c.position.set((i-1.5)*.1,.0+Math.abs(i-1.5)*-.03,i*.004)}
  const path=[[-.8,-.6],[-.2,-.6],[.5,-.6],[.5,0],[.5,.5],[-.2,.5],[-.8,.5],[-.8,0]];
  tick((T,pose,me)=>{
    const step=Math.floor(T/1.6),f=(T/1.6)%1,ease=f<.5?0:(f-.5)*2;
    pawns.forEach((p,i)=>{const a=path[(step+i*3)%8],b=path[(step+i*3+1)%8];const w=(i===step%3)?ease:0;p.position.set(tx+a[0]+(b[0]-a[0])*w,ty+.15+Math.sin(w*Math.PI)*.35,tz+a[1]+(b[1]-a[1])*w)});
    const roll=f>.15&&f<.5,u=(f-.15)/.35;dice.position.y=roll?ty+.1+Math.abs(Math.sin(u*Math.PI*2))*.35:ty+.1;dice.rotation.set(roll?u*9:0,roll?u*7:0,roll?u*5:0);   // 주사위를 굴린다
    const on=pose==='game'&&me;cards.visible=!!on;
    if(on){const y=me.g.rotation.y,m=me.g.position;cards.position.set(m.x+Math.sin(y)*.32,m.y+1.05+Math.sin(T*2)*.02,m.z+Math.cos(y)*.32);cards.rotation.set(-.25,y+Math.PI+Math.sin(T*1.5)*.15,0)}   // 카드를 부채처럼 쥐고 있다
  })
});
