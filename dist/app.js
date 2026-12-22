// Retain bookmarks from the original hash-based project navigation.
const $ = s=>document.querySelector(s);
const all = s=>Array.from(document.querySelectorAll(s));
function legacyRoute(){
 const project=location.hash.match(/^#project\/(schedule|fulfillment|nonprofit|market|store|events)$/);
 if(project)location.replace('/projects/'+project[1]+'/');
}
legacyRoute();
window.addEventListener('hashchange',legacyRoute);

const toggle=$('.menu'),nav=$('#navigation');
function menu(open) {
 nav.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
toggle.addEventListener('click',()=>menu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{ if(!toggle.contains(e.target))menu(false) });
document.addEventListener('focusin',e=>{ if(!e.target.closest('header'))menu(false) });
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}
});
if($('#home')){
 const links=all('nav a[href^="/#"]');
 function section(){
  const atEnd=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5;
  const active=atEnd && (location.hash!=='#about'||$('#about').getBoundingClientRect().bottom<window.innerHeight*.35)
   ? links.at(-1) : links.filter(a=>$(a.hash).getBoundingClientRect().top<window.innerHeight*.34).at(-1)||links[0];
  for(const a of links) if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 }
 window.addEventListener('scroll',section,{passive:true});window.addEventListener('resize',section);window.addEventListener('hashchange',section);section();
}

function showView(index){
 all('.switches button').forEach((btn,i)=>{
  btn.setAttribute('aria-pressed',String(i===index));
  const panel=document.getElementById(btn.getAttribute('aria-controls'));
  panel.hidden=i!==index;
  if(i===index)panel.querySelector('.scroll')?.scrollTo(0,0);
 });
}
all('.switches button').forEach((btn,i)=>btn.addEventListener('click',()=>showView(i)));
const dialog=$('dialog'),canvas=$('.canvas'),zoom=$('[data-zoom]');
function setZoom(on){
 canvas.classList.toggle('zoomed',on);
 zoom.textContent=on?'Fit to screen':'Zoom in';
 zoom.setAttribute('aria-pressed',String(on));canvas.scrollTo(0,0);
}
zoom.addEventListener('click',()=>setZoom(!canvas.classList.contains('zoomed')));
function openGallery(content,label){
 canvas.replaceChildren(content.cloneNode(true));
 const img=canvas.querySelector('img');
 if(img)img.loading='eager';
 $('#image-label').textContent=label;
 setZoom(false);dialog.showModal();
}
all('.shot').forEach(btn=>btn.addEventListener('click',()=>{const img=btn.querySelector('img');openGallery(img,img.alt)}));
$('[data-chart]')?.addEventListener('click',()=>openGallery($('.dashboard'),'Program feedback · Demo data'));
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()});
dialog.addEventListener('close',()=>canvas.replaceChildren());
window.addEventListener('pageshow',()=>{if(location.hash==='#behind'&&$('#behind'))$('#behind').open=true});
