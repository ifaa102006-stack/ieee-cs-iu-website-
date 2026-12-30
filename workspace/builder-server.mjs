const designPages=()=>Object.keys(assets).filter(p=>/^\/(ar|en)\/(?:[a-z0-9-]+\/)*index\.html$/.test(p)).map(p=>p.slice(0,-10)).sort()
const customDesignPath=p=>typeof p==='string'&&/^\/(ar|en)\/p\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(p)&&p.length<=100
const designPath=p=>p==='functions'||p==='workspace'||p==='global'||designPages().includes(p)||customDesignPath(p)
const protectedDesignPath=p=>p==='functions'||p==='workspace'||p==='global'||p==='/ar/'||p==='/en/'
async function designRegistry(sql){
 const rows=(await sql("SELECT name,json_extract(data,'$.live.rev') AS live,json_extract(data,'$.draft.rev') AS draft,json_extract(data,'$.live.config.archived') AS archived,json_extract(data,'$.draft.config.archived') AS draftArchived,json_extract(data,'$.live.config.meta.title') AS title,json_extract(data,'$.draft.config.meta.title') AS draftTitle FROM flags WHERE name LIKE 'builder:/%'").all()).results
 const registry=Object.fromEntries(designPages().map(p=>[p,{path:p,custom:false,live:true,archived:false}]))
 for(const r of rows){
 const p=r.name.slice(8)
 if(!designPath(p)||customDesignPath(p)&&!r.live&&!r.draft)continue
 registry[p]={path:p,custom:customDesignPath(p),live:!!r.live||!customDesignPath(p),draft:!!r.draft,archived:!!r.archived,draftArchived:!!r.draftArchived,title:r.title||'',draftTitle:r.draftTitle||''}
 }
 return registry
}
async function designState(sql,p){return JSON.parse((await sql('SELECT data FROM flags WHERE name=?','builder:'+p).first())?.data||'{}')}
function cleanDesignNav(list){if(!Array.isArray(list)||list.length>20)throw Error('Up to 20 navigation links');return list.map(x=>{if(!x||!designString(x.label,80)||!x.label.trim()||!safeDesignLink(x.href)||!x.href)throw Error('Invalid navigation link');return {label:x.label,href:x.href}})}
const featureKeys=['workspaceLink','publicBulletin','eventTakeover','heroLab','customPagesMenu','footerSocial']

