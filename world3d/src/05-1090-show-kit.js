/* ===== 공연·무대 장면 공통 도구: 객석 · 커튼 · 조명 빔 · 분장 거울 · 의상 걸이 · 꽃가루 ===== */
const GSPAL=[0xe8403a,0x3a6ae8,0xf4f4f6,0xf4d83a,0x3aa86a,0x8a3ac8,0xe88a3a,0x2a2a3a];
function GCROWD(k,o){   /* 객석: 사람 모양 관객(PEOPLE). 무대를 향해 서서 환호한다 */
  const pal=o.pal||GSPAL,cols=Math.max(1,Math.floor((o.x1-o.x0)/o.gx)),yaw=o.yaw!==undefined?o.yaw:Math.PI,l=[];
  for(let r=0;r<o.rows;r++){const z=o.z0+r*o.gz,y=(o.y||0)+r*(o.rise||0);if(o.rise)k.B(o.x1-o.x0+.4,(o.rise||.2)+.15,o.gz+.1,0x3a3a46,(o.x0+o.x1)/2,y-.08,z,{ns:true});
    for(let c=0;c<cols;c++)l.push({x:o.x0+(c+.5)*o.gx,y,z,yaw,top:pal[(c*5+r*3+((c*r)%4))%pal.length],bottom:[0x2a2a38,0x3a4256,0x4a4a56][(c+r)%3],ph:c*.7+r*1.3})}
  return PEOPLE(k,l,{anim:'cheer'})}
function GCURTAIN(k,x,z,w,h,c){const n=Math.max(4,Math.round(w/.4));for(let i=0;i<n;i++){const s=.88+((i*7)%5)*.05;const col=new THREE.Color(c).multiplyScalar(s).getHex();k.B(w/n+.02,h,.3+((i%2)*.12),col,x-w/2+(i+.5)*w/n,h/2,z,{ns:true})}k.B(w+.3,.3,.4,0xd8b84a,x,h+.1,z,{ns:true})}
function GBEAM(k,x,y,z,c,len,r){const m=new THREE.Mesh(new THREE.ConeGeometry(r||1.2,len||8,18,1,true),new THREE.MeshBasicMaterial({color:c||0xfff0c8,transparent:true,opacity:.14,side:THREE.DoubleSide,depthWrite:false}));m.position.set(x,y,z);k.root.add(m);return m}
function GMIRROR(k,x,y,z,w,h){k.B(w+.3,h+.3,.12,0x3a2a2a,x,y,z,{ns:true});k.B(w,h,.06,0xcfe8f8,x,y,z+.06,{ns:true});for(let i=0;i<Math.round(w/.4);i++){glow(.16,.16,.08,0xfff4c8,x-w/2+.2+i*.4,y+h/2+.18,z+.1,k.root);glow(.16,.16,.08,0xfff4c8,x-w/2+.2+i*.4,y-h/2-.18,z+.1,k.root)}}
function GRACK(k,x,z,w,cols){k.B(.06,2,.06,0xcfcfd8,x-w/2,1,z,{ns:true});k.B(.06,2,.06,0xcfcfd8,x+w/2,1,z,{ns:true});k.B(w,.06,.06,0xcfcfd8,x,2,z,{ns:true});const n=Math.round(w/.3);for(let i=0;i<n;i++)k.B(.22,1.3+((i*3)%3)*.2,.1,cols[i%cols.length],x-w/2+.2+i*.3,1.3,z,{ns:true})}
function GCONF(k,o){const N=o.n||200;const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.02,.08),new THREE.MeshBasicMaterial({color:0xffffff}),N);im.frustumCulled=false;const d=new THREE.Object3D(),col=new THREE.Color(),b=[];const pal=o.pal||[0xff4a6a,0xffd23f,0x4ac8ff,0xffffff,0x6aff8a];for(let i=0;i<N;i++){b.push([o.x+(Math.random()-.5)*o.w,Math.random()*o.h,o.z+(Math.random()-.5)*o.d,Math.random()*6,.5+Math.random()*.8]);col.setHex(pal[i%pal.length]);im.setColorAt(i,col)}k.root.add(im);
  (k.ticks=k.ticks||[]).push((T)=>{for(let i=0;i<N;i++){const q=b[i],y=((q[1]-T*q[4]*1.6)%o.h+o.h)%o.h;d.position.set(q[0]+Math.sin(T*1.5+q[3])*.5,y,q[2]);d.rotation.set(T*3+q[3],T*2,T);d.updateMatrix();im.setMatrixAt(i,d.matrix)}im.instanceMatrix.needsUpdate=true})}
function GFIN(k){k.o.tick=(T)=>{for(const f of (k.ticks||[]))f(T)}}
const GSDRESS=(c)=>GKOUT(c,c,{skirt:true,jacket:null});
const GSTUX=(c)=>GKOUT(0xf4f4f6,0x14141a,{jacket:c||0x14141a,tie:0xc83a3a});
