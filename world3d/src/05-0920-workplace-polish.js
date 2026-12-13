/* ===== 직업 일터·병원 다듬기 =====
 * 일터 장면 약 40곳에 공통으로 (1) 벽 게시물·시계·간판 (2) 천장 조명 (3) 모서리 화분 (4) 장소에 맞는 소품(정수기·소독제·휴지통 등)을 더하고,
 * 응급실·수술실처럼 휑한 곳에는 장비를 따로 놓는다. 방 크기는 장면 상자(bounding box)를 재서 맞춘다. */
(function(){
  const PI=Math.PI;
  const kit=(root,B)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1,side:op!=null?THREE.DoubleSide:THREE.FrontSide}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||14),sph=r=>new THREE.SphereGeometry(r,12,9);
    const plant=(x,z,s)=>{s=s||1;M(cyl(.22*s,.36*s,12),0xb8683a,x,.18*s,z);M(sph(.38*s),0x3a8a4a,x,.66*s,z);M(sph(.27*s),0x4aa05a,x+.15*s,.95*s,z+.04*s);M(sph(.22*s),0x2f7a40,x-.15*s,.86*s,z)};
    const clock=(x,y,z,ry)=>canvasPlane(.7,.7,140,140,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,w/2-4,0,PI*2);c.fill();c.strokeStyle='#333';c.lineWidth=6;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h*.22);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w*.7,h*.6);c.stroke()},root,x,y,z,ry);
    const sign=(x,y,z,w,h,txt,bg,fg,ry)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg;c.font="bold "+Math.round(ch*.44)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2)},root,x,y,z,ry);
    const poster=(x,y,z,w,h,title,lines,bg,fg,ry)=>{B(ry?.04:w+.1,h+.1,ry?w+.1:.04,0x3a3a40,x,y,z,{ns:true});return canvasPlane(w,h,Math.round(w*120),Math.round(h*120),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font="bold "+Math.round(cw*.11)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(title,cw/2,ch*.18);c.font=Math.round(cw*.08)+"px 'Malgun Gothic',sans-serif";c.fillStyle='#444';lines.forEach((t,i)=>c.fillText(t,cw/2,ch*.34+i*ch*.15))},root,x+(ry>0?.03:ry<0?-.03:0),y,z+(ry?0:.03),ry)};
    return {M,cyl,sph,plant,clock,sign,poster};
  };
  const THEMES={
    med:{posters:[['손 씻기 6단계',['1 손바닥','2 손등','3 손가락 사이','4 손톱'],'#eaf6ff','#1a5a8a'],['건강 검진 안내',['월~금 09:00~17:30','점심 12:30~13:30','토 09:00~13:00'],'#f0fff0','#2a7a4a'],['금연 구역',['병원 전 구역','금연입니다'],'#fff0f0','#b02a2a']],sign:['+ 진료','#ffffff','#2a9a5a'],things:'sanitizer'},
    office:{posters:[['이번 분기 목표',['매출 120%','신규 고객 30','야근 줄이기'],'#fff8e8','#1a3a8a'],['안전 수칙',['정리정돈','비상구 확인','소화기 위치'],'#fffbe0','#b02a2a'],['GO! TEAM',['함께라면 가능!'],'#e8f4ff','#1a3a8a']],sign:null,things:'cooler'},
    law:{posters:[['법은 만인에게 평등',['헌법 제11조'],'#f4ecd8','#4a2a1a'],['민원 안내',['접수 09:00~18:00','방문 상담 예약'],'#eef4f0','#2a5a3a'],['저작권 · 개인정보',['보호합시다'],'#fff8e8','#1a3a8a']],sign:null,things:'cooler'},
    media:{posters:[['ON AIR',['생방송 중 정숙'],'#2a0a0a','#ff6a6a'],['오늘의 편성표',['07:00 뉴스','09:00 라이프','21:00 뉴스9'],'#14182a','#ffd23f'],['시청률 1위!',['감사합니다'],'#fff8e8','#c33']],sign:['ON AIR','#b81a1a','#ffffff'],things:'cooler'},
    lab:{posters:[['원소 주기율표',['H He Li Be B C N O','F Ne Na Mg Al Si P S'],'#eef4ff','#1a3a8a'],['실험실 안전',['보안경 착용','가운 착용','환기 확인'],'#fffbe0','#b02a2a'],['연구 일정',['1월 설계','3월 실험','6월 발표'],'#f0fff0','#2a5a3a']],sign:null,things:'cooler'},
    art:{posters:[['전시 안내',['월~일 10:00~18:00','입장 무료'],'#fff4e8','#8a3a2a'],['색상환',['빨강 주황 노랑','초록 파랑 보라'],'#f8f8f8','#444'],['작업 일정',['스케치','채색','마감'],'#e8f4ff','#1a3a8a']],sign:null,things:'plain'},
    craft:{posters:[['안전 제일',['장갑 착용','보호안경','정리정돈'],'#fffbe0','#b02a2a'],['오늘의 작업',['재료 점검','공정 확인','마감 검수'],'#eef4f0','#2a5a3a']],sign:null,things:'plain'}
  };
  const polish=(key,theme,opts)=>aug(key,(root,B,o,tick)=>{
    const T=THEMES[theme]||THEMES.office,{M,cyl,sph,plant,clock,sign,poster}=kit(root,B);
    const b=new THREE.Box3().setFromObject(root),minX=b.min.x-o.cx+.35,maxX=b.max.x-o.cx-.35,minZ=b.min.z+.35,maxZ=b.max.z-.35,H=Math.min(b.max.y,(opts&&opts.H)||4.6);
    const W=maxX-minX,cxm=(minX+maxX)/2,y1=Math.min(2.4,H*.55);
    /* 뒷벽 게시물·시계 */
    const px=[cxm-W*.3,cxm+W*.3,cxm+W*.12];
    T.posters.slice(0,2).forEach((p,i)=>poster(px[i],y1,minZ+.02,1.5,1.1,p[0],p[1],p[2],p[3]));
    clock(cxm-W*.08,Math.min(H-.6,3.2),minZ+.04);
    if(T.sign)sign(cxm+W*.3,Math.min(H-.5,3.5),minZ+.06,2.0,.6,T.sign[0],T.sign[1],T.sign[2]);
    /* 왼쪽 벽 게시물 */
    if(T.posters[2])poster(minX+.02,y1,-.6+(opts&&opts.lz||0),1.5,1.1,T.posters[2][0],T.posters[2][1],T.posters[2][2],T.posters[2][3],PI/2);
    /* 모서리 화분, 정수기·소독제 */
    plant(minX+.6,minZ+.6,1.1);plant(maxX-.6,minZ+.6,1.1);
    if(T.things==='cooler'){B(.5,1.0,.5,0xe8e8ec,maxX-1.6,.5,minZ+.6);M(cyl(.18,.38,14),0x9fd8ff,maxX-1.6,1.2,minZ+.6,0x3a6a8a,.7)}
    if(T.things==='sanitizer'){B(.22,.34,.14,0xffffff,minX+.12,1.3,-1.0,{ns:true});B(.16,.08,.1,0x3a8ae8,minX+.12,1.5,-1.0,{ns:true});B(.4,.5,.4,0x6a7a8a,minX+.5,.25,.6,{ns:true})}
    /* 천장 조명 */
    for(const fx of[-.28,.28])for(const fz of[-.2,.2])glow(2.0,.08,.45,0xfafcff,cxm+W*fx*1.2,H-.12,(minZ+maxZ)/2+(maxZ-minZ)*fz,root);
  });

  /* 일터 약 40곳 */
  [['hospital','med'],['clinic','med'],['hospital_ward','med'],['dental_clinic','med'],['hanbang_clinic','craft'],['vet','med'],['pharmacy','med'],['waiting_room','med'],['counsel_room','art'],['dispensary','med'],['physio_room','med'],['kennel','craft'],
   ['work_corp','office'],['work_dev','office'],['work_fin','office'],['meeting_room','office'],['server_room','lab'],['work_gov','law'],['work_law','law'],['court','law'],['police','law'],['police_hq','law'],['war_room','law'],['teacher_office','office'],['school','office'],
   ['work_news','media'],['tv_studio','media'],['work_record','media'],['work_set','media'],['work_lab','lab'],['polar_lab','lab'],['mission_control','lab'],['work_studio','art'],['work_atelier','art'],['work_kitchen','craft'],['work_salon','art'],['fire_station','craft']
  ].forEach(([k,t])=>{try{polish(k,t)}catch(e){console.warn('polish',k,e)}});

  /* 🚑 응급실: 이동식 침대, 제세동기 카트, 모니터 */
  aug('er_ward',(root,B,o,tick)=>{
    const {M,cyl,sph,sign}=kit(root,B);
    for(const [x,z,r] of[[-4.6,-3.2,0],[4.2,-3.4,0],[6.6,-1.4,0]]){B(1.0,.12,2.2,0xe8eef4,x,.9,z);B(1.0,.2,2.2,0x3a8ae8,x,1.05,z,{ns:true});B(.9,.1,.6,0xffffff,x,1.2,z-.7,{ns:true});for(const dx of[-.4,.4])for(const dz of[-.9,.9])M(cyl(.07,.06,10),0x2a2a30,x+dx,.1,z+dz);B(.08,.8,.08,0x8a8a92,x,.5,z)}
    B(1.0,1.1,.8,0xd83a3a,2.6,.55,-3.4);B(1.0,.08,.9,0xe8e8ec,2.6,1.14,-3.4,{ns:true});B(.4,.3,.04,0x15151a,2.6,1.4,-3.6,{ns:true});glow(.34,.24,.02,0x7aff9a,2.6,1.4,-3.57,root);M(cyl(.1,.06,12),0xffd23f,2.3,1.2,-3.0);M(cyl(.1,.06,12),0xffd23f,2.9,1.2,-3.0);
    for(const x of[-2.2,0,2.2]){B(.05,2.2,.05,0x8a8a92,x,1.1,-4.6);B(.4,.3,.04,0x15151a,x,2.3,-4.6,{ns:true});glow(.34,.24,.02,0xff4a6a,x,2.3,-4.57,root)}
    for(const [x,z] of[[-1.6,-1.8],[3.6,.8]]){B(.06,2.0,.06,0xc8c8d0,x,1.0,z,{ns:true});B(.3,.4,.04,0xbfe8ff,x+.2,1.7,z,{ns:true})}
    glow(.3,.3,.3,0xff2a2a,0,4.1,-5.0,root);
  });

  /* 🏥 수술실: 무영등, 마취기, 기구 트레이 */
  aug('op_room',(root,B,o,tick)=>{
    const {M,cyl,sph}=kit(root,B);
    for(const dx of[-.7,.7]){B(.05,1.2,.05,0x8a8a92,dx,4.6,-.4,{ns:true});M(cyl(.5,.08,22),0xf4f8ff,dx,3.9,-.4,0xe8f0ff);for(let k=0;k<6;k++)M(sph(.06),0xfff8e0,dx+Math.cos(k)*.3,3.84,-.4+Math.sin(k)*.3,0xfff0b0)}
    B(1.3,.9,.8,0xe8eef4,3.4,.45,-2.6);B(.8,.5,.6,0x6a7a8a,3.4,1.15,-2.6);B(.4,.3,.04,0x15151a,3.4,1.7,-2.8,{ns:true});glow(.34,.24,.02,0x7aff9a,3.4,1.7,-2.77,root);
    B(1.6,.08,.8,0xc8d0d8,-3.2,1.0,.4);for(let k=0;k<6;k++)B(.04,.04,.4+k*.03,0xdde4ea,-3.8+k*.2,1.06,.4,{ns:true});B(.06,1.0,.06,0x8a8a92,-3.2,.5,.4,{ns:true});
    B(.06,1.9,.06,0xc8c8d0,-4.6,.95,-1.4,{ns:true});B(.3,.4,.04,0xbfe8ff,-4.4,1.6,-1.4,{ns:true});
    B(.7,.6,.7,0x2a7a5a,4.6,.3,1.6);B(.5,.15,.5,0xf4f4f4,4.6,.65,1.6,{ns:true});
  });
})();
