(()=>{
const $=s=>document.querySelector(s),motion=matchMedia('(prefers-reduced-motion: reduce)')
let stop=()=>{}
function mount(){
 const lab=$('#lab')
 if(!lab||$('#orb'))return
 stop()
 const panel=lab.parentElement,grid=panel.parentElement,ar=document.documentElement.dir==='rtl'
 const box=document.createElement('div')
 box.id='orb'
 box.innerHTML='<canvas aria-hidden="true"></canvas><div class="controls"><button aria-controls="lab" aria-expanded="false"><b>&lt;/&gt;</b>'+(ar?'تحدّي البرمجة':'Code Lab')+'</button><button>↻</button><button></button></div>'
 grid.append(box)
 const [toggle,next,pause]=box.querySelectorAll('button')
 toggle.onclick=()=>{let open=panel.classList.toggle('showlab');toggle.setAttribute('aria-expanded',String(open));if(open)panel.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'center'})}
 if(location.hash==='#lab')toggle.click()
 const c=box.firstChild,g=c.getContext('2d'),{sin,cos,PI,hypot}=Math,T=2*PI
 let tx=0,ty=0,x=0,y=0,t=0,last=0,frame,visible=false,paused=motion.matches||window.iuVisualMotion==='off',phase=0,goal=0
 c.onpointermove=e=>{let r=c.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*1.65;ty=((e.clientY-r.top)/r.height-.5)*1.3;if(!paused)start()}
 c.onpointerleave=()=>{tx=ty=0}
 function label(el,s){el.title=s;el.setAttribute('aria-label',s)}
 label(next,ar?'تغيير الشكل':'Change shape')
 function controls(){pause.textContent=paused?'▶':'Ⅱ';label(pause,paused?(ar?'تشغيل':'Play motion'):(ar?'إيقاف مؤقت':'Pause motion'))}
 controls()
 next.onclick=()=>{goal+=PI;if(paused){phase=goal;draw()}else start()}
 pause.onclick=()=>{paused=!paused;controls();if(!paused)start()}
 const change=()=>{paused=motion.matches||window.iuVisualMotion==='off';controls();if(!paused)start()}
 motion.addEventListener('change',change);addEventListener('iu-visual-motion',change)
 function draw(){
 let w=Math.round(c.clientWidth*Math.min(1.7,devicePixelRatio));if(!w)return
 if(c.width!==w){c.width=w;c.height=Math.round(w/1.1)}
 let scale=w/600
 g.setTransform(scale,0,0,scale,0,0);g.clearRect(0,0,600,550);g.translate(300,272)
 let a=x+.32*sin(t*.52),b=y+.21*cos(t*.41),r=.18*t+phase*.32+.13
 function rot(X,Y,Z){let h=X*cos(a)-Z*sin(a),d=Z*cos(a)+X*sin(a),v=Y*cos(b)-d*sin(b);return [h*cos(r)-v*sin(r),h*sin(r)+v*cos(r),Y*sin(b)+d*cos(b)]}
 function center(u){let k=(1-cos(phase))/2,R=145+(63-27*k)*cos(3*u+t*.35);return rot(R*cos(2*u),R*sin(2*u),86*sin(3*u+t*.35)+k*70*cos(5*u))}
 g.lineWidth=.7
 for(let i=0;i<100;i++){
 let u=i*2.4+t*.05,h=195+80*sin(i*153.8)
 g.fillStyle=i%7?'#9ce4ff70':'#ffcf76';g.fillRect(h*cos(u),h*sin(u),i%7?1.4:3,1.5)
 }
 for(let i=0;i<3;i++){g.strokeStyle='#8fdbff33';g.beginPath();g.ellipse(0,0,270-i*8,205+i*12,i*1.2+t*.05,0,T);g.stroke()}
 let rings=[]
 for(let i=0;i<196;i++){
 let u=T*i/196,P=center(u),Q=center(u+.001),dx=Q[0]-P[0],dy=Q[1]-P[1],dz=Q[2]-P[2],l=hypot(dx,dy),m=hypot(l,dz)
 rings.push({P,u,n:dx/l,o:dy/l,f:dz/m})
 }
 rings.sort((A,B)=>A.P[2]-B.P[2])
 for(let {P:[X,Y,Z],u,n,o,f} of rings){
 let z=Math.min(1,Math.max(0,.51+Z/235)),R=42+7*cos(6*u-t*1.4),glint=Math.pow(.5+.5*cos(3*u-t*1.55),9)
 g.beginPath()
 for(let j=0;j<=32;j++){
 let v=T*j/32,L=R*cos(v),H=R*f*sin(v)
 g.lineTo(X-o*L-n*H,Y+n*L-o*H)
 }
 g.fillStyle='rgba(4,28,46,.32)';g.fill()
 const grad=g.createLinearGradient(X-o*R,Y+n*R,X+o*R,Y-n*R)
 grad.addColorStop(0,'hsl(39 100% '+(45+z*34+glint*17)+'%)')
 grad.addColorStop(.42,'hsl(30 100% '+(27+z*30+glint*20)+'%)')
 grad.addColorStop(1,'hsl(192 98% '+(37+z*39)+'%)')
 g.globalAlpha=.46+z*.54;g.strokeStyle=grad;g.lineWidth=.92+z*.78;g.stroke();g.globalAlpha=1
 }
 for(let i=0;i<3;i++){let [X,Y,Z]=center(i*T/3+t*.42);if(Z<0)continue
 let glow=g.createRadialGradient(X,Y,0,X,Y,24);glow.addColorStop(0,'#fff');glow.addColorStop(.18,'#ffd57e');glow.addColorStop(1,'#ffae2400');g.fillStyle=glow;g.fillRect(X-24,Y-24,48,48)}
 }
 function tick(now){frame=0;if(!visible||paused||!box.isConnected)return
 if(now-last>=30){t+=Math.min(.06,(now-last)/1000);last=now;x+=(tx-x)*.09;y+=(ty-y)*.09;phase+=(goal-phase)*.074;draw()}
 start()}
 function start(){if(!frame&&visible&&!paused)frame=requestAnimationFrame(tick)}
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()})
 observer.observe(c)
 const resize=new ResizeObserver(draw);resize.observe(c)
 const stats=document.querySelectorAll('main>section:nth-child(3) span:first-child')
 const counts=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 counts.unobserve(e.target)
 let node=e.target,val=node.textContent,num=Number(val)
 if(!num||motion.matches)return
 let then=performance.now()
 requestAnimationFrame(function count(now){let p=Math.min(1,(now-then)/1050);node.textContent=p===1?val:Math.round(num*(1-(1-p)**3));if(p<1)requestAnimationFrame(count)})
 }))
 stats.forEach(s=>counts.observe(s))
 stop=()=>{observer.disconnect();resize.disconnect();counts.disconnect();cancelAnimationFrame(frame);motion.removeEventListener('change',change);removeEventListener('iu-visual-motion',change)}
}
window.addEventListener('load',()=>{mount();new MutationObserver(()=>{if(!$('#orb')){stop();mount()}}).observe(document.body,{childList:true,subtree:true})})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]')
 if(!a||a.origin!==location.origin||a.target||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button||a.pathname===location.pathname)return
 if(/^\/(en|ar)\//.test(a.pathname)){e.preventDefault();e.stopPropagation();location.assign(a.href)}
},true)
})()

