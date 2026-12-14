/* ===== 조사 다듬기: 화면에 나오는 "지민은(는)" 같은 표시를 앞 글자 받침에 맞춰 "지민은" 으로 바꾼다 =====
 * 글을 만드는 곳이 여러 군데이고 지난 기록에도 표시가 남아 있어, 저장 값은 두고 화면에 그릴 때 고친다. */
const JOSA_RE=/(은\(는\)|는\(은\)|이\(가\)|가\(이\)|을\(를\)|를\(을\)|과\(와\)|와\(과\)|\(으\)로|\(이\))/;
const JOSA_PAIR={'은(는)':['은','는'],'는(은)':['은','는'],'이(가)':['이','가'],'가(이)':['이','가'],'을(를)':['을','를'],'를(을)':['을','를'],'과(와)':['과','와'],'와(과)':['과','와']};
/* 받침: 0 없음, 1 있음, 2 ㄹ. 숫자와 영문은 읽는 소리로 친다 */
function josaTail(ch){
  const c=ch.charCodeAt(0);
  if(c>=0xAC00&&c<=0xD7A3){const j=(c-0xAC00)%28;return j===0?0:j===8?2:1}
  if(/[0-9]/.test(ch))return '178'.includes(ch)?2:'036'.includes(ch)?1:0;
  return /[lr]/i.test(ch)?2:/[mn]/i.test(ch)?1:0;
}
/* before: 이 글 조각 앞에 이어지는 글(이름이 <b> 같은 다른 조각에 있을 때) */
function josaFix(text,before=''){
  let out='',rest=String(text),m;
  while((m=JOSA_RE.exec(rest))){
    let head=out+rest.slice(0,m.index);
    let after=rest.slice(m.index+m[0].length);
    /* 따옴표·괄호는 건너뛰고 마지막 글자를 본다 */
    const word=(before+head).replace(/[\s'"’”)\]>〉》」』]+$/,'');
    const t=word?josaTail(word[word.length-1]):0;
    head=head.replace(/(['"’”)\]>〉》」』])\s+$/,'$1');   // '화가' 이(가) → '화가'가
    let j;
    if(m[0]==='(으)로')j=t===1?'으로':'로';
    else if(m[0]==='(이)'){
      if(after[0]==='가'){after=after.slice(1);j=t?'이':'가'}   // (이)가 되었다 → 이 되었다 / 가 되었다
      else j=t?'이':'';
    }else j=JOSA_PAIR[m[0]][t?0:1];
    out=head+j;rest=after;
  }
  return out+rest;
}
(function(){
  if(typeof MutationObserver==='undefined')return;
  const SKIP=/^(SCRIPT|STYLE|TEXTAREA)$/;
  const fixText=n=>{
    const v=n.nodeValue;if(!v||!JOSA_RE.test(v)||!n.parentNode||SKIP.test(n.parentNode.nodeName))return;
    let prev=n.previousSibling,before='';
    while(prev&&!before){before=prev.textContent||'';prev=prev.previousSibling}
    n.nodeValue=josaFix(v,before);
  };
  const walk=root=>{
    if(root.nodeType===3){fixText(root);return}
    if(root.nodeType!==1||SKIP.test(root.nodeName))return;
    const w=document.createTreeWalker(root,4);let n;while((n=w.nextNode()))fixText(n);
  };
  new MutationObserver(list=>{for(const r of list){if(r.type==='characterData')fixText(r.target);else r.addedNodes.forEach(walk)}})
    .observe(document.documentElement,{subtree:true,childList:true,characterData:true});
  walk(document.documentElement);
})();
