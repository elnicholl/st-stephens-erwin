const menuButton=document.querySelector('#mast button');
const menu=document.querySelector('#mast nav');
function closeMenu(){menuButton.setAttribute('aria-expanded','false')}
menu.addEventListener('click',closeMenu);
document.addEventListener('click',e=>{if(!e.target.closest('#mast'))closeMenu()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus()}
});
const contact=document.querySelector('#contact');
if(contact)contact.addEventListener('submit',e=>{
 e.preventDefault();
 const data=new FormData(contact);
 const body=data.get('message')+'\n\n'+data.get('first')+' '+data.get('last')+'\n'+data.get('email')+(data.has('news')?'\nPlease add me to the parish news and updates list.':'');
 location.href='mailto:rectorststephenserwin@gmail.com?subject=Parish%20inquiry&body='+encodeURIComponent(body);
});
const gallery=document.querySelector('.photos');
if(gallery){
 let start;
 gallery.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
 gallery.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){e.preventDefault();slide(dx<0?1:-1)}
  start=null;
 });
 gallery.addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();slide(e.key==='ArrowRight'?1:-1)}
 });
}