;(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const bar=document.createElement('div')
bar.id='readline';bar.setAttribute('aria-hidden','true')
document.body.append(bar)
let pending=false,hero,canvas,route,seed=0,previous=-1
const watcher=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>target.classList.toggle('arrived',isIntersecting)),{threshold:.04})
function decorate(){
 const main=document.querySelector('main')
 if(!main)return
 if(route!==location.pathname||!hero?.isConnected){
 route=location.pathname
 main.dataset.scene=route.split('/')[2]||'home'
 hero=main.querySelector('section:first-child')
 seed=Array.from(route.slice(4)).reduce((n,c)=>n+c.charCodeAt(0),0)
 previous=-1
 canvas=null
 if(hero?.classList.contains('bg-tech-grid-dark')&&!hero.querySelector('#lab')){
 canvas=document.createElement('canvas');canvas.className='ribbon';canvas.setAttribute('aria-hidden','true');hero.append(canvas)
 }
 }
 main.querySelectorAll('section:not(:first-child) :is(article,.grid>.rounded-2xl,.grid>a,.grid>li,.space-y-10>div,.space-y-8>.rounded-2xl,details,.grid>aside,.grid>button)').forEach(el=>{
 if(el.classList.contains('kinetic')||el.closest('.kinetic'))return
 el.classList.add('kinetic')
 if(!CSS.supports('animation-timeline:view()'))watcher.observe(el)
 })
 request()
}
function render(){
 pending=false
 const distance=document.documentElement.scrollHeight-innerHeight
 bar.style.setProperty('--read',distance>0?Math.max(0,Math.min(1,scrollY/distance)):0)
 if(!canvas||!canvas.isConnected)return
 const rect=hero.getBoundingClientRect()
 if(rect.bottom<0)return
 const p=reduced.matches?0:Math.max(0,-rect.top/rect.height)
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,1.6)
 if(!w||!h)return
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 else if(previous===p)return
 previous=p
 const ctx=canvas.getContext('2d')
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 const grad=ctx.createLinearGradient(0,0,w,0)
 grad.addColorStop(0,'#158aca');grad.addColorStop(.47,'#45d7fa');grad.addColorStop(.72,'#ffe8a2');grad.addColorStop(1,'#ffa126')
 const phase=seed%17*.32+p*4.2
 const point=(x,k)=>h*(.52+.22*Math.sin(x*(5+seed%4)+phase+k*2.6)+.23*(k-.5)*Math.cos(x*8-phase)+.08*Math.sin(13*x-phase+k))
 for(let i=0;i<36;i++){
 let k=i/35
 ctx.beginPath()
 for(let j=0;j<=140;j++)ctx.lineTo(w*j/140,point(j/140,k))
 ctx.strokeStyle=grad;ctx.lineWidth=i%9===0?1.7:.85;ctx.globalAlpha=.36+.46*k;ctx.stroke()
 if(i%9===0){
 const x=(.45+i*.015+p*.32)%1
 ctx.fillStyle='#fff9d4';ctx.shadowColor='#ffc04b';ctx.shadowBlur=13;ctx.globalAlpha=1;ctx.beginPath();ctx.arc(x*w,point(x,k),3.4,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0
 }
 }
}
function request(){if(window.iuVisualMotion==='off')return;if(!pending){pending=true;requestAnimationFrame(render)}}
addEventListener('scroll',request,{passive:true})
addEventListener('resize',request)
reduced.addEventListener('change',request)
addEventListener('load',()=>{decorate()
 new MutationObserver(entries=>{if(entries.some(e=>Array.from(e.addedNodes).some(n=>n.nodeType===1)))decorate()}).observe(document.body,{subtree:true,childList:true})
 new ResizeObserver(request).observe(document.body)
})
})()
