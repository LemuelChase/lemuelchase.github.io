const cn=document.documentElement.lang==='zh-CN';
const navlinks=Array.from(document.querySelectorAll('nav a'));
const sections=navlinks.map(a=>document.querySelector(a.hash));

function highlight(){
 const end=window.scrollY>0 && window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3;
 const matched=sections.findIndex(s=>'#'+s.id===location.hash && s.getBoundingClientRect().top>=document.querySelector('header').offsetHeight-1);
 const current=window.scrollY<3 && location.hash==='#publications'?1:end?(matched<0?sections.length-1:matched):Math.max(0,sections.findLastIndex(s=>s.getBoundingClientRect().top<=document.querySelector('header').offsetHeight+52));
 navlinks.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
function hashLink(){highlight();}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
window.addEventListener('hashchange',hashLink);
hashLink();highlight();
document.querySelectorAll('.tools button').forEach(b=>b.addEventListener('click',()=>{
 const open=b.getAttribute('aria-expanded')==='false';
 b.closest('article').querySelectorAll('.tools button').forEach(x=>{
   const show=open&&x===b;
   x.setAttribute('aria-expanded',String(show));
   document.getElementById(x.getAttribute('aria-controls')).hidden=!show;
 });
 highlight();
}));
document.querySelectorAll('.copybtn').forEach(b=>{
 const span=b.querySelector('span');
 span.setAttribute('aria-live','polite');
 b.addEventListener('click',async()=>{
 const pre=b.nextElementSibling;
 try{
  await navigator.clipboard.writeText(pre.textContent);
  span.textContent=cn?'已复制':'Copied';
 }catch{
  const r=document.createRange();r.selectNodeContents(pre);
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
  span.textContent=cn?'已选中，请手动复制':'Selected for manual copy';
 }
 setTimeout(()=>span.textContent=cn?'复制':'Copy',2400);
 });
});

const translate=document.getElementById('translate'),chinese=document.getElementById('zh');
translate.addEventListener('click',()=>{
 chinese.hidden=!chinese.hidden;
 translate.setAttribute('aria-expanded',String(!chinese.hidden));highlight();
});

document.querySelectorAll('#eduTranslate,#honorsTranslate,#serviceTranslate').forEach(eduButton=>{
const historyList=document.getElementById(eduButton.getAttribute('aria-controls'));
eduButton.addEventListener('click',()=>{
 const zh=historyList.classList.toggle('chinese');
 eduButton.setAttribute('aria-pressed',String(zh));
 eduButton.lang=zh?'en':'zh-CN';
 eduButton.querySelector('span').textContent=zh?'English':'中文';
 highlight();
});
});
