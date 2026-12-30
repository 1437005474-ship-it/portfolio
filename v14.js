;(()=>{
const q=s=>document.querySelector(s),bar=q('#float'),progress=q('#reader'),still=matchMedia('(prefers-reduced-motion:reduce)').matches
const links=[...bar.querySelectorAll('a')].slice(1)
let last=0,visible=false,pending=false
function paint(){
 pending=false
 const y=scrollY, h=innerHeight
 if(y<h*.56)visible=false
 else if(y<last-4||y>document.documentElement.scrollHeight-h-30)visible=true
 else if(y>last+6)visible=false
 if(Math.abs(last-y)>6)last=y
 bar.inert=!visible;bar.classList.toggle('visible',visible)
 progress.style.transform='scaleX('+Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-h))+')'
 let current=links.filter(a=>q(a.hash).getBoundingClientRect().top<h*.42).pop()
 if(y+h>=document.documentElement.scrollHeight-20)current=links.at(-1)
 links.forEach(a=>a.toggleAttribute('aria-current',a===current))
 if(!still)for(const v of [q('#bloom'),q('#contact video')]){
 const r=v.parentNode.getBoundingClientRect()
 if(r.bottom>0&&r.top<h)v.style.transform='translateY('+(-r.top*.058)+'px) scale(1.14)'
 }
}
function draw(){if(!pending){pending=true;requestAnimationFrame(paint)}}
addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);paint()
const end=q('#contact video'),btn=q('#endPause')
let pausedEnd=still,inView=false
function playEnd(){
 runPreview(end,inView&&!pausedEnd&&!document.hidden&&!dlg.open)
 btn.textContent=pausedEnd?'▷　播放预览':'Ⅱ　暂停预览'
}
dlg.addEventListener('close',playEnd);window.addEventListener('pageshow',playEnd);window.addEventListener('focus',playEnd);btn.onclick=()=>{pausedEnd=!pausedEnd;playEnd()}
document.addEventListener('visibilitychange',playEnd)
new IntersectionObserver(([e])=>{inView=e.isIntersecting;playEnd()}).observe(end)
if(still)return
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 obs.unobserve(e.target)
 if(e.target.matches('.figures')){
 const start=performance.now()
 function count(t){const k=Math.min(1,(t-start)/950);for(let n of e.target.querySelectorAll('[data-count]'))n.textContent=Math.ceil(n.dataset.count*(1-(1-k)**3));if(k<1)requestAnimationFrame(count)}
 requestAnimationFrame(count)
 }
 e.target.animate([{opacity:.3,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:640,easing:'cubic-bezier(.2,.7,.3,1)'})
}),{threshold:.06})
document.querySelectorAll('.card,.figures,.history article,#contact div').forEach(c=>obs.observe(c))
})()
