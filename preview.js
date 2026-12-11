const nodes=document.querySelectorAll('[data-story]');
const layers=document.querySelectorAll('.story-layer');
const captions=document.querySelectorAll('.story-sticky .plate-caption span');
if(nodes.length && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      const i=Number(entry.target.dataset.story);
      layers.forEach((layer,j)=>layer.classList.toggle('current',i===j));
      if(captions[0]) captions[0].textContent=entry.target.querySelector('h3').textContent;
      if(captions[1]) captions[1].textContent=String(i+1).padStart(2,'0')+' / '+String(nodes.length).padStart(2,'0');
    }
  },{rootMargin:'-32% 0px -36% 0px'});
  nodes.forEach(node=>observer.observe(node));
}
const mobileMenu=document.querySelector('.mobile-menu-panel');
if(mobileMenu && typeof mobileMenu.hidePopover==='function'){
  const compact=matchMedia('(max-width: 1130px)');
  compact.addEventListener('change',()=>{
    if(!compact.matches) mobileMenu.hidePopover();
  });
}
