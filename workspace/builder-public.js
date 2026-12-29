(()=>{
const preview=window.parent!==window&&new URLSearchParams(location.search).get('visual-preview')==='1'
let ready=false,items=[],sections=[],originals=new Map(),current={},globalTheme={},livePage={},liveGlobal={},pagePath='',customPages=[],archived=[],countdownTimer
const send=(type,data={})=>{if(preview)parent.postMessage({source:'iu-visual-page',type,path:location.pathname,...data},location.origin)}
const style=document.createElement('style');style.id='visual-theme';document.head.append(style)
const style2=document.createElement('style');style2.textContent='.iu-custom-block{margin:28px auto;padding:clamp(24px,5vw,68px);max-width:1180px;border-radius:24px;background:var(--color-navy,#084463);color:white;overflow:hidden}.iu-custom-block h2{font-size:clamp(24px,4vw,44px);font-weight:800}.iu-custom-block p{white-space:pre-wrap;line-height:1.7;margin:16px 0}.iu-custom-block img{max-width:100%;max-height:480px;object-fit:contain;margin:auto;border-radius:16px}.iu-custom-block a{display:inline-block;padding:13px 24px;background:var(--color-yellow,#ffc64f);color:#07253b;font-weight:700;border-radius:12px;margin-top:12px}.iu-feature-hidden,.iu-archived-link{display:none!important}.iu-visual-selected{outline:3px solid #25cfff!important;outline-offset:4px!important;cursor:crosshair!important}';document.head.append(style2)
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
function showFeature(el,show){if(!el)return;el.classList.toggle('iu-feature-hidden',!show)}
function safeLink(v){return typeof v==='string'&&(/^(https?:\/\/|mailto:|tel:|#)/i.test(v)||v.startsWith('/')&&!v.startsWith('//'))}
function updateFeatures(g){
 const f=g.features||{},lang=document.documentElement.lang==='ar'?'ar':'en'
 const nav=document.querySelector('header nav')
 showFeature(nav,g.navMode!=='custom')
 showFeature(document.querySelector('#hq-entry'),f.workspaceLink!==false)
 showFeature(document.querySelector('#bulletin'),f.publicBulletin!==false)
 showFeature(document.querySelector('#event-takeover'),f.eventTakeover!==false)
 for(const x of document.querySelectorAll('#lab,#orb'))showFeature(x,f.heroLab!==false)
 document.querySelector('#iu-managed-nav')?.remove()
 const configured=g.navigation?.[lang]||[]
 const links=g.navMode==='custom'?[...configured]:[]
 if(f.customPagesMenu!==false)for(const p of customPages.filter(x=>x.path.startsWith('/'+lang+'/')))if(!links.some(x=>x.href===p.path))links.push({label:p.title||p.path,href:p.path})
 if(links.length){const wrap=document.createElement('nav');wrap.id='iu-managed-nav';wrap.setAttribute('aria-label',lang==='ar'?'صفحات إضافية':'More pages');wrap.style.cssText='display:flex;flex-wrap:wrap;gap:14px;justify-content:center;padding:11px 5%;background:var(--color-navy,#084463);color:#fff;font-weight:700;border-bottom:2px solid var(--color-yellow,#ffc64f)';for(const x of links){if(archived.includes(x.href)||!safeLink(x.href))continue;const a=document.createElement('a');a.textContent=x.label;a.href=x.href;if(x.href===location.pathname)a.setAttribute('aria-current','page');wrap.append(a)}document.querySelector('header')?.after(wrap)}
 for(const a of document.querySelectorAll('header a,footer a,main a')){
 try{const u=new URL(a.href,location.href),p=u.pathname.endsWith('/')?u.pathname:u.pathname+'/';if(u.origin===location.origin)a.classList.toggle('iu-archived-link',archived.includes(p))
 const host=u.hostname.replace(/^www\./,'')
 if(host==='instagram.com'||host==='linkedin.com'){
 const k=host.split('.')[0];if(safeLink(g.social?.[k]))a.href=g.social[k]
 if(a.closest('footer'))showFeature(a,f.footerSocial!==false)
 }
 if(safeLink(g.social?.registration)&&u.hostname==='docs.google.com'&&u.pathname.includes('/forms/'))a.href=g.social.registration
 }catch{}
 }
}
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
 clearInterval(countdownTimer)
 document.querySelectorAll('[data-visual-custom]').forEach(x=>x.remove())
 const main=document.querySelector('main')
 if(main)for(const b of c.blocks||[]){
 const block=document.createElement('section');block.className='iu-custom-block';block.dataset.visualCustom='true'
 if(b.type==='banner')block.style.background='linear-gradient(110deg,var(--color-navy,#084463),#07192b)'
 if(b.title){const h=document.createElement('h2');h.textContent=b.title;block.append(h)}
 if(b.src){const img=new Image();img.src=b.src;img.alt=b.title||'';block.append(img)}
 if(b.type==='faq'||b.type==='cards'){
 const grid=document.createElement('div');grid.style.cssText=b.type==='cards'?'display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px':'display:grid;gap:10px'
 for(const line of (b.text||'').split('\n').filter(Boolean).slice(0,20)){const [title,...rest]=line.split('|'),text=rest.join('|');const card=document.createElement(b.type==='faq'?'details':'article');card.style.cssText='padding:16px;border-radius:12px;background:#ffffff13;border:1px solid #ffffff25';const head=document.createElement(b.type==='faq'?'summary':'h3');head.textContent=title;head.style.fontWeight='800';const p=document.createElement('p');p.textContent=text;card.append(head,p);grid.append(card)}block.append(grid)
 }else if(b.text){const p=document.createElement('p');p.textContent=b.text;block.append(p)}
 if(b.type==='countdown'&&b.date){const timer=document.createElement('strong');timer.dataset.countdown=b.date;timer.style.cssText='display:block;font-size:clamp(26px,5vw,64px);font-variant-numeric:tabular-nums;color:var(--color-yellow,#ffc64f)';block.append(timer)}
 if(b.href&&b.label){const a=document.createElement('a');a.href=b.href;a.textContent=b.label;if(b.action==='newtab'){a.target='_blank';a.rel='noopener noreferrer'}if(b.action==='copy'){a.href='#';a.onclick=e=>{e.preventDefault();navigator.clipboard.writeText(b.href).then(()=>{a.textContent=document.documentElement.lang==='ar'?'تم النسخ':'Copied';setTimeout(()=>a.textContent=b.label,1600)}).catch(()=>{})}}block.append(a)}
 main.append(block)
 }
 const tick=()=>document.querySelectorAll('[data-countdown]').forEach(el=>{const ms=Math.max(0,Date.parse(el.dataset.countdown+'+03:00')-Date.now());if(!Number.isFinite(ms)){el.textContent='—';return}el.textContent=Math.floor(ms/86400000)+'d '+new Date(ms).toISOString().slice(11,19)})
 if(document.querySelector('[data-countdown]')){tick();countdownTimer=setInterval(tick,1000)}
 const customTitle=document.querySelector('[data-page-title]');if(customTitle&&c.meta?.title&&!c.edits?.[customTitle.dataset.visualId]?.text)customTitle.textContent=c.meta.title
 updateFeatures(g)
 document.title=c.meta?.title||defaultMeta.title
 const desc=document.querySelector('meta[name=description]');if(desc)desc.content=c.meta?.description||defaultMeta.description
}
async function start(){
 if(ready)return
 ready=true;pagePath=location.pathname
 try{const r=await fetch('/api/site-design?path='+encodeURIComponent(pagePath));const d=await r.json();livePage=d.page||{};liveGlobal=d.global||{};customPages=d.customPages||[];archived=d.archived||[];if(preview||Object.keys(livePage).length||Object.keys(liveGlobal).length){collect();apply(livePage,liveGlobal)}else if(customPages.length||archived.length)updateFeatures(liveGlobal)}catch{}
 if(preview){if(!items.length)collect();send('ready',{items,sections:sections.map(({id,label})=>({id,label})),meta:defaultMeta})}
}
if(preview){
 document.addEventListener('click',e=>{if(e.target.closest('[data-visual-custom] summary'))return;const el=e.target.closest('[data-visual-id]');e.preventDefault();e.stopImmediatePropagation();if(el)send('select',{id:el.dataset.visualId});else{const sec=e.target.closest('[data-visual-section]');if(sec)send('section',{id:sec.dataset.visualSection})}},true)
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
