{
const $=i=>document.getElementById(i),cv=$('cells'),cx=cv.getContext('2d');
// Simulated cells, in micrometres and seconds. The grade is computed from each track, not from how the cell was generated.
const FPS=25,N=64,WIN=25,COL={a:'#35e07f',b:'#5db3ff',c:'#ffd23f',d:'#8c93b8'},NAME={a:'Rapid progressive',b:'Slow progressive',c:'Non-progressive',d:'Immotile'};
const MIX=[[.05,.10,.16],[.11,.15,.22],[.30,.32,.16]]; // chance of fast, medium and slow swimmers
let W=0,H=0,z=2.4,cells=[],run=!matchMedia('(prefers-reduced-motion:reduce)').matches,mix=1,ptr=null,seen=true;
const R=(a,b)=>a+Math.random()*(b-a);
function make(){const p=Math.random(),m=MIX[mix];let v=R(0,3),turn=.6;
  if(p<m[0]){v=R(40,72);turn=.1}else if(p<m[0]+m[1]){v=R(18,33);turn=.1}else if(p<m[0]+m[1]+m[2]){v=R(12,48);turn=.62}
  return{x:R(0,W/z),y:R(0,H/z),h:R(0,6.28),v,turn,ph:R(0,6),t:[],g:'d',k:{vcl:0,str:0}}}
function grade(c){const t=c.t,n=t.length;if(n<10)return;const d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),T=(n-1)/FPS;
  const avg=t.map((_,i)=>{const s=t.slice(Math.max(0,i-1),i+2);return[s.reduce((a,p)=>a+p[0],0)/s.length,s.reduce((a,p)=>a+p[1],0)/s.length]});
  let l=0,al=0;for(let i=1;i<n;i++){l+=d(t[i],t[i-1]);al+=d(avg[i],avg[i-1])}
  const vcl=l/T,str=al?Math.min(100,100*d(t[0],t[n-1])/al):0;c.k={vcl,str};
  c.g=vcl<10?'d':vcl<15?'c':vcl<35?(str<80?'c':'b'):(str<80?'b':'a')}
function step(){for(const c of cells){c.h+=(Math.random()-.5)*c.turn*2;c.ph+=1.9;const s=c.v/FPS,w=c.v>8?Math.sin(c.ph)*.35:0;
  c.x+=Math.cos(c.h+w)*s;c.y+=Math.sin(c.h+w)*s;
  const mw=W/z,mh=H/z;if(c.x<-6||c.y<-6||c.x>mw+6||c.y>mh+6){c.x=(c.x+mw)%mw;c.y=(c.y+mh)%mh;c.t=[]}
  c.t.push([c.x,c.y]);if(c.t.length>WIN)c.t.shift();grade(c)}}
function draw(){cx.fillStyle='#04061c';cx.fillRect(0,0,W,H);let hit=null,best=26;
  for(const c of cells){const X=c.x*z,Y=c.y*z;cx.strokeStyle=COL[c.g];cx.lineWidth=1.8;cx.beginPath();c.t.forEach((p,i)=>cx[i?'lineTo':'moveTo'](p[0]*z,p[1]*z));cx.stroke();
    cx.save();cx.translate(X,Y);cx.rotate(c.h);cx.fillStyle='#ffffff22';cx.beginPath();cx.ellipse(0,0,10,7.5,0,0,7);cx.fill();cx.fillStyle='#f4f8ff';cx.beginPath();cx.ellipse(0,0,5.4,3.5,0,0,7);cx.fill();cx.restore();
    if(ptr){const d=Math.hypot(ptr[0]-X,ptr[1]-Y);if(d<best){best=d;hit=c}}}
  if(hit&&$('read')){const X=hit.x*z,Y=hit.y*z;cx.strokeStyle='#fff';cx.lineWidth=2;cx.strokeRect(X-15,Y-15,30,30);
    $('read').textContent=NAME[hit.g]+' (grade '+hit.g+'). Speed '+hit.k.vcl.toFixed(0)+' µm/s, straightness '+hit.k.str.toFixed(0)+'%.'}}
const rows=!$('gr')?[]:'abcd'.split('').map(g=>{const d=document.createElement('div');d.innerHTML='<span>'+NAME[g]+'</span><u style="background:'+COL[g]+'"></u><s></s>';$('gr').append(d);return[g,d.children[1],d.children[2]]});
function tally(){for(const[g,b,t]of rows){const p=100*cells.filter(c=>c.g===g).length/N;b.style.width=p+'%';t.textContent=Math.round(p)+'%'}}
function fill(){cells=Array.from({length:N},make);for(let i=0;i<30;i++)step();draw();tally()}
const size=new ResizeObserver(()=>{const r=cv.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);const first=!W;W=r.width;H=r.height;cv.width=W*q;cv.height=H*q;cx.setTransform(q,0,0,q,0,0);z=Math.max(1.7,W/360);first?fill():draw()});size.observe(cv);
const vis=new IntersectionObserver(e=>{seen=e[0].isIntersecting});vis.observe(cv);
let last=0,n=0;function loop(t){if(run&&seen&&t-last>1000/FPS){last=t;step();draw();if(++n%12===0)tally()}requestAnimationFrame(loop)}requestAnimationFrame(loop);
const lab=()=>$('pause').textContent=run?'Pause':'Play';if($('seg')){lab();
$('seg').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='pause'){run=!run;lab();return}mix=+b.dataset.m;for(const o of $('seg').querySelectorAll('[data-m]'))o.setAttribute('aria-pressed',o===b);fill()}}
cv.onpointermove=e=>{const r=cv.getBoundingClientRect();ptr=[e.clientX-r.left,e.clientY-r.top];if(!run)draw()};cv.onpointerleave=()=>ptr=null;
}
