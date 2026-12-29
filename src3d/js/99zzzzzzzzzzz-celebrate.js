/* 🎉 성공 연출: 화면이 한 번 번쩍하고 주인공 머리 위에서 색종이가 터진다 */
(function(){
  const COL=['#ff5d8f','#ffd23f','#4fd1ff','#7ae582','#b491ff','#ffffff'],R=(a,b)=>a+Math.random()*(b-a);
  const el=(css)=>{const d=document.createElement('div');d.style.cssText='position:fixed;pointer-events:none;'+css;document.body.appendChild(d);return d};
  function burst(x,y,n,dir){
    for(let i=0;i<n;i++){
      const w=R(7,13),d=el(`left:${x}px;top:${y}px;width:${w}px;height:${w*R(.45,1.5)}px;background:${COL[i%COL.length]};border-radius:2px;z-index:8`);
      const a=dir===undefined?R(-Math.PI,0):dir+R(-.45,.45),v=R(120,420),mx=Math.cos(a)*v,my=Math.sin(a)*v;
      d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${mx*.8}px,${my}px) rotate(${R(-400,400)}deg) rotateX(${R(0,540)}deg)`,opacity:1,offset:.35},
        {transform:`translate(${mx+R(-60,60)}px,${my+R(260,520)}px) rotate(${R(-900,900)}deg) rotateX(${R(540,1400)}deg)`,opacity:0}],{duration:R(1300,2100),easing:'cubic-bezier(.2,.6,.45,1)',fill:'forwards'}).onfinish=()=>d.remove();
    }
  }
  /* 💢 화면 흔들림: 3D 화면만 짧게 흔든다(글자·단추는 그대로). 가장자리가 비지 않게 살짝 키운다 */
  window.shake=()=>{
    const h=document.getElementById('stage3d');if(!h)return;
    const f=(x,y,r)=>({transform:`translate(${x}px,${y}px) rotate(${r}deg) scale(1.05)`});
    h.animate([{transform:'none'},f(-18,6,-.7),f(16,-8,.6),f(-13,-5,-.45),f(10,6,.35),f(-6,2,-.2),f(3,-2,.1),{transform:'none'}],{duration:480,easing:'linear'});
  };
  window.celebrate=()=>{
    const at=(window.W3D&&W3D.heroScreen&&W3D.heroScreen())||{x:innerWidth/2,y:innerHeight*.45};
    const f=el('inset:0;background:#fff;z-index:7');f.animate([{opacity:0},{opacity:.75,offset:.18},{opacity:0}],{duration:420}).onfinish=()=>f.remove();
    burst(at.x,at.y,80);
    setTimeout(()=>{burst(0,innerHeight,45,-Math.PI*.3);burst(innerWidth,innerHeight,45,-Math.PI*.7)},180);   // 양쪽 아래 구석에서 한 번 더
    if(window.W3D&&W3D.react)W3D.react('joy');
  };
})();
