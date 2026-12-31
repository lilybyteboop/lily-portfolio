const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.reveal,.timeline').forEach(el=>io.observe(el));

// parallax on outlined echo text
const echo=document.querySelector('.echo'),ghost=document.querySelector('.ghost'),ph=document.querySelector('.hero-photo');
addEventListener('scroll',()=>{const y=scrollY;
  if(echo)echo.style.transform=`translateX(${y*.25}px)`;
  if(ghost){const r=ghost.parentElement.getBoundingClientRect();ghost.style.transform=`translateX(${(r.top-innerHeight)*-.08}px)`}
},{passive:true});

// tilt on project cards
document.querySelectorAll('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

// count-up for server number
const n=document.querySelector('.count');
if(n){new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();
  const to=+n.dataset.to,t0=performance.now();
  (function f(t){const p=Math.min((t-t0)/1400,1);n.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(t0);
}).observe(n)}