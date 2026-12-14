/* 장면 속 글 모두 뽑기. 게임 화면(village.html)에서 불러 쓴다: await __texts()  →  {글: {s:[장면], f:'파일:줄', k:'sign'|'draw'}} */
window.__texts=async()=>{window.__w3dFlushAll();await new Promise(r=>setTimeout(r,1500));
  const S=W3D.scenes(),out={},P=CanvasRenderingContext2D.prototype,F=P.fillText,K=P.strokeText;let got=null;
  P.fillText=function(t){if(got)got.add(String(t));return F.apply(this,arguments)};P.strokeText=function(t){if(got)got.add(String(t));return K.apply(this,arguments)};
  const add=(t,key,m,kind)=>{const e=out[t]||(out[t]={s:[],f:m.userData.src||'',k:kind});if(!e.s.includes(key))e.s.push(key)};
  for(const key in S){const o=S[key];if(!o||!o.root)continue;o.root.traverse(m=>{const u=m.userData;if(u.tx!=null)add(String(u.tx),key,m,'sign');
    if(u.dr){const[draw,cw,ch]=u.dr,c=document.createElement('canvas');c.width=cw;c.height=ch;got=new Set();try{draw(c.getContext('2d'),cw,ch,0)}catch(e){}const a=[...got];got=null;if(a.length)add(a.join(' / '),key,m,'draw')}})}
  P.fillText=F;P.strokeText=K;return out};
