/* ===== 크리에이터 장면 4개: 대형 스튜디오(4~5) · 실버 버튼(3) · 골드 버튼 팬미팅(4) · 1,000만 채널 CEO 감사 라이브(5) =====
 * 3·4·5단계 전용 장면에는 시청자 칭찬 댓글 말풍선이 떠오른다. */
(function(){
  const PI=Math.PI;
  const PAL=[0xe8403a,0x3a6ae8,0xf4d83a,0x3aa86a,0xe8608a,0xe88a3a,0x8a3ac8,0x4ac8c8];
  const G=(w,h,d,c,x,y,z,p)=>{const m=new THREE.Mesh(geo(w,h,d),new THREE.MeshBasicMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m};
  const ME=(c)=>GKOUT(c||0xf4f4f6,0x2a2a32,{jacket:c||null});
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,0x1a1a2a,{jacket:c||0x2a2a3a,tie:t||0x14141a});
  const DRESS=(c)=>GKOUT(c,c,{skirt:true});
  const init=(k)=>{k.ticks=k.ticks||[];return k};
  const grp=(k,x,y,z,ry)=>{const g=new THREE.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;k.root.add(g);return g};
  const face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z);
  /* 시청자 댓글 말풍선: 아래에서 떠올라 사라진다 */
  const chat=(k,texts,x0,x1,z,y0,h,sp,ry)=>{const bs=texts.map((t,i)=>{const w=Math.max(2,t.length*.34+.8);const m=canvasPlane(w,.62,Math.round(w*80),50,(c,cw,ch)=>{c.fillStyle='rgba(255,255,255,.95)';c.fillRect(0,0,cw,ch);c.fillStyle=['#e8403a','#3a6ae8','#3aa86a','#8a3ac8','#e88a3a'][i%5];c.fillRect(0,0,10,ch);c.fillStyle='#14141a';c.font="bold 28px 'Malgun Gothic',sans-serif";c.textBaseline='middle';c.fillText(t,18,ch/2+1)},k.root,0,0,z,ry||0);return [m,i]});
    k.ticks.push((T)=>bs.forEach(([m,i])=>{const u=((T*sp+i/bs.length)%1);m.position.set(x0+((i*37)%100)/100*(x1-x0),y0+u*h,z+((i*13)%5)*.1);m.visible=u<.92}))};
  const hearts=(k,n,x,y,z,w)=>{const hs=[];for(let i=0;i<n;i++)hs.push(G(.24,.24,.06,[0xff4a7a,0xff8ab0,0xffd23f][i%3],x,y,z,k.root));k.ticks.push((T)=>hs.forEach((h,i)=>{const u=((T*.35+i/n)%1);h.position.set(x+Math.sin(i*2.4+T)*w*.5,y+u*5,z+Math.cos(i*1.7)*.6);h.rotation.z=T+i;h.scale.setScalar(1-u*.6)}))};
  const button=(k,x,y,z,col,em,s)=>{const g=grp(k,x,y,z);Bx(g)(1.6*s,2*s,.12,col,0,0,0,{ns:true});const t=new THREE.Mesh(new THREE.ConeGeometry(.45*s,.7*s,3),new THREE.MeshLambertMaterial({color:0xffffff,emissive:em}));t.rotation.z=-PI/2;t.position.set(.05*s,.1*s,.1);g.add(t);return g};

  /* ===== 🎥 4~5단계: 대형 크리에이터 스튜디오 — 세트 4개, 스태프 군단 ===== */
  (function(){
    const k=init(GK('creator_mega_studio',40,26,10,0x2a2a32,0x14141a,0xe8403a,'concrete',{pos:[22,11,20],look:[0,2,-4]},{hemi:.85,sun:.35},0x0a0a10));const{B,M,zb}=k;
    k.sign('○○ STUDIO · 메인 채널 제작센터',0,9,zb+.2,14,1,'#fff','#e8403a',40);
    const led=[];for(let c=0;c<10;c++)for(let r=0;r<3;r++)led.push(G(1.5,1.4,.06,0xe8403a,-7+c*1.56,3+r*1.46,zb+.3,k.root));
    B(8,.4,5,0x3a3a46,-12,.2,-5);B(6,1,1.4,0xf4f4f6,-12,.7,-6.6);for(let i=0;i<3;i++)k.M(new THREE.CylinderGeometry(.3,.3,.3,12),0xb8bcc4,-14+i*2,1.35,-6.6);k.npc(-12,-5.4,0,'wave',false,26,ME(0xf4d83a));
    B(5,.4,4,0x3a3a46,0,.2,-4);B(3,.1,1.2,0x2a2a32,0,1,-4.4);for(const dx of[-.9,.9]){k.chair(dx,-3.4,0x14141a);k.npc(dx,-3.4,PI,'sit',dx<0,30,ME(PAL[dx<0?1:4]))}for(const dx of[-.9,.9])B(.1,.5,.1,0x14141a,dx,1.3,-4.6,{ns:true});
    B(6,.4,4,0x1a1a26,12,.2,-5);for(let i=0;i<3;i++){B(.9,.6,.06,0x14141a,10.8+i*1.2,1.4,-6.4,{ns:true});G(.8,.5,.02,[0x6af0ff,0xff6ad8,0x6aff8a][i],10.8+i*1.2,1.4,-6.36,k.root)}k.chair(12,-5.2,0xe8403a);k.npc(12,-5.2,PI,'sit',true,24,ME(0x14141a));
    const ringL=[];for(const [x,z] of[[-12,-1.6],[0,-.6],[12,-1.4]]){B(.06,2,.06,0x3a3a42,x,1,z,{ns:true});const r=k.M(new THREE.TorusGeometry(.5,.08,8,24),0xffffff,x,2.2,z,0xaaaaaa);ringL.push(r)}
    for(let i=0;i<14;i++){const x=-16+i*2.4,z=3+(i%3)*1.4;k.npc(x,z,face(x,z,(i<5?-12:i<10?0:12),-5),i%3===0?'film':'idle',i%2===0,23+i*2,GKOUT(0x2a2a32,0x2a2a32,{cap:i%2?0x14141a:null}))}
    for(let i=0;i<4;i++){const cr=grp(k,-14+i*9,0,1);Bx(cr)(.06,1.4,.06,0x3a3a42,0,.7,0,{ns:true});Bx(cr)(.5,.5,.8,0x14141a,0,1.6,0,{ns:true})}
    k.ticks.push((T)=>{led.forEach((m,i)=>m.material.color.setHSL(((i%10)*.05+T*.08)%1,.8,.5))});
    GFIN(k);
  })();

  /* ===== 🥈 3단계 전용: 실버 버튼 언박싱 라이브 — 구독자 10만, 댓글이 쏟아진다 ===== */
  (function(){
    const k=init(GK('creator_silver',20,14,6,0xc8b89a,0xe8eef4,0x6a7a8a,'wood',{pos:[10,5.8,9],look:[0,1.8,-2.6]},{hemi:.95,sun:.45},0xe8eef4));const{B,M,zb}=k;
    B(3,.1,1.4,0xf4f4f6,0,.8,-3.4);for(const dx of[-1.4,1.4])B(.08,.8,1.2,0x8a8a94,dx,.4,-3.4,{ns:true});k.chair(0,-2.4,0x14141a);k.npc(0,-2.4,PI,'cheers',true,24,ME(0x3a6ae8));
    B(1.6,.5,1,0xf4ecd8,-.6,1.1,-3.5);const btn=button(k,.6,1.9,-3.7,0xcfd4dc,0x444444,.8);
    B(.06,1.8,.06,0x3a3a42,1.8,.9,-1.2,{ns:true});k.M(new THREE.TorusGeometry(.4,.07,8,20),0xffffff,1.8,1.9,-1.2,0x999999);B(.4,.3,.5,0x14141a,-1.8,1.4,-1.4,{ns:true});
    B(6,3.4,.1,0x14141a,0,3,zb+.2,{ns:true});canvasPlane(5.8,3.2,580,320,(c,w,h)=>{c.fillStyle='#0a0a12';c.fillRect(0,0,w,h);c.fillStyle='#ff2a2a';c.fillRect(20,20,70,30);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.fillText('LIVE',30,43);c.font='bold 64px sans-serif';c.textAlign='center';c.fillText('구독자 100,000명',w/2,150);c.fillStyle='#cfd4dc';c.font='bold 38px sans-serif';c.fillText('🥈 실버 버튼 도착!',w/2,230)},k.root,0,3,zb+.26);
    k.sign('10만 감사합니다',-6.4,4.2,zb+.2,4,.7,'#fff','#e8403a',30);for(let i=0;i<6;i++)G(.8,.8,.06,PAL[i],-8+(i%3)*1,2+Math.floor(i/3)*1,zb+.22,k.root);
    chat(k,['실버 축하해요!!','처음부터 봤어요 ㅠㅠ','10만 가자~','영상 늘 고마워요','최고의 채널','다음은 골드!'],-4.6,4.6,-1,1.6,3.2,.12,0);
    hearts(k,16,2.2,1.2,-2.4,2);
    k.lamp(0,4,-2,0xffffff,.9,12);
    k.ticks.push((T)=>{btn.rotation.y=Math.sin(T*1.2)*.5;btn.position.y=1.9+Math.abs(Math.sin(T*2))*.15});
    GFIN(k);
  })();

  /* ===== 🥇 4단계 전용: 골드 버튼 100만 팬미팅 — 팬들이 피켓을 들고 줄을 선다 ===== */
  (function(){
    const k=init(GK('creator_gold',30,20,8,0x8a6a4a,0xf8f0e4,0xd8b84a,'wood',{pos:[16,8,14],look:[0,2,-3]},{hemi:.95,sun:.45},0xf8f0e4));const{B,M,zb}=k;
    k.sign('구독자 100만 팬미팅',0,6.8,zb+.2,10,1,'#4a3008','#ffe27a',44);
    B(10,.6,3.6,0x8a2a3a,0,.3,-5.6);const gb=button(k,0,3.6,zb+.5,0xd8b84a,0x6a5010,2.2);k.lamp(0,4,-6,0xffd890,1.4,12);
    B(2.6,.1,1,0xf4f4f6,0,1.4,-5);for(const dx of[-1.1,1.1])B(.08,.8,.9,0x8a8a94,dx,1,-5,{ns:true});
    const me=k.npc(0,-5.8,0,'wave',false,27,ME(0xf4d83a));if(me&&me.g)me.g.position.y=.6;
    const signs=['사랑해요','100만 축하','평생 구독','덕분에 행복','골드 축하해'];
    for(let i=0;i<20;i++){const x=-1+((i%2)?.6:-.6),z=-2.6+i*.9;k.npc(x+(i>9?(i-9)*.0:0),z,PI,i%3===0?'cheers':'wave',i%2===0,15+((i*5)%20),GKOUT(PAL[i%8],0x2a2a38,{skirt:i%3===1}));if(i%3===0){const s=k.sign(signs[i%5],x+.4,2.4,z,1.4,.5,'#fff',['#e8608a','#3a6ae8','#e88a3a'][i%3],22);}}
    for(let i=0;i<10;i++){const x=-12+i*2.6;k.npc(x,4,face(x,4,0,-5),'cheers',i%2===0,18+i,GKOUT(PAL[(i+4)%8],0x2a2a38))}
    chat(k,['골드 버튼 축하드려요','실버 때부터 봤어요','100만 레전드','늘 응원해요!','오늘 와서 행복해요'],-9,9,-6.4,2.4,3.4,.1,0);
    hearts(k,20,0,1.6,-4,6);
    for(const x of[-13,13])for(let i=0;i<5;i++)M(new THREE.SphereGeometry(.42,10,8),[0xd8b84a,0xffe27a,0xf4f4f6][i%3],x+(i%2?.35:-.35),1.2+i*.45,-4);
    k.ticks.push((T)=>{gb.rotation.y=Math.sin(T*.8)*.3});
    GFIN(k);
  })();

  /* ===== 💎 5단계 전용: 1,000만 채널 CEO 감사 라이브 — 사방 벽이 시청자 댓글로 가득 ===== */
  (function(){
    const k=init(GK('creator_ceo',38,26,12,0x14141a,0x0a0a14,0x6ad8ff,'concrete',{pos:[21,10,19],look:[0,3,-4]},{hemi:.7,sun:.3},0x05050a));const{B,M,zb}=k;
    B(30,8,.3,0x05050a,0,5,zb+.3,{ns:true});const cnt=canvasPlane(14,3,1400,300,(c,w,h)=>{c.fillStyle='#05050a';c.fillRect(0,0,w,h);c.fillStyle='#6ad8ff';c.font='bold 180px sans-serif';c.textAlign='center';c.fillText('10,000,000',w/2,200);c.fillStyle='#fff';c.font='bold 56px sans-serif';c.fillText('구독자 1,000만 · 감사합니다',w/2,280)},k.root,0,7,zb+.48);
    const dia=new THREE.Mesh(new THREE.OctahedronGeometry(1.6),new THREE.MeshLambertMaterial({color:0xbfefff,emissive:0x2a6a8a}));dia.position.set(0,3.6,zb+1.6);dia.scale.set(1,1.3,1);k.root.add(dia);
    B(10,.8,4,0x1a1a26,0,.4,-5.4);G(10,.06,4.04,0x6ad8ff,0,.82,-5.4,k.root);const me=k.npc(0,-5.4,0,'wave',true,34,SUIT(0x14141a,0x6ad8ff));if(me&&me.g)me.g.position.y=.8;
    for(let i=0;i<6;i++){const x=-5+i*2;const p=k.npc(x,-7,0,'cheers',i%2===0,26+i*3,GKOUT(0x14141a,0x14141a,{jacket:0x2a2a3a}));if(p&&p.g)p.g.position.y=.8}
    chat(k,['1,000만 실화냐','사장님 멋져요','처음부터 함께했어요','덕분에 인생이 바뀜','앞으로도 응원합니다','대한민국 1등 채널','고마워요 진심으로','다음 목표 1억!'],-14,14,zb+.7,1,7,.07,0);
    chat(k,['레전드','최고','사랑해요','존경합니다','축하해요'],-11,-6,-2,1.5,5,.1,PI/2);chat(k,['감동이에요','늘 응원','평생 구독','대박','축하'],6,11,-2,1.5,5,.11,-PI/2);
    const crowd=[];for(let r=0;r<5;r++)for(let c=0;c<16;c++)crowd.push({x:-14+c*1.85+(r%2)*.6,z:2+r*1.6,yaw:PI,top:PAL[(c*3+r)%8],bottom:0x2a2a38,ph:c*.6+r});PEOPLE(k,crowd,{anim:'cheer'});
    const sticks=[];for(let i=0;i<40;i++){const p=crowd[(i*3)%crowd.length];sticks.push(G(.08,.5,.08,0x6ad8ff,p.x+.32,2.2,p.z,k.root))}
    hearts(k,30,0,2,-2,16);
    const bm=[];for(let i=0;i<6;i++)bm.push(GBEAM(k,-15+i*6,11,-2,[0x6ad8ff,0xff6ad8][i%2],12,1.5));
    k.ticks.push((T)=>{dia.rotation.y=T*.8;sticks.forEach((s,i)=>{s.material.color.setHSL(((T*.2+i*.03)%1),.8,.6);s.rotation.z=Math.sin(T*3+i)*.4});bm.forEach((b,i)=>b.rotation.z=Math.sin(T*.7+i)*.35)});
    GFIN(k);
  })();
})();
