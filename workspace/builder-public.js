(()=>{
const preview=window.parent!==window&&new URLSearchParams(location.search).get('visual-preview')==='1'
let ready=false,items=[],sections=[],originals=new Map(),current={},globalTheme={},livePage={},liveGlobal={},pagePath=''
const send=(type,data={})=>{if(preview)parent.postMessage({source:'iu-visual-page',type,path:location.pathname,...data},location.origin)}
const style=document.createElement('style');style.id='visual-theme';document.head.append(style)
const style2=document.createElement('style');style2.textContent='.iu-custom-block{margin:28px auto;padding:clamp(24px,5vw,68px);max-width:1180px;border-radius:24px;background:var(--color-navy,#084463);color:white;overflow:hidden}.iu-custom-block h2{font-size:clamp(24px,4vw,44px);font-weight:800}.iu-custom-block p{white-space:pre-wrap;line-height:1.7;margin:16px 0}.iu-custom-block img{max-width:100%;max-height:480px;object-fit:contain;margin:auto;border-radius:16px}.iu-custom-block a{display:inline-block;padding:13px 24px;background:var(--color-yellow,#ffc64f);color:#07253b;font-weight:700;border-radius:12px;margin-top:12px}.iu-visual-selected{outline:3px solid #25cfff!important;outline-offset:4px!important;cursor:crosshair!important}';document.head.append(style2)
function collect(){
 items=[];sections=[];originals=new Map()
 const candidates=[...document.querySelectorAll('header h1,header h2,header p,header a,header img,header button,main h1,main h2,main h3,main h4,main h5,main p,main a,main button,main img,main li,main span,main small,main figcaption,footer p,footer a,footer img,footer h2,footer h3,footer span,footer small')]
 .filter(el=>!el.closest('#orb,.controls,#bulletin,[aria-hidden=true],svg,[data-visual-custom]')&&(el.tagName==='IMG'||el.tagName==='A'||(!el.children.length&&el.textContent.trim().length>0)))
 candidates.slice(0,950).forEach((el,i)=>{
 const id='node:'+i,tag=el.tagName.toLowerCase(),text=el.children.length?null:(tag==='img'?null:el.textContent.trim())
 const href=tag==='a'?(el.getAttribute('href')||''):null,src=tag==='img'?(el.getAttribute('src')||''):null
 el.dataset.visualId=id
 const info={id,tag,text,href,src,alt:tag==='img'?el.alt:null,label:(text||el.alt||href||tag).slice(0,100),area:el.closest('header')?'header':el.closest('footer')?'footer':'main'}
 items.push(info);originals.set(id,{el,text:el.textContent,href:el.getAttribute('href'),src:el.getAttribute('src'),srcset:el.getAttribute('srcset'),alt:el.getAttribute('alt'),styles:Object.fromEntries(['display','color','backgroundColor','fontSize','textAlign'].map(k=>[k,el.style[k]]))})
 })
 for(const [i,el] of [...document.querySelectorAll('main > section,main > article,main > div')].slice(0,100).entries()){
 const id='section:'+i,anchor=document.createComment('visual-slot-'+i);el.before(anchor)
 el.dataset.visualSection=id;sections.push({id,label:(el.querySelector('h1,h2,h3')?.textContent||el.textContent||'Section').trim().slice(0,90),el,anchor,display:el.style.display})
 }
}
function setAttr(el,k,v){if(v===null)el.removeAttribute(k);else el.setAttribute(k,v)}
const defaultMeta={title:document.title,description:document.querySelector('meta[name=description]')?.content||''}
function apply(c={},g={}){
 current=c;globalTheme=g
 const t={...g.theme,...c.theme},vars={accent:'--color-yellow',navy:'--color-navy',surface:'--color-surface',ink:'--color-ink',sky:'--color-sky'}
 const values=Object.entries(vars).filter(([k])=>/^#[0-9a-f]{6}$/i.test(t[k]||'')).map(([k,v])=>v+':'+t[k]+';').join('')
 const fonts={system:'system-ui, sans-serif',serif:'Georgia, serif',mono:'ui-monospace, monospace'}
 const radius={square:'0',soft:'12px',round:'30px'}
 style.textContent=':root{'+values+'}'+(t.surface?'body{background-color:'+t.surface+'!important}':'')+(t.ink?'body{color:'+t.ink+'!important}':'')+(fonts[t.font]?'body,body .font-display{font-family:'+fonts[t.font]+'!important}':'')+(radius[t.radius]?'main article, main .rounded-xl,main .rounded-2xl,main .rounded-3xl{border-radius:'+radius[t.radius]+'!important}':'')+(t.motion==='off'?'*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}':t.motion==='subtle'?'*,*::before,*::after{animation-duration:.35s!important;transition-duration:.25s!important}':'')
 window.iuVisualMotion=t.motion||'original';window.dispatchEvent(new Event('iu-visual-motion'))
 if(t.motion==='off')document.getAnimations().forEach(a=>a.cancel())
 for(const info of items){const o=originals.get(info.id),el=o.el,e=c.edits?.[info.id]||{}
 if(info.text!==null&&(preview||e.text!==undefined)&&el.textContent!==(e.text!==undefined?e.text:o.text))el.textContent=e.text!==undefined?e.text:o.text
 if(info.href!==null&&(preview||e.href!==undefined))setAttr(el,'href',e.href===undefined?o.href:e.href)
 if(info.src!==null&&(preview||e.src!==undefined||e.alt!==undefined)){setAttr(el,'src',e.src===undefined?o.src:e.src);setAttr(el,'srcset',e.src===undefined?o.srcset:null);setAttr(el,'alt',e.alt===undefined?o.alt:e.alt)}
 if(preview)for(const [k,v] of Object.entries(o.styles))el.style[k]=v
 if(e.hidden)el.style.display='none'
 if(e.color)el.style.color=e.color
 if(e.background)el.style.backgroundColor=e.background
 if(e.align)el.style.textAlign=e.align
 if(e.size&&e.size!=='normal')el.style.fontSize=({small:'.8em',large:'1.25em',xl:'1.6em'})[e.size]
 }
 const order=[...(c.order||[]),...sections.map(s=>s.id)].filter((x,i,a)=>a.indexOf(x)===i)
 const reordered=order.map(id=>sections.find(s=>s.id===id)).filter(Boolean)
 if(preview||c.order?.length)sections.forEach((slot,i)=>{const s=reordered[i];if(s&&slot.anchor.parentNode===s.el.parentNode)slot.anchor.after(s.el)})
 sections.forEach(s=>{if(preview||c.sections?.[s.id])s.el.style.display=c.sections?.[s.id]?'none':s.display})
 document.querySelectorAll('[data-visual-custom]').forEach(x=>x.remove())
 const main=document.querySelector('main')
 if(main)for(const b of c.blocks||[]){
 const block=document.createElement('section');block.className='iu-custom-block';block.dataset.visualCustom='true'
 if(b.type==='banner')block.style.background='linear-gradient(110deg,var(--color-navy,#084463),#07192b)'
 if(b.title){const h=document.createElement('h2');h.textContent=b.title;block.append(h)}
 if(b.src){const img=new Image();img.src=b.src;img.alt=b.title||'';block.append(img)}
 if(b.text){const p=document.createElement('p');p.textContent=b.text;block.append(p)}
 if(b.href&&b.label){const a=document.createElement('a');a.href=b.href;a.textContent=b.label;block.append(a)}
 main.append(block)
 }
 document.title=c.meta?.title||defaultMeta.title
 const desc=document.querySelector('meta[name=description]');if(desc)desc.content=c.meta?.description||defaultMeta.description
}
async function start(){
 if(ready)return
 ready=true;pagePath=location.pathname
 try{const r=await fetch('/api/site-design?path='+encodeURIComponent(pagePath));const d=await r.json();livePage=d.page||{};liveGlobal=d.global||{};if(preview||Object.keys(livePage).length||Object.keys(liveGlobal).length){collect();apply(livePage,liveGlobal)}}catch{}
 if(preview){if(!items.length)collect();send('ready',{items,sections:sections.map(({id,label})=>({id,label})),meta:defaultMeta})}
}
if(preview){
 document.addEventListener('click',e=>{const el=e.target.closest('[data-visual-id]');e.preventDefault();e.stopImmediatePropagation();if(el)send('select',{id:el.dataset.visualId});else{const sec=e.target.closest('[data-visual-section]');if(sec)send('section',{id:sec.dataset.visualSection})}},true)
 document.addEventListener('submit',e=>e.preventDefault(),true)
 addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent||e.data?.source!=='iu-builder'||!ready)return
 if(e.data.type==='apply')apply(e.data.globalMode?livePage:e.data.config,e.data.globalMode?e.data.config:liveGlobal)
 if(e.data.type==='focus'){document.querySelectorAll('.iu-visual-selected').forEach(x=>x.classList.remove('iu-visual-selected'));const el=originals.get(e.data.id)?.el||sections.find(s=>s.id===e.data.id)?.el;if(el){el.classList.add('iu-visual-selected');el.scrollIntoView({block:'center',behavior:'smooth'})}}
 })
}else{
 // Full navigations let the framework hydrate cleanly on every editable page.
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;const u=new URL(a.href,location.href);if(u.origin===location.origin&&/^\/(ar|en)\//.test(u.pathname)&&u.pathname!==location.pathname){e.preventDefault();e.stopImmediatePropagation();location.href=u.href}},true)
}
if(window.iuReady)start();else addEventListener('iu-ready',start,{once:true})
})()
