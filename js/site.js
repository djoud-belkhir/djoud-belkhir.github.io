{
const c=document.getElementById('copy');
if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText('djoudelhak@gmail.com');c.textContent='Address copied'}catch{c.textContent='Select the address above to copy it'}};
for(const b of document.querySelectorAll('button[data-t]'))b.onclick=()=>{const v=document.getElementById(b.dataset.v);v.currentTime=+b.dataset.t;v.play()};
// videos marked data-loop play only while they are on screen
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()},{threshold:.35});for(const v of document.querySelectorAll('video[data-loop]'))io.observe(v)}
const toc=[...document.querySelectorAll('.toc a')];
if(toc.length){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)for(const a of toc)a.toggleAttribute('aria-current',a.hash==='#'+e.target.id)},{rootMargin:'-15% 0px -75% 0px'});for(const s of document.querySelectorAll('.chapter[id]'))io.observe(s)}
}
