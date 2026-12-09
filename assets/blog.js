(()=>{
  // image fallback when a remote photo fails
  document.querySelectorAll('img[data-fb]').forEach(i=>{
    const fb=()=>{if(i.dataset.fb&&!i.src.endsWith(i.dataset.fb)){i.src=i.dataset.fb}};
    i.addEventListener('error',fb,{once:true});
    if(i.complete&&i.naturalWidth===0)fb();
  });
  // reveal on scroll
  const els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.01});
    els.forEach(e=>io.observe(e));
  }else els.forEach(e=>e.classList.add('in'));
  // reading progress (articles only)
  const bar=document.querySelector('.progress span'),art=document.querySelector('article');
  if(bar&&art){
    let t=0;const f=()=>{t=0;const r=art.getBoundingClientRect(),h=r.height-innerHeight;bar.style.transform=`scaleX(${Math.min(1,Math.max(0,-r.top/(h>0?h:1)))})`};
    addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(f)},{passive:true});f();
  }else if(bar)bar.parentNode.remove();
})();
