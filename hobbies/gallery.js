const sheet=get('grid'),view=get('view');
const items=[...sheet.children], portrait=sheet.querySelector('[data-key="16"]');
const alternate=get('alternate').content.querySelector('img');
let current=0;
function switchView(single){
 sheet.hidden=single;
 view.hidden=!single;
 get('edit').setAttribute('aria-pressed',String(!single));
 get('select').setAttribute('aria-pressed',String(single));
}
function addAlternate(target){
 const other=alternate.cloneNode();
 const first=target.querySelector('img');
 other.hidden=true;
 target.append(other);
 function reveal(on){
  first.hidden=on;
  other.hidden=!on;
  if(target.tagName==='BUTTON')target.setAttribute('aria-pressed',String(on));
 }
 target.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse')reveal(true);
 });
 target.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse')reveal(false);
 });
 if(target.tagName==='BUTTON'){
  target.setAttribute('aria-label','Show the alternate portrait');
  target.setAttribute('aria-pressed','false');
  target.onclick=()=>reveal(other.hidden);
 }
 return ()=>reveal(false);
}
const resetPortrait=addAlternate(portrait.querySelector('.mount'));


function index(refocus){
 resetPortrait();
 switchView(false);
 if(refocus)items[current].focus();
}
function show(i){
 current=(i+items.length)%items.length;
 const card=items[current],img=card.querySelector('img').cloneNode();
 img.hidden=false;
 const large=get('large');
 if(card===portrait){
  const swap=document.createElement('button');
  swap.type='button';
  swap.className='swap';
  swap.append(img);
  addAlternate(swap);
  large.replaceChildren(swap);
 }else large.replaceChildren(img);
 view.querySelector('.cap').textContent=card.dataset.caption || card.querySelector('.cap').textContent;

 switchView(true);
}
items.forEach((card,i)=>card.onclick=()=>{
 show(i);
 get('back').focus({preventScroll:true});
 get('large').scrollIntoView({block:'center'});
});
get('edit').onclick=()=>index(false);
get('select').onclick=()=>show(current);
get('back').onclick=()=>index(true);
get('prev').onclick=()=>show(current-1);
get('next').onclick=()=>show(current+1);
document.addEventListener('keydown',e=>{
 if(view.hidden||view.closest('[hidden]')||!document.querySelector('.film').contains(document.activeElement))return;
 if(e.key==='ArrowRight')show(current+1);
 else if(e.key==='ArrowLeft')show(current-1);
 else if(e.key==='Escape')index(true);
 else return;
 e.preventDefault();
});
let start;
get('large').addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true});
get('large').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>45)show(current+(dx<0?1:-1))},{passive:true});


index(false);
