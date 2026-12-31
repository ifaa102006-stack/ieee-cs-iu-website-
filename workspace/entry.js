(()=>{
function inject(){
 const nav=document.querySelector('header nav')
 if(!nav||document.querySelector('#hq-entry'))return
 const ar=document.documentElement.lang==='ar'
 const a=document.createElement('a')
 a.id='hq-entry';a.href='/hq/?lang='+(ar?'ar':'en');a.textContent=ar?'دخول المتطوعين':'Volunteers'
 a.style.cssText='color:#ffe099;white-space:nowrap;font-size:clamp(11px,1vw,14px);font-weight:700'
 nav.after(a)
 const link=document.createElement('a');link.href='/chapter.html?guest='+ (ar?'ar':'en')
 link.textContent=ar?'التسجيل والتطوع':'Register & volunteer'
 link.style.cssText='position:fixed;bottom:18px;inset-inline-start:18px;z-index:1000;background:#ffbd38;color:#071729;padding:10px 18px;border-radius:25px;font:700 14px system-ui;box-shadow:0 5px 24px #0015'
 link.id='iu-register';if(!document.getElementById(link.id))document.body.append(link)
}
window.addEventListener('load',()=>{inject();new MutationObserver(inject).observe(document.body,{childList:true,subtree:true})})
fetch('/api/public').then(x=>x.json()).then(list=>{
 if(!list.length)return
 const ar=document.documentElement.lang==='ar'
 const publish=()=>{
 const main=document.querySelector('main')
 if(!main||!/^\/(ar|en)\/(events\/)?$/.test(location.pathname)||document.getElementById('bulletin'))return
 const wrap=document.createElement('div');wrap.id='bulletin'
 for(const p of list){
 const a=document.createElement(p.url?'a':'div');if(p.url)a.href=p.url
 a.style.cssText='display:block;padding:15px 6%;background:#ffbd38;color:#07253b;font-weight:700'
 a.textContent=[p.title,p.date,p.place,p.text,p.url?(ar?'سجّل الآن ↗':'Register ↗'):''].filter(Boolean).join(' · ');wrap.append(a)
 }
 const event=list.find(p=>p.tag==='takeover'&&p.end&&p.date)
 if(event){
 const timer=document.createElement('div');timer.id='event-takeover'
 timer.style.cssText='padding:25px;text-align:center;font-size:clamp(18px,3vw,42px);font-weight:bold;color:#fff;background:radial-gradient(circle at 70% 50%,#873c1c,#101535 70%)'
 wrap.prepend(timer)
 const tick=()=>{const diff=Date.parse((event.date.length===10?event.date+'T09:00':event.date)+'+03:00')-Date.now();timer.textContent=event.title+'  ·  '+(diff>0?Math.floor(diff/86400000)+'d '+new Date(diff).toISOString().slice(11,19):event.place)}
 tick();setInterval(tick,1000)
 }
 main.before(wrap)
 }
 if(document.readyState==='complete')publish();else window.addEventListener('load',publish)
}).catch(()=>{})
})()
;(async()=>{
 if(!/^\/(ar|en)\/$/.test(location.pathname))return
 const c=await fetch('/api/site-copy?locale='+document.documentElement.lang).then(r=>r.json())
 function apply(){
 const spans=document.querySelectorAll('main h1>span')
 if(spans.length!==2)return
 if(c.a)spans[0].textContent=c.a
 if(c.b)spans[1].textContent=c.b
 const p=document.querySelector('main h1+p')
 if(c.text&&p)p.textContent=c.text
 if(c.motion==='off'){const toggle=document.querySelector('#orb .controls button:last-child');if(toggle&&toggle.textContent==='Ⅱ')toggle.click()}
 }
 if(document.readyState==='complete')apply();else addEventListener('load',apply)
})().catch(()=>{})
