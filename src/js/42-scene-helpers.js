/* ====== 도우미 ====== */
const spire=(c0,by,h,wf,c)=>{for(let r=0;r<h;r+=2)R(Math.round(c0-r*wf),by-h+r,Math.round(r*wf*2)||1,2,c)};
const onion=(x,y,w,c,c2)=>{R(x+w*.45,y-4,1,4,'#ffd34d');R(x+w*.3,y,Math.round(w*.4),2,c);R(x+w*.1,y+2,Math.round(w*.8),5,c);R(x,y+7,w,3,c);R(x+w*.15,y+10,Math.round(w*.7),3,c2);R(x+w*.3,y+4,2,6,c2);R(x+w*.6,y+4,2,6,c2)};
