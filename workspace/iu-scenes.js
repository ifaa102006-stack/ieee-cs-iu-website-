addEventListener('load',()=>setTimeout(()=>{window.iuReady=true;window.dispatchEvent(new Event('iu-ready'))},1200))
;(()=>{
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 if(reduce.matches||!window.IntersectionObserver)return
 const line=document.createElement('div')
 line.setAttribute('aria-hidden','true')
 line.style.cssText='position:fixed;inset:0 0 auto;z-index:9999;height:3px;pointer-events:none;background:linear-gradient(90deg,#10cced,#ffd276,#ff9815);box-shadow:0 0 16px #ffac3288;transform-origin:'+(document.dir==='rtl'?'right':'left')
 document.body.append(line)
 let busy=false
 function scroll(){
 if(busy)return
 busy=true;requestAnimationFrame(()=>{busy=false;const range=document.documentElement.scrollHeight-innerHeight;line.style.transform='scaleX('+(range>0?Math.max(0,Math.min(1,scrollY/range)):0)+')'})
 }
 addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll)
 const seen=new WeakSet()
 const observer=new IntersectionObserver(entries=>{
 let i=0
 for(const e of entries)if(e.isIntersecting){
 observer.unobserve(e.target)
 if(!reduce.matches&&window.iuVisualMotion!=='off')e.target.animate([{opacity:.18,translate:'0 24px',clipPath:'inset(0 0 12% 0 round 14px)'},{opacity:1,translate:'0 0',clipPath:'inset(0 round 0px)'}],{duration:590,delay:Math.min(i++*52,210),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})
 }
 },{rootMargin:'0px 0px -3% 0px'})
 function watch(){
 for(const n of document.querySelectorAll('main h1,main section,main article,#screen .card,#screen .hero,.login .card,dialog[open] h2')){
 if(!seen.has(n)&&n.offsetHeight<innerHeight*1.6){seen.add(n);observer.observe(n)}
 }
 scroll()
 }
 let pending=false
 new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;watch()})}}).observe(document.body,{childList:true,subtree:true})
 watch()
 document.addEventListener('pointerover',e=>{
 const n=e.target.closest('.card,main article')
 if(n&&e.pointerType==='mouse'&&!n.contains(e.relatedTarget)&&!reduce.matches&&window.iuVisualMotion!=='off')n.animate([{translate:'0 0'},{translate:'0 -4px'},{translate:'0 0'}],{duration:440,easing:'ease-out'})
 })
})()