const safeDesignLink=x=>typeof x==='string'&&x.length<=1500&&(x===''||/^\/(?!\/)[a-zA-Z0-9/_?.#%&=+-]*$/.test(x)||/^#[\w-]+$/.test(x)||/^https:\/\/[^\s]+$/i.test(x)||/^mailto:[^\s@]+@[^\s@]+$/i.test(x))
const safeDesignImage=x=>typeof x==='string'&&x.length<=220000&&(x===''||/^\/(?!\/)[a-zA-Z0-9/_%.+-]+$/.test(x)||/^https:\/\/[^\s]+$/i.test(x)||/^data:image\/(?:webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(x))
const designString=(x,n)=>typeof x==='string'&&x.length<=n
const designKey=x=>typeof x==='string'&&/^[a-z]+:[0-9]{1,4}$/.test(x)
function normalizeDesign(raw,path){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid design')
 const config={theme:{},edits:{},sections:{},order:[],blocks:[],meta:{}}
 const theme=raw.theme||{}
 for(const k of ['accent','navy','surface','ink','sky'])if(theme[k]!==undefined){if(!/^#[0-9a-f]{6}$/i.test(theme[k]))throw Error('Invalid color');config.theme[k]=theme[k]}
 for(const [k,values] of Object.entries({font:['original','system','serif','mono'],motion:['original','subtle','off'],radius:['original','square','soft','round']}))if(theme[k]!==undefined){if(!values.includes(theme[k]))throw Error('Invalid theme');config.theme[k]=theme[k]}
 if(path==='global'){
 config.features={}
 for(const k of featureKeys)if(raw.features?.[k]!==undefined){if(typeof raw.features[k]!=='boolean')throw Error('Invalid feature toggle');config.features[k]=raw.features[k]}
 config.navigation={}
 for(const lang of ['ar','en'])if(raw.navigation?.[lang]!==undefined)config.navigation[lang]=cleanDesignNav(raw.navigation[lang])
 config.navMode=raw.navMode==='custom'?'custom':'default'
 config.social={}
 for(const k of ['instagram','linkedin','registration'])if(raw.social?.[k]!==undefined){if(!safeDesignLink(raw.social[k]))throw Error('Invalid public link');config.social[k]=raw.social[k]}
 return config
 }
 if(raw.archived===true&&!protectedDesignPath(path))config.archived=true
 const edits=raw.edits||{},sections=raw.sections||{}
 if(Object.keys(edits).length>350||Object.keys(sections).length>100)throw Error('Too many edits')
 for(const [key,e] of Object.entries(edits)){
 if(!designKey(key)||!e||typeof e!=='object')throw Error('Invalid element')
 const clean={}
 for(const k of ['text','alt'])if(e[k]!==undefined){if(!designString(e[k],k==='text'?3000:300))throw Error('Text too long');clean[k]=e[k]}
 if(e.href!==undefined){if(!safeDesignLink(e.href))throw Error('Invalid link');clean.href=e.href}
 if(e.src!==undefined){if(!safeDesignImage(e.src))throw Error('Invalid image');clean.src=e.src}
 if(e.hidden!==undefined){if(typeof e.hidden!=='boolean')throw Error('Invalid visibility');clean.hidden=e.hidden}
 for(const k of ['color','background'])if(e[k]!==undefined){if(!/^#[0-9a-f]{6}$/i.test(e[k]))throw Error('Invalid color');clean[k]=e[k]}
 if(e.size!==undefined){if(!['small','normal','large','xl'].includes(e.size))throw Error('Invalid size');clean.size=e.size}
 if(e.align!==undefined){if(!['start','center','end'].includes(e.align))throw Error('Invalid alignment');clean.align=e.align}
 config.edits[key]=clean
 }
 for(const [key,value] of Object.entries(sections)){if(!/^section:[0-9]{1,3}$/.test(key)||typeof value!=='boolean')throw Error('Invalid section');config.sections[key]=value}
 if(!Array.isArray(raw.order||[])||(raw.order||[]).length>100||(raw.order||[]).some(x=>!/^section:[0-9]{1,3}$/.test(x))||new Set(raw.order||[]).size!==(raw.order||[]).length)throw Error('Invalid section order')
 config.order=raw.order||[]
 if(!Array.isArray(raw.blocks||[])||(raw.blocks||[]).length>15)throw Error('Too many blocks')
 for(const b of raw.blocks||[]){
 if(!b||!['text','image','cta','banner','faq','countdown','cards'].includes(b.type)||!designString(b.title||'',200)||!designString(b.text||'',3000)||!designString(b.label||'',80)||!safeDesignLink(b.href||'')||!safeDesignImage(b.src||''))throw Error('Invalid block')
 if(b.date!==undefined&&(!designString(b.date,30)||b.date&&(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(b.date)||!Number.isFinite(Date.parse(b.date+'+03:00')))))throw Error('Invalid countdown date')
 config.blocks.push({type:b.type,title:b.title||'',text:b.text||'',label:b.label||'',href:b.href||'',src:b.src||'',date:b.date||'',action:['link','newtab','copy'].includes(b.action)?b.action:'link'})
 }
 for(const k of ['title','description'])if(raw.meta?.[k]!==undefined){if(!designString(raw.meta[k],k==='title'?150:320))throw Error('Invalid metadata');config.meta[k]=raw.meta[k]}
 if(new TextEncoder().encode(JSON.stringify(config)).length>390000)throw Error('Page exceeds 390 KB. Compress images or use fewer uploads.')
 return config
}
async function designPublic(sql,req){
 const p=new URL(req.url).searchParams.get('path')||'/ar/'
 if(req.method!=='GET'||['global','workspace','functions'].includes(p)||!designPath(p))return json({error:'Invalid page'},400)
 const state=await designState(sql,p),global=(await designState(sql,'global')).live?.config||{}
 const registry=await designRegistry(sql)
 const customPages=Object.values(registry).filter(x=>x.custom&&x.live&&!x.archived).map(({path,title})=>({path,title}))
 const archived=Object.values(registry).filter(x=>x.archived).map(x=>x.path)
 const hidden=state.live?.config?.archived||customDesignPath(p)&&!state.live
 return json({page:hidden?{}:state.live?.config||{},global,customPages,archived},hidden?404:200)
}
async function designAdmin(sql,db,req,input,me,audit){
 const edit=permit(me,'post'),publish=permit(me,'publish')
 if(!volunteer(me)||!edit&&!publish)return json({error:'forbidden'},403)
 const p=new URL(req.url).searchParams.get('path')||input.path||'/ar/'
 if(!designPath(p))return json({error:'Invalid page'},400)
 if(['workspace','functions'].includes(p)&&me.id!=='owner')return json({error:'forbidden'},403)
 const key='builder:'+p
 const row=await sql('SELECT data FROM flags WHERE name=?',key).first()
 const state=JSON.parse(row?.data||'{}')
 const registry=await designRegistry(sql)
 const resultState=async st=>{const pages=await designRegistry(sql);return json({pages:Object.keys(pages).sort(),pageInfo:pages,path:p,edit,publish,workspaceEditor:me.id==='owner',...(p==='functions'?{people:(await sql('SELECT * FROM crew').all()).results.map(unpack).filter(u=>u.active&&volunteer(u)).map(({id,name,team,role})=>({id,name,team,role}))}:{}),...st})}
 if(req.method==='GET'){if(customDesignPath(p)&&!registry[p])return json({error:'Page not found'},404);return resultState(state)}
 if(req.method!=='POST')return json({error:'method'},405)
 const conflict=()=>json({error:'Another editor changed this page. Reload before continuing.'},409)
 const current=state.draft?.rev||state.live?.rev||''
 if(input.rev!==current)return conflict()
 const next={...state}
 if(input.action==='createPage'&&edit&&customDesignPath(p)&&!state.draft&&!state.live){
 if(!designString(input.title,150)||!input.title.trim())return json({error:'Page title required'},400)
 if(Object.values(registry).filter(x=>x.custom).length>=60)return json({error:'Up to 60 custom pages'},400)
 next.draft={config:normalizeDesign({meta:{title:input.title.trim()},blocks:[]},p),rev:crypto.randomUUID(),at:Date.now()}
 }else if((input.action==='archivePage'||input.action==='restorePage')&&edit&&!protectedDesignPath(p)&&registry[p]){
 const config=normalizeDesign(state.draft?.config||state.live?.config||{},p)
 if(input.action==='archivePage')config.archived=true;else delete config.archived
 next.draft={config,rev:crypto.randomUUID(),at:Date.now()}
 }else if(input.action==='save'&&edit&&(!customDesignPath(p)||registry[p])){
 let config
 try{config=p==='functions'?normalizeFunctions(input.config,(await sql('SELECT * FROM crew').all()).results.map(unpack)):p==='workspace'?normalizeWorkspace(input.config):normalizeDesign(input.config,p)}catch(e){return json({error:e.message},400)}
 next.draft={config,rev:crypto.randomUUID(),at:Date.now()}
 }else if(input.action==='publish'&&publish&&state.draft){
 next.prior=state.live||null;next.live=state.draft;delete next.draft
 }else if(input.action==='restore'&&edit&&state.prior){
 next.draft={config:state.prior.config,rev:crypto.randomUUID(),at:Date.now()}
 }else if(input.action==='discard'&&edit&&state.draft){delete next.draft}
 else return json({error:'forbidden'},403)
 const data=JSON.stringify(next)
 if(new TextEncoder().encode(data).length>1600000)return json({error:'Page history exceeds storage limit'},400)
 const result=await (row?sql('UPDATE flags SET data=? WHERE name=? AND data=?',data,key,row.data):sql('INSERT OR IGNORE INTO flags VALUES(?,?)',key,data)).run()
 if(!result.meta.changes)return conflict()
 await audit('builder:'+input.action,p).run()
 return resultState(next)
}

const designEscape=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
async function serveDesignPage(req,env,path){
 const raw=path.endsWith('/index.html')?path.slice(0,-10):path.endsWith('/')?path:path+'/'
 if(raw==='global'||!designPath(raw)||!/^\/(ar|en)\//.test(raw))return null
 const sql=(q,...args)=>env.DB.prepare(q).bind(...args),state=await designState(sql,raw)
 const hidden=!!state.live?.config?.archived||customDesignPath(raw)&&!state.live
 const preview=new URL(req.url).searchParams.get('visual-preview')==='1'
 if(hidden){
 if(!preview||customDesignPath(raw)&&!state.draft&&!state.live)return new Response('Page not found',{status:404,headers:{'Cache-Control':'no-store'}})
 const access=await api(new Request(new URL('/api/builder?path='+encodeURIComponent(raw),req.url),{headers:req.headers}),env,'/api/builder')
 const body=await access.json()
 if(!access.ok||!body.edit&&!body.publish)return new Response('Page not found',{status:404,headers:{'Cache-Control':'no-store'}})
 }
 if(!customDesignPath(raw))return null
 if(path!==raw)return Response.redirect(new URL(raw+new URL(req.url).search,req.url),302)
 const ar=raw.startsWith('/ar/'),lang=ar?'ar':'en',config=!hidden?state.live?.config||{}:{},title=config.meta?.title|| (ar?'صفحة جديدة':'New page')
 const html='<!doctype html><html lang="'+lang+'" dir="'+(ar?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+designEscape(title)+'</title><meta name="description" content="'+designEscape(config.meta?.description||'')+'"><link rel="stylesheet" href="/builder-page.css"><link rel="icon" href="/brand/cs-iu-icon-512.png"><script src="/iu-scenes.js" defer></script><script src="/builder-public.js" defer></script></head><body><header><a class="custom-brand" href="/'+lang+'/"><img src="/brand/cs-iu-icon-512.png" alt="IEEE CS IU"><strong>IEEE CS IU</strong></a><nav><a href="/'+lang+'/">'+(ar?'الرئيسية':'Home')+'</a><a href="/'+lang+'/about/">'+(ar?'عن الفرع':'About')+'</a><a href="/'+lang+'/events/">'+(ar?'الفعاليات':'Events')+'</a><a href="/'+lang+'/join/">'+(ar?'انضم إلينا':'Join')+'</a></nav><a id="hq-entry" href="/hq/?lang='+lang+'">'+(ar?'بوابة المتطوعين':'Workspace')+'</a></header><main><section class="custom-hero"><small>IEEE COMPUTER SOCIETY · ISRA UNIVERSITY</small><h1 data-page-title>'+designEscape(title)+'</h1></section></main><footer><strong>IEEE CS IU</strong><p>IEEE Computer Society · Isra University</p><a href="/'+lang+'/">'+(ar?'الموقع الرئيسي':'Main website')+'</a></footer></body></html>'
 return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'"}})
}
